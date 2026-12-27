import type express from 'express';
import {
  CANONICAL_CATEGORIES,
  isExcludedLegacyCategory,
  matchesCategoryFilter,
  resolveCanonicalCategory,
} from '../src/data/categories';
import { evaluateUserOnline } from '../src/lib/presenceUtils';
import { PRIVATE_FINANCIAL_FIELDS } from '../src/lib/economyConfig';

export interface DiscoverRoutesDeps {
  app: express.Express;
  getNow: () => number;
  requireAuthUser: (
    req: express.Request,
    res: express.Response
  ) => Promise<{ uid: string; token: string; decoded: any } | null>;
  enforceRateLimit: (
    key: string,
    maxRequests: number,
    windowMs: number,
    res: express.Response,
    message: string
  ) => Promise<boolean>;
  fetchFirestoreDocWithFallback: (
    docPath: string,
    idToken?: string
  ) => Promise<{ exists: boolean; data?: Record<string, any> | null }>;
  fetchCollectionDocsWithFallback: (
    colPath: string,
    idToken?: string,
    pageSize?: number
  ) => Promise<Array<{ id: string; data: Record<string, any> }>>;
  queryDiscoverablePublicProfilesWithFallback?: (
    idToken: string,
    limitCount?: number
  ) => Promise<Array<{ id: string; data: Record<string, any> }>>;
  queryDiscoverableRoomsWithFallback?: (
    idToken: string,
    limitCount?: number
  ) => Promise<Array<{ id: string; data: Record<string, any> }>>;
  isAdminPermissionDenied: (err: any) => boolean;
}

const VALID_PROFILE_VISIBILITY = new Set(['public', 'partners', 'private']);

export function normalizeFieldLevel(
  val: any
): 'everyone' | 'followers' | 'mutual_followers' | 'only_me' {
  if (val === 'followers' || val === 'mutual_followers' || val === 'only_me') {
    return val;
  }
  return 'everyone';
}

export function canViewerSeeField(params: {
  field: string;
  fieldVisibility?: Record<string, any> | null;
  profileVisibility?: string | null;
  viewerIsFollowing: boolean;
  viewerIsFollower: boolean;
}): boolean {
  const gv = VALID_PROFILE_VISIBILITY.has(params.profileVisibility || '')
    ? params.profileVisibility
    : 'public';
  if (gv === 'private') return false;

  const isPartner = params.viewerIsFollowing || params.viewerIsFollower;
  const isMutual = params.viewerIsFollowing && params.viewerIsFollower;
  const level = normalizeFieldLevel(params.fieldVisibility?.[params.field]);

  if (level === 'only_me') return false;
  if (level === 'mutual_followers') return isMutual;
  if (level === 'followers') return isPartner;
  if (gv === 'partners') return isPartner;
  return true;
}

/**
 * Strips all sensitive PII, account emails, financial balances, payment lots,
 * and private operational fields before returning discovery user cards.
 */
export function stripProfilePIIForDiscover(
  raw: Record<string, any>,
  uid: string,
  relation: {
    viewerIsFollowing: boolean;
    viewerIsFollower: boolean;
    nowMs: number;
  }
): Record<string, any> | null {
  if (raw.accountDeleted === true || Boolean(raw.deletedAt)) {
    return null;
  }

  const profileVisibility = VALID_PROFILE_VISIBILITY.has(raw.profileVisibility)
    ? raw.profileVisibility
    : 'public';

  if (profileVisibility === 'private') {
    return null;
  }

  const isPartner = relation.viewerIsFollowing || relation.viewerIsFollower;
  if (profileVisibility === 'partners' && !isPartner) {
    return null;
  }

  const fv = raw.fieldVisibility || {};
  const canBio = canViewerSeeField({
    field: 'bio',
    fieldVisibility: fv,
    profileVisibility,
    ...relation,
  });
  const canNative = canViewerSeeField({
    field: 'nativeLanguage',
    fieldVisibility: fv,
    profileVisibility,
    ...relation,
  });
  const canLearning = canViewerSeeField({
    field: 'learningLanguage',
    fieldVisibility: fv,
    profileVisibility,
    ...relation,
  });
  const canCountry = canViewerSeeField({
    field: 'country',
    fieldVisibility: fv,
    profileVisibility,
    ...relation,
  });
  const canFollowers = canViewerSeeField({
    field: 'followers',
    fieldVisibility: fv,
    profileVisibility,
    ...relation,
  });
  const canFollowing = canViewerSeeField({
    field: 'following',
    fieldVisibility: fv,
    profileVisibility,
    ...relation,
  });
  const canOnline =
    raw.showOnlineStatus !== false &&
    canViewerSeeField({
      field: 'onlineStatus',
      fieldVisibility: fv,
      profileVisibility,
      ...relation,
    });
  const canStreak = canViewerSeeField({
    field: 'learningStreak',
    fieldVisibility: fv,
    profileVisibility,
    ...relation,
  });
  const canPracticeTime = canViewerSeeField({
    field: 'practiceTime',
    fieldVisibility: fv,
    profileVisibility,
    ...relation,
  });
  const canStreaming = canViewerSeeField({
    field: 'streamingStatus',
    fieldVisibility: fv,
    profileVisibility,
    ...relation,
  });
  const canGender = canViewerSeeField({
    field: 'gender',
    fieldVisibility: fv,
    profileVisibility,
    ...relation,
  });

  const RECENTLY_ACTIVE_WINDOW_MS = 24 * 60 * 60 * 1000;
  const rawLastActiveMs = canOnline
    ? Math.max(
        parseTimestampMs(raw.lastActiveAt),
        parseTimestampMs(raw.lastSeenAt),
        parseTimestampMs(raw.lastSeen)
      )
    : 0;
  const computedIsOnline = canOnline ? evaluateUserOnline(raw, relation.nowMs) : false;
  const computedIsRecentlyActive =
    canOnline &&
    (computedIsOnline ||
      (rawLastActiveMs > 0 && relation.nowMs - rawLastActiveMs <= RECENTLY_ACTIVE_WINDOW_MS));

  const ps = raw.prestigeSettings || {};
  const safeInterests = Array.isArray(raw.interests)
    ? raw.interests.filter((i: any) => typeof i === 'string' && !isExcludedLegacyCategory(i))
    : [];

  const out: Record<string, any> = {
    uid,
    displayName:
      typeof raw.displayName === 'string' && raw.displayName.trim()
        ? raw.displayName.trim()
        : 'Language Learner',
    username:
      typeof raw.username === 'string' && raw.username.trim()
        ? raw.username.trim()
        : undefined,
    photoURL: typeof raw.photoURL === 'string' ? raw.photoURL : '',
    bio: canBio && typeof raw.bio === 'string' ? raw.bio : '',
    nativeLanguages: canNative && Array.isArray(raw.nativeLanguages) ? raw.nativeLanguages : [],
    learningLanguages: canLearning && Array.isArray(raw.learningLanguages) ? raw.learningLanguages : [],
    proficiencyLevels:
      canLearning && raw.proficiencyLevels && typeof raw.proficiencyLevels === 'object'
        ? raw.proficiencyLevels
        : {},
    interests: safeInterests,
    learningGoals: Array.isArray(raw.learningGoals) ? raw.learningGoals : [],
    countryCode: canCountry ? raw.countryCode || undefined : undefined,
    countryName: canCountry ? raw.countryName || undefined : undefined,
    countryFlag: canCountry ? raw.countryFlag || undefined : undefined,
    gender:
      canGender &&
      typeof raw.gender === 'string' &&
      raw.gender.trim() &&
      raw.gender.trim().toLowerCase() !== 'prefer_not_to_say'
        ? raw.gender.trim()
        : null,
    followersCount:
      canFollowers && typeof raw.followersCount === 'number' ? raw.followersCount : undefined,
    followingCount:
      canFollowing && typeof raw.followingCount === 'number' ? raw.followingCount : undefined,
    streakDays: canStreak && typeof raw.streakDays === 'number' ? raw.streakDays : 0,
    hoursSpoken: canPracticeTime && typeof raw.hoursSpoken === 'number' ? raw.hoursSpoken : 0,
    totalActiveTimeMillis:
      canPracticeTime && typeof raw.totalActiveTimeMillis === 'number'
        ? raw.totalActiveTimeMillis
        : 0,
    isOnline: computedIsOnline,
    showOnlineStatus: canOnline,
    lastActiveAtMs: canOnline && rawLastActiveMs > 0 ? rawLastActiveMs : undefined,
    isRecentlyActive: computedIsRecentlyActive,
    isLiveStreaming: canStreaming ? Boolean(raw.isLiveStreaming) : false,
    currentStreamRoomId: canStreaming ? raw.currentStreamRoomId || undefined : undefined,
    messagePrivacy: typeof raw.messagePrivacy === 'string' ? raw.messagePrivacy : 'mutual_followers',
    profileVisibility,
    isFollowing: relation.viewerIsFollowing,
    isFollower: relation.viewerIsFollower,
    isMutual: relation.viewerIsFollowing && relation.viewerIsFollower,
    holderLevel: ps.showHolderBadge !== false ? raw.holderLevel : undefined,
    holderLevelName: ps.showHolderBadge !== false ? raw.holderLevelName : undefined,
    vipTier: ps.showVipBadge !== false ? raw.vipTier : 'none',
    vipTierName: ps.showVipBadge !== false ? raw.vipTierName : undefined,
    creatorStatus: ps.showCreatorBadge !== false ? raw.creatorStatus : undefined,
    creatorVerified: ps.showVerifiedBadge !== false ? Boolean(raw.creatorVerified) : false,
    createdAtMs: parseTimestampMs(raw.createdAt) || 0,
  };

  for (const field of PRIVATE_FINANCIAL_FIELDS) {
    delete out[field];
  }
  delete out.email;

  return out;
}

