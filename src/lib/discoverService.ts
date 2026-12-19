import { auth } from './firebase';
import { CanonicalCategory } from '../data/categories';

export interface DiscoverPersonCard {
  uid: string;
  displayName: string;
  username?: string;
  photoURL?: string;
  bio?: string;
  nativeLanguages: string[];
  learningLanguages: string[];
  proficiencyLevels?: Record<string, string>;
  interests: string[];
  learningGoals?: string[];
  countryCode?: string;
  countryName?: string;
  countryFlag?: string;
  gender?: string | null;
  followersCount?: number;
  followingCount?: number;
  streakDays?: number;
  hoursSpoken?: number;
  totalActiveTimeMillis?: number;
  isOnline?: boolean;
  showOnlineStatus?: boolean;
  lastActiveAtMs?: number;
  isRecentlyActive?: boolean;
  isLiveStreaming?: boolean;
  currentStreamRoomId?: string;
  currentRoomTitle?: string;
  messagePrivacy?: string;
  profileVisibility?: 'public' | 'partners' | 'private';
  isFollowing?: boolean;
  isFollower?: boolean;
  isMutual?: boolean;
  matchScore?: number;
  holderLevel?: number;
  holderLevelName?: string;
  vipTier?: string;
  vipTierName?: string;
  creatorStatus?: string;
  creatorVerified?: boolean;
}

export interface DiscoverPeopleResponse {
  items: DiscoverPersonCard[];
  total: number;
  nextCursor: string | null;
}

export interface DiscoverRoomsResponse {
  activeRooms: any[];
  scheduledRooms: any[];
  categoryCounts: Record<string, number>;
  publicCategoryCounts?: Record<string, number>;
  publicScheduledCounts?: Record<string, number>;
  interestedPeopleCounts?: Record<string, number>;
}

export interface DiscoverCategoryDetailResponse {
  category: CanonicalCategory;
  interestedPeople: DiscoverPersonCard[];
  interestedPeopleCount?: number;
  liveRooms: any[];
  scheduledRooms: any[];
  publicLiveCount: number;
  publicScheduledCount: number;
}

export interface DiscoverSearchResponse {
  q: string;
  people: DiscoverPersonCard[];
  liveRooms: any[];
  scheduledRooms: any[];
  categories: CanonicalCategory[];
  networkMatches: DiscoverPersonCard[];
}

export interface DiscoverNetworkResponse {
  items: DiscoverPersonCard[];
  counts: {
    following: number;
    followers: number;
    mutuals: number;
  };
  nextCursor: string | null;
}

export interface WeeklyLeaderboardItem {
  uid: string;
  displayName: string;
  photoURL?: string;
  countryFlag?: string;
  nativeLanguages: string[];
  learningLanguages: string[];
  streakDays: number;
  hoursSpoken: number;
  activeMinutes: number;
  score: number;
  rank: number;
}

async function getAuthHeaders(): Promise<Record<string, string>> {
  const token = await auth.currentUser?.getIdToken();
  if (!token) {
    throw new Error('Authentication required');
  }
  return {
    Authorization: `Bearer ${token}`,
    Accept: 'application/json',
  };
}

export async function fetchDiscoverPeople(
  params: {
    segment?: 'for_you' | 'following' | 'languages' | 'interests' | 'online' | 'new';
    q?: string;
    language?: string;
    nativeLanguage?: string;
    learningLanguage?: string;
    proficiencyLevel?: string;
    category?: string;
    country?: string;
    gender?: string;
    onlineOnly?: boolean;
    cursor?: string | null;
    limit?: number;
  } = {},
  signal?: AbortSignal
): Promise<DiscoverPeopleResponse> {
  const headers = await getAuthHeaders();
  const qs = new URLSearchParams();
  if (params.segment) qs.set('segment', params.segment);
  if (params.q) qs.set('q', params.q);
  if (params.language) qs.set('language', params.language);
  if (params.nativeLanguage) qs.set('nativeLanguage', params.nativeLanguage);
  if (params.learningLanguage) qs.set('learningLanguage', params.learningLanguage);
  if (params.proficiencyLevel) qs.set('proficiencyLevel', params.proficiencyLevel);
  if (params.category) qs.set('category', params.category);
  if (params.country) qs.set('country', params.country);
  if (params.gender) qs.set('gender', params.gender);
  if (params.onlineOnly) qs.set('onlineOnly', 'true');
  if (params.cursor) qs.set('cursor', params.cursor);
  if (params.limit) qs.set('limit', String(params.limit));

  const res = await fetch(`/api/discover/people?${qs.toString()}`, {
    headers,
    signal,
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || `Failed to load people (${res.status})`);
  }
  return res.json();
}

