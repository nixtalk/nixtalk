import { describe, it, expect } from 'vitest';
import {
  extractLiveProfile,
  resolveLiveAvatarUrl,
  resolveLiveDisplayName,
  evaluateUserOnline,
  PRESENCE_FRESHNESS_MS,
  UserLiveProfile,
} from '../../hooks/useUserPresence';

describe('Profile Photo & Identity Live Synchronization', () => {
  const now = 1_750_000_000_000;

  it('extracts photoURL, displayName, countryFlag, and freshness-evaluated online state', () => {
    const profile = extractLiveProfile(
      'uid_alice',
      {
        displayName: 'Alice Updated',
        photoURL: 'https://cdn.example.com/alice-new.jpg',
        countryCode: 'ES',
        countryFlag: '🇪🇸',
        isOnline: true,
        showOnlineStatus: true,
        lastActiveAt: now - 15_000,
      },
      now
    );

    expect(profile).toEqual({
      uid: 'uid_alice',
      displayName: 'Alice Updated',
      photoURL: 'https://cdn.example.com/alice-new.jpg',
      avatar: 'https://cdn.example.com/alice-new.jpg',
      countryCode: 'ES',
      countryFlag: '🇪🇸',
      isOnline: true,
    });
  });

  it('overrides stale conversation/message/room snapshot avatar with live Firestore photoURL', () => {
    const liveMap: Record<string, UserLiveProfile> = {
      uid_bob: {
        uid: 'uid_bob',
        displayName: 'Bob New',
        photoURL: 'https://cdn.example.com/bob-v2.webp',
        avatar: 'https://cdn.example.com/bob-v2.webp',
        isOnline: true,
      },
    };

    const resolved = resolveLiveAvatarUrl(
      liveMap,
      'uid_bob',
      'https://cdn.example.com/bob-stale-v1.jpg'
    );
    expect(resolved).toBe('https://cdn.example.com/bob-v2.webp');
  });

  it('authoritatively clears stale snapshot avatar when user explicitly removed their photo (photoURL === "")', () => {
    const liveMap: Record<string, UserLiveProfile> = {
      uid_bob: {
        uid: 'uid_bob',
        displayName: 'Bob',
        photoURL: '',
        avatar: '',
        isOnline: false,
      },
    };

    const resolved = resolveLiveAvatarUrl(
      liveMap,
      'uid_bob',
      'https://cdn.example.com/bob-old.jpg'
    );
    expect(resolved).toBe('');
  });

  it('falls back to snapshot avatar and name while live profile has not loaded yet', () => {
    const liveMap: Record<string, UserLiveProfile> = {};

    expect(
      resolveLiveAvatarUrl(liveMap, 'uid_unloaded', 'https://cdn.example.com/fallback.jpg')
    ).toBe('https://cdn.example.com/fallback.jpg');

    expect(resolveLiveDisplayName(liveMap, 'uid_unloaded', 'Cached Name')).toBe('Cached Name');
    expect(resolveLiveDisplayName(liveMap, 'uid_unloaded', null)).toBe('Learner');
  });

  it('resolves live displayName over stale snapshot displayName', () => {
    const liveMap: Record<string, UserLiveProfile> = {
      uid_carol: {
        uid: 'uid_carol',
        displayName: 'Carol Renamed',
        photoURL: '',
        isOnline: false,
      },
    };

    expect(resolveLiveDisplayName(liveMap, 'uid_carol', 'Carol Old')).toBe('Carol Renamed');
  });

  it('decays online status when heartbeat exceeds PRESENCE_FRESHNESS_MS', () => {
    expect(
      evaluateUserOnline(
        { isOnline: true, showOnlineStatus: true, lastActiveAt: now - PRESENCE_FRESHNESS_MS - 500 },
        now
      )
    ).toBe(false);
  });
});