const PUBLIC_BADGE_KEYS = [
  'creatorStatus',
  'creatorVerified',
  'vipTier',
  'vipTierName',
  'holderLevel',
  'holderLevelName',
] as const;

function claimsPublicBadge(data: Record<string, any>): boolean {
  // Ordinary users carry the default names 'Standard' and 'None', which need no extra read.
  return (
    Boolean(data.creatorVerified) ||
    (Boolean(data.creatorStatus) && data.creatorStatus !== 'none') ||
    (Boolean(data.vipTier) && data.vipTier !== 'none') ||
    Boolean(data.holderLevel) ||
    (Boolean(data.vipTierName) && data.vipTierName !== 'None') ||
    (Boolean(data.holderLevelName) && data.holderLevelName !== 'Standard')
  );
}

/** Firestore rules accept this marker only from the version that compares every badge with the protected document. */
function hasConfirmedBadges(publicData: Record<string, any>): boolean {
  return publicData.badgeCheck === 1;
}

/** Keeps only badges that the protected document holds. Without that document no badge is shown. */
export function withConfirmedBadges(
  publicData: Record<string, any>,
  protectedData: Record<string, any> | null | undefined
): Record<string, any> {
  const confirmed = { ...publicData };
  for (const key of PUBLIC_BADGE_KEYS) {
    if (protectedData?.[key] === undefined) delete confirmed[key];
    else confirmed[key] = protectedData[key];
  }
  return confirmed;
}

export function parseTimestampMs(val: any): number {
  if (!val) return 0;
  if (typeof val === 'number' && Number.isFinite(val)) return val;
  if (typeof val?.toMillis === 'function') return val.toMillis();
  if (typeof val?.seconds === 'number') return val.seconds * 1000;
  if (val instanceof Date) return val.getTime();
  if (typeof val === 'string') {
    const t = Date.parse(val);
    return Number.isNaN(t) ? 0 : t;
  }
  return 0;
}

export function isPrivateCallOrHiddenRoom(
  roomId: string,
  room: Record<string, any>,
  viewerUid: string,
  followingSet: Set<string>
): boolean {
  if (!room || !roomId) return true;
  if (roomId.startsWith('call_')) return true;
  if (room.category === 'Private' || room.purpose === 'Private Call') return true;
  if (isExcludedLegacyCategory(room.category) || isExcludedLegacyCategory(room.purpose)) {
    return true;
  }

  const visibility = room.visibility || 'public';
  const isParticipant =
    room.hostUserId === viewerUid ||
    room.currentHostUid === viewerUid ||
    (Array.isArray(room.coHostUids) && room.coHostUids.includes(viewerUid)) ||
    (Array.isArray(room.moderatorUids) && room.moderatorUids.includes(viewerUid)) ||
    (Array.isArray(room.speakerUids) && room.speakerUids.includes(viewerUid)) ||
    (Array.isArray(room.listenerUids) && room.listenerUids.includes(viewerUid)) ||
    (Array.isArray(room.invitedListenerUids) && room.invitedListenerUids.includes(viewerUid));

  if (visibility === 'private') {
    return !isParticipant;
  }
  if (visibility === 'followers_only') {
    return !isParticipant && !followingSet.has(room.hostUserId);
  }
  return false;
}

export function isLiveDiscoveryRoomActive(
  room: Record<string, any>,
  nowMs: number
): boolean {
  if (!room) return false;
  if (
    room.status === 'closed' ||
    room.status === 'ended' ||
    room.status === 'closing'
  ) {
    return false;
  }
  if (
    room.cleanupStatus === 'pending' ||
    room.cleanupStatus === 'processing' ||
    room.cleanupStatus === 'completed'
  ) {
    return false;
  }
  const emptySinceMs = parseTimestampMs(room.emptySince);
  if (emptySinceMs > 0 && nowMs - emptySinceMs > 3 * 60 * 1000) {
    return false;
  }
  const lastActivityMs = parseTimestampMs(room.lastActivityAt) || parseTimestampMs(room.createdAt);
  if ((room.participantsCount || 0) === 0 && lastActivityMs > 0 && nowMs - lastActivityMs > 15 * 60 * 1000) {
    return false;
  }
  if (
    !room.isScheduled &&
    (room.participantsCount || 0) <= 1 &&
    Boolean(room.hostDisconnectedAt) &&
    lastActivityMs > 0 &&
    nowMs - lastActivityMs > 10 * 60 * 1000
  ) {
    return false;
  }
  return room.status === 'active' || room.status === 'scheduled' || room.status === 'empty_grace_period';
}