export async function fetchDiscoverRooms(
  params: {
    q?: string;
    language?: string;
    category?: string;
    proficiencyLevel?: string;
    host?: string;
    visibility?: 'All' | 'public' | 'followers_only';
    section?: 'all' | 'live' | 'upcoming' | 'followed_hosts' | 'categories';
    includeScheduled?: boolean;
  } = {},
  signal?: AbortSignal
): Promise<DiscoverRoomsResponse> {
  const headers = await getAuthHeaders();
  const qs = new URLSearchParams();
  if (params.q) qs.set('q', params.q);
  if (params.language) qs.set('language', params.language);
  if (params.category) qs.set('category', params.category);
  if (params.proficiencyLevel && params.proficiencyLevel !== 'All') {
    qs.set('proficiencyLevel', params.proficiencyLevel);
  }
  if (params.host) qs.set('host', params.host);
  if (params.visibility && params.visibility !== 'All') {
    qs.set('visibility', params.visibility);
  }
  if (params.section && params.section !== 'all') {
    qs.set('section', params.section);
  }
  if (params.includeScheduled === false) qs.set('includeScheduled', 'false');

  const res = await fetch(`/api/discover/rooms?${qs.toString()}`, {
    headers,
    signal,
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || `Failed to load rooms (${res.status})`);
  }
  return res.json();
}

export async function fetchDiscoverCategoryDetail(
  categoryIdOrName: string,
  signal?: AbortSignal
): Promise<DiscoverCategoryDetailResponse> {
  const headers = await getAuthHeaders();
  const qs = new URLSearchParams({ category: categoryIdOrName });
  const res = await fetch(`/api/discover/category?${qs.toString()}`, {
    headers,
    signal,
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || `Failed to load category (${res.status})`);
  }
  return res.json();
}

export async function fetchDiscoverSearch(
  q: string,
  signal?: AbortSignal
): Promise<DiscoverSearchResponse> {
  const headers = await getAuthHeaders();
  const qs = new URLSearchParams({ q });
  const res = await fetch(`/api/discover/search?${qs.toString()}`, {
    headers,
    signal,
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || `Failed to search Discover (${res.status})`);
  }
  return res.json();
}

export async function fetchDiscoverNetwork(
  params: {
    tab?: 'following' | 'followers' | 'mutuals';
    q?: string;
    onlineOnly?: boolean;
    recentlyActiveOnly?: boolean;
    sort?: 'online_first' | 'recently_active' | 'name_asc';
    cursor?: string | null;
    limit?: number;
  } = {},
  signal?: AbortSignal
): Promise<DiscoverNetworkResponse> {
  const headers = await getAuthHeaders();
  const qs = new URLSearchParams();
  if (params.tab) qs.set('tab', params.tab);
  if (params.q) qs.set('q', params.q);
  if (params.onlineOnly) qs.set('onlineOnly', 'true');
  if (params.recentlyActiveOnly) qs.set('recentlyActiveOnly', 'true');
  if (params.sort) qs.set('sort', params.sort);
  if (params.cursor) qs.set('cursor', params.cursor);
  if (params.limit) qs.set('limit', String(params.limit));

  const res = await fetch(`/api/discover/network?${qs.toString()}`, {
    headers,
    signal,
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || `Failed to load network (${res.status})`);
  }
  return res.json();
}

export async function fetchDiscoverLeaderboard(
  signal?: AbortSignal
): Promise<WeeklyLeaderboardItem[]> {
  const headers = await getAuthHeaders();
  const res = await fetch('/api/discover/leaderboard', {
    headers,
    signal,
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || `Failed to load practice standings (${res.status})`);
  }
  const data = await res.json();
  return Array.isArray(data?.items) ? data.items : [];
}
