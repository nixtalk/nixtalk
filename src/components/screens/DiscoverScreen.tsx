import React, { useState, useEffect, useMemo, useCallback } from 'react';
import {
  Search,
  Users,
  Radio,
  Compass,
  SlidersHorizontal,
  X,
  ArrowLeft,
  ArrowRight,
  Lock,
  Globe2,
  UserCheck,
  AlertCircle,
  RefreshCw,
  Plus,
  Calendar,
} from 'lucide-react';
import { ProficiencyLevel, UserProfile } from '../../types';
import { LANGUAGES } from '../../data/languages';
import { COUNTRIES } from '../../data/countries';
import {
  CANONICAL_CATEGORIES,
  CanonicalCategory,
  isExcludedLegacyCategory,
  matchesCategoryFilter,
} from '../../data/categories';
import { Button } from '../common/Button';
import { Modal } from '../common/Modal';
import { SmartSelect } from '../common/SmartSelect';
import { ParticipantProfileModal } from '../common/ParticipantProfileModal';
import {
  fetchDiscoverPeople,
  fetchDiscoverRooms,
  fetchDiscoverNetwork,
  fetchDiscoverCategoryDetail,
  fetchDiscoverSearch,
  DiscoverPersonCard,
  DiscoverCategoryDetailResponse,
  DiscoverSearchResponse,
} from '../../lib/discoverService';
import {
  followUser,
  unfollowUser,
  subscribeFollowingList,
} from '../../lib/followService';
import {
  subscribeToActiveVoiceRooms,
  isRoomVisibleInPublicDiscovery,
  toggleRoomInterest,
  startScheduledRoom,
  rescheduleScheduledRoom,
  cancelScheduledRoom,
} from '../../lib/voiceRoomService';
import {
  useUsersLiveMap,
  resolveLiveAvatarUrl,
  resolveLiveDisplayName,
} from '../../hooks/useUserPresence';
import { PeopleCard } from '../discover/PeopleCard';
import { CategoryGrid, CategoryIcon } from '../discover/CategoryGrid';
import { RoomPreviewCard } from '../discover/RoomPreviewCard';
import { RoomDetailsModal } from '../discover/RoomDetailsModal';
import { MyNetworkPanel } from '../discover/MyNetworkPanel';

interface DiscoverScreenProps {
  currentUser?: UserProfile;
  users?: any[];
  onStartChatWithUser: (user: {
    uid?: string;
    name: string;
    avatar: string;
    language: string;
    flag: string;
    email?: string;
  }) => void;
  onJoinRoom?: (roomId: string) => void;
  onBrowseRoomsByCategory?: (categoryName?: string) => void;
  onCreateRoomFromDiscover?: () => void;
}

type DiscoverTab = 'overview' | 'people' | 'rooms' | 'network';
type PeopleSegment = 'for_you' | 'following' | 'languages' | 'interests' | 'online' | 'new';
type RoomsSection = 'live' | 'upcoming' | 'followed_hosts' | 'categories';
type NetworkSubTab = 'following' | 'followers' | 'mutuals';
type NetworkSortOption = 'online_first' | 'recently_active' | 'name_asc';

const PROFICIENCY_FILTER_OPTIONS: Array<'All' | ProficiencyLevel> = [
  'All',
  'A1',
  'A2',
  'B1',
  'B2',
  'C1',
  'C2',
  'Native',
];

