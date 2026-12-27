import {
  doc,
  getDoc,
  setDoc,
  deleteDoc,
  deleteField,
  updateDoc,
  serverTimestamp,
  collection,
  addDoc,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from './firebase';
import {
  ProfileFieldVisibilityLevel,
  ProfileFieldVisibilitySettings,
  ProfileVisibility,
  UserProfile,
} from '../types';
import { PRIVATE_FINANCIAL_FIELDS } from './economyConfig';
import { isExcludedLegacyCategory } from '../data/categories';
import { readVisibleProfile, saveRestrictedProfileFields, splitProfileByAudience } from './profileAccess';

export const DEFAULT_FIELD_VISIBILITY: Required<ProfileFieldVisibilitySettings> = {
  bio: 'everyone',
  nativeLanguage: 'everyone',
  learningLanguage: 'everyone',
  country: 'everyone',
  followers: 'everyone',
  following: 'everyone',
  onlineStatus: 'everyone',
  learningStreak: 'everyone',
  practiceTime: 'everyone',
  streamingStatus: 'everyone',
  pastStreams: 'everyone',
  lifetimeStats: 'everyone',
};

export interface ProfileViewerRelation {
  viewerUid?: string | null;
  isSelf?: boolean;
  isFollower?: boolean;
  isMutual?: boolean;
  isBlocked?: boolean;
}

export function normalizeFieldVisibility(
  raw?: Partial<ProfileFieldVisibilitySettings> | null
): Required<ProfileFieldVisibilitySettings> {
  const valid = new Set<ProfileFieldVisibilityLevel>([
    'everyone',
    'followers',
    'mutual_followers',
    'only_me',
  ]);
  const pick = (val: any, fallback: ProfileFieldVisibilityLevel): ProfileFieldVisibilityLevel =>
    valid.has(val) ? val : fallback;

  return {
    bio: pick(raw?.bio, DEFAULT_FIELD_VISIBILITY.bio),
    nativeLanguage: pick(raw?.nativeLanguage, DEFAULT_FIELD_VISIBILITY.nativeLanguage),
    learningLanguage: pick(raw?.learningLanguage, DEFAULT_FIELD_VISIBILITY.learningLanguage),
    country: pick(raw?.country, DEFAULT_FIELD_VISIBILITY.country),
    followers: pick(raw?.followers, DEFAULT_FIELD_VISIBILITY.followers),
    following: pick(raw?.following, DEFAULT_FIELD_VISIBILITY.following),
    onlineStatus: pick(raw?.onlineStatus, DEFAULT_FIELD_VISIBILITY.onlineStatus),
    learningStreak: pick(raw?.learningStreak, DEFAULT_FIELD_VISIBILITY.learningStreak),
    practiceTime: pick(raw?.practiceTime, DEFAULT_FIELD_VISIBILITY.practiceTime),
    streamingStatus: pick(raw?.streamingStatus, DEFAULT_FIELD_VISIBILITY.streamingStatus),
    pastStreams: pick(raw?.pastStreams, DEFAULT_FIELD_VISIBILITY.pastStreams),
    lifetimeStats: pick(raw?.lifetimeStats, DEFAULT_FIELD_VISIBILITY.lifetimeStats),
  };
}

/**
 * Evaluates whether a viewer is authorized to inspect a specific profile field.
 */
export function canViewProfileField(
  field: keyof ProfileFieldVisibilitySettings,
  fieldVisibility: Partial<ProfileFieldVisibilitySettings> | null | undefined,
  relation: ProfileViewerRelation,
  globalVisibility?: ProfileVisibility | string | null
): boolean {
  if (relation.isBlocked) return false;
  if (relation.isSelf) return true;
  if (globalVisibility === 'private') return false;

  const normalized = normalizeFieldVisibility(fieldVisibility);
  const level = normalized[field];

  if (level === 'only_me') return false;
  if (level === 'mutual_followers') return Boolean(relation.isMutual);
  if (level === 'followers') return Boolean(relation.isFollower || relation.isMutual);

  // 'everyone' respects account-wide 'partners' visibility policy
  if (globalVisibility === 'partners') {
    return Boolean(relation.isFollower || relation.isMutual);
  }
  return true;
}

/**
 * Removes sensitive private PII fields (such as raw account email) when sharing a profile with another user.
 */
export function stripProfilePII<T extends Partial<UserProfile>>(profile: T, isSelf: boolean = false): T {
  if (!profile || isSelf) return profile;
  const sanitized = { ...profile } as Record<string, any>;
  delete sanitized.email;
  for (const field of PRIVATE_FINANCIAL_FIELDS) {
    delete sanitized[field];
  }
  return sanitized as T;
}

/**
 * Returns a privacy-safe copy of `profile` and a visibility boolean map for every granular profile field.
 * Restricted fields are scrubbed from the returned object so UI never exposes hidden data.
 */
export function filterProfileByFieldVisibility(
  profile: UserProfile,
  relation: ProfileViewerRelation
): {
  profile: UserProfile;
  visibleFields: Record<keyof ProfileFieldVisibilitySettings, boolean>;
} {
  const isSelf = Boolean(relation.isSelf || (relation.viewerUid && relation.viewerUid === profile.uid));
  const effRelation: ProfileViewerRelation = { ...relation, isSelf };
  const fv = profile.fieldVisibility;
  const gv = profile.profileVisibility;

  const visibleFields: Record<keyof ProfileFieldVisibilitySettings, boolean> = {
    bio: canViewProfileField('bio', fv, effRelation, gv),
    nativeLanguage: canViewProfileField('nativeLanguage', fv, effRelation, gv),
    learningLanguage: canViewProfileField('learningLanguage', fv, effRelation, gv),
    country: canViewProfileField('country', fv, effRelation, gv),
    followers: canViewProfileField('followers', fv, effRelation, gv),
    following: canViewProfileField('following', fv, effRelation, gv),
    onlineStatus:
      (isSelf || profile.showOnlineStatus !== false) &&
      canViewProfileField('onlineStatus', fv, effRelation, gv),
    learningStreak: canViewProfileField('learningStreak', fv, effRelation, gv),
    practiceTime: canViewProfileField('practiceTime', fv, effRelation, gv),
    streamingStatus: canViewProfileField('streamingStatus', fv, effRelation, gv),
    pastStreams: canViewProfileField('pastStreams', fv, effRelation, gv),
    lifetimeStats: canViewProfileField('lifetimeStats', fv, effRelation, gv),
  };

  const base = stripProfilePII(profile, isSelf);
  const ps = base.prestigeSettings;
  const filtered: UserProfile = {
    ...base,
    bio: visibleFields.bio ? base.bio : '',
    nativeLanguages: visibleFields.nativeLanguage ? (base.nativeLanguages || []) : [],
    learningLanguages: visibleFields.learningLanguage ? (base.learningLanguages || []) : [],
    proficiencyLevels: visibleFields.learningLanguage ? (base.proficiencyLevels || {}) : {},
    countryCode: visibleFields.country ? base.countryCode : undefined,
    countryName: visibleFields.country ? base.countryName : undefined,
    countryFlag: visibleFields.country ? base.countryFlag : undefined,
    followersCount: visibleFields.followers ? base.followersCount : undefined,
    followingCount: visibleFields.following ? base.followingCount : undefined,
    isOnline: visibleFields.onlineStatus ? base.isOnline : false,
    streakDays: visibleFields.learningStreak ? (base.streakDays ?? 0) : 0,
    hoursSpoken: visibleFields.practiceTime ? (base.hoursSpoken ?? 0) : 0,
    totalActiveTimeMillis: visibleFields.practiceTime ? (base.totalActiveTimeMillis ?? 0) : 0,
    isLiveStreaming: visibleFields.streamingStatus ? base.isLiveStreaming : false,
    currentStreamRoomId: visibleFields.streamingStatus ? base.currentStreamRoomId : undefined,
    holderLevel: isSelf || ps?.showHolderBadge !== false ? base.holderLevel : undefined,
    holderLevelName: isSelf || ps?.showHolderBadge !== false ? base.holderLevelName : undefined,
    vipTier: isSelf || ps?.showVipBadge !== false ? base.vipTier : 'none',
    vipTierName: isSelf || ps?.showVipBadge !== false ? base.vipTierName : undefined,
    creatorStatus: isSelf || ps?.showCreatorBadge !== false ? base.creatorStatus : undefined,
    creatorVerified: isSelf || ps?.showVerifiedBadge !== false ? base.creatorVerified : false,
  };

  if (!isSelf && gv === 'private') {
    filtered.socialLinks = undefined;
    filtered.interests = [];
    filtered.learningGoals = [];
  }

  return { profile: filtered, visibleFields };
}

const PUBLIC_PROFILE_SAFE_KEYS = new Set<string>([
  'uid',
  'displayName',
  'username',
  'photoURL',
  'avatar',
  'bio',
  'gender',
  'nativeLanguages',
  'learningLanguages',
  'nativeLanguageCode',
  'targetLanguageCode',
  'proficiencyLevels',
  'learningGoals',
  'interests',
  'countryCode',
  'countryName',
  'countryFlag',
  'profileVisibility',
  'fieldVisibility',
  'groupDiscovery',
  'showOnlineStatus',
  'isOnline',
  'lastActiveAt',
  'isLiveStreaming',
  'currentStreamRoomId',
  'prestigeSettings',
  'onboardingCompleted',
  'createdAt',
]);

/**
 * Badges and counters come only from the protected users/{uid} document. Firestore rules refuse a
 * public copy that differs from it, so they are never taken from profile state held in the app.
 */
export const PUBLIC_BADGE_KEYS = [
  'creatorStatus',
  'creatorVerified',
  'vipTier',
  'vipTierName',
  'holderLevel',
  'holderLevelName',
] as const;

const PUBLIC_COUNTER_KEYS = [
  'followersCount',
  'followingCount',
  'streakDays',
  'hoursSpoken',
  'totalActiveTimeMillis',
] as const;

function buildVerifiedPrestigePatch(protectedUser: Record<string, any>): Record<string, any> {
  const patch: Record<string, any> = {};
  for (const key of [...PUBLIC_BADGE_KEYS, ...PUBLIC_COUNTER_KEYS]) {
    // A value missing from the protected document must also disappear from the public copy.
    patch[key] = protectedUser[key] === undefined ? deleteField() : protectedUser[key];
  }
  return patch;
}

/** Changes whenever a badge changes, so the app knows when the public copy must be refreshed. */
export function getBadgeSignature(protectedUser: Record<string, any> | null | undefined): string {
  return JSON.stringify(PUBLIC_BADGE_KEYS.map(key => protectedUser?.[key] ?? null));
}

export function buildPublicProfileSyncPayload(
  uid: string,
  profile: Record<string, any>
): Record<string, any> {
  const payload: Record<string, any> = {
    uid,
    displayName: String(profile.displayName || profile.name || 'Language Learner').trim().slice(0, 120) || 'Language Learner',
    profileVisibility:
      profile.profileVisibility === 'partners' || profile.profileVisibility === 'private'
        ? profile.profileVisibility
        : 'public',
  };

  for (const key of PUBLIC_PROFILE_SAFE_KEYS) {
    if (key === 'uid' || key === 'displayName' || key === 'profileVisibility') continue;
    const val = profile[key];
    if (val === undefined) continue;
    if (key === 'interests' && Array.isArray(val)) {
      payload[key] = val.filter((item: unknown) => typeof item === 'string' && !isExcludedLegacyCategory(item));
      continue;
    }
    if (key === 'bio' && typeof val === 'string') {
      payload[key] = val.slice(0, 500);
      continue;
    }
    if ((key === 'photoURL' || key === 'avatar') && typeof val === 'string') {
      payload[key] = val.slice(0, 2048);
      continue;
    }
    payload[key] = val;
  }

  return payload;
}

const BADGE_CHECK_VERSION = 1;
let markerRefused = false;

export async function syncOwnPublicProfile(
  uid: string,
  profile: Record<string, any> | null | undefined
): Promise<void> {
  if (!uid || uid === 'user_current' || !profile) return;
  const pubRef = doc(db, 'publicProfiles', uid);
  const visibility = profile.profileVisibility || 'public';
  if (visibility === 'private' || profile.accountDeleted === true || Boolean(profile.deletedAt)) {
    await deleteDoc(pubRef).catch(() => {});
    await saveRestrictedProfileFields(uid, { followers: {}, mutual_followers: {} });
    return;
  }

  try {
    const protectedSnap = await getDoc(doc(db, 'users', uid));
    if (!protectedSnap.exists()) return;
    const { everyone, ...restricted } = splitProfileByAudience(
      { ...buildPublicProfileSyncPayload(uid, profile), ...buildVerifiedPrestigePatch(protectedSnap.data()) },
      profile
    );
    const publicCopy = { ...everyone, updatedAt: serverTimestamp() };
    // Only rules that check badges accept this marker, so a copy that carries it has confirmed badges.
    const marked = markerRefused
      ? false
      : await setDoc(pubRef, { ...publicCopy, badgeCheck: BADGE_CHECK_VERSION }, { merge: true }).then(() => true, () => false);
    if (!marked) {
      markerRefused = true;
      await setDoc(pubRef, publicCopy, { merge: true });
    }
    await saveRestrictedProfileFields(uid, restricted);
  } catch (err) {
    console.warn('[UserService]: Public profile sync notice:', err);
  }
}

const PRIVACY_SETTING_KEYS = [
  'messagePrivacy', 'profileVisibility', 'groupDiscovery', 'fieldVisibility', 'sendReadReceipts', 'showOnlineStatus',
] as const;

/** Others learn who may contact a person from users/{uid}/privacy/settings, so it must match the user document. */
export async function mirrorPrivacySettings(uid: string, storedUser: Record<string, any>): Promise<void> {
  const settings = Object.fromEntries(
    PRIVACY_SETTING_KEYS.filter(key => storedUser[key] != null).map(key => [key, storedUser[key]])
  );
  if (!uid || Object.keys(settings).length === 0) return;
  await setDoc(doc(db, 'users', uid, 'privacy', 'settings'), { uid, ...settings, updatedAt: serverTimestamp() }, { merge: true })
    .catch(() => {});
}

/** Firebase Auth holds the account email. Older users/{uid} documents also stored it, readable by others. */
export async function removeStoredAccountEmail(uid: string, storedUser: Record<string, any>): Promise<void> {
  if (!uid || !('email' in storedUser)) return;
  await updateDoc(doc(db, 'users', uid), { email: deleteField() }).catch(err => {
    console.warn('[UserService]: Stored account email could not be removed:', err);
  });
}

export async function cleanupUserDiscoveryOnAccountDeletion(uid: string): Promise<void> {
  if (!uid || uid === 'user_current') return;
  const pubRef = doc(db, 'publicProfiles', uid);
  const userRef = doc(db, 'users', uid);

  await Promise.all([
    deleteDoc(pubRef).catch(() => {}),
    updateDoc(userRef, {
      profileVisibility: 'private',
      isOnline: false,
      accountDeleted: true,
      displayName: 'Deleted Account',
      bio: '',
      interests: [],
      learningGoals: [],
      updatedAt: serverTimestamp(),
    }).catch(() => {}),
  ]);
}

export async function getUserProfile(uid: string): Promise<UserProfile | null> {
  if (!uid) return null;
  try {
    const visible = await readVisibleProfile(uid);
    return visible ? ({ id: uid, ...visible } as unknown as UserProfile) : null;
  } catch (err) {
    handleFirestoreError(err, OperationType.GET, `users/${uid}`);
    return null;
  }
}

export async function updateUserProfile(
  uid: string,
  data: Partial<UserProfile>
): Promise<void> {
  if (!uid) return;
  const ref = doc(db, 'users', uid);
  const { email: _email, ...storable } = data;
  try {
    await updateDoc(ref, {
      ...storable,
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `users/${uid}`);
  }
}

export async function reportUser(reportData: {
  reporterId: string;
  reportedUserId: string;
  reportedUserName: string;
  roomId?: string;
  reason: string;
  details?: string;
}): Promise<void> {
  const ref = collection(db, 'reports');
  try {
    await addDoc(ref, {
      reporterId: reportData.reporterId,
      reportedUserId: reportData.reportedUserId,
      reportedUserName: reportData.reportedUserName,
      roomId: reportData.roomId || '',
      reason: reportData.reason,
      details: reportData.details || '',
      timestamp: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, 'reports');
  }
}
