import type { ProfileFieldVisibilityLevel, ProfileFieldVisibilitySettings } from '../types';

export const FIELDS_BY_SETTING: Partial<Record<keyof ProfileFieldVisibilitySettings, readonly string[]>> = {
  bio: ['bio'],
  nativeLanguage: ['nativeLanguages', 'nativeLanguageCode'],
  learningLanguage: ['learningLanguages', 'targetLanguageCode', 'proficiencyLevels'],
  country: ['countryCode', 'countryName', 'countryFlag'],
  followers: ['followersCount'],
  following: ['followingCount'],
  onlineStatus: ['isOnline', 'lastActiveAt'],
  learningStreak: ['streakDays'],
  practiceTime: ['hoursSpoken', 'totalActiveTimeMillis'],
  streamingStatus: ['isLiveStreaming', 'currentStreamRoomId'],
};

/** Who may see the fields of one setting, with the account-wide "partners" setting applied. */
export function getFieldAudience(profile: Record<string, any>, setting: keyof ProfileFieldVisibilitySettings): ProfileFieldVisibilityLevel {
  if (setting === 'onlineStatus' && profile.showOnlineStatus === false) return 'only_me';
  const level = profile.fieldVisibility?.[setting];
  if (level === 'only_me' || level === 'followers' || level === 'mutual_followers') return level;
  return profile.profileVisibility === 'partners' ? 'followers' : 'everyone';
}