export function computeLanguageMatchScore(
  viewer: Record<string, any> | null | undefined,
  candidate: Record<string, any>
): number {
  if (!viewer) return 0;
  let score = 0;
  const vLearn = new Set<string>(
    (viewer.learningLanguages || []).map((l: string) => String(l).toLowerCase())
  );
  const vNative = new Set<string>(
    (viewer.nativeLanguages || []).map((l: string) => String(l).toLowerCase())
  );
  const cNative = (candidate.nativeLanguages || []).map((l: string) => String(l).toLowerCase());
  const cLearn = (candidate.learningLanguages || []).map((l: string) => String(l).toLowerCase());

  for (const nl of cNative) {
    if (vLearn.has(nl)) score += 35;
  }
  for (const ll of cLearn) {
    if (vNative.has(ll)) score += 25;
  }

  const vInterests = new Set<string>(
    (viewer.interests || [])
      .map((i: string) => resolveCanonicalCategory(i)?.id || i.toLowerCase())
  );
  for (const ci of candidate.interests || []) {
    const cid = resolveCanonicalCategory(ci)?.id || String(ci).toLowerCase();
    if (vInterests.has(cid)) score += 10;
  }

  if (candidate.isOnline) score += 15;
  if (candidate.isMutual) score += 12;
  else if (candidate.isFollowing || candidate.isFollower) score += 6;
  return score;
}

export interface PeopleFilterParams {
  segment?: string;
  q?: string;
  language?: string;
  nativeLanguage?: string;
  learningLanguage?: string;
  proficiencyLevel?: string;
  category?: string;
  country?: string;
  gender?: string;
  onlineOnly?: boolean;
}

/**
 * Applies user search & filters STRICTLY on already PII-stripped profiles so
 * restricted fields (e.g. country / onlineStatus set to 'only_me') cannot be inferred.
 */
export function matchesPeopleDiscoveryFilters(
  user: Record<string, any>,
  filters: PeopleFilterParams,
  viewerProfile?: Record<string, any> | null
): boolean {
  const q = String(filters.q || '').trim().toLowerCase();
  const language = String(filters.language || 'All').trim();
  const nativeLanguage = String(filters.nativeLanguage || 'All').trim();
  const learningLanguage = String(filters.learningLanguage || 'All').trim();
  const proficiencyLevel = String(filters.proficiencyLevel || 'All').trim();
  const category = String(filters.category || 'All').trim();
  const country = String(filters.country || 'All').trim();
  const gender = String(filters.gender || 'All').trim();
  const segment = String(filters.segment || 'for_you');

  if (q) {
    const hay = [
      user.displayName || '',
      user.username || '',
      user.bio || '',
      user.countryName || '',
      user.countryCode || '',
      ...(user.nativeLanguages || []),
      ...(user.learningLanguages || []),
      ...(user.interests || []),
    ]
      .join(' ')
      .toLowerCase();
    if (!hay.includes(q)) return false;
  }

  if (language && language !== 'All') {
    const langLower = language.toLowerCase();
    const hasLang =
      (user.nativeLanguages || []).some((l: string) => l.toLowerCase() === langLower) ||
      (user.learningLanguages || []).some((l: string) => l.toLowerCase() === langLower);
    if (!hasLang) return false;
  }

  if (nativeLanguage && nativeLanguage !== 'All') {
    const nlLower = nativeLanguage.toLowerCase();
    if (!(user.nativeLanguages || []).some((l: string) => l.toLowerCase() === nlLower)) {
      return false;
    }
  }

  if (learningLanguage && learningLanguage !== 'All') {
    const llLower = learningLanguage.toLowerCase();
    if (!(user.learningLanguages || []).some((l: string) => l.toLowerCase() === llLower)) {
      return false;
    }
  }

  if (proficiencyLevel && proficiencyLevel !== 'All') {
    const targetLevel = proficiencyLevel.toLowerCase();
    const levelsMap = user.proficiencyLevels && typeof user.proficiencyLevels === 'object'
      ? user.proficiencyLevels
      : {};
    if (learningLanguage && learningLanguage !== 'All') {
      const matchedEntry = Object.entries(levelsMap).find(
        ([k]) => k.toLowerCase() === learningLanguage.toLowerCase()
      );
      if (!matchedEntry || String(matchedEntry[1] || '').toLowerCase() !== targetLevel) {
        return false;
      }
    } else {
      const hasAnyLevel = Object.values(levelsMap).some(
        v => String(v || '').toLowerCase() === targetLevel
      );
      if (!hasAnyLevel) return false;
    }
  }

  if (category && category !== 'All') {
    const matchesCat = matchesCategoryFilter({ interests: user.interests || [] }, category);
    if (!matchesCat) return false;
  }

  if (country && country !== 'All') {
    const cLower = country.toLowerCase();
    const uCode = String(user.countryCode || '').toLowerCase();
    const uName = String(user.countryName || '').toLowerCase();
    // Hidden country (fieldVisibility.country restricted) yields undefined uCode/uName -> fails match safely
    if (!uCode && !uName) return false;
    if (uCode !== cLower && uName !== cLower) return false;
  }

  if (gender && gender !== 'All') {
    if (!user.gender || user.gender.toLowerCase() !== gender.toLowerCase()) {
      return false;
    }
  }

  if (filters.onlineOnly && !user.isOnline) {
    return false;
  }

  if (segment === 'following') {
    return Boolean(user.isFollowing);
  }
  if (segment === 'online') {
    return Boolean(user.isOnline);
  }
  if (segment === 'languages') {
    const vLearn = new Set((viewerProfile?.learningLanguages || []).map((l: string) => l.toLowerCase()));
    const vNative = new Set((viewerProfile?.nativeLanguages || []).map((l: string) => l.toLowerCase()));
    const reciprocal =
      (user.nativeLanguages || []).some((l: string) => vLearn.has(l.toLowerCase())) ||
      (user.learningLanguages || []).some((l: string) => vNative.has(l.toLowerCase()));
    return vLearn.size === 0 && vNative.size === 0 ? true : reciprocal;
  }
  if (segment === 'interests') {
    const vCats = new Set(
      (viewerProfile?.interests || [])
        .map((i: string) => resolveCanonicalCategory(i)?.id)
        .filter(Boolean)
    );
    if (vCats.size === 0) return (user.interests || []).length > 0;
    return (user.interests || []).some((ci: string) => {
      const c = resolveCanonicalCategory(ci);
      return c && vCats.has(c.id);
    });
  }

  return true;
}

