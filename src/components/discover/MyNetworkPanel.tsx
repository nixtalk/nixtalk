import React from 'react';
import {
  Users,
  UserCheck,
  UserMinus,
  MessageSquare,
  Radio,
  Search,
  AlertCircle,
  RefreshCw,
  Clock,
} from 'lucide-react';
import { Avatar } from '../common/Avatar';
import { Button } from '../common/Button';
import { SmartSelect } from '../common/SmartSelect';
import { DiscoverPersonCard } from '../../lib/discoverService';
import { resolveLiveAvatarUrl, resolveLiveDisplayName } from '../../hooks/useUserPresence';
import { getCountryFlag, normalizeCountryCode } from '../../data/countries';

interface MyNetworkPanelProps {
  activeSubTab: 'following' | 'followers' | 'mutuals';
  onChangeSubTab: (tab: 'following' | 'followers' | 'mutuals') => void;
  counts: { following: number; followers: number; mutuals: number };
  items: DiscoverPersonCard[];
  loading: boolean;
  error?: string | null;
  onRetry?: () => void;
  hasMore: boolean;
  onLoadMore: () => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onlineOnly?: boolean;
  onToggleOnlineOnly?: (next: boolean) => void;
  recentlyActiveOnly?: boolean;
  onToggleRecentlyActiveOnly?: (next: boolean) => void;
  sortBy?: 'online_first' | 'recently_active' | 'name_asc';
  onSortChange?: (sort: 'online_first' | 'recently_active' | 'name_asc') => void;
  liveFriendsRooms: any[];
  liveUsersMap: Record<string, any>;
  actionSubmittingUid: string | null;
  onViewProfile: (uid: string) => void;
  onFollowToggle: (uid: string, name: string, avatar?: string, currentlyFollowing?: boolean) => void;
  onStartChat: (person: {
    uid: string;
    name: string;
    avatar: string;
    language: string;
    flag: string;
  }) => void;
  onJoinRoom?: (roomId: string) => void;
  onSwitchToPeople: () => void;
}