export const DiscoverScreen: React.FC<DiscoverScreenProps> = ({
  currentUser,
  users: demoFallbackUsers = [],
  onStartChatWithUser,
  onJoinRoom,
  onBrowseRoomsByCategory,
  onCreateRoomFromDiscover,
}) => {
  const isAuthenticatedUser = Boolean(
    currentUser?.uid && currentUser.uid !== 'user_current'
  );

  const [activeTab, setActiveTab] = useState<DiscoverTab>('overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');

  // Overview navigation state (Unified Search / Category Directory / Category Detail)
  const [showAllCategoriesDirectory, setShowAllCategoriesDirectory] = useState(false);
  const [selectedDetailCategory, setSelectedDetailCategory] = useState<CanonicalCategory | null>(null);
  const [categoryDetailData, setCategoryDetailData] = useState<DiscoverCategoryDetailResponse | null>(null);
  const [loadingCategoryDetail, setLoadingCategoryDetail] = useState(false);
  const [categoryDetailError, setCategoryDetailError] = useState<string | null>(null);

  const [overviewSearchResults, setOverviewSearchResults] = useState<DiscoverSearchResponse | null>(null);
  const [loadingOverviewSearch, setLoadingOverviewSearch] = useState(false);
  const [overviewSearchError, setOverviewSearchError] = useState<string | null>(null);

  // People state & expanded filters
  const [peopleSegment, setPeopleSegment] = useState<PeopleSegment>('for_you');
  const [selectedNativeLanguage, setSelectedNativeLanguage] = useState<string>('All');
  const [selectedLearningLanguage, setSelectedLearningLanguage] = useState<string>('All');
  const [selectedProficiencyLevel, setSelectedProficiencyLevel] = useState<string>('All');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedCountry, setSelectedCountry] = useState<string>('All');
  const [selectedGender, setSelectedGender] = useState<string>('All');
  const [onlineOnlyFilter, setOnlineOnlyFilter] = useState<boolean>(false);
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);

  const [overviewPartners, setOverviewPartners] = useState<DiscoverPersonCard[]>([]);
  const [loadingOverviewPartners, setLoadingOverviewPartners] = useState(false);
  const [overviewPartnersError, setOverviewPartnersError] = useState<string | null>(null);

  const [peopleItems, setPeopleItems] = useState<DiscoverPersonCard[]>([]);
  const [peopleCursor, setPeopleCursor] = useState<string | null>(null);
  const [peopleTotal, setPeopleTotal] = useState<number>(0);
  const [loadingPeople, setLoadingPeople] = useState(false);
  const [loadingMorePeople, setLoadingMorePeople] = useState(false);
  const [peopleError, setPeopleError] = useState<string | null>(null);

  // Category Detail inline search & filters
  const [categoryDetailQuery, setCategoryDetailQuery] = useState('');
  const [categoryDetailLanguage, setCategoryDetailLanguage] = useState('All');
  const [categoryDetailView, setCategoryDetailView] = useState<'all' | 'live' | 'upcoming'>('all');

  // Rooms state (genuine public counts + live/scheduled lists + advanced filters)
  const [discoverActiveRooms, setDiscoverActiveRooms] = useState<any[]>([]);
  const [discoverScheduledRooms, setDiscoverScheduledRooms] = useState<any[]>([]);
  const [publicCategoryCounts, setPublicCategoryCounts] = useState<Record<string, number>>({});
  const [publicScheduledCounts, setPublicScheduledCounts] = useState<Record<string, number>>({});
  const [interestedPeopleCounts, setInterestedPeopleCounts] = useState<Record<string, number>>({});
  const [loadingRooms, setLoadingRooms] = useState(false);
  const [roomsError, setRoomsError] = useState<string | null>(null);
  const [roomsSection, setRoomsSection] = useState<RoomsSection>('live');
  const [roomLanguageFilter, setRoomLanguageFilter] = useState<string>('All');
  const [roomCategoryFilter, setRoomCategoryFilter] = useState<string>('All');
  const [roomLevelFilter, setRoomLevelFilter] = useState<string>('All');
  const [roomHostFilter, setRoomHostFilter] = useState<string>('');
  const [roomVisibilityFilter, setRoomVisibilityFilter] = useState<'All' | 'public' | 'followers_only'>('All');

  // Network state
  const [networkSubTab, setNetworkSubTab] = useState<NetworkSubTab>('following');
  const [networkQuery, setNetworkQuery] = useState('');
  const [debouncedNetworkQuery, setDebouncedNetworkQuery] = useState('');
  const [networkOnlineOnly, setNetworkOnlineOnly] = useState(false);
  const [networkRecentlyActiveOnly, setNetworkRecentlyActiveOnly] = useState(false);
  const [networkSort, setNetworkSort] = useState<NetworkSortOption>('online_first');
  const [networkItems, setNetworkItems] = useState<DiscoverPersonCard[]>([]);
  const [networkCounts, setNetworkCounts] = useState<{
    following: number;
    followers: number;
    mutuals: number;
  }>({ following: 0, followers: 0, mutuals: 0 });
  const [networkCursor, setNetworkCursor] = useState<string | null>(null);
  const [loadingNetwork, setLoadingNetwork] = useState(false);
  const [networkError, setNetworkError] = useState<string | null>(null);

  // Live following UIDs + realtime rooms + modals
  const [followingUidSet, setFollowingUidSet] = useState<Set<string>>(() => new Set());
  const [realtimePublicRooms, setRealtimePublicRooms] = useState<any[]>([]);
  const [selectedProfileUid, setSelectedProfileUid] = useState<string | null>(null);
  const [selectedRoomDetails, setSelectedRoomDetails] = useState<any | null>(null);
  const [reminderSubmittingRoomId, setReminderSubmittingRoomId] = useState<string | null>(null);
  const [remindedOverrideMap, setRemindedOverrideMap] = useState<Record<string, boolean>>({});
  const [actionSubmittingUid, setActionSubmittingUid] = useState<string | null>(null);
  const [actionNotice, setActionNotice] = useState<string | null>(null);

  const showActionNotice = useCallback((message: string) => {
    setActionNotice(message);
    setTimeout(() => {
      setActionNotice(prev => (prev === message ? null : prev));
    }, 4000);
  }, []);

  // Debounce searches
  useEffect(() => {
    const t = setTimeout(() => setDebouncedQuery(searchQuery.trim()), 260);
    return () => clearTimeout(t);
  }, [searchQuery]);

  useEffect(() => {
    const t = setTimeout(() => setDebouncedNetworkQuery(networkQuery.trim()), 220);
    return () => clearTimeout(t);
  }, [networkQuery]);

  // Subscribe to current user's following UIDs & active public voice rooms
  useEffect(() => {
    if (!isAuthenticatedUser || !currentUser?.uid) {
      setFollowingUidSet(new Set());
      setRealtimePublicRooms([]);
      return;
    }
    const unsubFollow = subscribeFollowingList(currentUser.uid, list => {
      setFollowingUidSet(new Set((list || []).map(item => item.targetUid)));
    });
    const unsubRooms = subscribeToActiveVoiceRooms(
      rooms => setRealtimePublicRooms(rooms || []),
      () => {}
    );
    return () => {
      unsubFollow();
      unsubRooms();
    };
  }, [isAuthenticatedUser, currentUser?.uid]);

  // Load Overview Hub partners & network summary counts
  const loadOverviewInitial = useCallback(
    (signal?: AbortSignal) => {
      if (!isAuthenticatedUser) {
        const mappedDemo: DiscoverPersonCard[] = (demoFallbackUsers || []).map((u: any) => ({
          uid: u.id || u.uid,
          displayName: u.displayName || u.name || 'Demo Learner',
          photoURL: u.photoURL || u.avatar || '',
          bio: u.bio || '',
          nativeLanguages: u.nativeLanguages || [u.nativeLanguage?.language || 'English'],
          learningLanguages: u.learningLanguages || [],
          interests: (u.interests || []).filter((i: string) => !isExcludedLegacyCategory(i)),
          countryCode: u.countryCode || '',
          countryFlag: u.countryFlag || u.nativeLanguage?.flag || '🌐',
          isOnline: u.status === 'online',
          showOnlineStatus: true,
          profileVisibility: 'public',
        }));
        setOverviewPartners(mappedDemo.slice(0, 4));
        setPeopleItems(mappedDemo);
        setPeopleTotal(mappedDemo.length);
        setOverviewPartnersError(null);
        return;
      }

      setLoadingOverviewPartners(true);
      setOverviewPartnersError(null);
      fetchDiscoverPeople({ segment: 'for_you', limit: 6 }, signal)
        .then(res => {
          setOverviewPartners(res.items || []);
        })
        .catch(err => {
          if (err?.name !== 'AbortError') {
            setOverviewPartnersError(err?.message || 'Unable to load recommended partners.');
          }
        })
        .finally(() => {
          if (!signal?.aborted) setLoadingOverviewPartners(false);
        });

      fetchDiscoverNetwork({ tab: 'following', limit: 6 }, signal)
        .then(res => {
          setNetworkCounts(res.counts || { following: 0, followers: 0, mutuals: 0 });
        })
        .catch(() => {});
    },
    [isAuthenticatedUser, demoFallbackUsers]
  );

  useEffect(() => {
    const controller = new AbortController();
    loadOverviewInitial(controller.signal);
    return () => controller.abort();
  }, [loadOverviewInitial, currentUser?.uid]);

  // Unified Overview Search effect
  const runOverviewSearch = useCallback(
    (q: string, signal?: AbortSignal) => {
      if (!q) {
        setOverviewSearchResults(null);
        setOverviewSearchError(null);
        setLoadingOverviewSearch(false);
        return;
      }
      if (!isAuthenticatedUser) {
        const lower = q.toLowerCase();
        setOverviewSearchResults({
          q,
          categories: CANONICAL_CATEGORIES.filter(
            c => c.name.toLowerCase().includes(lower) || c.shortName.toLowerCase().includes(lower)
          ),
          people: peopleItems.filter(p =>
            `${p.displayName} ${p.nativeLanguages.join(' ')} ${p.learningLanguages.join(' ')}`.toLowerCase().includes(lower)
          ),
          liveRooms: [],
          scheduledRooms: [],
          networkMatches: [],
        });
        return;
      }
      setLoadingOverviewSearch(true);
      setOverviewSearchError(null);
      fetchDiscoverSearch(q, signal)
        .then(res => setOverviewSearchResults(res))
        .catch(err => {
          if (err?.name !== 'AbortError') {
            setOverviewSearchError(err?.message || 'Search failed. Please try again.');
          }
        })
        .finally(() => {
          if (!signal?.aborted) setLoadingOverviewSearch(false);
        });
    },
    [isAuthenticatedUser, peopleItems]
  );

  useEffect(() => {
    if (activeTab !== 'overview') return;
    const controller = new AbortController();
    runOverviewSearch(debouncedQuery, controller.signal);
    return () => controller.abort();
  }, [activeTab, debouncedQuery, runOverviewSearch]);

  // Category Detail loader
  const loadCategoryDetail = useCallback(
    (cat: CanonicalCategory, signal?: AbortSignal) => {
      setSelectedDetailCategory(cat);
      setShowAllCategoriesDirectory(false);
      setCategoryDetailQuery('');
      setCategoryDetailLanguage('All');
      setCategoryDetailView('all');
      if (!isAuthenticatedUser) {
        const matchedDemo = peopleItems.filter(p => matchesCategoryFilter({ interests: p.interests }, cat.name));
        setCategoryDetailData({
          category: cat,
          interestedPeople: matchedDemo,
          interestedPeopleCount: matchedDemo.length,
          liveRooms: [],
          scheduledRooms: [],
          publicLiveCount: 0,
          publicScheduledCount: 0,
        });
        setCategoryDetailError(null);
        setLoadingCategoryDetail(false);
        return;
      }
      setLoadingCategoryDetail(true);
      setCategoryDetailError(null);
      fetchDiscoverCategoryDetail(cat.id, signal)
        .then(res => setCategoryDetailData(res))
        .catch(err => {
          if (err?.name !== 'AbortError') {
            setCategoryDetailError(err?.message || 'Unable to load topic details.');
          }
        })
        .finally(() => {
          if (!signal?.aborted) setLoadingCategoryDetail(false);
        });
    },
    [isAuthenticatedUser, peopleItems]
  );

  // People directory loader (supports expanded filters + explicit reload)
  const reloadPeople = useCallback(
    (signal?: AbortSignal) => {
      if (!isAuthenticatedUser) return;
      setLoadingPeople(true);
      setPeopleError(null);

      fetchDiscoverPeople(
        {
          segment: peopleSegment,
          q: debouncedQuery || undefined,
          nativeLanguage: selectedNativeLanguage !== 'All' ? selectedNativeLanguage : undefined,
          learningLanguage: selectedLearningLanguage !== 'All' ? selectedLearningLanguage : undefined,
          proficiencyLevel: selectedProficiencyLevel !== 'All' ? selectedProficiencyLevel : undefined,
          category: selectedCategory !== 'All' ? selectedCategory : undefined,
          country: selectedCountry !== 'All' ? selectedCountry : undefined,
          gender: selectedGender !== 'All' ? selectedGender : undefined,
          onlineOnly: onlineOnlyFilter || undefined,
          limit: 18,
        },
        signal
      )
        .then(res => {
          setPeopleItems(res.items || []);
          setPeopleCursor(res.nextCursor || null);
          setPeopleTotal(res.total || 0);
        })
        .catch(err => {
          if (err?.name !== 'AbortError') {
            setPeopleError(err?.message || 'Unable to load discovery profiles right now.');
          }
        })
        .finally(() => {
          if (!signal?.aborted) setLoadingPeople(false);
        });
    },
    [
      isAuthenticatedUser,
      peopleSegment,
      debouncedQuery,
      selectedNativeLanguage,
      selectedLearningLanguage,
      selectedProficiencyLevel,
      selectedCategory,
      selectedCountry,
      selectedGender,
      onlineOnlyFilter,
    ]
  );

  useEffect(() => {
    const controller = new AbortController();
    reloadPeople(controller.signal);
    return () => controller.abort();
  }, [reloadPeople, currentUser?.uid]);

  const handleLoadMorePeople = async () => {
    if (!isAuthenticatedUser || !peopleCursor || loadingMorePeople) return;
    setLoadingMorePeople(true);
    try {
      const res = await fetchDiscoverPeople({
        segment: peopleSegment,
        q: debouncedQuery || undefined,
        nativeLanguage: selectedNativeLanguage !== 'All' ? selectedNativeLanguage : undefined,
        learningLanguage: selectedLearningLanguage !== 'All' ? selectedLearningLanguage : undefined,
        proficiencyLevel: selectedProficiencyLevel !== 'All' ? selectedProficiencyLevel : undefined,
        category: selectedCategory !== 'All' ? selectedCategory : undefined,
        country: selectedCountry !== 'All' ? selectedCountry : undefined,
        gender: selectedGender !== 'All' ? selectedGender : undefined,
        onlineOnly: onlineOnlyFilter || undefined,
        cursor: peopleCursor,
        limit: 18,
      });
      setPeopleItems(prev => {
        const existingUids = new Set(prev.map(p => p.uid));
        const merged = [...prev];
        for (const item of res.items || []) {
          if (!existingUids.has(item.uid)) merged.push(item);
        }
        return merged;
      });
      setPeopleCursor(res.nextCursor || null);
    } catch (err: any) {
      showActionNotice(err?.message || 'Could not load more profiles.');
    } finally {
      setLoadingMorePeople(false);
    }
  };

  // Rooms discovery loader with explicit error state
  const reloadRooms = useCallback(
    (signal?: AbortSignal) => {
      if (!isAuthenticatedUser) return;
      setLoadingRooms(true);
      setRoomsError(null);

      fetchDiscoverRooms(
        {
          q: activeTab === 'rooms' && debouncedQuery ? debouncedQuery : undefined,
          language: roomLanguageFilter !== 'All' ? roomLanguageFilter : undefined,
          category: roomCategoryFilter !== 'All' ? roomCategoryFilter : undefined,
          proficiencyLevel: roomLevelFilter !== 'All' ? roomLevelFilter : undefined,
          host: roomHostFilter.trim() || undefined,
          visibility: roomVisibilityFilter !== 'All' ? roomVisibilityFilter : undefined,
          section: activeTab === 'rooms' && roomsSection === 'followed_hosts' ? 'followed_hosts' : 'all',
          includeScheduled: true,
        },
        signal
      )
        .then(res => {
          setDiscoverActiveRooms(res.activeRooms || []);
          setDiscoverScheduledRooms(res.scheduledRooms || []);
          setPublicCategoryCounts(res.publicCategoryCounts || res.categoryCounts || {});
          setPublicScheduledCounts(res.publicScheduledCounts || {});
          setInterestedPeopleCounts(res.interestedPeopleCounts || {});
        })
        .catch(err => {
          if (err?.name !== 'AbortError') {
            setRoomsError(err?.message || 'Unable to load speaking rooms right now.');
          }
        })
        .finally(() => {
          if (!signal?.aborted) setLoadingRooms(false);
        });
    },
    [
      isAuthenticatedUser,
      activeTab,
      debouncedQuery,
      roomLanguageFilter,
      roomCategoryFilter,
      roomLevelFilter,
      roomHostFilter,
      roomVisibilityFilter,
      roomsSection,
    ]
  );

  useEffect(() => {
    const controller = new AbortController();
    reloadRooms(controller.signal);
    return () => controller.abort();
  }, [reloadRooms]);

  // Network list loader (explicit error + retry state)
  const reloadNetwork = useCallback(
    async (cursor?: string | null, append = false) => {
      if (!isAuthenticatedUser) return;
      setLoadingNetwork(true);
      setNetworkError(null);
      try {
        const res = await fetchDiscoverNetwork({
          tab: networkSubTab,
          q: debouncedNetworkQuery || undefined,
          onlineOnly: networkOnlineOnly || undefined,
          recentlyActiveOnly: networkRecentlyActiveOnly || undefined,
          sort: networkSort,
          cursor: cursor || undefined,
          limit: 24,
        });
        setNetworkCounts(res.counts || { following: 0, followers: 0, mutuals: 0 });
        setNetworkCursor(res.nextCursor || null);
        setNetworkItems(prev => {
          if (!append) return res.items || [];
          const existing = new Set(prev.map(i => i.uid));
          const merged = [...prev];
          for (const item of res.items || []) {
            if (!existing.has(item.uid)) merged.push(item);
          }
          return merged;
        });
      } catch (err: any) {
        const msg = err?.message || 'Unable to load your network right now.';
        setNetworkError(msg);
        if (append) showActionNotice(msg);
      } finally {
        setLoadingNetwork(false);
      }
    },
    [
      isAuthenticatedUser,
      networkSubTab,
      debouncedNetworkQuery,
      networkOnlineOnly,
      networkRecentlyActiveOnly,
      networkSort,
      showActionNotice,
    ]
  );

  useEffect(() => {
    if (activeTab === 'network' && isAuthenticatedUser) {
      reloadNetwork(null, false);
    }
  }, [activeTab, isAuthenticatedUser, reloadNetwork]);

  // Merge real-time public active rooms with API rooms
  const mergedActiveRooms = useMemo(() => {
    const map = new Map<string, any>();
    for (const r of discoverActiveRooms) {
      if (isRoomVisibleInPublicDiscovery(r.id, r, currentUser?.uid)) {
        map.set(r.id, r);
      }
    }
    for (const r of realtimePublicRooms) {
      if (!isRoomVisibleInPublicDiscovery(r.id, r, currentUser?.uid)) continue;
      if (
        activeTab === 'rooms' &&
        roomLanguageFilter !== 'All' &&
        !String(r.language || '').toLowerCase().includes(roomLanguageFilter.toLowerCase())
      ) {
        continue;
      }
      if (
        activeTab === 'rooms' &&
        roomCategoryFilter !== 'All' &&
        !matchesCategoryFilter(r, roomCategoryFilter)
      ) {
        continue;
      }
      if (
        activeTab === 'rooms' &&
        roomLevelFilter !== 'All' &&
        String(r.level || 'All Levels').toLowerCase() !== roomLevelFilter.toLowerCase()
      ) {
        continue;
      }
      if (
        activeTab === 'rooms' &&
        roomHostFilter.trim() &&
        !String(r.hostName || '').toLowerCase().includes(roomHostFilter.trim().toLowerCase())
      ) {
        continue;
      }
      if (
        activeTab === 'rooms' &&
        roomVisibilityFilter !== 'All' &&
        String(r.visibility || 'public').toLowerCase() !== roomVisibilityFilter
      ) {
        continue;
      }
      if (
        activeTab === 'rooms' &&
        roomsSection === 'followed_hosts' &&
        !followingUidSet.has(r.hostUserId)
      ) {
        continue;
      }
      if (activeTab === 'rooms' && debouncedQuery) {
        const hay = `${r.title || ''} ${r.topic || ''} ${r.language || ''} ${r.category || ''} ${r.level || ''} ${r.hostName || ''}`.toLowerCase();
        if (!hay.includes(debouncedQuery.toLowerCase())) continue;
      }
      map.set(r.id, { ...map.get(r.id), ...r });
    }
    return Array.from(map.values());
  }, [
    discoverActiveRooms,
    realtimePublicRooms,
    currentUser?.uid,
    activeTab,
    roomLanguageFilter,
    roomCategoryFilter,
    roomLevelFilter,
    roomHostFilter,
    roomVisibilityFilter,
    roomsSection,
    followingUidSet,
    debouncedQuery,
  ]);

  // Followed users whose privacy permits live streaming / online visibility
  const privacyPermittedFollowedRoomIds = useMemo(() => {
    const roomIds = new Set<string>();
    const allKnown = [...overviewPartners, ...peopleItems, ...networkItems];
    for (const p of allKnown) {
      if (!p || !followingUidSet.has(p.uid)) continue;
      if (p.showOnlineStatus === false) continue;
      if (p.isLiveStreaming && p.currentStreamRoomId) {
        roomIds.add(p.currentStreamRoomId);
      }
    }
    return roomIds;
  }, [overviewPartners, peopleItems, networkItems, followingUidSet]);

  const liveFriendsRooms = useMemo(() => {
    return mergedActiveRooms.filter(r => {
      if (r.hostUserId === currentUser?.uid) return false;
      if (followingUidSet.has(r.hostUserId)) return true;
      return privacyPermittedFollowedRoomIds.has(r.id);
    });
  }, [mergedActiveRooms, followingUidSet, privacyPermittedFollowedRoomIds, currentUser?.uid]);

  const onlineFollowedFriends = useMemo(() => {
    const seen = new Set<string>();
    const result: DiscoverPersonCard[] = [];
    for (const p of [...networkItems, ...overviewPartners, ...peopleItems]) {
      if (!p?.uid || seen.has(p.uid) || !followingUidSet.has(p.uid)) continue;
      if (p.showOnlineStatus === false || !p.isOnline) continue;
      seen.add(p.uid);
      result.push(p);
    }
    return result;
  }, [networkItems, overviewPartners, peopleItems, followingUidSet]);

  // Real-time presence watcher across visible cards
  const watchedPresenceUids = useMemo(
    () => [
      ...overviewPartners.map(p => p.uid),
      ...peopleItems.map(p => p.uid),
      ...networkItems.map(p => p.uid),
      ...(categoryDetailData?.interestedPeople || []).map(p => p.uid),
      ...(overviewSearchResults?.people || []).map(p => p.uid),
      ...(overviewSearchResults?.networkMatches || []).map(p => p.uid),
      ...mergedActiveRooms.map(r => r.hostUserId),
      ...discoverScheduledRooms.map(r => r.hostUserId),
    ],
    [
      overviewPartners,
      peopleItems,
      networkItems,
      categoryDetailData,
      overviewSearchResults,
      mergedActiveRooms,
      discoverScheduledRooms,
    ]
  );

  const liveUsersMap = useUsersLiveMap(watchedPresenceUids);

  const handleFollowToggle = async (
    targetUid: string,
    targetName: string,
    targetAvatar?: string,
    currentlyFollowing?: boolean
  ) => {
    if (!isAuthenticatedUser || !currentUser?.uid || actionSubmittingUid) return;
    setActionSubmittingUid(targetUid);
    try {
      const isCurrentlyFollowing =
        currentlyFollowing ?? followingUidSet.has(targetUid);

      if (isCurrentlyFollowing) {
        await unfollowUser(currentUser.uid, targetUid);
        setFollowingUidSet(prev => {
          const next = new Set(prev);
          next.delete(targetUid);
          return next;
        });
        showActionNotice(`Unfollowed ${targetName}`);
      } else {
        await followUser(currentUser.uid, currentUser, targetUid, {
          uid: targetUid,
          displayName: targetName,
          photoURL: targetAvatar || '',
        });
        setFollowingUidSet(prev => new Set(prev).add(targetUid));
        showActionNotice(`Now following ${targetName}`);
      }

      if (activeTab === 'network') {
        void reloadNetwork(null, false);
      }
    } catch (err: any) {
      showActionNotice(err?.message || 'Could not update connection.');
    } finally {
      setActionSubmittingUid(null);
    }
  };

  const isRoomReminded = useCallback(
    (room: any): boolean => {
      if (!room?.id) return false;
      if (Object.prototype.hasOwnProperty.call(remindedOverrideMap, room.id)) {
        return remindedOverrideMap[room.id];
      }
      if (typeof room.isInterested === 'boolean') return room.isInterested;
      return Boolean(
        currentUser?.uid &&
          Array.isArray(room.interestedUids) &&
          room.interestedUids.includes(currentUser.uid)
      );
    },
    [remindedOverrideMap, currentUser?.uid]
  );

  const handleToggleRoomReminder = useCallback(
    async (room: any, nextInterested: boolean) => {
      if (!isAuthenticatedUser || !currentUser?.uid || !room?.id || reminderSubmittingRoomId) {
        return;
      }
      setReminderSubmittingRoomId(room.id);
      const prev = isRoomReminded(room);
      setRemindedOverrideMap(map => ({ ...map, [room.id]: nextInterested }));
      try {
        await toggleRoomInterest(room.id, currentUser.uid, nextInterested);
        const delta = nextInterested === prev ? 0 : nextInterested ? 1 : -1;
        setDiscoverScheduledRooms(list =>
          list.map(item =>
            item.id === room.id
              ? {
                  ...item,
                  isInterested: nextInterested,
                  interestedCount: Math.max(
                    0,
                    (item.interestedCount ?? item.interestedUids?.length ?? 0) + delta
                  ),
                }
              : item
          )
        );
        setSelectedRoomDetails((cur: any) =>
          cur && cur.id === room.id
            ? {
                ...cur,
                isInterested: nextInterested,
                interestedCount: Math.max(
                  0,
                  (cur.interestedCount ?? cur.interestedUids?.length ?? 0) + delta
                ),
              }
            : cur
        );
        showActionNotice(nextInterested ? 'Reminder set for this session' : 'Reminder cancelled');
      } catch (err: any) {
        setRemindedOverrideMap(map => ({ ...map, [room.id]: prev }));
        showActionNotice(err?.message || 'Could not update reminder.');
      } finally {
        setReminderSubmittingRoomId(null);
      }
    },
    [isAuthenticatedUser, currentUser?.uid, reminderSubmittingRoomId, isRoomReminded, showActionNotice]
  );

  const handleStartScheduledRoomFromModal = useCallback(
    async (room: any) => {
      await startScheduledRoom(room.id);
      showActionNotice(`Started "${room.title}"`);
      reloadRooms();
      onJoinRoom?.(room.id);
    },
    [reloadRooms, onJoinRoom, showActionNotice]
  );

  const handleRescheduleRoomFromModal = useCallback(
    async (room: any, newStartIso: string, timeZone: string) => {
      if (!currentUser?.uid) return;
      const res = await rescheduleScheduledRoom(room.id, currentUser, {
        newStartTimeIso: newStartIso,
        timeZone,
        roomTitle: room.title,
        interestedUids: room.interestedUids,
      });
      setDiscoverScheduledRooms(list =>
        list.map(item =>
          item.id === room.id
            ? { ...item, scheduledStartTime: newStartIso, scheduledTimeZone: timeZone }
            : item
        )
      );
      setSelectedRoomDetails((cur: any) =>
        cur && cur.id === room.id
          ? { ...cur, scheduledStartTime: newStartIso, scheduledTimeZone: timeZone }
          : cur
      );
      showActionNotice(
        res.notifiedCount > 0
          ? `Rescheduled and notified ${res.notifiedCount} interested learner${res.notifiedCount === 1 ? '' : 's'}`
          : 'Session rescheduled'
      );
    },
    [currentUser, showActionNotice]
  );

  const handleCancelRoomFromModal = useCallback(
    async (room: any) => {
      if (!currentUser?.uid) return;
      const res = await cancelScheduledRoom(room.id, currentUser, {
        roomTitle: room.title,
        interestedUids: room.interestedUids,
      });
      setDiscoverScheduledRooms(list => list.filter(item => item.id !== room.id));
      showActionNotice(
        res.notifiedCount > 0
          ? `Cancelled session and notified ${res.notifiedCount} interested learner${res.notifiedCount === 1 ? '' : 's'}`
          : 'Scheduled session cancelled'
      );
      reloadRooms();
    },
    [currentUser, reloadRooms, showActionNotice]
  );

  const renderRoomPreviewCard = (room: any, isScheduled = false) => (
    <RoomPreviewCard
      key={room.id}
      room={room}
      isScheduled={isScheduled}
      currentUserId={currentUser?.uid}
      liveHostName={resolveLiveDisplayName(liveUsersMap, room.hostUserId, room.hostName)}
      liveHostAvatar={resolveLiveAvatarUrl(liveUsersMap, room.hostUserId, room.hostAvatar)}
      isHostOnline={Boolean(liveUsersMap[room.hostUserId]?.isOnline ?? !isScheduled)}
      isHostFollowed={followingUidSet.has(room.hostUserId)}
      isFollowSubmitting={actionSubmittingUid === room.hostUserId}
      onFollowHost={isAuthenticatedUser ? handleFollowToggle : undefined}
      isInterested={isRoomReminded(room)}
      isReminderSubmitting={reminderSubmittingRoomId === room.id}
      onToggleReminder={isAuthenticatedUser && isScheduled ? handleToggleRoomReminder : undefined}
      onViewDetails={r => setSelectedRoomDetails(r)}
      onJoinRoom={id => onJoinRoom?.(id)}
    />
  );

  const resetAllRoomFilters = () => {
    setRoomLanguageFilter('All');
    setRoomCategoryFilter('All');
    setRoomLevelFilter('All');
    setRoomHostFilter('');
    setRoomVisibilityFilter('All');
    setSearchQuery('');
  };

  const hasActiveRoomFilters =
    roomLanguageFilter !== 'All' ||
    roomCategoryFilter !== 'All' ||
    roomLevelFilter !== 'All' ||
    Boolean(roomHostFilter.trim()) ||
    roomVisibilityFilter !== 'All' ||
    Boolean(debouncedQuery);

  const resetAllPeopleFilters = () => {
    setSelectedNativeLanguage('All');
    setSelectedLearningLanguage('All');
    setSelectedProficiencyLevel('All');
    setSelectedCategory('All');
    setSelectedCountry('All');
    setSelectedGender('All');
    setOnlineOnlyFilter(false);
    setPeopleSegment('for_you');
    setSearchQuery('');
  };

  const activePeopleFiltersCount =
    (selectedNativeLanguage !== 'All' ? 1 : 0) +
    (selectedLearningLanguage !== 'All' ? 1 : 0) +
    (selectedProficiencyLevel !== 'All' ? 1 : 0) +
    (selectedCategory !== 'All' ? 1 : 0) +
    (selectedCountry !== 'All' ? 1 : 0) +
    (selectedGender !== 'All' ? 1 : 0) +
    (onlineOnlyFilter ? 1 : 0);

  const hasAnyPeopleFilterOrQuery =
    activePeopleFiltersCount > 0 || Boolean(debouncedQuery) || peopleSegment !== 'for_you';

  const languageFilterOptions = useMemo(() => ['All', ...LANGUAGES.map(l => l.name)], []);

  const renderPeopleCard = (person: DiscoverPersonCard, compact = false) => {
    const liveName = resolveLiveDisplayName(liveUsersMap, person.uid, person.displayName);
    const liveAvatar = resolveLiveAvatarUrl(liveUsersMap, person.uid, person.photoURL);
    const isOnline = Boolean(liveUsersMap[person.uid]?.isOnline ?? person.isOnline);
    const isFollowing = followingUidSet.has(person.uid) || Boolean(person.isFollowing);
    return (
      <PeopleCard
        key={person.uid}
        compact={compact}
        person={person}
        liveDisplayName={liveName}
        liveAvatarUrl={liveAvatar}
        isLiveOnline={isOnline}
        isFollowing={isFollowing}
        isMutual={isFollowing && Boolean(person.isFollower)}
        isFollowSubmitting={actionSubmittingUid === person.uid}
        onViewProfile={uid => setSelectedProfileUid(uid)}
        onFollowToggle={handleFollowToggle}
        onStartChat={onStartChatWithUser}
        onJoinLiveRoom={onJoinRoom}
      />
    );
  };

  return (
    <div className="flex-1 flex flex-col h-full min-h-0 overflow-hidden bg-[#F8FAFC] dark:bg-[#100D2B]">
      {/* Non-blocking status toast */}
      {actionNotice && (
        <div className="fixed bottom-20 md:bottom-6 right-4 left-4 sm:left-auto z-[70] sm:max-w-sm bg-[#25213D] dark:bg-[#221B54] text-white border border-[#7655F6]/40 px-4 py-3 rounded-2xl shadow-2xl flex items-center justify-between gap-2 text-xs animate-in fade-in">
          <span className="truncate">{actionNotice}</span>
          <button
            type="button"
            onClick={() => setActionNotice(null)}
            className="text-slate-300 hover:text-white p-1.5 min-w-[36px] min-h-[36px] flex items-center justify-center"
            aria-label="Dismiss notice"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Compact Sticky Top Navigation & Unified Search Header */}
      <header className="shrink-0 bg-white dark:bg-[#18143F] border-b border-slate-200 dark:border-[#2B2363] px-3 sm:px-6 lg:px-8 py-2.5 sm:py-3">
        <div className="max-w-6xl mx-auto w-full space-y-2.5">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-2.5">
            <div className="flex items-center justify-between gap-2 min-w-0">
              <div className="min-w-0">
                <h1 className="text-base sm:text-xl font-bold text-[#25213D] dark:text-white tracking-tight flex items-center gap-2 truncate">
                  <Compass className="w-4 h-4 sm:w-5 sm:h-5 text-[#7655F6] shrink-0" />
                  <span className="truncate">Discover NixTalk</span>
                </h1>
                <p className="hidden sm:block text-xs text-slate-500 dark:text-slate-400 mt-0.5 truncate">
                  Find language partners, join live speaking rooms, explore 22 safe topics &amp; connect with your network
                </p>
              </div>
            </div>

            {/* Unified 4-Tab Nav */}
            <nav
              aria-label="Discover sections"
              className="grid grid-cols-4 lg:inline-flex items-center gap-1 bg-slate-100 dark:bg-[#130F35] p-1 rounded-xl w-full lg:w-auto shrink-0"
            >
              {(
                [
                  { id: 'overview' as const, label: 'Overview', icon: Compass },
                  { id: 'people' as const, label: 'People', icon: Users },
                  { id: 'rooms' as const, label: 'Rooms', icon: Radio },
                  { id: 'network' as const, label: 'My Network', icon: UserCheck },
                ]
              ).map(tab => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    aria-current={isActive ? 'page' : undefined}
                    onClick={() => {
                      setActiveTab(tab.id);
                      if (tab.id !== 'overview') {
                        setSelectedDetailCategory(null);
                        setShowAllCategoriesDirectory(false);
                      }
                    }}
                    className={`min-h-[44px] lg:min-h-[38px] px-1.5 sm:px-3.5 py-2 rounded-lg text-[11px] sm:text-xs lg:text-sm font-semibold inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#7655F6] text-white shadow-xs'
                        : 'text-[#25213D] dark:text-slate-300 hover:bg-white/80 dark:hover:bg-[#1D184D] dark:hover:text-white'
                    }`}
                  >
                    <Icon className="w-4 h-4 hidden sm:inline-block shrink-0" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Search & Contextual Action Row (Overview, People, Rooms) */}
          {activeTab !== 'network' && (
            <div className="flex items-center gap-2 min-w-0">
              <div className="relative flex-1 min-w-0">
                <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder={
                    activeTab === 'overview'
                      ? 'Search topics, people, languages, or live rooms...'
                      : activeTab === 'rooms'
                      ? 'Search live rooms, topics, hosts, or languages...'
                      : 'Search partners by name, @username, language, country, or topic...'
                  }
                  aria-label="Search Discover"
                  className="w-full min-h-[44px] pl-10 pr-10 py-2 text-sm sm:text-xs rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] text-[#25213D] dark:text-white focus:outline-none focus:border-[#7655F6]"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                    className="absolute right-1.5 top-1/2 -translate-y-1/2 min-w-[36px] min-h-[36px] flex items-center justify-center text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {activeTab === 'people' && (
                <Button
                  type="button"
                  variant={activePeopleFiltersCount > 0 ? 'primary' : 'outline'}
                  size="md"
                  leftIcon={<SlidersHorizontal className="w-4 h-4" />}
                  onClick={() => setIsFilterModalOpen(true)}
                  className="min-h-[44px] shrink-0"
                >
                  <span className="hidden sm:inline">Filters</span>
                  {activePeopleFiltersCount > 0 && (
                    <span className="ml-1 tabular-nums">({activePeopleFiltersCount})</span>
                  )}
                </Button>
              )}

              {activeTab === 'rooms' && (
                <div className="flex items-center gap-2 shrink-0">
                  {onCreateRoomFromDiscover && (
                    <Button
                      type="button"
                      variant="primary"
                      size="md"
                      leftIcon={<Plus className="w-4 h-4" />}
                      onClick={onCreateRoomFromDiscover}
                      className="min-h-[44px] shrink-0 whitespace-nowrap"
                    >
                      <span className="hidden sm:inline">Create / Schedule Room</span>
                      <span className="sm:hidden">Create</span>
                    </Button>
                  )}
                  {onBrowseRoomsByCategory && (
                    <Button
                      type="button"
                      variant="outline"
                      size="md"
                      rightIcon={<ArrowRight className="w-4 h-4" />}
                      onClick={() =>
                        onBrowseRoomsByCategory(
                          roomCategoryFilter !== 'All' ? roomCategoryFilter : undefined
                        )
                      }
                      className="min-h-[44px] shrink-0 whitespace-nowrap hidden md:inline-flex"
                    >
                      Open Voice Rooms
                    </Button>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </header>

      {/* Main Content Scroll Area */}
      <div className="flex-1 min-h-0 overflow-y-auto scroll-touch px-3 sm:px-6 lg:px-8 py-5">
        <div className="max-w-6xl mx-auto w-full space-y-7 pb-8">
          {/* ========================================================== */}
          {/* TAB 1: UNIFIED OVERVIEW HUB / SEARCH / CATEGORY DETAIL     */}
          {/* ========================================================== */}
          {activeTab === 'overview' && (
            <>
              {/* Case A: Unified Grouped Global Search Results */}
              {debouncedQuery ? (
                <div className="space-y-6">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-sm sm:text-base font-bold text-[#25213D] dark:text-white truncate">
                      Search results for &ldquo;{debouncedQuery}&rdquo;
                    </h2>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => setSearchQuery('')}
                      className="min-h-[36px] shrink-0"
                    >
                      Clear Search
                    </Button>
                  </div>

                  {loadingOverviewSearch ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3" aria-busy="true">
                      {[0, 1, 2, 3, 4, 5].map(idx => (
                        <div
                          key={idx}
                          className="h-28 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] animate-pulse"
                        />
                      ))}
                    </div>
                  ) : overviewSearchError ? (
                    <div className="p-6 rounded-2xl bg-white dark:bg-[#18143F] border border-rose-500/30 text-center space-y-3">
                      <AlertCircle className="w-6 h-6 text-rose-500 mx-auto" />
                      <div>
                        <h3 className="text-sm font-bold text-[#25213D] dark:text-white">
                          Search unavailable right now
                        </h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                          {overviewSearchError}
                        </p>
                      </div>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        leftIcon={<RefreshCw className="w-3.5 h-3.5" />}
                        onClick={() => runOverviewSearch(debouncedQuery)}
                        className="min-h-[44px]"
                      >
                        Retry Search
                      </Button>
                    </div>
                  ) : overviewSearchResults &&
                    overviewSearchResults.categories.length === 0 &&
                    overviewSearchResults.people.length === 0 &&
                    overviewSearchResults.liveRooms.length === 0 &&
                    overviewSearchResults.scheduledRooms.length === 0 &&
                    overviewSearchResults.networkMatches.length === 0 ? (
                    <div className="py-12 px-6 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] text-center space-y-3">
                      <Globe2 className="w-7 h-7 text-[#7655F6] mx-auto" />
                      <div>
                        <h3 className="text-sm font-bold text-[#25213D] dark:text-white">
                          No matching topics, people, or rooms found
                        </h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                          Try another language, country, speaker name, or topic keyword.
                        </p>
                      </div>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => setSearchQuery('')}
                        className="min-h-[44px]"
                      >
                        Clear Search
                      </Button>
                    </div>
                  ) : overviewSearchResults ? (
                    <div className="space-y-6">
                      {overviewSearchResults.categories.length > 0 && (
                        <section className="space-y-2.5">
                          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 tabular-nums">
                            Matching Topics ({overviewSearchResults.categories.length})
                          </h3>
                          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5">
                            {overviewSearchResults.categories.map(cat => (
                              <button
                                key={cat.id}
                                type="button"
                                onClick={() => {
                                  setSearchQuery('');
                                  loadCategoryDetail(cat);
                                }}
                                className="p-3.5 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] hover:border-[#7655F6]/50 text-left flex items-center gap-2.5 transition-colors cursor-pointer min-h-[56px]"
                              >
                                <div className="w-8 h-8 rounded-xl bg-slate-100 dark:bg-[#130F35] text-[#7655F6] flex items-center justify-center shrink-0">
                                  <CategoryIcon iconKey={cat.icon} className="w-4 h-4" />
                                </div>
                                <span className="text-xs font-bold text-[#25213D] dark:text-white truncate">
                                  {cat.shortName}
                                </span>
                              </button>
                            ))}
                          </div>
                        </section>
                      )}

                      {overviewSearchResults.people.length > 0 && (
                        <section className="space-y-2.5">
                          <div className="flex items-center justify-between">
                            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 tabular-nums">
                              People ({overviewSearchResults.people.length})
                            </h3>
                            <button
                              type="button"
                              onClick={() => setActiveTab('people')}
                              className="text-xs font-semibold text-[#7655F6] hover:underline cursor-pointer"
                            >
                              Filter in People →
                            </button>
                          </div>
                          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                            {overviewSearchResults.people.map(person => renderPeopleCard(person))}
                          </div>
                        </section>
                      )}

                      {overviewSearchResults.liveRooms.length > 0 && (
                        <section className="space-y-2.5">
                          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 tabular-nums">
                            Live Speaking Rooms ({overviewSearchResults.liveRooms.length})
                          </h3>
                          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                            {overviewSearchResults.liveRooms.map(room => renderRoomPreviewCard(room, false))}
                          </div>
                        </section>
                      )}

                      {overviewSearchResults.scheduledRooms.length > 0 && (
                        <section className="space-y-2.5">
                          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 tabular-nums">
                            Upcoming Sessions ({overviewSearchResults.scheduledRooms.length})
                          </h3>
                          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                            {overviewSearchResults.scheduledRooms.map(room => renderRoomPreviewCard(room, true))}
                          </div>
                        </section>
                      )}

                      {overviewSearchResults.networkMatches.length > 0 && (
                        <section className="space-y-2.5">
                          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 tabular-nums">
                            In Your Network ({overviewSearchResults.networkMatches.length})
                          </h3>
                          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                            {overviewSearchResults.networkMatches.map(person => renderPeopleCard(person, true))}
                          </div>
                        </section>
                      )}
                    </div>
                  ) : null}
                </div>
              ) : selectedDetailCategory ? (
                /* Case B: Inline Topic Category Detail View */
                <div className="space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedDetailCategory(null);
                        setCategoryDetailData(null);
                      }}
                      className="min-h-[44px] sm:min-h-[38px] px-3 py-1.5 rounded-xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] text-xs font-semibold text-[#25213D] dark:text-slate-200 inline-flex items-center gap-1.5 hover:border-[#7655F6]/50 cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      <span>Back to Discover</span>
                    </button>
                  </div>

                  {/* Category Header Card */}
                  <div className="p-5 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div className="flex items-start gap-3.5 min-w-0">
                      <div className="w-12 h-12 rounded-2xl bg-[#7655F6]/10 text-[#7655F6] flex items-center justify-center shrink-0">
                        <CategoryIcon iconKey={selectedDetailCategory.icon} className="w-6 h-6" />
                      </div>
                      <div className="min-w-0">
                        <h2 className="text-base sm:text-lg font-bold text-[#25213D] dark:text-white">
                          {selectedDetailCategory.name}
                        </h2>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                          {selectedDetailCategory.description}
                        </p>
                        {categoryDetailData && (
                          <div className="text-xs font-semibold text-[#7655F6] dark:text-[#A085FF] mt-2 tabular-nums">
                            {categoryDetailData.publicLiveCount} public live room{categoryDetailData.publicLiveCount === 1 ? '' : 's'} ·{' '}
                            {categoryDetailData.publicScheduledCount} upcoming ·{' '}
                            {categoryDetailData.interestedPeopleCount ?? categoryDetailData.interestedPeople.length}{' '}
                            interested {(categoryDetailData.interestedPeopleCount ?? categoryDetailData.interestedPeople.length) === 1 ? 'person' : 'people'}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      {onBrowseRoomsByCategory && (
                        <Button
                          type="button"
                          variant="primary"
                          size="sm"
                          onClick={() => onBrowseRoomsByCategory(selectedDetailCategory.name)}
                          className="min-h-[44px]"
                        >
                          Open in Voice Rooms
                        </Button>
                      )}
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          setSelectedCategory(selectedDetailCategory.name);
                          setSelectedDetailCategory(null);
                          setActiveTab('people');
                        }}
                        className="min-h-[44px]"
                      >
                        Filter People by Topic
                      </Button>
                    </div>
                  </div>

                  {/* In-Category Search & Filter Bar */}
                  {categoryDetailData && (
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2.5">
                      <div className="relative flex-1">
                        <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input
                          type="text"
                          value={categoryDetailQuery}
                          onChange={e => setCategoryDetailQuery(e.target.value)}
                          placeholder={`Search inside ${selectedDetailCategory.shortName}...`}
                          aria-label={`Search inside ${selectedDetailCategory.shortName}`}
                          className="w-full min-h-[44px] sm:min-h-[38px] pl-9 pr-3 py-1.5 text-xs rounded-xl bg-white dark:bg-[#18143F] border border-[#E2E8F0] dark:border-[#2B2363] text-[#25213D] dark:text-white focus:outline-none focus:border-[#7655F6]"
                        />
                      </div>
                      <SmartSelect
                        ariaLabel="Filter category by language"
                        value={categoryDetailLanguage}
                        onChange={setCategoryDetailLanguage}
                        options={[
                          { value: 'All', label: 'All Languages' },
                          ...LANGUAGES.map(l => ({
                            value: l.name,
                            label: `${l.flag} ${l.name}`,
                          })),
                        ]}
                        className="w-full sm:w-auto sm:min-w-[180px] min-h-[44px] sm:min-h-[38px] px-3 py-1.5 text-xs font-medium rounded-xl bg-white dark:bg-[#18143F] border border-[#E2E8F0] dark:border-[#2B2363] text-[#25213D] dark:text-white focus:outline-none focus:border-[#7655F6] focus:ring-2 focus:ring-[#7655F6]/20"
                      />
                      <div className="flex items-center gap-1 bg-slate-100 dark:bg-[#130F35] p-1 rounded-xl">
                        {(['all', 'live', 'upcoming'] as const).map(v => (
                          <button
                            key={v}
                            type="button"
                            onClick={() => setCategoryDetailView(v)}
                            className={`min-h-[36px] px-3 rounded-lg text-xs font-semibold capitalize transition-colors cursor-pointer ${
                              categoryDetailView === v
                                ? 'bg-[#7655F6] text-white'
                                : 'text-slate-600 dark:text-slate-300'
                            }`}
                          >
                            {v}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {loadingCategoryDetail ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3" aria-busy="true">
                      {[0, 1, 2].map(idx => (
                        <div
                          key={idx}
                          className="h-32 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] animate-pulse"
                        />
                      ))}
                    </div>
                  ) : categoryDetailError ? (
                    <div className="p-6 rounded-2xl bg-white dark:bg-[#18143F] border border-rose-500/30 text-center space-y-3">
                      <AlertCircle className="w-6 h-6 text-rose-500 mx-auto" />
                      <p className="text-xs text-slate-600 dark:text-slate-300">{categoryDetailError}</p>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        leftIcon={<RefreshCw className="w-3.5 h-3.5" />}
                        onClick={() => loadCategoryDetail(selectedDetailCategory)}
                        className="min-h-[44px]"
                      >
                        Retry
                      </Button>
                    </div>
                  ) : categoryDetailData ? (() => {
                    const catQ = categoryDetailQuery.trim().toLowerCase();
                    const catLang = categoryDetailLanguage.toLowerCase();
                    const matchCatRoom = (r: any) => {
                      if (catLang !== 'all' && !String(r.language || '').toLowerCase().includes(catLang)) {
                        return false;
                      }
                      if (catQ) {
                        const hay = `${r.title || ''} ${r.topic || ''} ${r.language || ''} ${r.hostName || ''}`.toLowerCase();
                        if (!hay.includes(catQ)) return false;
                      }
                      return true;
                    };
                    const matchCatPerson = (p: DiscoverPersonCard) => {
                      if (catLang !== 'all') {
                        const hasLang =
                          (p.nativeLanguages || []).some(l => l.toLowerCase() === catLang) ||
                          (p.learningLanguages || []).some(l => l.toLowerCase() === catLang);
                        if (!hasLang) return false;
                      }
                      if (catQ) {
                        const hay = `${p.displayName || ''} ${p.username || ''} ${p.bio || ''} ${(p.nativeLanguages || []).join(' ')} ${(p.learningLanguages || []).join(' ')}`.toLowerCase();
                        if (!hay.includes(catQ)) return false;
                      }
                      return true;
                    };
                    const filteredLive = categoryDetailData.liveRooms.filter(matchCatRoom);
                    const filteredScheduled = categoryDetailData.scheduledRooms.filter(matchCatRoom);
                    const filteredPeople = categoryDetailData.interestedPeople.filter(matchCatPerson);

                    return (
                    <div className="space-y-6">
                      {/* Live Rooms in Topic */}
                      {categoryDetailView !== 'upcoming' && (
                      <section className="space-y-3">
                        <h3 className="text-sm font-bold text-[#25213D] dark:text-white tabular-nums">
                          Live Speaking Rooms ({filteredLive.length})
                        </h3>
                        {filteredLive.length === 0 ? (
                          <div className="p-5 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                            <p className="text-xs text-slate-500 dark:text-slate-400">
                              No public rooms are live matching your filter right now.
                            </p>
                            {onCreateRoomFromDiscover && (
                              <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                leftIcon={<Plus className="w-3.5 h-3.5" />}
                                onClick={onCreateRoomFromDiscover}
                                className="min-h-[44px] shrink-0"
                              >
                                Start a Room
                              </Button>
                            )}
                          </div>
                        ) : (
                          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                            {filteredLive.map(room => renderRoomPreviewCard(room, false))}
                          </div>
                        )}
                      </section>
                      )}

                      {/* Upcoming Sessions in Topic */}
                      {categoryDetailView !== 'live' && filteredScheduled.length > 0 && (
                        <section className="space-y-3">
                          <h3 className="text-sm font-bold text-[#25213D] dark:text-white tabular-nums">
                            Upcoming Sessions ({filteredScheduled.length})
                          </h3>
                          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                            {filteredScheduled.map(room => renderRoomPreviewCard(room, true))}
                          </div>
                        </section>
                      )}

                      {/* Interested People */}
                      <section className="space-y-3">
                        <h3 className="text-sm font-bold text-[#25213D] dark:text-white tabular-nums">
                          Interested Language Partners ({filteredPeople.length})
                        </h3>
                        {filteredPeople.length === 0 ? (
                          <div className="p-5 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] text-xs text-slate-500 dark:text-slate-400">
                            No discoverable partners match this topic filter yet.
                          </div>
                        ) : (
                          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                            {filteredPeople.map(person => renderPeopleCard(person))}
                          </div>
                        )}
                      </section>
                    </div>
                    );
                  })() : null}
                </div>
              ) : showAllCategoriesDirectory ? (
                /* Case C: Full 22-Topic Directory View */
                <div className="space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <button
                        type="button"
                        onClick={() => setShowAllCategoriesDirectory(false)}
                        className="min-h-[38px] text-xs font-semibold text-[#7655F6] dark:text-[#A085FF] inline-flex items-center gap-1.5 hover:underline cursor-pointer mb-1"
                      >
                        <ArrowLeft className="w-3.5 h-3.5" />
                        <span>Back to Overview</span>
                      </button>
                      <h2 className="text-base sm:text-lg font-bold text-[#25213D] dark:text-white">
                        Browse Topics &amp; Interests ({CANONICAL_CATEGORIES.length})
                      </h2>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Explore safe, curated conversation circles across NixTalk.
                      </p>
                    </div>
                  </div>

                  <CategoryGrid
                    publicLiveCounts={publicCategoryCounts}
                    publicScheduledCounts={publicScheduledCounts}
                    interestedPeopleCounts={interestedPeopleCounts}
                    showAll
                    showDescriptions
                    limitCount={22}
                    onSelectCategory={cat => loadCategoryDetail(cat)}
                  />
                </div>
              ) : (
                /* Case D: Default Unified Overview Hub */
                <>
                  {/* 1. Popular Categories Near Top */}
                  <section className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <h2 className="text-base font-bold text-[#25213D] dark:text-white">
                          Browse Topics &amp; Interests
                        </h2>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          Jump straight into active conversation themes
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setShowAllCategoriesDirectory(true)}
                        className="min-h-[38px] px-3 text-xs font-semibold text-[#7655F6] dark:text-[#A085FF] hover:bg-[#7655F6]/10 rounded-xl transition-colors cursor-pointer whitespace-nowrap"
                      >
                        Explore All 22 Categories →
                      </button>
                    </div>

                    <CategoryGrid
                      publicLiveCounts={publicCategoryCounts}
                      publicScheduledCounts={publicScheduledCounts}
                      interestedPeopleCounts={interestedPeopleCounts}
                      limitCount={6}
                      onSelectCategory={cat => loadCategoryDetail(cat)}
                    />
                  </section>

                  {/* 2. Friends Currently Live & Online Strip */}
                  {(liveFriendsRooms.length > 0 || onlineFollowedFriends.length > 0) && (
                    <section className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <h2 className="text-sm font-bold text-[#25213D] dark:text-white flex items-center gap-2">
                          <Radio className="w-4 h-4 text-[#24C58A]" />
                          <span>Friends Live &amp; Online</span>
                        </h2>
                        <button
                          type="button"
                          onClick={() => setActiveTab('network')}
                          className="text-xs font-semibold text-[#7655F6] dark:text-[#A085FF] hover:underline cursor-pointer"
                        >
                          My Network →
                        </button>
                      </div>
                      {liveFriendsRooms.length > 0 && (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                          {liveFriendsRooms.slice(0, 3).map(room => renderRoomPreviewCard(room, false))}
                        </div>
                      )}
                      {onlineFollowedFriends.length > 0 && (
                        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
                          {onlineFollowedFriends.slice(0, 6).map(friend => (
                            <button
                              key={friend.uid}
                              type="button"
                              onClick={() => setSelectedProfileUid(friend.uid)}
                              className="min-h-[44px] px-3 py-1.5 rounded-xl bg-white dark:bg-[#18143F] border border-[#E2E8F0] dark:border-[#2B2363] hover:border-[#7655F6]/50 text-xs font-semibold text-[#25213D] dark:text-white inline-flex items-center gap-2 shrink-0 cursor-pointer"
                            >
                              <span className="w-2 h-2 rounded-full bg-[#24C58A] shrink-0" />
                              <span className="truncate max-w-[140px]">
                                {resolveLiveDisplayName(liveUsersMap, friend.uid, friend.displayName)}
                              </span>
                            </button>
                          ))}
                        </div>
                      )}
                    </section>
                  )}

                  {/* 3. Recommended Language Partners Preview */}
                  <section className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <h2 className="text-base font-bold text-[#25213D] dark:text-white">
                          Recommended Language Partners
                        </h2>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          Matched with your native &amp; learning languages and shared interests
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setActiveTab('people')}
                        className="min-h-[38px] px-3 text-xs font-semibold text-[#7655F6] dark:text-[#A085FF] hover:bg-[#7655F6]/10 rounded-xl transition-colors cursor-pointer whitespace-nowrap shrink-0"
                      >
                        See All People →
                      </button>
                    </div>

                    {loadingOverviewPartners && overviewPartners.length === 0 ? (
                      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3" aria-busy="true">
                        {[0, 1, 2].map(idx => (
                          <div
                            key={idx}
                            className="h-44 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] animate-pulse"
                          />
                        ))}
                      </div>
                    ) : overviewPartnersError && overviewPartners.length === 0 ? (
                      <div className="p-5 rounded-2xl bg-white dark:bg-[#18143F] border border-rose-500/30 flex flex-col sm:flex-row items-center justify-between gap-3">
                        <div className="flex items-center gap-2.5 text-xs text-rose-600 dark:text-rose-400">
                          <AlertCircle className="w-4 h-4 shrink-0" />
                          <span>{overviewPartnersError}</span>
                        </div>
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          leftIcon={<RefreshCw className="w-3.5 h-3.5" />}
                          onClick={() => loadOverviewInitial()}
                          className="min-h-[44px] sm:min-h-[36px] shrink-0"
                        >
                          Retry
                        </Button>
                      </div>
                    ) : overviewPartners.length === 0 ? (
                      <div className="p-6 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] text-center">
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          No public or partner-visible profiles found yet. Check back soon or explore speaking rooms.
                        </p>
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
                        {overviewPartners.slice(0, 3).map(person => renderPeopleCard(person, true))}
                      </div>
                    )}
                  </section>

                  {/* 4. Live Voice Rooms Preview */}
                  <section className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <h2 className="text-base font-bold text-[#25213D] dark:text-white">
                          Live Speaking Rooms
                        </h2>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          Drop into a safe live audio table or start a new room
                        </p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => setActiveTab('rooms')}
                          className="min-h-[38px] px-3 text-xs font-semibold text-[#7655F6] dark:text-[#A085FF] hover:bg-[#7655F6]/10 rounded-xl transition-colors cursor-pointer whitespace-nowrap"
                        >
                          Rooms Discovery →
                        </button>
                      </div>
                    </div>

                    {loadingRooms && mergedActiveRooms.length === 0 ? (
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3" aria-busy="true">
                        {[0, 1, 2].map(idx => (
                          <div
                            key={idx}
                            className="h-36 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] animate-pulse"
                          />
                        ))}
                      </div>
                    ) : roomsError && mergedActiveRooms.length === 0 ? (
                      <div className="p-5 rounded-2xl bg-white dark:bg-[#18143F] border border-rose-500/30 flex flex-col sm:flex-row items-center justify-between gap-3">
                        <div className="flex items-center gap-2.5 text-xs text-rose-600 dark:text-rose-400">
                          <AlertCircle className="w-4 h-4 shrink-0" />
                          <span>{roomsError}</span>
                        </div>
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          leftIcon={<RefreshCw className="w-3.5 h-3.5" />}
                          onClick={() => reloadRooms()}
                          className="min-h-[44px] sm:min-h-[36px] shrink-0"
                        >
                          Retry
                        </Button>
                      </div>
                    ) : mergedActiveRooms.length === 0 ? (
                      <div className="p-5 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] flex flex-col sm:flex-row items-center justify-between gap-4">
                        <div className="text-center sm:text-left">
                          <h3 className="text-sm font-bold text-[#25213D] dark:text-white">
                            No public speaking rooms live right now
                          </h3>
                          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                            Start a new speaking circle or schedule one for later.
                          </p>
                        </div>
                        <div className="flex flex-wrap items-center justify-center gap-2 shrink-0">
                          {onCreateRoomFromDiscover && (
                            <Button
                              type="button"
                              variant="primary"
                              size="sm"
                              leftIcon={<Plus className="w-4 h-4" />}
                              onClick={onCreateRoomFromDiscover}
                              className="min-h-[44px] shrink-0"
                            >
                              Create Room
                            </Button>
                          )}
                          {onBrowseRoomsByCategory && (
                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              onClick={() => onBrowseRoomsByCategory(undefined)}
                              className="min-h-[44px] shrink-0"
                            >
                              Open Voice Rooms
                            </Button>
                          )}
                        </div>
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                        {mergedActiveRooms.slice(0, 3).map(room => renderRoomPreviewCard(room, false))}
                      </div>
                    )}
                  </section>

                  {/* 5. Upcoming Scheduled Sessions Preview */}
                  {discoverScheduledRooms.length > 0 && (
                    <section className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <h2 className="text-sm font-bold text-[#25213D] dark:text-white flex items-center gap-2 tabular-nums">
                          <Calendar className="w-4 h-4 text-amber-500" />
                          <span>Upcoming Scheduled Sessions ({discoverScheduledRooms.length})</span>
                        </h2>
                        <button
                          type="button"
                          onClick={() => {
                            setRoomsSection('upcoming');
                            setActiveTab('rooms');
                          }}
                          className="text-xs font-semibold text-[#7655F6] dark:text-[#A085FF] hover:underline cursor-pointer"
                        >
                          View All →
                        </button>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                        {discoverScheduledRooms.slice(0, 3).map(room => renderRoomPreviewCard(room, true))}
                      </div>
                    </section>
                  )}

                  {/* 6. Compact Network Summary Card */}
                  <section className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div className="w-11 h-11 rounded-2xl bg-[#7655F6]/10 text-[#7655F6] flex items-center justify-center shrink-0">
                        <UserCheck className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-sm font-bold text-[#25213D] dark:text-white">
                          Your NixTalk Network
                        </h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 tabular-nums">
                          {networkCounts.following} Following · {networkCounts.followers} Followers ·{' '}
                          {networkCounts.mutuals} Mutual Partners
                        </p>
                      </div>
                    </div>

                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      rightIcon={<ArrowRight className="w-4 h-4" />}
                      onClick={() => setActiveTab('network')}
                      className="min-h-[44px] sm:min-h-[38px] shrink-0"
                    >
                      Open My Network
                    </Button>
                  </section>
                </>
              )}
            </>
          )}

          {/* ========================================================== */}
          {/* TAB 2: PEOPLE DISCOVERY (5 MUTUALLY EXCLUSIVE STATES)      */}
          {/* ========================================================== */}
          {activeTab === 'people' && (
            <div className="space-y-4">
              {/* Segment Pills + Match Count */}
              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
                  {(
                    [
                      { id: 'for_you' as const, label: 'For You' },
                      { id: 'following' as const, label: 'Following' },
                      { id: 'online' as const, label: 'Online Now' },
                      { id: 'languages' as const, label: 'Language Match' },
                      { id: 'interests' as const, label: 'Shared Topics' },
                      { id: 'new' as const, label: 'New Members' },
                    ]
                  ).map(seg => {
                    const active = peopleSegment === seg.id;
                    return (
                      <button
                        key={seg.id}
                        type="button"
                        onClick={() => setPeopleSegment(seg.id)}
                        className={`min-h-[44px] sm:min-h-[36px] px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap border transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#7655F6] text-white border-transparent'
                            : 'bg-white dark:bg-[#18143F] text-slate-600 dark:text-slate-300 border-slate-200 dark:border-[#2B2363] hover:border-[#7655F6]/50'
                        }`}
                      >
                        {seg.label}
                      </button>
                    );
                  })}
                </div>

                {!loadingPeople && !peopleError && peopleTotal > 0 && (
                  <div className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                    {peopleTotal} learners matched
                  </div>
                )}
              </div>

              {activePeopleFiltersCount > 0 && (
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
                  <span>Active filters:</span>
                  {selectedNativeLanguage !== 'All' && (
                    <span className="font-semibold text-[#7655F6]">Native: {selectedNativeLanguage}</span>
                  )}
                  {selectedLearningLanguage !== 'All' && (
                    <span className="font-semibold text-[#7655F6]">Learning: {selectedLearningLanguage}</span>
                  )}
                  {selectedProficiencyLevel !== 'All' && (
                    <span className="font-semibold text-[#7655F6]">Level: {selectedProficiencyLevel}</span>
                  )}
                  {selectedCategory !== 'All' && (
                    <span className="font-semibold text-[#7655F6]">Topic: {selectedCategory}</span>
                  )}
                  {selectedCountry !== 'All' && (
                    <span className="font-semibold text-[#7655F6]">Country: {selectedCountry}</span>
                  )}
                  {selectedGender !== 'All' && (
                    <span className="font-semibold text-[#7655F6]">Gender: {selectedGender}</span>
                  )}
                  {onlineOnlyFilter && (
                    <span className="font-semibold text-[#24C58A]">Online Only</span>
                  )}
                  <button
                    type="button"
                    onClick={resetAllPeopleFilters}
                    className="text-xs font-semibold text-rose-500 hover:underline ml-1 cursor-pointer min-h-[32px] px-1"
                  >
                    Clear filters
                  </button>
                </div>
              )}

              {/* MUTUALLY EXCLUSIVE STATES 1..5 */}
              {loadingPeople && peopleItems.length === 0 ? (
                /* State 1: Loading Skeletons */
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5" aria-busy="true">
                  {[0, 1, 2, 3, 4, 5].map(idx => (
                    <div
                      key={idx}
                      className="h-52 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] p-4 space-y-3 animate-pulse"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-11 h-11 rounded-full bg-slate-200 dark:bg-[#221B54]" />
                        <div className="space-y-2 flex-1">
                          <div className="h-3.5 w-32 bg-slate-200 dark:bg-[#221B54] rounded" />
                          <div className="h-2.5 w-24 bg-slate-100 dark:bg-[#1D184D] rounded" />
                        </div>
                      </div>
                      <div className="h-3 w-full bg-slate-100 dark:bg-[#1D184D] rounded" />
                      <div className="h-8 w-full bg-slate-100 dark:bg-[#1D184D] rounded-xl" />
                    </div>
                  ))}
                </div>
              ) : peopleError && peopleItems.length === 0 ? (
                /* State 2: API Error + Retry (NEVER co-renders with empty state) */
                <div className="py-12 px-6 text-center rounded-2xl bg-white dark:bg-[#18143F] border border-rose-500/30 space-y-3">
                  <div className="w-11 h-11 rounded-2xl bg-rose-500/10 text-rose-500 mx-auto flex items-center justify-center">
                    <AlertCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[#25213D] dark:text-white">
                      Could not load discovery profiles
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-md mx-auto">
                      {peopleError}
                    </p>
                  </div>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    leftIcon={<RefreshCw className="w-4 h-4" />}
                    onClick={() => reloadPeople()}
                    className="min-h-[44px]"
                  >
                    Retry
                  </Button>
                </div>
              ) : peopleItems.length > 0 ? (
                /* State 3: Success Results */
                <>
                  {peopleError && (
                    <div className="p-3 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-xs text-rose-600 dark:text-rose-400 flex items-center justify-between gap-2">
                      <span>{peopleError}</span>
                      <button
                        type="button"
                        onClick={() => reloadPeople()}
                        className="font-semibold underline cursor-pointer shrink-0"
                      >
                        Retry
                      </button>
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
                    {peopleItems.map(person => renderPeopleCard(person))}
                  </div>

                  {peopleCursor && (
                    <div className="flex justify-center pt-2">
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        isLoading={loadingMorePeople}
                        onClick={handleLoadMorePeople}
                        className="min-h-[44px] px-6"
                      >
                        Load More People
                      </Button>
                    </div>
                  )}
                </>
              ) : hasAnyPeopleFilterOrQuery ? (
                /* State 4: Filtered Empty */
                <div className="py-12 px-6 text-center rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] space-y-3">
                  <div className="w-11 h-11 rounded-2xl bg-[#7655F6]/10 text-[#7655F6] mx-auto flex items-center justify-center">
                    <Globe2 className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[#25213D] dark:text-white">
                      No partners match these filters
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-md mx-auto">
                      Only public or partner-visible profiles appear here. Try broadening your language, country, or topic filters.
                    </p>
                  </div>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={resetAllPeopleFilters}
                    className="min-h-[44px]"
                  >
                    Clear All Filters
                  </Button>
                </div>
              ) : (
                /* State 5: Unfiltered Empty */
                <div className="py-12 px-6 text-center rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] space-y-3">
                  <div className="w-11 h-11 rounded-2xl bg-[#7655F6]/10 text-[#7655F6] mx-auto flex items-center justify-center">
                    <Users className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[#25213D] dark:text-white">
                      No community members available yet
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-md mx-auto">
                      Only learners who keep their profile visibility public or open to partners appear here. Explore live voice rooms in the meantime.
                    </p>
                  </div>
                  <Button
                    type="button"
                    variant="primary"
                    size="sm"
                    onClick={() => setActiveTab('rooms')}
                    className="min-h-[44px]"
                  >
                    Browse Speaking Rooms
                  </Button>
                </div>
              )}
            </div>
          )}

          {/* ========================================================== */}
          {/* TAB 3: VOICE ROOMS DISCOVERY IN DISCOVER                   */}
          {/* ========================================================== */}
          {activeTab === 'rooms' && (
            <div className="space-y-5">
              {/* Rooms Sub-Sections Switcher */}
              <div
                role="tablist"
                aria-label="Room discovery sections"
                className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5"
              >
                {(
                  [
                    { id: 'live' as const, label: `Live Now (${mergedActiveRooms.length})` },
                    { id: 'upcoming' as const, label: `Upcoming (${discoverScheduledRooms.length})` },
                    { id: 'followed_hosts' as const, label: 'Followed Hosts' },
                    { id: 'categories' as const, label: `Categories (${CANONICAL_CATEGORIES.length})` },
                  ]
                ).map(sec => {
                  const active = roomsSection === sec.id;
                  return (
                    <button
                      key={sec.id}
                      role="tab"
                      type="button"
                      aria-selected={active}
                      onClick={() => setRoomsSection(sec.id)}
                      className={`min-h-[44px] sm:min-h-[36px] px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap border transition-colors cursor-pointer tabular-nums ${
                        active
                          ? 'bg-[#7655F6] text-white border-transparent'
                          : 'bg-white dark:bg-[#18143F] text-slate-600 dark:text-slate-300 border-[#E2E8F0] dark:border-[#2B2363] hover:border-[#7655F6]/50'
                      }`}
                    >
                      {sec.label}
                    </button>
                  );
                })}
              </div>

              {roomsSection !== 'categories' && (
                /* Expanded Room Filters */
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
                  <SmartSelect
                    ariaLabel="Filter rooms by language"
                    value={roomLanguageFilter}
                    onChange={setRoomLanguageFilter}
                    options={[
                      { value: 'All', label: 'All Languages' },
                      ...LANGUAGES.map(l => ({
                        value: l.name,
                        label: `${l.flag} ${l.name}`,
                      })),
                    ]}
                    className="w-full min-h-[44px] px-3 py-2 text-xs font-medium rounded-xl bg-white dark:bg-[#18143F] border border-[#E2E8F0] dark:border-[#2B2363] text-[#25213D] dark:text-white focus:outline-none focus:border-[#7655F6] focus:ring-2 focus:ring-[#7655F6]/20"
                  />

                  <SmartSelect
                    ariaLabel="Filter rooms by topic category"
                    value={roomCategoryFilter}
                    onChange={setRoomCategoryFilter}
                    options={[
                      { value: 'All', label: 'All Categories' },
                      ...CANONICAL_CATEGORIES.map(cat => ({
                        value: cat.name,
                        label: `${cat.emoji} ${cat.shortName}`,
                      })),
                    ]}
                    className="w-full min-h-[44px] px-3 py-2 text-xs font-medium rounded-xl bg-white dark:bg-[#18143F] border border-[#E2E8F0] dark:border-[#2B2363] text-[#25213D] dark:text-white focus:outline-none focus:border-[#7655F6] focus:ring-2 focus:ring-[#7655F6]/20"
                  />

                  <SmartSelect
                    ariaLabel="Filter rooms by proficiency level"
                    value={roomLevelFilter}
                    onChange={setRoomLevelFilter}
                    options={[
                      { value: 'All', label: 'All Levels' },
                      { value: 'All Levels', label: 'Open / All Levels' },
                      { value: 'Beginner', label: 'Beginner' },
                      { value: 'Intermediate', label: 'Intermediate' },
                      { value: 'Advanced', label: 'Advanced' },
                    ]}
                    className="w-full min-h-[44px] px-3 py-2 text-xs font-medium rounded-xl bg-white dark:bg-[#18143F] border border-[#E2E8F0] dark:border-[#2B2363] text-[#25213D] dark:text-white focus:outline-none focus:border-[#7655F6] focus:ring-2 focus:ring-[#7655F6]/20"
                  />

                  <SmartSelect
                    ariaLabel="Filter rooms by visibility"
                    value={roomVisibilityFilter}
                    onChange={val =>
                      setRoomVisibilityFilter(val as 'All' | 'public' | 'followers_only')
                    }
                    options={[
                      { value: 'All', label: 'All Visible Rooms' },
                      { value: 'public', label: 'Public Only' },
                      { value: 'followers_only', label: 'Followers Only' },
                    ]}
                    className="w-full min-h-[44px] px-3 py-2 text-xs font-medium rounded-xl bg-white dark:bg-[#18143F] border border-[#E2E8F0] dark:border-[#2B2363] text-[#25213D] dark:text-white focus:outline-none focus:border-[#7655F6] focus:ring-2 focus:ring-[#7655F6]/20"
                  />

                  <input
                    type="text"
                    value={roomHostFilter}
                    onChange={e => setRoomHostFilter(e.target.value)}
                    placeholder="Filter by host..."
                    aria-label="Filter rooms by host name"
                    className="w-full min-h-[44px] px-3 py-2 text-xs font-medium rounded-xl bg-white dark:bg-[#18143F] border border-[#E2E8F0] dark:border-[#2B2363] text-[#25213D] dark:text-white focus:outline-none focus:border-[#7655F6]"
                  />
                </div>
              )}

              {roomsError && (
                <div className="p-4 rounded-2xl bg-white dark:bg-[#18143F] border border-rose-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-xs text-rose-600 dark:text-rose-400">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{roomsError}</span>
                  </div>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    leftIcon={<RefreshCw className="w-3.5 h-3.5" />}
                    onClick={() => reloadRooms()}
                    className="min-h-[44px] sm:min-h-[36px] shrink-0"
                  >
                    Retry
                  </Button>
                </div>
              )}

              {roomsSection === 'categories' ? (
                <CategoryGrid
                  publicLiveCounts={publicCategoryCounts}
                  publicScheduledCounts={publicScheduledCounts}
                  interestedPeopleCounts={interestedPeopleCounts}
                  showAll
                  showDescriptions
                  limitCount={22}
                  onSelectCategory={cat => {
                    setActiveTab('overview');
                    loadCategoryDetail(cat);
                  }}
                />
              ) : (
                <>
                  {/* Active Voice Rooms */}
                  {(roomsSection === 'live' || roomsSection === 'followed_hosts') && (
                    <section className="space-y-3">
                      <div className="flex items-center justify-between">
                        <h2 className="text-sm font-bold text-[#25213D] dark:text-white tabular-nums">
                          {roomsSection === 'followed_hosts'
                            ? `Live from Followed Hosts (${mergedActiveRooms.length})`
                            : `Live Voice Rooms (${mergedActiveRooms.length})`}
                        </h2>
                        {hasActiveRoomFilters && (
                          <button
                            type="button"
                            onClick={resetAllRoomFilters}
                            className="text-xs font-semibold text-[#7655F6] hover:underline cursor-pointer"
                          >
                            Reset Filters
                          </button>
                        )}
                      </div>

                      {loadingRooms && mergedActiveRooms.length === 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5" aria-busy="true">
                          {[0, 1, 2].map(idx => (
                            <div
                              key={idx}
                              className="h-36 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] animate-pulse"
                            />
                          ))}
                        </div>
                      ) : mergedActiveRooms.length === 0 ? (
                        <div className="p-8 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] text-center space-y-3">
                          <div className="w-11 h-11 rounded-2xl bg-[#7655F6]/10 text-[#7655F6] mx-auto flex items-center justify-center">
                            <Radio className="w-5 h-5" />
                          </div>
                          <div>
                            <h3 className="text-sm font-bold text-[#25213D] dark:text-white">
                              {roomsSection === 'followed_hosts'
                                ? 'No followed hosts are live right now'
                                : 'No live rooms match this filter'}
                            </h3>
                            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                              {roomsSection === 'followed_hosts'
                                ? 'Follow hosts you enjoy or check upcoming sessions below.'
                                : 'Create or schedule a speaking room, or reset your active filters.'}
                            </p>
                          </div>
                          <div className="flex flex-wrap justify-center gap-2">
                            {hasActiveRoomFilters && (
                              <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                onClick={resetAllRoomFilters}
                                className="min-h-[44px]"
                              >
                                Reset Filters
                              </Button>
                            )}
                            {onCreateRoomFromDiscover && (
                              <Button
                                type="button"
                                variant="primary"
                                size="sm"
                                leftIcon={<Plus className="w-4 h-4" />}
                                onClick={onCreateRoomFromDiscover}
                                className="min-h-[44px]"
                              >
                                Create / Schedule Room
                              </Button>
                            )}
                          </div>
                        </div>
                      ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
                          {mergedActiveRooms.map(room => renderRoomPreviewCard(room, false))}
                        </div>
                      )}
                    </section>
                  )}

                  {/* Upcoming Scheduled Rooms */}
                  {(roomsSection === 'upcoming' ||
                    (roomsSection === 'followed_hosts' && discoverScheduledRooms.length > 0)) && (
                    <section className="space-y-3">
                      <h2 className="text-sm font-bold text-[#25213D] dark:text-white tabular-nums">
                        {roomsSection === 'followed_hosts'
                          ? `Upcoming from Followed Hosts (${discoverScheduledRooms.length})`
                          : `Upcoming Scheduled Sessions (${discoverScheduledRooms.length})`}
                      </h2>
                      {loadingRooms && discoverScheduledRooms.length === 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5" aria-busy="true">
                          {[0, 1, 2].map(idx => (
                            <div
                              key={idx}
                              className="h-36 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] animate-pulse"
                            />
                          ))}
                        </div>
                      ) : discoverScheduledRooms.length === 0 ? (
                        <div className="p-8 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] text-center space-y-3">
                          <div className="w-11 h-11 rounded-2xl bg-amber-500/10 text-amber-500 mx-auto flex items-center justify-center">
                            <Calendar className="w-5 h-5" />
                          </div>
                          <div>
                            <h3 className="text-sm font-bold text-[#25213D] dark:text-white">
                              No upcoming sessions match your filters
                            </h3>
                            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                              Schedule a future voice room or broaden your filters to discover more sessions.
                            </p>
                          </div>
                          {hasActiveRoomFilters && (
                            <Button
                              type="button"
                              variant="outline"
                              size="sm"
                              onClick={resetAllRoomFilters}
                              className="min-h-[44px]"
                            >
                              Reset Filters
                            </Button>
                          )}
                        </div>
                      ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
                          {discoverScheduledRooms.map(room => renderRoomPreviewCard(room, true))}
                        </div>
                      )}
                    </section>
                  )}
                </>
              )}

              {/* Privacy Note */}
              <p className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 shrink-0" />
                <span>
                  Private rooms and 1-on-1 calls are never listed here. Category badges count public rooms only. Followers-only rooms appear only to approved followers.
                </span>
              </p>
            </div>
          )}

          {/* ========================================================== */}
          {/* TAB 4: MY NETWORK (FOLLOWING / FOLLOWERS / MUTUALS)        */}
          {/* ========================================================== */}
          {activeTab === 'network' && (
            <MyNetworkPanel
              activeSubTab={networkSubTab}
              onChangeSubTab={setNetworkSubTab}
              counts={networkCounts}
              items={networkItems}
              loading={loadingNetwork}
              error={networkError}
              onRetry={() => reloadNetwork(null, false)}
              hasMore={Boolean(networkCursor)}
              onLoadMore={() => reloadNetwork(networkCursor, true)}
              searchQuery={networkQuery}
              onSearchChange={setNetworkQuery}
              onlineOnly={networkOnlineOnly}
              onToggleOnlineOnly={setNetworkOnlineOnly}
              recentlyActiveOnly={networkRecentlyActiveOnly}
              onToggleRecentlyActiveOnly={setNetworkRecentlyActiveOnly}
              sortBy={networkSort}
              onSortChange={setNetworkSort}
              liveFriendsRooms={liveFriendsRooms}
              liveUsersMap={liveUsersMap}
              actionSubmittingUid={actionSubmittingUid}
              onViewProfile={uid => setSelectedProfileUid(uid)}
              onFollowToggle={handleFollowToggle}
              onStartChat={onStartChatWithUser}
              onJoinRoom={onJoinRoom}
              onSwitchToPeople={() => setActiveTab('people')}
            />
          )}
        </div>
      </div>

      {/* Expanded People Filters Modal */}
      <Modal
        isOpen={isFilterModalOpen}
        onClose={() => setIsFilterModalOpen(false)}
        title="Filter Language Partners"
      >
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block">
                Native Language
              </label>
              <SmartSelect
                ariaLabel="Filter by native language"
                value={selectedNativeLanguage}
                onChange={setSelectedNativeLanguage}
                options={languageFilterOptions.map(lang => ({
                  value: lang,
                  label: lang === 'All' ? 'Any Native Language' : lang,
                }))}
                className="w-full min-h-[44px] text-sm px-3.5 py-2.5 rounded-xl bg-slate-100 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] text-[#25213D] dark:text-white focus:outline-none focus:border-[#7655F6] focus:ring-2 focus:ring-[#7655F6]/20"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block">
                Learning Language
              </label>
              <SmartSelect
                ariaLabel="Filter by learning language"
                value={selectedLearningLanguage}
                onChange={setSelectedLearningLanguage}
                options={languageFilterOptions.map(lang => ({
                  value: lang,
                  label: lang === 'All' ? 'Any Learning Language' : lang,
                }))}
                className="w-full min-h-[44px] text-sm px-3.5 py-2.5 rounded-xl bg-slate-100 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] text-[#25213D] dark:text-white focus:outline-none focus:border-[#7655F6] focus:ring-2 focus:ring-[#7655F6]/20"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block">
                Proficiency Level
              </label>
              <SmartSelect
                ariaLabel="Filter by proficiency level"
                value={selectedProficiencyLevel}
                onChange={setSelectedProficiencyLevel}
                options={PROFICIENCY_FILTER_OPTIONS.map(lvl => ({
                  value: lvl,
                  label: lvl === 'All' ? 'Any Proficiency Level' : lvl,
                }))}
                className="w-full min-h-[44px] text-sm px-3.5 py-2.5 rounded-xl bg-slate-100 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] text-[#25213D] dark:text-white focus:outline-none focus:border-[#7655F6] focus:ring-2 focus:ring-[#7655F6]/20"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block">
                Country
              </label>
              <SmartSelect
                ariaLabel="Filter by country"
                value={selectedCountry}
                onChange={setSelectedCountry}
                options={[
                  { value: 'All', label: 'Any Country' },
                  ...COUNTRIES.map(c => ({
                    value: c.code,
                    label: `${c.flag} ${c.name}`,
                  })),
                ]}
                className="w-full min-h-[44px] text-sm px-3.5 py-2.5 rounded-xl bg-slate-100 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] text-[#25213D] dark:text-white focus:outline-none focus:border-[#7655F6] focus:ring-2 focus:ring-[#7655F6]/20"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block">
                Interest / Topic Category
              </label>
              <SmartSelect
                ariaLabel="Filter by topic category"
                value={selectedCategory}
                onChange={setSelectedCategory}
                options={[
                  { value: 'All', label: 'All Interests' },
                  ...CANONICAL_CATEGORIES.map(cat => ({
                    value: cat.name,
                    label: `${cat.emoji} ${cat.name}`,
                  })),
                ]}
                className="w-full min-h-[44px] text-sm px-3.5 py-2.5 rounded-xl bg-slate-100 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] text-[#25213D] dark:text-white focus:outline-none focus:border-[#7655F6] focus:ring-2 focus:ring-[#7655F6]/20"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block">
                Gender
              </label>
              <SmartSelect
                ariaLabel="Filter by gender"
                value={selectedGender}
                onChange={setSelectedGender}
                options={[
                  { value: 'All', label: 'Any' },
                  { value: 'Female', label: 'Female' },
                  { value: 'Male', label: 'Male' },
                  { value: 'Non-binary', label: 'Non-binary' },
                ]}
                className="w-full min-h-[44px] text-sm px-3.5 py-2.5 rounded-xl bg-slate-100 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] text-[#25213D] dark:text-white focus:outline-none focus:border-[#7655F6] focus:ring-2 focus:ring-[#7655F6]/20"
              />
            </div>
          </div>

          <label className="p-3 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] flex items-center justify-between gap-3 cursor-pointer min-h-[44px]">
            <span className="text-xs font-semibold text-[#25213D] dark:text-white">
              Show only partners online now
            </span>
            <input
              type="checkbox"
              checked={onlineOnlyFilter}
              onChange={e => setOnlineOnlyFilter(e.target.checked)}
              className="w-5 h-5 accent-[#7655F6] cursor-pointer"
            />
          </label>

          <div className="pt-2 border-t border-slate-200 dark:border-[#2B2363] flex items-center justify-between gap-2">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={resetAllPeopleFilters}
              className="min-h-[44px]"
            >
              Reset All
            </Button>
            <Button
              type="button"
              variant="primary"
              size="sm"
              onClick={() => setIsFilterModalOpen(false)}
              className="min-h-[44px] px-5"
            >
              Apply
            </Button>
          </div>
        </div>
      </Modal>

      {/* Room Details Modal (Live & Scheduled Sessions) */}
      <RoomDetailsModal
        room={selectedRoomDetails}
        isOpen={Boolean(selectedRoomDetails)}
        onClose={() => setSelectedRoomDetails(null)}
        currentUserId={currentUser?.uid}
        liveHostName={
          selectedRoomDetails
            ? resolveLiveDisplayName(
                liveUsersMap,
                selectedRoomDetails.hostUserId,
                selectedRoomDetails.hostName
              )
            : 'Host'
        }
        liveHostAvatar={
          selectedRoomDetails
            ? resolveLiveAvatarUrl(
                liveUsersMap,
                selectedRoomDetails.hostUserId,
                selectedRoomDetails.hostAvatar
              )
            : ''
        }
        isHostOnline={Boolean(
          selectedRoomDetails
            ? liveUsersMap[selectedRoomDetails.hostUserId]?.isOnline ??
                selectedRoomDetails.status !== 'scheduled'
            : false
        )}
        isHostFollowed={Boolean(
          selectedRoomDetails && followingUidSet.has(selectedRoomDetails.hostUserId)
        )}
        isFollowSubmitting={Boolean(
          selectedRoomDetails && actionSubmittingUid === selectedRoomDetails.hostUserId
        )}
        isInterested={selectedRoomDetails ? isRoomReminded(selectedRoomDetails) : false}
        isReminderSubmitting={Boolean(
          selectedRoomDetails && reminderSubmittingRoomId === selectedRoomDetails.id
        )}
        onJoinRoom={id => onJoinRoom?.(id)}
        onFollowHost={handleFollowToggle}
        onViewHostProfile={hostUid => {
          setSelectedRoomDetails(null);
          setSelectedProfileUid(hostUid);
        }}
        onToggleReminder={handleToggleRoomReminder}
        onStartScheduledRoom={
          isAuthenticatedUser ? handleStartScheduledRoomFromModal : undefined
        }
        onRescheduleRoom={isAuthenticatedUser ? handleRescheduleRoomFromModal : undefined}
        onCancelRoom={isAuthenticatedUser ? handleCancelRoomFromModal : undefined}
      />

      {/* Participant Profile Modal */}
      {currentUser && (
        <ParticipantProfileModal
          participantUid={selectedProfileUid}
          currentUserId={currentUser.uid}
          currentUserProfile={currentUser}
          isOpen={Boolean(selectedProfileUid)}
          onClose={() => setSelectedProfileUid(null)}
          onOpenDirectMessage={targetUser => {
            setSelectedProfileUid(null);
            onStartChatWithUser({
              uid: targetUser.uid,
              name: targetUser.displayName || targetUser.name || 'User',
              avatar: targetUser.photoURL || targetUser.avatar || '',
              language: targetUser.nativeLanguages?.[0] || 'English',
              flag: targetUser.countryFlag || '🌐',
            });
          }}
        />
      )}
    </div>
  );
};
