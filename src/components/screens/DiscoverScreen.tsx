import React, { useState, useEffect, useMemo } from 'react';
import {
  Search,
  Users,
  MessageSquare,
  Globe2,
  Check,
  Plus,
  Radio,
  Trophy,
  UserCheck,
  UserPlus,
  UserMinus,
  Eye,
  SlidersHorizontal,
  Lock,
  X,
} from 'lucide-react';
import { Community, UserProfile } from '../../types';
import { LANGUAGES } from '../../data/languages';
import { Avatar } from '../common/Avatar';
import { Button } from '../common/Button';
import { Modal } from '../common/Modal';
import { fetchRegisteredUsers } from '../../lib/messagingService';
import { filterProfileByFieldVisibility } from '../../lib/userService';
import { normalizeCountryCode, getCountryFlag } from '../../data/countries';
import {
  subscribeToActiveVoiceRooms,
  FirestoreVoiceRoom,
  convertFirestoreRoomToUIRoom,
} from '../../lib/voiceRoomService';
import {
  subscribeFollowingList,
  subscribeFollowersList,
  followUser,
  unfollowUser,
} from '../../lib/followService';
import { ParticipantProfileModal } from '../common/ParticipantProfileModal';
import {
  useUsersLiveMap,
  resolveLiveAvatarUrl,
  resolveLiveDisplayName,
} from '../../hooks/useUserPresence';

const DISCOVER_CACHE_TTL_MS = 60_000;
const realUsersMemoryCache: { uid?: string; fetchedAt: number; data: any[] } = {
  uid: undefined,
  fetchedAt: 0,
  data: [],
};
const leaderboardMemoryCache: { uid?: string; fetchedAt: number; data: any[] } = {
  uid: undefined,
  fetchedAt: 0,
  data: [],
};

interface DiscoverScreenProps {
  currentUser?: UserProfile;
  users: any[];
  communities: Community[];
  onStartChatWithUser: (user: {
    uid?: string;
    name: string;
    avatar: string;
    language: string;
    flag: string;
    email?: string;
  }) => void;
  onToggleJoinCommunity: (communityId: string) => void;
  onJoinRoom?: (roomId: string) => void;
}

type DiscoverTab = 'people' | 'communities' | 'connections' | 'competition';
type ConnectionsSubTab = 'following' | 'followers';