export function registerDiscoverRoutes(deps: DiscoverRoutesDeps): void {
  const {
    app,
    getNow,
    requireAuthUser,
    enforceRateLimit,
    fetchFirestoreDocWithFallback,
    fetchCollectionDocsWithFallback,
    queryDiscoverablePublicProfilesWithFallback,
    queryDiscoverableRoomsWithFallback,
    isAdminPermissionDenied,
  } = deps;

  function isPermissionErr(err: any): boolean {
    if (!err) return false;
    if (isAdminPermissionDenied(err)) return true;
    if (err?.statusCode === 403) return true;
    const msg = String(err?.message || '').toLowerCase();
    return msg.includes('permission denied') || msg.includes('403') || msg.includes('forbidden');
  }

  /** An empty list would look like "you follow nobody", so the server log must say that the read failed. */
  const emptyAfterLogging = (list: string) => (err: any): Array<{ id: string; data: Record<string, any> }> => {
    console.warn(`[Discover]: "${list}" could not be read (${err?.statusCode ?? err?.code ?? 'no status'}).`);
    return [];
  };

  async function loadViewerGraph(viewerUid: string, idToken: string) {
    const [
      viewerSnap,
      followingDocs,
      followerDocs,
      viewerBlockedDocs,
    ] = await Promise.all([
      fetchFirestoreDocWithFallback(`users/${viewerUid}`, idToken).catch(() => ({ exists: false, data: undefined })),
      fetchCollectionDocsWithFallback(`users/${viewerUid}/following`, idToken, 250).catch(emptyAfterLogging('following')),
      fetchCollectionDocsWithFallback(`users/${viewerUid}/followers`, idToken, 250).catch(emptyAfterLogging('followers')),
      fetchCollectionDocsWithFallback(`users/${viewerUid}/blocks`, idToken, 250).catch(emptyAfterLogging('blocks')),
    ]);

    return {
      viewerProfile: viewerSnap.exists ? viewerSnap.data : undefined,
      followingSet: new Set(followingDocs.map(d => d.id)),
      followerSet: new Set(followerDocs.map(d => d.id)),
      blockedByViewerSet: new Set(viewerBlockedDocs.map(d => d.id)),
      followingDocs,
      followerDocs,
    };
  }

  async function loadDiscoverableRooms(idToken: string, limitCount = 50) {
    if (queryDiscoverableRoomsWithFallback) {
      return queryDiscoverableRoomsWithFallback(idToken, limitCount);
    }
    return fetchCollectionDocsWithFallback('rooms', idToken, Math.min(limitCount, 50));
  }

  /**
   * Loads discoverable user records without relaxing `users` collection listing rules:
   * 1) Queries PII-free `publicProfiles` (accessible to all signed-in users via rules)
   * 2) Queries `users` (succeeds for admins/service-account; returns 403 on Starter Tier non-admin REST)
   * 3) When `users` list is restricted, merges known non-private UIDs (following/followers/public room hosts)
   *    via `users/{uid}` single-doc `get` (allowed for signed-in users) so discovery works seamlessly.
   * Re-throws real transport/availability outages instead of masking them as empty lists.
   */
  async function loadDiscoverableCandidates(
    viewerUid: string,
    idToken: string,
    graph: Awaited<ReturnType<typeof loadViewerGraph>>,
    limitCount = 60
  ): Promise<Array<{ id: string; data: Record<string, any> }>> {
    let publicErr: any = null;
    let usersErr: any = null;

    const publicQueryPromise = (
      queryDiscoverablePublicProfilesWithFallback
        ? queryDiscoverablePublicProfilesWithFallback(idToken, Math.min(limitCount, 60))
        : fetchCollectionDocsWithFallback('publicProfiles', idToken, Math.min(limitCount, 60))
    ).catch(err => {
      publicErr = err;
      emptyAfterLogging('publicProfiles')(err);
      return null;
    });

    const usersListPromise = fetchCollectionDocsWithFallback('users', idToken, Math.min(limitCount, 120)).catch(
      err => {
        usersErr = err;
        return null;
      }
    );

    const [publicDocs, usersDocs] = await Promise.all([publicQueryPromise, usersListPromise]);

    // If BOTH failed with non-permission errors (network outage / 503), surface the error honestly!
    if (publicDocs === null && usersDocs === null) {
      const bothPermissionOnly = isPermissionErr(publicErr) && isPermissionErr(usersErr);
      if (!bothPermissionOnly) {
        throw publicErr || usersErr || new Error('Discovery directory unavailable');
      }
    }

    const byUid = new Map<string, Record<string, any>>();
    for (const doc of publicDocs || []) {
      if (doc?.id && doc?.data) {
        byUid.set(doc.id, doc.data);
      }
    }
    for (const doc of usersDocs || []) {
      if (doc?.id && doc?.data) {
        byUid.set(doc.id, { ...(byUid.get(doc.id) || {}), ...doc.data });
      }
    }

    // Starter-tier non-admin enrichment via allowed single-doc `users/{uid}` gets when `users` list is 403
    if (usersDocs === null) {
      const candidateSeedUids = new Set<string>();
      for (const uid of graph.followingSet) candidateSeedUids.add(uid);
      for (const uid of graph.followerSet) candidateSeedUids.add(uid);

      const roomDocs = await loadDiscoverableRooms(idToken, 40).catch(() => []);
      for (const r of roomDocs) {
        if (typeof r.data?.hostUserId === 'string') candidateSeedUids.add(r.data.hostUserId);
        if (Array.isArray(r.data?.speakerUids)) {
          for (const sUid of r.data.speakerUids) {
            if (typeof sUid === 'string') candidateSeedUids.add(sUid);
          }
        }
      }

      const missingUids = Array.from(candidateSeedUids)
        .filter(uid => uid && uid !== viewerUid && !byUid.has(uid) && !graph.blockedByViewerSet.has(uid))
        .slice(0, 30);

      if (missingUids.length > 0) {
        const fetched = await Promise.all(
          missingUids.map(async uid => {
            return { uid, data: await loadProfile(uid, idToken, graph.followingSet.has(uid)) };
          })
        );
        for (const item of fetched) {
          if (item.data) {
            byUid.set(item.uid, item.data);
          }
        }
      }
    }

    // Followers also see the fields that a person keeps out of the public copy.
    if (usersDocs === null) {
      await Promise.all(
        (publicDocs || [])
          .filter(doc => doc?.id && doc?.data && graph.followingSet.has(doc.id))
          .map(async doc => {
            byUid.set(doc.id, { ...byUid.get(doc.id), ...(await loadRestrictedFields(doc.id, idToken, doc.data)) });
          })
      );
    }

    // A badge seen only in publicProfiles is confirmed against the protected users/{uid} document.
    const confirmedUids = new Set((usersDocs || []).map(doc => doc.id));
    await Promise.all(
      (publicDocs || [])
        .filter(doc => doc?.id && doc?.data && !confirmedUids.has(doc.id) && claimsPublicBadge(doc.data) && !hasConfirmedBadges(doc.data))
        .map(async doc => {
          const snap = await fetchFirestoreDocWithFallback(`users/${doc.id}`, idToken).catch(() => null);
          byUid.set(doc.id, withConfirmedBadges(byUid.get(doc.id) || doc.data, snap?.exists ? snap.data : null));
        })
    );

    return Array.from(byUid.entries()).map(([id, data]) => ({ id, data }));
  }

  /** Another person's profile: users/{uid} where the caller may read it, otherwise their public copy. */
  async function loadProfile(uid: string, idToken: string, isFollowed: boolean): Promise<Record<string, any> | undefined> {
    const read = (path: string) => fetchFirestoreDocWithFallback(path, idToken).catch(() => null);
    const user = await read(`users/${uid}`);
    if (user?.exists && user.data) return user.data;
    const shared = await read(`publicProfiles/${uid}`);
    if (!shared?.exists || !shared.data) return undefined;
    const base = hasConfirmedBadges(shared.data) ? shared.data : withConfirmedBadges(shared.data, null);
    return isFollowed ? { ...base, ...(await loadRestrictedFields(uid, idToken, shared.data)) } : base;
  }

  /** Fields that their owner shows to followers only. Firestore rules refuse them to anyone else. */
  async function loadRestrictedFields(uid: string, idToken: string, base: Record<string, any>): Promise<Record<string, any>> {
    const levels = Object.values(base.fieldVisibility || {});
    if (base.profileVisibility !== 'partners' && !levels.some(l => l === 'followers' || l === 'mutual_followers')) return {};
    const copies = await Promise.all(
      ['followers', 'mutual_followers'].map(audience =>
        fetchFirestoreDocWithFallback(`publicProfiles/${uid}/restricted/${audience}`, idToken).catch(() => null)
      )
    );
    const { updatedAt: _updatedAt, ...fields } = Object.assign({}, ...copies.map(c => (c?.exists ? c.data : {})));
    return fields;
  }

  async function isBlockedByCandidate(
    candidateUid: string,
    viewerUid: string,
    idToken: string
  ): Promise<boolean> {
    try {
      const snap = await fetchFirestoreDocWithFallback(
        `users/${candidateUid}/blocks/${viewerUid}`,
        idToken
      );
      return Boolean(snap.exists);
    } catch {
      return false;
    }
  }

  async function resolveSanitizedPeople(
    viewerUid: string,
    idToken: string,
    graph: Awaited<ReturnType<typeof loadViewerGraph>>,
    nowMs: number,
    includeSelf = false
  ): Promise<Array<Record<string, any>>> {
    const rawUsers = await loadDiscoverableCandidates(viewerUid, idToken, graph, 120);
    const preliminary = rawUsers.filter(
      d => (includeSelf || d.id !== viewerUid) && !graph.blockedByViewerSet.has(d.id)
    );

    const blockChecks = await Promise.all(
      preliminary.map(async item => ({
        item,
        blocked:
          item.id === viewerUid
            ? false
            : await isBlockedByCandidate(item.id, viewerUid, idToken),
      }))
    );

    const safeProfiles: Array<Record<string, any>> = [];
    for (const { item, blocked } of blockChecks) {
      if (blocked) continue;
      if (item.id === viewerUid && includeSelf) {
        const raw = item.data;
        const selfCard = stripProfilePIIForDiscover(
          { ...raw, profileVisibility: 'public' },
          item.id,
          { viewerIsFollowing: true, viewerIsFollower: true, nowMs }
        );
        if (selfCard) {
          selfCard.isSelf = true;
          safeProfiles.push(selfCard);
        }
        continue;
      }

      const sanitized = stripProfilePIIForDiscover(item.data, item.id, {
        viewerIsFollowing: graph.followingSet.has(item.id),
        viewerIsFollower: graph.followerSet.has(item.id),
        nowMs,
      });
      if (!sanitized) continue;
      sanitized.matchScore = computeLanguageMatchScore(graph.viewerProfile, sanitized);
      safeProfiles.push(sanitized);
    }

    return safeProfiles;
  }

  function processRoomsList(
    rawRooms: Array<{ id: string; data: Record<string, any> }>,
    viewerUid: string,
    followingSet: Set<string>,
    blockedByViewerSet: Set<string>,
    nowMs: number
  ) {
    const categoryCounts: Record<string, number> = {};
    const publicCategoryCounts: Record<string, number> = {};
    const publicScheduledCounts: Record<string, number> = {};
    const allActive: any[] = [];
    const allScheduled: any[] = [];

    for (const docItem of rawRooms) {
      const room: Record<string, any> = { ...docItem.data, id: docItem.data.id || docItem.id };
      if (isPrivateCallOrHiddenRoom(docItem.id, room, viewerUid, followingSet)) {
        continue;
      }
      if (blockedByViewerSet.has(room.hostUserId)) {
        continue;
      }
      if (!isLiveDiscoveryRoomActive(room, nowMs)) {
        continue;
      }

      const resolvedCat =
        resolveCanonicalCategory(room.category) ||
        resolveCanonicalCategory(room.purpose) ||
        resolveCanonicalCategory('language_practice');

      const visibility = room.visibility || 'public';
      const isPublic = visibility === 'public';

      if (resolvedCat) {
        if (room.status === 'scheduled') {
          if (isPublic) {
            publicScheduledCounts[resolvedCat.id] = (publicScheduledCounts[resolvedCat.id] || 0) + 1;
          }
        } else {
          categoryCounts[resolvedCat.id] = (categoryCounts[resolvedCat.id] || 0) + 1;
          if (isPublic) {
            publicCategoryCounts[resolvedCat.id] = (publicCategoryCounts[resolvedCat.id] || 0) + 1;
          }
        }
      }

      const sanitizedRoom = {
        ...room,
        id: docItem.id,
        visibility,
        canonicalCategoryId: resolvedCat?.id || 'language_practice',
        canonicalCategoryName: resolvedCat?.name || 'Language Practice',
        isHostFollowed: followingSet.has(room.hostUserId),
        interestedCount: Array.isArray(room.interestedUids) ? room.interestedUids.length : 0,
        isInterested: Array.isArray(room.interestedUids) && room.interestedUids.includes(viewerUid),
        createdAtMs: parseTimestampMs(room.createdAt),
      };

      if (room.status === 'scheduled') {
        allScheduled.push(sanitizedRoom);
      } else {
        allActive.push(sanitizedRoom);
      }
    }

    allActive.sort((a, b) => (b.createdAtMs || 0) - (a.createdAtMs || 0));
    allScheduled.sort(
      (a, b) => parseTimestampMs(a.scheduledStartTime) - parseTimestampMs(b.scheduledStartTime)
    );

    return {
      allActive,
      allScheduled,
      categoryCounts,
      publicCategoryCounts,
      publicScheduledCounts,
    };
  }

  // ----------------------------------------------------
  // 1. GET /api/discover/people
  // ----------------------------------------------------
  app.get('/api/discover/people', async (req, res) => {
    const authUser = await requireAuthUser(req, res);
    if (!authUser) return;

    const rateOk = await enforceRateLimit(
      `discover_people:${authUser.uid}`,
      60,
      60_000,
      res,
      'Too many discovery requests. Please wait a moment.'
    );
    if (!rateOk) return;

    try {
      const segment = String(req.query.segment || 'for_you');
      const filters: PeopleFilterParams = {
        segment,
        q: String(req.query.q || ''),
        language: String(req.query.language || 'All'),
        nativeLanguage: String(req.query.nativeLanguage || 'All'),
        learningLanguage: String(req.query.learningLanguage || 'All'),
        proficiencyLevel: String(req.query.proficiencyLevel || 'All'),
        category: String(req.query.category || req.query.interest || 'All'),
        country: String(req.query.country || 'All'),
        gender: String(req.query.gender || 'All'),
        onlineOnly: String(req.query.onlineOnly || '').toLowerCase() === 'true' || req.query.onlineOnly === '1',
      };
      const cursor = Math.max(0, Number.parseInt(String(req.query.cursor || '0'), 10) || 0);
      const limitCount = Math.min(40, Math.max(1, Number.parseInt(String(req.query.limit || '24'), 10) || 24));
      const nowMs = getNow();

      const graph = await loadViewerGraph(authUser.uid, authUser.token);
      const safeProfiles = await resolveSanitizedPeople(authUser.uid, authUser.token, graph, nowMs);

      const filtered = safeProfiles.filter(user =>
        matchesPeopleDiscoveryFilters(user, filters, graph.viewerProfile)
      );

      if (segment === 'new') {
        filtered.sort((a, b) => (b.createdAtMs || 0) - (a.createdAtMs || 0));
      } else {
        filtered.sort((a, b) => {
          if (b.matchScore !== a.matchScore) return b.matchScore - a.matchScore;
          if (Boolean(b.isOnline) !== Boolean(a.isOnline)) return b.isOnline ? 1 : -1;
          return (b.createdAtMs || 0) - (a.createdAtMs || 0);
        });
      }

      const pageItems = filtered.slice(cursor, cursor + limitCount);
      const nextCursor = cursor + limitCount < filtered.length ? String(cursor + limitCount) : null;

      return res.status(200).json({
        items: pageItems,
        total: filtered.length,
        nextCursor,
      });
    } catch (err: any) {
      if (isPermissionErr(err)) {
        return res.status(503).json({ error: 'Discovery directory is temporarily unavailable.' });
      }
      console.error('[Discover People Error]:', err?.message || err);
      return res.status(503).json({ error: 'Failed to load discovery profiles. Please retry.' });
    }
  });

  // ----------------------------------------------------
  // 2. GET /api/discover/group-candidates
  // ----------------------------------------------------
  app.get('/api/discover/group-candidates', async (req, res) => {
    const authUser = await requireAuthUser(req, res);
    if (!authUser) return;

    const rateOk = await enforceRateLimit(
      `discover_group_candidates:${authUser.uid}`,
      40,
      60_000,
      res,
      'Too many requests. Please try again shortly.'
    );
    if (!rateOk) return;

    try {
      const nowMs = getNow();
      const graph = await loadViewerGraph(authUser.uid, authUser.token);
      const rawUsers = await loadDiscoverableCandidates(authUser.uid, authUser.token, graph, 100);

      const preliminary = rawUsers.filter(
        d => d.id !== authUser.uid && !graph.blockedByViewerSet.has(d.id)
      );
      const blockChecks = await Promise.all(
        preliminary.map(async item => ({
          item,
          blocked: await isBlockedByCandidate(item.id, authUser.uid, authUser.token),
        }))
      );

      const items: any[] = [];
      for (const { item, blocked } of blockChecks) {
        if (blocked) continue;
        const d = item.data;
        if ((d.profileVisibility || 'public') === 'private') continue;

        const isFollowing = graph.followingSet.has(item.id);
        const isFollower = graph.followerSet.has(item.id);
        const sanitized = stripProfilePIIForDiscover(d, item.id, {
          viewerIsFollowing: isFollowing,
          viewerIsFollower: isFollower,
          nowMs,
        });
        if (!sanitized) continue;

        items.push({
          uid: item.id,
          displayName: sanitized.displayName,
          username:
            sanitized.username ||
            sanitized.displayName.toLowerCase().replace(/[^a-z0-9]/g, '_'),
          photoURL: sanitized.photoURL || '',
          nativeLanguages: sanitized.nativeLanguages || [],
          learningLanguages: sanitized.learningLanguages || [],
          profileVisibility: sanitized.profileVisibility,
          groupDiscovery: {
            allowMemberSuggestions: d.groupDiscovery?.allowMemberSuggestions !== false,
            allowFollowerDiscovery: d.groupDiscovery?.allowFollowerDiscovery !== false,
            allowUsernameDiscovery: d.groupDiscovery?.allowUsernameDiscovery !== false,
            allowGroupInvitations: d.groupDiscovery?.allowGroupInvitations !== false && d.messagePrivacy !== 'nobody',
            requireJoinApproval: Boolean(d.groupDiscovery?.requireJoinApproval),
          },
          isFollowing,
          isFollower,
          isMutual: isFollowing && isFollower,
        });
      }

      return res.status(200).json({ items });
    } catch (err: any) {
      console.error('[Discover Group Candidates Error]:', err?.message || err);
      return res.status(503).json({ error: 'Failed to load group candidates.' });
    }
  });

  // ----------------------------------------------------
  // 3. GET /api/discover/rooms
  // ----------------------------------------------------
  app.get('/api/discover/rooms', async (req, res) => {
    const authUser = await requireAuthUser(req, res);
    if (!authUser) return;

    const rateOk = await enforceRateLimit(
      `discover_rooms:${authUser.uid}`,
      60,
      60_000,
      res,
      'Too many room discovery requests.'
    );
    if (!rateOk) return;

    try {
      const q = String(req.query.q || '').trim().toLowerCase();
      const language = String(req.query.language || 'All').trim();
      const category = String(req.query.category || 'All').trim();
      const proficiencyLevel = String(req.query.proficiencyLevel || 'All').trim();
      const host = String(req.query.host || '').trim().toLowerCase();
      const visibilityFilter = String(req.query.visibility || 'All').trim().toLowerCase();
      const section = String(req.query.section || 'all').trim().toLowerCase();
      const includeScheduled = String(req.query.includeScheduled || 'true') !== 'false';
      const nowMs = getNow();

      const graph = await loadViewerGraph(authUser.uid, authUser.token);
      const [rawRooms, safePeople] = await Promise.all([
        loadDiscoverableRooms(authUser.token, 50),
        resolveSanitizedPeople(authUser.uid, authUser.token, graph, nowMs).catch(() => []),
      ]);

      const {
        allActive,
        allScheduled,
        categoryCounts,
        publicCategoryCounts,
        publicScheduledCounts,
      } = processRoomsList(
        rawRooms,
        authUser.uid,
        graph.followingSet,
        graph.blockedByViewerSet,
        nowMs
      );

      // Count discoverable interested people per canonical category (privacy-safe)
      const interestedPeopleCounts: Record<string, number> = {};
      for (const person of safePeople) {
        const matchedCatIds = new Set<string>();
        for (const interest of person.interests || []) {
          const cat = resolveCanonicalCategory(interest);
          if (cat) matchedCatIds.add(cat.id);
        }
        for (const catId of matchedCatIds) {
          interestedPeopleCounts[catId] = (interestedPeopleCounts[catId] || 0) + 1;
        }
      }

      const matchesRoomFilters = (room: any) => {
        if (language && language !== 'All') {
          if (!String(room.language || '').toLowerCase().includes(language.toLowerCase())) {
            return false;
          }
        }
        if (category && category !== 'All') {
          if (
            !matchesCategoryFilter(
              {
                category: room.category,
                purpose: room.purpose,
                tags: room.interestTags || [],
              },
              category
            )
          ) {
            return false;
          }
        }
        if (proficiencyLevel && proficiencyLevel !== 'All') {
          const roomLevel = String(room.level || 'All Levels').toLowerCase();
          if (roomLevel !== proficiencyLevel.toLowerCase()) {
            return false;
          }
        }
        if (host) {
          const hostName = String(room.hostName || '').toLowerCase();
          const hostId = String(room.hostUserId || '').toLowerCase();
          if (!hostName.includes(host) && hostId !== host) {
            return false;
          }
        }
        if (visibilityFilter && visibilityFilter !== 'all') {
          const roomVis = String(room.visibility || 'public').toLowerCase();
          if (roomVis !== visibilityFilter) {
            return false;
          }
        }
        if (section === 'followed_hosts' && !graph.followingSet.has(room.hostUserId)) {
          return false;
        }
        if (q) {
          const hay = [
            room.title || '',
            room.topic || '',
            room.language || '',
            room.category || '',
            room.purpose || '',
            room.level || '',
            room.hostName || '',
            ...(room.interestTags || []),
          ]
            .join(' ')
            .toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      };

      const activeRooms =
        section === 'upcoming' ? [] : allActive.filter(matchesRoomFilters);
      const scheduledRooms =
        !includeScheduled || section === 'live'
          ? []
          : allScheduled.filter(matchesRoomFilters);

      return res.status(200).json({
        activeRooms,
        scheduledRooms,
        categoryCounts,
        publicCategoryCounts,
        publicScheduledCounts,
        interestedPeopleCounts,
      });
    } catch (err: any) {
      console.error('[Discover Rooms Error]:', err?.message || err);
      return res.status(503).json({ error: 'Failed to load live voice rooms.' });
    }
  });

  // ----------------------------------------------------
  // 4. GET /api/discover/category (Interested People + Public Live & Scheduled Rooms)
  // ----------------------------------------------------
  app.get('/api/discover/category', async (req, res) => {
    const authUser = await requireAuthUser(req, res);
    if (!authUser) return;

    const rateOk = await enforceRateLimit(
      `discover_category:${authUser.uid}`,
      60,
      60_000,
      res,
      'Too many category requests.'
    );
    if (!rateOk) return;

    try {
      const rawCat = String(req.query.category || '').trim();
      if (!rawCat || isExcludedLegacyCategory(rawCat)) {
        return res.status(400).json({ error: 'Valid category is required.' });
      }
      const canonicalCat = resolveCanonicalCategory(rawCat);
      if (!canonicalCat) {
        return res.status(404).json({ error: 'Category not found.' });
      }

      const nowMs = getNow();
      const graph = await loadViewerGraph(authUser.uid, authUser.token);
      const [safePeople, rawRooms] = await Promise.all([
        resolveSanitizedPeople(authUser.uid, authUser.token, graph, nowMs).catch(() => []),
        loadDiscoverableRooms(authUser.token, 50),
      ]);

      const { allActive, allScheduled } = processRoomsList(
        rawRooms,
        authUser.uid,
        graph.followingSet,
        graph.blockedByViewerSet,
        nowMs
      );

      const filterByCat = (r: any) =>
        matchesCategoryFilter(
          { category: r.category, purpose: r.purpose, tags: r.interestTags || [] },
          canonicalCat.id
        );

      const liveRooms = allActive.filter(filterByCat);
      const scheduledRooms = allScheduled.filter(filterByCat);
      const allInterestedPeople = safePeople
        .filter(p => matchesCategoryFilter({ interests: p.interests || [] }, canonicalCat.id))
        .sort((a, b) => (b.matchScore || 0) - (a.matchScore || 0));

      return res.status(200).json({
        category: canonicalCat,
        interestedPeople: allInterestedPeople.slice(0, 24),
        interestedPeopleCount: allInterestedPeople.length,
        liveRooms,
        scheduledRooms,
        publicLiveCount: liveRooms.filter(r => r.visibility === 'public').length,
        publicScheduledCount: scheduledRooms.filter(r => r.visibility === 'public').length,
      });
    } catch (err: any) {
      console.error('[Discover Category Error]:', err?.message || err);
      return res.status(503).json({ error: 'Failed to load topic details.' });
    }
  });

  // ----------------------------------------------------
  // 5. GET /api/discover/search (Unified Grouped Search)
  // ----------------------------------------------------
  app.get('/api/discover/search', async (req, res) => {
    const authUser = await requireAuthUser(req, res);
    if (!authUser) return;

    const rateOk = await enforceRateLimit(
      `discover_search:${authUser.uid}`,
      60,
      60_000,
      res,
      'Too many search requests.'
    );
    if (!rateOk) return;

    try {
      const q = String(req.query.q || '').trim().toLowerCase();
      if (!q) {
        return res.status(200).json({
          q: '',
          people: [],
          liveRooms: [],
          scheduledRooms: [],
          categories: [],
          networkMatches: [],
        });
      }

      const nowMs = getNow();
      const graph = await loadViewerGraph(authUser.uid, authUser.token);
      const [safePeople, rawRooms] = await Promise.all([
        resolveSanitizedPeople(authUser.uid, authUser.token, graph, nowMs),
        loadDiscoverableRooms(authUser.token, 50),
      ]);

      const peopleMatches = safePeople
        .filter(u => matchesPeopleDiscoveryFilters(u, { q }, graph.viewerProfile))
        .sort((a, b) => (b.matchScore || 0) - (a.matchScore || 0));

      const networkMatches = peopleMatches
        .filter(u => u.isFollowing || u.isFollower)
        .slice(0, 6);

      const { allActive, allScheduled } = processRoomsList(
        rawRooms,
        authUser.uid,
        graph.followingSet,
        graph.blockedByViewerSet,
        nowMs
      );

      const matchesRoomText = (r: any) =>
        [
          r.title || '',
          r.topic || '',
          r.language || '',
          r.category || '',
          r.purpose || '',
          r.hostName || '',
          ...(r.interestTags || []),
        ]
          .join(' ')
          .toLowerCase()
          .includes(q);

      const liveRooms = allActive.filter(matchesRoomText).slice(0, 6);
      const scheduledRooms = allScheduled.filter(matchesRoomText).slice(0, 6);
      const categories = CANONICAL_CATEGORIES.filter(cat => {
        const hay = `${cat.name} ${cat.shortName} ${cat.description} ${cat.aliases.join(' ')} ${cat.defaultInterestTags.join(' ')}`.toLowerCase();
        return hay.includes(q);
      }).slice(0, 6);

      return res.status(200).json({
        q,
        people: peopleMatches.slice(0, 8),
        liveRooms,
        scheduledRooms,
        categories,
        networkMatches,
      });
    } catch (err: any) {
      console.error('[Discover Search Error]:', err?.message || err);
      return res.status(503).json({ error: 'Search is temporarily unavailable. Please retry.' });
    }
  });

  // ----------------------------------------------------
  // 6. GET /api/discover/network
  // ----------------------------------------------------
  app.get('/api/discover/network', async (req, res) => {
    const authUser = await requireAuthUser(req, res);
    if (!authUser) return;

    const rateOk = await enforceRateLimit(
      `discover_network:${authUser.uid}`,
      60,
      60_000,
      res,
      'Too many network requests.'
    );
    if (!rateOk) return;

    try {
      const tab = String(req.query.tab || 'following');
      const q = String(req.query.q || '').trim().toLowerCase();
      const onlineOnly =
        String(req.query.onlineOnly || '').toLowerCase() === 'true' ||
        req.query.onlineOnly === '1';
      const recentlyActiveOnly =
        String(req.query.recentlyActiveOnly || '').toLowerCase() === 'true' ||
        req.query.recentlyActiveOnly === '1';
      const sort = String(req.query.sort || 'online_first').toLowerCase();
      const cursor = Math.max(0, Number.parseInt(String(req.query.cursor || '0'), 10) || 0);
      const limitCount = Math.min(40, Math.max(1, Number.parseInt(String(req.query.limit || '20'), 10) || 20));
      const nowMs = getNow();

      const graph = await loadViewerGraph(authUser.uid, authUser.token);
      const allTargetUids = new Set<string>();
      for (const uid of graph.followingSet) allTargetUids.add(uid);
      for (const uid of graph.followerSet) allTargetUids.add(uid);

      const filteredUids = Array.from(allTargetUids).filter(uid => !graph.blockedByViewerSet.has(uid));

      const [profileDocs, reverseBlockChecks, rawRooms] = await Promise.all([
        Promise.all(
          filteredUids.map(async uid => {
            return { uid, data: await loadProfile(uid, authUser.token, graph.followingSet.has(uid)) };
          })
        ),
        Promise.all(
          filteredUids.map(async uid => ({
            uid,
            blockedViewer: await isBlockedByCandidate(uid, authUser.uid, authUser.token),
          }))
        ),
        loadDiscoverableRooms(authUser.token, 40).catch(() => []),
      ]);

      const blockedViewerSet = new Set(
        reverseBlockChecks.filter(c => c.blockedViewer).map(c => c.uid)
      );

      const roomTitleById = new Map<string, string>();
      const visibleRooms = processRoomsList(
        rawRooms,
        authUser.uid,
        graph.followingSet,
        graph.blockedByViewerSet,
        nowMs
      ).allActive;
      for (const room of visibleRooms) {
        if (room?.id && room?.title) {
          roomTitleById.set(room.id, room.title);
        }
      }

      const followingMap = new Map<string, Record<string, any>>(
        graph.followingDocs.map(d => [d.id, d.data])
      );
      const followerMap = new Map<string, Record<string, any>>(
        graph.followerDocs.map(d => [d.id, d.data])
      );

      const buildNetworkItem = (uid: string, rawData?: Record<string, any> | null) => {
        const isFollowing = graph.followingSet.has(uid);
        const isFollower = graph.followerSet.has(uid);
        const fallbackDoc = followingMap.get(uid) || followerMap.get(uid) || {};
        if (rawData) {
          const sanitized = stripProfilePIIForDiscover(rawData, uid, {
            viewerIsFollowing: isFollowing,
            viewerIsFollower: isFollower,
            nowMs,
          });
          if (sanitized) {
            if (sanitized.isLiveStreaming && sanitized.currentStreamRoomId) {
              const roomTitle = roomTitleById.get(sanitized.currentStreamRoomId);
              if (roomTitle) {
                sanitized.currentRoomTitle = roomTitle;
              } else {
                // Hide room pointer if room is private/unauthorized/closed
                sanitized.currentStreamRoomId = undefined;
                sanitized.isLiveStreaming = false;
              }
            }
            return sanitized;
          }
          if (rawData.accountDeleted === true || Boolean(rawData.deletedAt)) {
            return null;
          }
        }
        return {
          uid,
          displayName: fallbackDoc.targetName || fallbackDoc.followerName || 'Learner',
          photoURL: fallbackDoc.targetAvatar || fallbackDoc.followerAvatar || '',
          nativeLanguages: [],
          learningLanguages: [],
          interests: [],
          bio: '',
          isOnline: false,
          showOnlineStatus: false,
          isRecentlyActive: false,
          isFollowing,
          isFollower,
          isMutual: isFollowing && isFollower,
        };
      };

      let list: Record<string, any>[] = [];
      let visibleFollowingCount = 0;
      let visibleFollowersCount = 0;
      let visibleMutualsCount = 0;

      for (const entry of profileDocs) {
        if (blockedViewerSet.has(entry.uid)) continue;
        const isFollowing = graph.followingSet.has(entry.uid);
        const isFollower = graph.followerSet.has(entry.uid);
        const item = buildNetworkItem(entry.uid, entry.data);
        if (!item) continue;

        if (isFollowing) visibleFollowingCount += 1;
        if (isFollower) visibleFollowersCount += 1;
        if (isFollowing && isFollower) visibleMutualsCount += 1;

        if (tab === 'following' && !isFollowing) continue;
        if (tab === 'followers' && !isFollower) continue;
        if (tab === 'mutuals' && !(isFollowing && isFollower)) continue;
        if (onlineOnly && !item.isOnline) continue;
        if (recentlyActiveOnly && !item.isRecentlyActive) continue;
        if (q) {
          const hay = [
            item.displayName || '',
            item.username || '',
            ...(item.nativeLanguages || []),
            ...(item.learningLanguages || []),
          ]
            .join(' ')
            .toLowerCase();
          if (!hay.includes(q)) continue;
        }
        list.push(item);
      }

      list.sort((a, b) => {
        if (sort === 'name_asc') {
          return String(a.displayName || '').localeCompare(String(b.displayName || ''));
        }
        if (sort === 'recently_active') {
          if (Boolean(b.isOnline) !== Boolean(a.isOnline)) return b.isOnline ? 1 : -1;
          const aTime = typeof a.lastActiveAtMs === 'number' ? a.lastActiveAtMs : 0;
          const bTime = typeof b.lastActiveAtMs === 'number' ? b.lastActiveAtMs : 0;
          if (bTime !== aTime) return bTime - aTime;
          return String(a.displayName || '').localeCompare(String(b.displayName || ''));
        }
        // Default: online_first
        if (Boolean(b.isOnline) !== Boolean(a.isOnline)) return b.isOnline ? 1 : -1;
        if (Boolean(b.isLiveStreaming) !== Boolean(a.isLiveStreaming)) {
          return b.isLiveStreaming ? 1 : -1;
        }
        return String(a.displayName || '').localeCompare(String(b.displayName || ''));
      });

      const pageItems = list.slice(cursor, cursor + limitCount);
      const nextCursor = cursor + limitCount < list.length ? String(cursor + limitCount) : null;

      return res.status(200).json({
        items: pageItems,
        counts: {
          following: visibleFollowingCount,
          followers: visibleFollowersCount,
          mutuals: visibleMutualsCount,
        },
        nextCursor,
      });
    } catch (err: any) {
      console.error('[Discover Network Error]:', err?.message || err);
      return res.status(503).json({ error: 'Failed to load your network.' });
    }
  });

  // ----------------------------------------------------
  // 7. GET /api/discover/leaderboard (Real Firestore Data Only)
  // ----------------------------------------------------
  app.get('/api/discover/leaderboard', async (req, res) => {
    const authUser = await requireAuthUser(req, res);
    if (!authUser) return;

    const rateOk = await enforceRateLimit(
      `discover_leaderboard:${authUser.uid}`,
      30,
      60_000,
      res,
      'Too many leaderboard requests.'
    );
    if (!rateOk) return;

    try {
      const nowMs = getNow();
      const graph = await loadViewerGraph(authUser.uid, authUser.token);
      const candidates = await resolveSanitizedPeople(authUser.uid, authUser.token, graph, nowMs, true);

      // Ensure viewer appears cleanly if users collection didn't include self
      if (graph.viewerProfile && !candidates.some(c => c.uid === authUser.uid)) {
        const raw = graph.viewerProfile;
        candidates.push({
          uid: authUser.uid,
          displayName: raw.displayName || 'You',
          photoURL: raw.photoURL || '',
          countryFlag: raw.countryFlag || '🌐',
          nativeLanguages: raw.nativeLanguages || [],
          learningLanguages: raw.learningLanguages || [],
          streakDays: typeof raw.streakDays === 'number' ? raw.streakDays : 0,
          hoursSpoken: typeof raw.hoursSpoken === 'number' ? raw.hoursSpoken : 0,
          totalActiveTimeMillis:
            typeof raw.totalActiveTimeMillis === 'number' ? raw.totalActiveTimeMillis : 0,
          followersCount: typeof raw.followersCount === 'number' ? raw.followersCount : 0,
        });
      }

      const ranked: any[] = [];
      for (const sanitized of candidates) {
        const activeMinutes = Math.round((sanitized.totalActiveTimeMillis || 0) / 60_000);
        const hoursSpoken = sanitized.hoursSpoken || 0;
        const streakDays = sanitized.streakDays || 0;
        const followersCount = sanitized.followersCount || 0;
        const score = Math.round(activeMinutes + hoursSpoken * 25 + streakDays * 15 + followersCount * 2);

        ranked.push({
          uid: sanitized.uid,
          displayName: sanitized.displayName,
          photoURL: sanitized.photoURL || '',
          countryFlag: sanitized.countryFlag || '🌐',
          nativeLanguages: sanitized.nativeLanguages || [],
          learningLanguages: sanitized.learningLanguages || [],
          streakDays,
          hoursSpoken,
          activeMinutes,
          score,
          rank: 0,
        });
      }

      ranked.sort((a, b) => b.score - a.score);
      ranked.forEach((item, index) => {
        item.rank = index + 1;
      });

      return res.status(200).json({ items: ranked.slice(0, 30) });
    } catch (err: any) {
      console.error('[Discover Leaderboard Error]:', err?.message || err);
      return res.status(503).json({ error: 'Failed to load practice standings.' });
    }
  });
}
