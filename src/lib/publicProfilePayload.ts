import { isExcludedLegacyCategory } from '../data/categories';

// Without Firebase imports, because the one-time cleanup script builds the same public copy as the app.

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

export const PUBLIC_COUNTER_KEYS = [
  'followersCount',
  'followingCount',
  'streakDays',
  'hoursSpoken',
  'totalActiveTimeMillis',
] as const;

/** Only Firestore rules that check badges accept this marker. */
export const BADGE_CHECK_VERSION = 1;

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