export const MyNetworkPanel: React.FC<MyNetworkPanelProps> = ({
  activeSubTab,
  onChangeSubTab,
  counts,
  items,
  loading,
  error,
  onRetry,
  hasMore,
  onLoadMore,
  searchQuery,
  onSearchChange,
  onlineOnly = false,
  onToggleOnlineOnly,
  recentlyActiveOnly = false,
  onToggleRecentlyActiveOnly,
  sortBy = 'online_first',
  onSortChange,
  liveFriendsRooms,
  liveUsersMap,
  actionSubmittingUid,
  onViewProfile,
  onFollowToggle,
  onStartChat,
  onJoinRoom,
  onSwitchToPeople,
}) => {
  return (
    <div className="space-y-5">
      {/* Friends Live in Voice Rooms */}
      {liveFriendsRooms.length > 0 && (
        <section className="space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
              <Radio className="w-3.5 h-3.5 text-[#24C58A]" />
              <span>Friends Live Right Now ({liveFriendsRooms.length})</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {liveFriendsRooms.map(room => {
              const hostName = resolveLiveDisplayName(liveUsersMap, room.hostUserId, room.hostName);
              const hostAvatar = resolveLiveAvatarUrl(liveUsersMap, room.hostUserId, room.hostAvatar);

              return (
                <div
                  key={room.id}
                  className="p-3.5 rounded-2xl bg-white dark:bg-[#18143F] border border-[#24C58A]/35 flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Avatar src={hostAvatar} name={hostName} size="sm" isOnline />
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-[#25213D] dark:text-white truncate">
                        {room.title}
                      </div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                        {hostName} · {room.language}
                      </div>
                    </div>
                  </div>
                  {onJoinRoom && (
                    <Button
                      type="button"
                      variant="primary"
                      size="sm"
                      onClick={() => onJoinRoom(room.id)}
                      className="min-h-[44px] sm:min-h-[34px] shrink-0"
                    >
                      Join
                    </Button>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Segmented Switcher + Search */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label="Network connection filter"
          className="flex items-center gap-1 bg-slate-100 dark:bg-[#130F35] p-1 rounded-xl w-full sm:w-auto overflow-x-auto no-scrollbar"
        >
          {(
            [
              { id: 'following' as const, label: `Following (${counts.following})` },
              { id: 'followers' as const, label: `Followers (${counts.followers})` },
              { id: 'mutuals' as const, label: `Mutuals (${counts.mutuals})` },
            ]
          ).map(tab => {
            const active = activeSubTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => onChangeSubTab(tab.id)}
                className={`flex-1 sm:flex-none min-h-[44px] sm:min-h-[36px] px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer tabular-nums ${
                  active
                    ? 'bg-[#7655F6] text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-300 hover:text-[#25213D] dark:hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={e => onSearchChange(e.target.value)}
            placeholder="Filter your network..."
            aria-label="Filter your network"
            className="w-full min-h-[44px] sm:min-h-[38px] pl-9 pr-3 py-1.5 text-xs rounded-xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] text-[#25213D] dark:text-white focus:outline-none focus:border-[#7655F6]"
          />
        </div>
      </div>

      {/* Filters & Sort Bar */}
      {(onToggleOnlineOnly || onToggleRecentlyActiveOnly || onSortChange) && (
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-2">
            {onToggleOnlineOnly && (
              <button
                type="button"
                aria-pressed={onlineOnly}
                onClick={() => onToggleOnlineOnly(!onlineOnly)}
                className={`min-h-[44px] sm:min-h-[34px] px-3.5 py-1 rounded-full text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                  onlineOnly
                    ? 'bg-[#24C58A]/15 text-[#15803D] dark:text-[#34D399] border-[#24C58A]/40'
                    : 'bg-white dark:bg-[#18143F] text-slate-600 dark:text-slate-300 border-[#E2E8F0] dark:border-[#2B2363] hover:border-[#7655F6]/50'
                }`}
              >
                Online Now
              </button>
            )}
            {onToggleRecentlyActiveOnly && (
              <button
                type="button"
                aria-pressed={recentlyActiveOnly}
                onClick={() => onToggleRecentlyActiveOnly(!recentlyActiveOnly)}
                className={`min-h-[44px] sm:min-h-[34px] px-3.5 py-1 rounded-full text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap inline-flex items-center gap-1.5 ${
                  recentlyActiveOnly
                    ? 'bg-[#F5F3FF] dark:bg-[#7655F6]/20 text-[#7655F6] dark:text-[#A085FF] border-[#7655F6]/40'
                    : 'bg-white dark:bg-[#18143F] text-slate-600 dark:text-slate-300 border-[#E2E8F0] dark:border-[#2B2363] hover:border-[#7655F6]/50'
                }`}
              >
                <Clock className="w-3.5 h-3.5" />
                Recently Active
              </button>
            )}
          </div>

          {onSortChange && (
            <SmartSelect
              ariaLabel="Sort network connections"
              value={sortBy}
              onChange={val =>
                onSortChange(val as 'online_first' | 'recently_active' | 'name_asc')
              }
              options={[
                { value: 'online_first', label: 'Sort: Online First' },
                { value: 'recently_active', label: 'Sort: Recently Active' },
                { value: 'name_asc', label: 'Sort: Name (A–Z)' },
              ]}
              className="w-full sm:w-auto min-w-[180px] min-h-[44px] sm:min-h-[38px] px-3 py-1.5 text-xs font-medium rounded-xl bg-white dark:bg-[#18143F] border border-[#E2E8F0] dark:border-[#2B2363] text-[#25213D] dark:text-white focus:outline-none focus:border-[#7655F6] focus:ring-2 focus:ring-[#7655F6]/20"
            />
          )}
        </div>
      )}

      {/* Mutually Exclusive Network States */}
      {loading && items.length === 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3" aria-busy="true">
          {[0, 1, 2, 3].map(idx => (
            <div
              key={idx}
              className="h-20 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] p-4 flex items-center gap-3 animate-pulse"
            >
              <div className="w-10 h-10 rounded-full bg-slate-200 dark:bg-[#221B54]" />
              <div className="flex-1 space-y-2">
                <div className="h-3 w-32 bg-slate-200 dark:bg-[#221B54] rounded" />
                <div className="h-2.5 w-44 bg-slate-100 dark:bg-[#1D184D] rounded" />
              </div>
            </div>
          ))}
        </div>
      ) : error && items.length === 0 ? (
        <div className="py-10 px-6 text-center rounded-2xl bg-white dark:bg-[#18143F] border border-rose-500/30 space-y-3">
          <div className="w-11 h-11 rounded-2xl bg-rose-500/10 text-rose-500 mx-auto flex items-center justify-center">
            <AlertCircle className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-[#25213D] dark:text-white">
              Unable to load your network
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-sm mx-auto">
              {error}
            </p>
          </div>
          {onRetry && (
            <Button
              type="button"
              variant="outline"
              size="sm"
              leftIcon={<RefreshCw className="w-3.5 h-3.5" />}
              onClick={onRetry}
              className="min-h-[44px]"
            >
              Retry
            </Button>
          )}
        </div>
      ) : items.length === 0 ? (
        <div className="py-12 px-6 text-center rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] space-y-3">
          <div className="w-11 h-11 rounded-2xl bg-[#7655F6]/10 text-[#7655F6] mx-auto flex items-center justify-center">
            <Users className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-[#25213D] dark:text-white">
              {searchQuery || onlineOnly || recentlyActiveOnly
                ? 'No matches found in this list'
                : activeSubTab === 'following'
                ? 'You are not following anyone yet'
                : activeSubTab === 'followers'
                ? 'No followers yet'
                : 'No mutual language partners yet'}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-sm mx-auto">
              {searchQuery || onlineOnly || recentlyActiveOnly
                ? 'Try clearing your network filters or switching tabs.'
                : 'Follow speakers and language partners you enjoy practicing with to keep track of shared sessions, subject to their privacy settings.'}
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-2">
            {(searchQuery || onlineOnly || recentlyActiveOnly) && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => {
                  onSearchChange('');
                  onToggleOnlineOnly?.(false);
                  onToggleRecentlyActiveOnly?.(false);
                }}
                className="min-h-[44px]"
              >
                Clear Filters
              </Button>
            )}
            <Button
              type="button"
              variant="primary"
              size="sm"
              onClick={onSwitchToPeople}
              className="min-h-[44px]"
            >
              Browse People
            </Button>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {items.map(person => {
              const displayName = resolveLiveDisplayName(liveUsersMap, person.uid, person.displayName);
              const avatarUrl = resolveLiveAvatarUrl(liveUsersMap, person.uid, person.photoURL);
              const isOnline =
                person.showOnlineStatus !== false &&
                Boolean(liveUsersMap[person.uid]?.isOnline ?? person.isOnline);
              const flag =
                person.countryFlag ||
                getCountryFlag(normalizeCountryCode(person.countryCode)) ||
                '🌐';
              const primaryLang = person.learningLanguages?.[0] || person.nativeLanguages?.[0] || 'English';
              const isSubmitting = actionSubmittingUid === person.uid;

              return (
                <div
                  key={person.uid}
                  className="p-3.5 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] flex items-center justify-between gap-3"
                >
                  <button
                    type="button"
                    onClick={() => onViewProfile(person.uid)}
                    className="flex items-center gap-3 min-w-0 flex-1 text-left cursor-pointer"
                  >
                    <Avatar src={avatarUrl} name={displayName} size="md" isOnline={isOnline} />
                    <div className="min-w-0">
                      <div className="text-sm font-bold text-[#25213D] dark:text-white truncate">
                        {displayName}
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
                        {flag} {person.nativeLanguages?.[0] || 'Global'}
                        {person.learningLanguages?.[0] ? ` → ${person.learningLanguages[0]}` : ''}
                        {person.isMutual ? ' · Mutual' : ''}
                        {!isOnline && person.isRecentlyActive && person.showOnlineStatus !== false
                          ? ' · Recently active'
                          : ''}
                      </div>
                      {person.isLiveStreaming && person.currentStreamRoomId && onJoinRoom && (
                        <button
                          type="button"
                          onClick={e => {
                            e.stopPropagation();
                            onJoinRoom(person.currentStreamRoomId!);
                          }}
                          className="mt-1 inline-flex items-center gap-1 text-[11px] font-semibold text-[#15803D] dark:text-[#34D399] hover:underline cursor-pointer"
                        >
                          <Radio className="w-3 h-3 shrink-0" />
                          <span className="truncate max-w-[180px]">
                            In room: {person.currentRoomTitle || 'Join live'}
                          </span>
                        </button>
                      )}
                    </div>
                  </button>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <Button
                      type="button"
                      variant={person.isFollowing ? 'outline' : 'secondary'}
                      size="sm"
                      disabled={isSubmitting}
                      leftIcon={
                        person.isFollowing ? (
                          <UserMinus className="w-3.5 h-3.5" />
                        ) : (
                          <UserCheck className="w-3.5 h-3.5" />
                        )
                      }
                      onClick={() =>
                        onFollowToggle(person.uid, displayName, avatarUrl, Boolean(person.isFollowing))
                      }
                      className="min-h-[44px] sm:min-h-[36px] text-xs px-3"
                    >
                      {person.isFollowing ? 'Unfollow' : 'Follow Back'}
                    </Button>

                    <Button
                      type="button"
                      variant="primary"
                      size="sm"
                      onClick={() =>
                        onStartChat({
                          uid: person.uid,
                          name: displayName,
                          avatar: avatarUrl || '',
                          language: primaryLang,
                          flag,
                        })
                      }
                      aria-label={`Message ${displayName}`}
                      className="min-w-[44px] min-h-[44px] sm:min-w-[36px] sm:min-h-[36px] px-2.5"
                    >
                      <MessageSquare className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>

          {hasMore && (
            <div className="flex justify-center pt-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                isLoading={loading}
                onClick={onLoadMore}
                className="min-h-[44px] px-6"
              >
                Load More Connections
              </Button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