export const DiscoverScreen: React.FC<DiscoverScreenProps> = ({
  currentUser,
  users: initialMockUsers,
  communities,
  onStartChatWithUser,
  onToggleJoinCommunity,
  onJoinRoom,
}) => {
  const [activeTab, setActiveTab] = useState<DiscoverTab>('people');
  const [connectionsSubTab, setConnectionsSubTab] = useState<ConnectionsSubTab>('following');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedInterest, setSelectedInterest] = useState<string>('All');
  const [selectedLanguage, setSelectedLanguage] = useState<string>('All');
  const [selectedGender, setSelectedGender] = useState<string>('All');
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);

  // Social Lists State
  const [followingList, setFollowingList] = useState<any[]>([]);
  const [followersList, setFollowersList] = useState<any[]>([]);
  const [loadingSocialLists, setLoadingSocialLists] = useState(false);
  const [selectedProfileUid, setSelectedProfileUid] = useState<string | null>(null);
  const [actionSubmittingUid, setActionSubmittingUid] = useState<string | null>(null);

  // Real registered users loaded from Cloud Firestore
  const [realUsers, setRealUsers] = useState<any[]>([]);
  const [loadingRealUsers, setLoadingRealUsers] = useState(false);

  // Active voice rooms used only for showing Followed Friends currently live in Connections
  const [activeVoiceRooms, setActiveVoiceRooms] = useState<FirestoreVoiceRoom[]>([]);
  const [actionNotice, setActionNotice] = useState<string | null>(null);

  // Leaderboard data
  const [leaderboard, setLeaderboard] = useState<any[]>([]);
  const [loadingLeaderboard, setLoadingLeaderboard] = useState(false);

  const interestFilters = ['All', 'Travel', 'Tech', 'Music', 'Cooking', 'Literature', 'Anime', 'Culture'];
  const languageFilterOptions = useMemo(
    () => ['All', ...LANGUAGES.map(l => l.name)],
    []
  );

  const showActionNotice = (message: string) => {
    setActionNotice(message);
    setTimeout(() => {
      setActionNotice(prev => (prev === message ? null : prev));
    }, 4500);
  };

  // Real-time Following & Followers subscriptions
  useEffect(() => {
    if (!currentUser?.uid || currentUser.uid === 'user_current') return;
    setLoadingSocialLists(true);

    const unsubFollowing = subscribeFollowingList(currentUser.uid, list => {
      setFollowingList(list || []);
      setLoadingSocialLists(false);
    });

    const unsubFollowers = subscribeFollowersList(currentUser.uid, list => {
      setFollowersList(list || []);
      setLoadingSocialLists(false);
    });

    return () => {
      unsubFollowing();
      unsubFollowers();
    };
  }, [currentUser?.uid]);

  // Subscribe to active voice rooms strictly to surface live friends in Connections
  useEffect(() => {
    const unsubActive = subscribeToActiveVoiceRooms(
      rooms => setActiveVoiceRooms(rooms || []),
      () => {}
    );
    return () => unsubActive();
  }, []);

  const watchedPresenceUids = useMemo(
    () => [
      ...realUsers.map(u => u.uid),
      ...followingList.map(f => f.targetUid),
      ...followersList.map(f => f.followerUid),
      ...activeVoiceRooms.map(r => r.hostUserId),
      ...leaderboard.map(item => item.uid),
    ],
    [realUsers, followingList, followersList, activeVoiceRooms, leaderboard]
  );

  const liveUsersMap = useUsersLiveMap(watchedPresenceUids);

  useEffect(() => {
    let active = true;
    async function loadUsers() {
      if (currentUser?.uid && currentUser.uid !== 'user_current') {
        const isCacheMatch =
          realUsersMemoryCache.uid === currentUser.uid &&
          realUsersMemoryCache.data.length > 0;
        if (isCacheMatch) {
          setRealUsers(realUsersMemoryCache.data);
          if (Date.now() - realUsersMemoryCache.fetchedAt < DISCOVER_CACHE_TTL_MS) {
            return;
          }
        } else {
          setLoadingRealUsers(true);
        }
        try {
          const list = await fetchRegisteredUsers(currentUser.uid);
          if (!active) return;
          const next = list || [];
          realUsersMemoryCache.uid = currentUser.uid;
          realUsersMemoryCache.fetchedAt = Date.now();
          realUsersMemoryCache.data = next;
          setRealUsers(next);
        } catch (err) {
          console.error('Failed to load registered users for discover:', err);
        } finally {
          if (active) setLoadingRealUsers(false);
        }
      }
    }
    loadUsers();
    return () => {
      active = false;
    };
  }, [currentUser?.uid]);

  useEffect(() => {
    let active = true;
    if (activeTab === 'competition') {
      const uid = currentUser?.uid;
      const isCacheMatch =
        leaderboardMemoryCache.uid === uid && leaderboardMemoryCache.data.length > 0;
      if (isCacheMatch) {
        setLeaderboard(leaderboardMemoryCache.data);
        if (Date.now() - leaderboardMemoryCache.fetchedAt < DISCOVER_CACHE_TTL_MS) {
          return;
        }
      } else {
        setLoadingLeaderboard(true);
      }
      import('../../lib/rewardService')
        .then(mod => mod.fetchWeeklyCompetitionLeaderboard(uid))
        .then(list => {
          if (!active) return;
          leaderboardMemoryCache.uid = uid;
          leaderboardMemoryCache.fetchedAt = Date.now();
          leaderboardMemoryCache.data = list || [];
          setLeaderboard(list || []);
          setLoadingLeaderboard(false);
        })
        .catch(() => {
          if (active) setLoadingLeaderboard(false);
        });
    }
    return () => {
      active = false;
    };
  }, [activeTab, currentUser?.uid]);

  const handleFollowTarget = async (
    targetUid: string,
    targetName: string,
    targetAvatar?: string
  ) => {
    if (!currentUser?.uid || actionSubmittingUid) return;
    setActionSubmittingUid(targetUid);
    try {
      await followUser(currentUser.uid, currentUser, targetUid, {
        uid: targetUid,
        displayName: targetName,
        photoURL: targetAvatar || '',
      });
    } catch (err) {
      console.error('Follow error:', err);
    } finally {
      setActionSubmittingUid(null);
    }
  };

  const handleUnfollowTarget = async (targetUid: string) => {
    if (!currentUser?.uid || actionSubmittingUid) return;
    setActionSubmittingUid(targetUid);
    try {
      await unfollowUser(currentUser.uid, targetUid);
    } catch (err) {
      console.error('Unfollow error:', err);
    } finally {
      setActionSubmittingUid(null);
    }
  };

  const followingUids = useMemo(
    () => new Set(followingList.map(f => f.uid || f.targetUid).filter(Boolean)),
    [followingList]
  );
  const followerUids = useMemo(
    () => new Set(followersList.map(f => f.uid || f.followerUid).filter(Boolean)),
    [followersList]
  );

  // Combine real users (with real Firestore UIDs) with fallback sample cards in Preview Mode
  const allPartners = useMemo(
    () => [
      ...realUsers.map(u => {
        const isFollowing = followingUids.has(u.uid);
        const isFollower = followerUids.has(u.uid);
        const { profile: filteredU, visibleFields } = filterProfileByFieldVisibility(u, {
          viewerUid: currentUser?.uid,
          isSelf: u.uid === currentUser?.uid,
          isFollower: isFollowing,
          isMutual: isFollowing && isFollower,
        });
        const rawCode = (visibleFields.country ? filteredU.countryCode : '') || 'PK';
        const cCode = normalizeCountryCode(rawCode) || 'PK';
        const cFlag = visibleFields.country
          ? filteredU.countryFlag || getCountryFlag(cCode) || (cCode === 'PK' ? '🇵🇰' : '🌐')
          : '🌐';
        const nativeLang = visibleFields.nativeLanguage
          ? filteredU.nativeLanguages?.[0] || 'English'
          : 'Private';
        const learningLang = visibleFields.learningLanguage
          ? filteredU.learningLanguages?.[0] || 'Spanish'
          : 'Private';
        const liveDisplayName = resolveLiveDisplayName(
          liveUsersMap,
          u.uid,
          filteredU.displayName || 'Learner'
        );
        const liveAvatar = resolveLiveAvatarUrl(
          liveUsersMap,
          u.uid,
          filteredU.photoURL || u.avatar || ''
        );
        return {
          id: u.uid,
          uid: u.uid,
          name: liveDisplayName,
          username: (u.username || liveDisplayName || 'user')
            .toLowerCase()
            .replace(/\s+/g, '_'),
          avatar: liveAvatar,
          countryCode: cCode,
          countryFlag: cFlag,
          nativeLanguage: {
            language: nativeLang,
            code: 'en',
            flag: cFlag,
            level: 'Native',
          },
          targetLanguage: {
            language: learningLang,
            code: 'es',
            flag: '🇪🇸',
            level: visibleFields.learningLanguage
              ? filteredU.proficiencyLevels?.[learningLang] || 'A1'
              : 'Private',
          },
          bio: visibleFields.bio
            ? filteredU.bio || 'Looking for conversation practice partners.'
            : 'Bio hidden by user privacy settings.',
          gender: filteredU.gender || null,
          interests: filteredU.interests || ['Culture', 'Travel'],
          messagePrivacy: u.messagePrivacy || 'mutual_followers',
          profileVisibility: u.profileVisibility || 'public',
          showOnlineStatus: visibleFields.onlineStatus,
          isRealUser: true,
        };
      }),
      ...initialMockUsers.map(u => {
        const rawCode = u.countryCode || '';
        const cCode = rawCode ? (normalizeCountryCode(rawCode) || '') : '';
        const cFlag =
          u.countryFlag ||
          u.nativeLanguage?.flag ||
          (cCode ? getCountryFlag(cCode) : '') ||
          '🌐';
        return {
          ...u,
          uid: u.id,
          countryCode: cCode,
          countryFlag: cFlag,
          gender: u.gender || null,
          nativeLanguage: {
            ...u.nativeLanguage,
            flag: cFlag,
          },
          messagePrivacy: 'everyone',
          profileVisibility: 'public',
          isRealUser: false,
        };
      }),
    ],
    [realUsers, followingUids, followerUids, currentUser?.uid, liveUsersMap, initialMockUsers]
  );

  // Filter partners
  const filteredUsers = allPartners.filter(user => {
    if (currentUser?.uid && user.uid === currentUser.uid) return false;
    if (user.profileVisibility === 'private') return false;
    if (user.profileVisibility === 'partners') {
      const isConnectedPartner =
        followingList.some(f => f.targetUid === user.uid) ||
        followersList.some(f => f.followerUid === user.uid);
      if (!isConnectedPartner) return false;
    }

    const q = searchQuery.toLowerCase().trim();
    const matchesSearch =
      !q ||
      user.name.toLowerCase().includes(q) ||
      user.bio.toLowerCase().includes(q) ||
      user.nativeLanguage.language.toLowerCase().includes(q) ||
      user.targetLanguage.language.toLowerCase().includes(q);

    const matchesInterest =
      selectedInterest === 'All' ||
      user.interests.some((i: string) => i.toLowerCase() === selectedInterest.toLowerCase());

    const matchesLanguage =
      selectedLanguage === 'All' ||
      user.nativeLanguage.language.toLowerCase() === selectedLanguage.toLowerCase() ||
      user.targetLanguage.language.toLowerCase() === selectedLanguage.toLowerCase();

    const matchesGender =
      selectedGender === 'All' ||
      (user.gender && user.gender.toLowerCase() === selectedGender.toLowerCase());

    return matchesSearch && matchesInterest && matchesLanguage && matchesGender;
  });

  // Filter Following list
  const filteredFollowing = followingList.filter(item => {
    const name = item.targetDisplayName || 'User';
    const native = item.targetNativeLanguage || '';
    const learning = (item.targetLearningLanguages || []).join(' ');
    const q = searchQuery.toLowerCase().trim();
    const matchesSearch =
      !q ||
      name.toLowerCase().includes(q) ||
      native.toLowerCase().includes(q) ||
      learning.toLowerCase().includes(q);

    const matchesLanguage =
      selectedLanguage === 'All' ||
      native.toLowerCase() === selectedLanguage.toLowerCase() ||
      (item.targetLearningLanguages || []).some(
        (l: string) => l.toLowerCase() === selectedLanguage.toLowerCase()
      );

    return matchesSearch && matchesLanguage;
  });

  // Filter Followers list
  const filteredFollowers = followersList.filter(item => {
    const name = item.followerDisplayName || 'User';
    const native = item.followerNativeLanguage || '';
    const learning = (item.followerLearningLanguages || []).join(' ');
    const q = searchQuery.toLowerCase().trim();
    const matchesSearch =
      !q ||
      name.toLowerCase().includes(q) ||
      native.toLowerCase().includes(q) ||
      learning.toLowerCase().includes(q);

    const matchesLanguage =
      selectedLanguage === 'All' ||
      native.toLowerCase() === selectedLanguage.toLowerCase() ||
      (item.followerLearningLanguages || []).some(
        (l: string) => l.toLowerCase() === selectedLanguage.toLowerCase()
      );

    return matchesSearch && matchesLanguage;
  });

  // Live rooms with followed members (surfaced compactly inside Connections)
  const followingLiveRooms = activeVoiceRooms.filter(room => {
    const hostFollowed = followingList.some(f => f.targetUid === room.hostUserId);
    const participantFollowed =
      room.participantsMeta &&
      Object.keys(room.participantsMeta).some(
        uid => uid !== currentUser?.uid && followingList.some(f => f.targetUid === uid)
      );
    return hostFollowed || participantFollowed;
  });

  // Filter communities (Clubs)
  const filteredCommunities = communities.filter((comm: Community) => {
    const q = searchQuery.toLowerCase().trim();
    const matchesSearch =
      !q ||
      comm.name.toLowerCase().includes(q) ||
      comm.description.toLowerCase().includes(q) ||
      comm.language.toLowerCase().includes(q);

    const matchesLanguage =
      selectedLanguage === 'All' ||
      comm.language.toLowerCase() === selectedLanguage.toLowerCase() ||
      comm.language === 'Multilingual';

    return matchesSearch && matchesLanguage;
  });

  const activeFilterCount =
    (selectedLanguage !== 'All' ? 1 : 0) +
    (activeTab === 'people' && selectedInterest !== 'All' ? 1 : 0) +
    (activeTab === 'people' && selectedGender !== 'All' ? 1 : 0);

  const handleOpenMessage = async (target: {
    uid: string;
    name: string;
    avatar: string;
    language: string;
    flag: string;
  }) => {
    const { checkMessagingPermission } = await import('../../lib/messagingService');
    const perm = await checkMessagingPermission(target.uid);
    if (!perm.allowed) {
      if (perm.canSendInvitation !== false && !perm.isBlocked) {
        setSelectedProfileUid(target.uid);
      }
      showActionNotice(
        perm.reason ||
          'Messaging is restricted. Follow or send a conversation invitation from their profile.'
      );
      return;
    }
    onStartChatWithUser(target);
  };

  return (
    <div className="flex-1 flex flex-col h-full min-h-0 overflow-y-auto scroll-touch bg-[#F8FAFC] dark:bg-[#100D2B] px-3.5 py-4 sm:p-6 lg:p-8 relative">
      {actionNotice && (
        <div className="fixed top-4 right-4 left-4 sm:left-auto z-[70] sm:max-w-sm bg-[#25213D] dark:bg-[#1E1850] text-white border border-amber-500/40 px-4 py-3 rounded-2xl shadow-2xl flex items-start gap-2.5 text-xs animate-in fade-in slide-in-from-top-2">
          <Lock className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
          <span className="flex-1 leading-relaxed">{actionNotice}</span>
          <button
            type="button"
            onClick={() => setActionNotice(null)}
            className="text-slate-400 hover:text-white cursor-pointer p-2 -my-1 -mr-1.5 min-w-[44px] min-h-[44px] flex items-center justify-center"
            aria-label="Dismiss notification"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      <div className="max-w-5xl mx-auto w-full space-y-4 sm:space-y-5">
        {/* Desktop Header */}
        <div className="hidden md:flex items-baseline justify-between gap-2 pb-2 border-b border-slate-200 dark:border-[#2B2363]">
          <div>
            <h1 className="text-xl font-bold text-[#25213D] dark:text-white tracking-tight">
              Discover
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Find language partners, practice clubs, and weekly standings
            </p>
          </div>
        </div>

        {/* Clean 4-Tab Segmented Navigation */}
        <div className="flex items-center overflow-x-auto no-scrollbar sm:grid sm:grid-cols-4 p-1 bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] rounded-2xl gap-1">
          {[
            { id: 'people' as DiscoverTab, label: 'Partners', icon: Users },
            { id: 'communities' as DiscoverTab, label: 'Clubs', icon: Globe2 },
            { id: 'connections' as DiscoverTab, label: 'Connections', icon: UserCheck },
            { id: 'competition' as DiscoverTab, label: 'Leaderboard', icon: Trophy },
          ].map(tab => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center justify-center gap-1.5 px-3.5 sm:px-2 py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer min-h-[44px] whitespace-nowrap shrink-0 sm:shrink ${
                  isActive
                    ? 'bg-[#7655F6] text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-[#25213D] dark:hover:text-white'
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0 hidden sm:inline" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Single Search Bar + Filter Button (hidden on Leaderboard) */}
        {activeTab !== 'competition' && (
          <div className="flex items-center gap-2">
            <div className="relative flex-1">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder={
                  activeTab === 'communities'
                    ? 'Search clubs or languages...'
                    : 'Search partners by name or language...'
                }
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full min-h-[44px] pl-10 pr-4 py-2 text-sm sm:text-xs rounded-xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] focus:border-[#7655F6] focus:outline-none text-[#25213D] dark:text-white"
              />
            </div>

            <Button
              type="button"
              variant={activeFilterCount > 0 ? 'primary' : 'outline'}
              size="md"
              leftIcon={<SlidersHorizontal className="w-4 h-4" />}
              onClick={() => setIsFilterModalOpen(true)}
              className="min-h-[44px] shrink-0"
              aria-label="Filter results"
            >
              <span>Filter</span>
              {activeFilterCount > 0 && (
                <span className="ml-1 px-1.5 py-0.5 rounded-full bg-white/20 text-[10px] font-bold">
                  {activeFilterCount}
                </span>
              )}
            </Button>
          </div>
        )}

        {/* Tab 1: Language Partners */}
        {activeTab === 'people' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4">
            {loadingRealUsers && filteredUsers.length === 0 ? (
              <div className="col-span-full py-12 text-center text-xs text-slate-400">
                Loading language partners...
              </div>
            ) : filteredUsers.length === 0 ? (
              <div className="col-span-full py-12 text-center bg-white dark:bg-[#18143F] rounded-2xl border border-slate-200 dark:border-[#2B2363] p-6 space-y-2">
                <p className="text-sm font-semibold text-[#25213D] dark:text-white">
                  No partners match your filters
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Try clearing your search or language filter to see more members.
                </p>
              </div>
            ) : (
              filteredUsers.map(user => (
                <div
                  key={user.uid || user.id}
                  className="flex flex-col justify-between p-4 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] space-y-3"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-start justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => setSelectedProfileUid(user.uid)}
                        className="flex items-center gap-3 min-w-0 text-left cursor-pointer"
                      >
                        <Avatar
                          src={user.avatar}
                          name={user.name}
                          size="md"
                          flag={user.nativeLanguage.flag}
                          isOnline={
                            user.isRealUser
                              ? Boolean(liveUsersMap[user.uid]?.isOnline)
                              : false
                          }
                        />
                        <div className="min-w-0">
                          <h3 className="text-sm font-bold text-[#25213D] dark:text-white truncate">
                            {user.name}
                          </h3>
                          <span className="text-xs text-slate-500 dark:text-slate-400 truncate block">
                            @{user.username}
                          </span>
                        </div>
                      </button>
                    </div>

                    <div className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      <span>Native: </span>
                      <strong className="font-semibold text-[#25213D] dark:text-white">
                        {user.nativeLanguage.language}
                      </strong>
                      <span className="mx-1.5 text-slate-400">·</span>
                      <span>Learning: </span>
                      <strong className="font-semibold text-[#7655F6] dark:text-[#a085ff]">
                        {user.targetLanguage.language} ({user.targetLanguage.level})
                      </strong>
                    </div>

                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-2">
                      {user.bio}
                    </p>

                    {user.interests?.length > 0 && (
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                        {user.interests.slice(0, 4).join(' · ')}
                      </p>
                    )}
                  </div>

                  <div className="pt-2.5 border-t border-slate-100 dark:border-[#2B2363] flex items-center justify-between gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      leftIcon={<Eye className="w-4 h-4" />}
                      onClick={() => setSelectedProfileUid(user.uid)}
                      className="min-h-[44px]"
                    >
                      View Profile
                    </Button>

                    <Button
                      variant="primary"
                      size="sm"
                      leftIcon={<MessageSquare className="w-4 h-4" />}
                      className="min-h-[44px]"
                      onClick={() =>
                        handleOpenMessage({
                          uid: user.uid,
                          name: user.name,
                          avatar: user.avatar,
                          language: user.nativeLanguage.language,
                          flag: user.nativeLanguage.flag,
                        })
                      }
                    >
                      Message
                    </Button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* Tab 2: Clubs */}
        {activeTab === 'communities' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4">
            {filteredCommunities.length === 0 ? (
              <div className="col-span-full py-12 text-center bg-white dark:bg-[#18143F] rounded-2xl border border-slate-200 dark:border-[#2B2363] p-6 text-xs text-slate-500 dark:text-slate-400">
                No language clubs match your filter.
              </div>
            ) : (
              filteredCommunities.map(comm => (
                <div
                  key={comm.id}
                  className="flex flex-col justify-between p-4 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] space-y-3"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center gap-3">
                      <Avatar
                        src={comm.avatar}
                        name={comm.name}
                        size="md"
                        flag={comm.languageFlag}
                      />
                      <div className="min-w-0">
                        <h3 className="text-sm font-bold text-[#25213D] dark:text-white truncate">
                          {comm.name}
                        </h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {comm.language} · {comm.membersCount} members
                        </p>
                      </div>
                    </div>

                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-2">
                      {comm.description}
                    </p>
                  </div>

                  <div className="pt-2.5 border-t border-slate-100 dark:border-[#2B2363] flex items-center justify-between gap-2">
                    <span className="text-xs text-[#24C58A] font-medium flex items-center gap-1.5">
                      <Radio className="w-3.5 h-3.5" />
                      <span>{comm.activeRoomsCount} active rooms</span>
                    </span>

                    <Button
                      variant={comm.isJoined ? 'outline' : 'primary'}
                      size="sm"
                      leftIcon={
                        comm.isJoined ? (
                          <Check className="w-4 h-4 text-[#24C58A]" />
                        ) : (
                          <Plus className="w-4 h-4" />
                        )
                      }
                      onClick={() => onToggleJoinCommunity(comm.id)}
                      className="min-h-[44px]"
                    >
                      {comm.isJoined ? 'Joined' : 'Join Club'}
                    </Button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* Tab 3: Connections (Following / Followers + Live Friends) */}
        {activeTab === 'connections' && (
          <div className="space-y-4">
            {/* Live Friends Strip if anyone followed is live */}
            {followingLiveRooms.length > 0 && (
              <div className="p-3.5 rounded-2xl bg-white dark:bg-[#18143F] border border-[#24C58A]/40 space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-bold text-[#25213D] dark:text-white">
                  <Radio className="w-4 h-4 text-[#24C58A]" />
                  <span>Friends Live in Voice Rooms ({followingLiveRooms.length})</span>
                </div>
                <div className="space-y-2">
                  {followingLiveRooms.map(room => {
                    const uiRoom = convertFirestoreRoomToUIRoom(room);
                    return (
                      <div
                        key={room.id}
                        className="flex items-center justify-between gap-3 p-2.5 rounded-xl bg-slate-50 dark:bg-[#130F35]"
                      >
                        <div className="min-w-0">
                          <div className="text-xs font-bold text-[#25213D] dark:text-white truncate">
                            {uiRoom.languageFlag} {room.title}
                          </div>
                          <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                            Host: {resolveLiveDisplayName(liveUsersMap, room.hostUserId, room.hostName || 'Host')}
                          </div>
                        </div>
                        <Button
                          variant="primary"
                          size="sm"
                          onClick={() => onJoinRoom?.(room.id)}
                          className="min-h-[44px] shrink-0"
                        >
                          Join
                        </Button>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Following / Followers Sub-Switch */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setConnectionsSubTab('following')}
                className={`flex-1 sm:flex-none px-4 py-2.5 rounded-xl text-xs font-semibold min-h-[44px] cursor-pointer transition-colors ${
                  connectionsSubTab === 'following'
                    ? 'bg-[#25213D] dark:bg-[#7655F6] text-white'
                    : 'bg-white dark:bg-[#18143F] text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-[#2B2363]'
                }`}
              >
                Following ({followingList.length})
              </button>
              <button
                type="button"
                onClick={() => setConnectionsSubTab('followers')}
                className={`flex-1 sm:flex-none px-4 py-2.5 rounded-xl text-xs font-semibold min-h-[44px] cursor-pointer transition-colors ${
                  connectionsSubTab === 'followers'
                    ? 'bg-[#25213D] dark:bg-[#7655F6] text-white'
                    : 'bg-white dark:bg-[#18143F] text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-[#2B2363]'
                }`}
              >
                Followers ({followersList.length})
              </button>
            </div>

            {connectionsSubTab === 'following' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4">
                {loadingSocialLists ? (
                  <div className="col-span-full py-12 text-center text-xs text-slate-400">
                    Loading following list...
                  </div>
                ) : filteredFollowing.length === 0 ? (
                  <div className="col-span-full py-12 text-center bg-white dark:bg-[#18143F] rounded-2xl border border-slate-200 dark:border-[#2B2363] p-6 space-y-2">
                    <UserCheck className="w-8 h-8 mx-auto text-slate-300 dark:text-slate-600" />
                    <p className="text-sm font-semibold text-[#25213D] dark:text-white">
                      No followed partners yet
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Follow partners from Discover or Voice Rooms to keep in touch.
                    </p>
                  </div>
                ) : (
                  filteredFollowing.map(item => {
                    const rawCode = item.targetCountryCode || 'PK';
                    const cCode = normalizeCountryCode(rawCode) || 'PK';
                    const cFlag =
                      item.targetCountryFlag ||
                      getCountryFlag(cCode) ||
                      (cCode === 'PK' ? '🇵🇰' : '🌐');
                    const isSubmitting = actionSubmittingUid === item.targetUid;
                    const liveTargetName = resolveLiveDisplayName(
                      liveUsersMap,
                      item.targetUid,
                      item.targetDisplayName || 'Member'
                    );
                    const liveTargetAvatar = resolveLiveAvatarUrl(
                      liveUsersMap,
                      item.targetUid,
                      item.targetPhotoURL
                    );

                    return (
                      <div
                        key={item.targetUid}
                        className="flex flex-col justify-between p-4 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] space-y-3"
                      >
                        <div className="flex items-center gap-3">
                          <Avatar
                            src={liveTargetAvatar}
                            name={liveTargetName}
                            size="md"
                            flag={cFlag}
                            isOnline={Boolean(liveUsersMap[item.targetUid]?.isOnline)}
                          />
                          <div className="min-w-0 flex-1">
                            <h3 className="text-sm font-bold text-[#25213D] dark:text-white truncate">
                              {liveTargetName}
                            </h3>
                            <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                              Native: {item.targetNativeLanguage || 'English'} · Learning:{' '}
                              {(item.targetLearningLanguages || ['Spanish']).join(', ')}
                            </p>
                          </div>
                        </div>

                        <div className="pt-2.5 border-t border-slate-100 dark:border-[#2B2363] flex items-center justify-between gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            disabled={isSubmitting}
                            leftIcon={<UserMinus className="w-4 h-4 text-rose-500" />}
                            onClick={() => handleUnfollowTarget(item.targetUid)}
                            className="min-h-[44px]"
                          >
                            {isSubmitting ? 'Removing...' : 'Unfollow'}
                          </Button>

                          <Button
                            variant="primary"
                            size="sm"
                            leftIcon={<MessageSquare className="w-4 h-4" />}
                            className="min-h-[44px]"
                            onClick={() =>
                              handleOpenMessage({
                                uid: item.targetUid,
                                name: liveTargetName,
                                avatar: liveTargetAvatar,
                                language: item.targetNativeLanguage || 'English',
                                flag: cFlag,
                              })
                            }
                          >
                            Message
                          </Button>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4">
                {loadingSocialLists ? (
                  <div className="col-span-full py-12 text-center text-xs text-slate-400">
                    Loading followers list...
                  </div>
                ) : filteredFollowers.length === 0 ? (
                  <div className="col-span-full py-12 text-center bg-white dark:bg-[#18143F] rounded-2xl border border-slate-200 dark:border-[#2B2363] p-6 space-y-2">
                    <UserPlus className="w-8 h-8 mx-auto text-slate-300 dark:text-slate-600" />
                    <p className="text-sm font-semibold text-[#25213D] dark:text-white">
                      No followers yet
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Join live voice rooms and discussions to meet partners.
                    </p>
                  </div>
                ) : (
                  filteredFollowers.map(item => {
                    const rawCode = item.followerCountryCode || 'PK';
                    const cCode = normalizeCountryCode(rawCode) || 'PK';
                    const cFlag =
                      item.followerCountryFlag ||
                      getCountryFlag(cCode) ||
                      (cCode === 'PK' ? '🇵🇰' : '🌐');
                    const isFollowingBack = followingList.some(
                      f => f.targetUid === item.followerUid
                    );
                    const isSubmitting = actionSubmittingUid === item.followerUid;
                    const liveFollowerName = resolveLiveDisplayName(
                      liveUsersMap,
                      item.followerUid,
                      item.followerDisplayName || 'Member'
                    );
                    const liveFollowerAvatar = resolveLiveAvatarUrl(
                      liveUsersMap,
                      item.followerUid,
                      item.followerPhotoURL
                    );

                    return (
                      <div
                        key={item.followerUid}
                        className="flex flex-col justify-between p-4 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] space-y-3"
                      >
                        <div className="flex items-center gap-3">
                          <Avatar
                            src={liveFollowerAvatar}
                            name={liveFollowerName}
                            size="md"
                            flag={cFlag}
                            isOnline={Boolean(liveUsersMap[item.followerUid]?.isOnline)}
                          />
                          <div className="min-w-0 flex-1">
                            <h3 className="text-sm font-bold text-[#25213D] dark:text-white truncate">
                              {liveFollowerName}
                            </h3>
                            <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                              Native: {item.followerNativeLanguage || 'English'} · Learning:{' '}
                              {(item.followerLearningLanguages || ['Spanish']).join(', ')}
                            </p>
                          </div>
                        </div>

                        <div className="pt-2.5 border-t border-slate-100 dark:border-[#2B2363] flex items-center justify-between gap-2">
                          {isFollowingBack ? (
                            <Button
                              variant="outline"
                              size="sm"
                              disabled={isSubmitting}
                              leftIcon={<UserCheck className="w-4 h-4 text-[#24C58A]" />}
                              onClick={() => handleUnfollowTarget(item.followerUid)}
                              className="min-h-[44px]"
                            >
                              Following
                            </Button>
                          ) : (
                            <Button
                              variant="primary"
                              size="sm"
                              disabled={isSubmitting}
                              leftIcon={<UserPlus className="w-4 h-4" />}
                              onClick={() =>
                                handleFollowTarget(
                                  item.followerUid,
                                  liveFollowerName,
                                  liveFollowerAvatar
                                )
                              }
                              className="min-h-[44px]"
                            >
                              {isSubmitting ? 'Saving...' : 'Follow Back'}
                            </Button>
                          )}

                          <Button
                            variant="outline"
                            size="sm"
                            leftIcon={<MessageSquare className="w-4 h-4" />}
                            className="min-h-[44px]"
                            onClick={() =>
                              handleOpenMessage({
                                uid: item.followerUid,
                                name: liveFollowerName,
                                avatar: liveFollowerAvatar,
                                language: item.followerNativeLanguage || 'English',
                                flag: cFlag,
                              })
                            }
                          >
                            Message
                          </Button>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            )}
          </div>
        )}

        {/* Tab 4: Weekly Leaderboard */}
        {activeTab === 'competition' && (
          <div className="space-y-4">
            <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-sm sm:text-base font-bold text-[#25213D] dark:text-white flex items-center gap-2">
                  <Trophy className="w-4 h-4 text-amber-500" />
                  <span>Weekly Practice Leaderboard</span>
                </h2>
                <span className="text-xs font-semibold text-[#7655F6] dark:text-[#a085ff]">
                  Weekly Reset
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Points are earned from voice room speaking minutes, vocabulary reviews, and daily lessons.
              </p>
            </div>

            <div className="bg-white dark:bg-[#18143F] rounded-2xl border border-slate-200 dark:border-[#2B2363] overflow-hidden">
              <div className="px-4 py-3 border-b border-slate-100 dark:border-[#2B2363] text-[11px] font-bold text-slate-400 uppercase tracking-wider grid grid-cols-12 gap-2">
                <span className="col-span-2 sm:col-span-1">Rank</span>
                <span className="col-span-7 sm:col-span-5">Learner</span>
                <span className="hidden sm:block sm:col-span-3">Activity</span>
                <span className="col-span-3 text-right">Score</span>
              </div>

              <div className="divide-y divide-slate-100 dark:divide-[#2B2363]">
                {loadingLeaderboard ? (
                  <div className="p-8 text-center text-xs text-slate-400">
                    Loading leaderboard...
                  </div>
                ) : leaderboard.length === 0 ? (
                  <div className="p-8 text-center text-xs text-slate-500 dark:text-slate-400">
                    No scores recorded yet this week. Speak in voice rooms or review vocabulary to appear here.
                  </div>
                ) : (
                  leaderboard.map(item => {
                    const liveItemName = resolveLiveDisplayName(
                      liveUsersMap,
                      item.uid,
                      item.displayName
                    );
                    const liveItemAvatar = resolveLiveAvatarUrl(
                      liveUsersMap,
                      item.uid,
                      item.photoURL
                    );
                    return (
                      <div
                        key={item.uid}
                        className="px-4 py-3 grid grid-cols-12 gap-2 items-center text-xs"
                      >
                        <div className="col-span-2 sm:col-span-1 font-bold text-sm">
                          {item.rank === 1
                            ? '🥇'
                            : item.rank === 2
                            ? '🥈'
                            : item.rank === 3
                            ? '🥉'
                            : `#${item.rank}`}
                        </div>
                        <div className="col-span-7 sm:col-span-5 flex items-center gap-2.5 min-w-0">
                          <Avatar src={liveItemAvatar} name={liveItemName} size="xs" />
                          <div className="min-w-0">
                            <div className="font-bold text-[#25213D] dark:text-white truncate flex items-center gap-1">
                              <span className="truncate">{liveItemName}</span>
                              <span className="shrink-0">{item.countryFlag}</span>
                            </div>
                            <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                              {item.learningLanguages?.join(', ')}
                            </div>
                          </div>
                        </div>
                        <div className="hidden sm:block sm:col-span-3 text-slate-500 dark:text-slate-400 text-[11px]">
                          {item.weeklySpeakingMinutes}m spoken · {item.weeklyVocabCount} words
                        </div>
                        <div className="col-span-3 text-right font-bold text-[#7655F6] dark:text-[#a085ff] text-sm tabular-nums">
                          {item.score} pts
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Filter Bottom-Sheet Modal */}
      <Modal
        isOpen={isFilterModalOpen}
        onClose={() => setIsFilterModalOpen(false)}
        title="Filter Discover"
      >
        <div className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block">
              Language
            </label>
            <select
              value={selectedLanguage}
              onChange={e => setSelectedLanguage(e.target.value)}
              className="w-full min-h-[44px] text-sm px-3.5 py-2.5 rounded-xl bg-slate-100 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] text-[#25213D] dark:text-white focus:outline-none focus:border-[#7655F6]"
            >
              {languageFilterOptions.map(lang => (
                <option key={lang} value={lang}>
                  {lang === 'All' ? 'All Languages' : lang}
                </option>
              ))}
            </select>
          </div>

          {activeTab === 'people' && (
            <>
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block">
                  Interest
                </label>
                <select
                  value={selectedInterest}
                  onChange={e => setSelectedInterest(e.target.value)}
                  className="w-full min-h-[44px] text-sm px-3.5 py-2.5 rounded-xl bg-slate-100 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] text-[#25213D] dark:text-white focus:outline-none focus:border-[#7655F6]"
                >
                  {interestFilters.map(i => (
                    <option key={i} value={i}>
                      {i === 'All' ? 'All Interests' : i}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block">
                  Gender
                </label>
                <select
                  value={selectedGender}
                  onChange={e => setSelectedGender(e.target.value)}
                  className="w-full min-h-[44px] text-sm px-3.5 py-2.5 rounded-xl bg-slate-100 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] text-[#25213D] dark:text-white focus:outline-none focus:border-[#7655F6]"
                >
                  <option value="All">All Genders</option>
                  <option value="female">Female</option>
                  <option value="male">Male</option>
                  <option value="transgender">Transgender</option>
                  <option value="non_binary">Non-Binary</option>
                  <option value="prefer_not_to_say">Prefer Not to Say</option>
                </select>
              </div>
            </>
          )}

          <div className="pt-2 border-t border-slate-200 dark:border-[#2B2363] flex items-center justify-between gap-2">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="min-h-[44px]"
              onClick={() => {
                setSelectedLanguage('All');
                setSelectedInterest('All');
                setSelectedGender('All');
              }}
            >
              Reset All
            </Button>
            <Button
              type="button"
              variant="primary"
              size="sm"
              className="min-h-[44px] px-5"
              onClick={() => setIsFilterModalOpen(false)}
            >
              Apply Filters
            </Button>
          </div>
        </div>
      </Modal>

      {/* Participant Profile Modal */}
      {selectedProfileUid && currentUser && (() => {
        const matchedPartner = allPartners.find(p => p.uid === selectedProfileUid);
        const fallbackProfile = matchedPartner
          ? {
              uid: matchedPartner.uid,
              displayName: matchedPartner.name,
              name: matchedPartner.name,
              username: matchedPartner.username,
              photoURL: matchedPartner.avatar,
              avatar: matchedPartner.avatar,
              bio: matchedPartner.bio,
              countryCode: matchedPartner.countryCode,
              countryFlag: matchedPartner.countryFlag || matchedPartner.nativeLanguage?.flag,
              nativeLanguages: matchedPartner.nativeLanguage?.language
                ? [matchedPartner.nativeLanguage.language]
                : ['English'],
              learningLanguages: matchedPartner.targetLanguage?.language
                ? [matchedPartner.targetLanguage.language]
                : ['Spanish'],
              proficiencyLevels: matchedPartner.targetLanguage?.language
                ? { [matchedPartner.targetLanguage.language]: matchedPartner.targetLanguage.level as any }
                : {},
              interests: matchedPartner.interests,
              showOnlineStatus: matchedPartner.showOnlineStatus,
              profileVisibility: matchedPartner.profileVisibility as any,
              messagePrivacy: matchedPartner.messagePrivacy as any,
            }
          : undefined;

        return (
          <ParticipantProfileModal
            isOpen={!!selectedProfileUid}
            participantUid={selectedProfileUid}
            currentUserId={currentUser.uid}
            currentUserProfile={currentUser}
            fallbackProfile={fallbackProfile}
            onClose={() => setSelectedProfileUid(null)}
            onOpenDirectMessage={targetUser => {
              setSelectedProfileUid(null);
              const cCode = normalizeCountryCode(targetUser.countryCode || 'PK') || 'PK';
              const cFlag = targetUser.countryFlag || getCountryFlag(cCode) || '🇵🇰';
              onStartChatWithUser({
                uid: targetUser.uid,
                name: targetUser.displayName || 'Member',
                avatar: targetUser.photoURL || targetUser.avatar || '',
                language: targetUser.nativeLanguages?.[0] || 'English',
                flag: cFlag,
              });
            }}
          />
        );
      })()}
    </div>
  );
};
