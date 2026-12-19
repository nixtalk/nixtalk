import { describe, expect, it } from 'vitest';
import {
  stripProfilePIIForDiscover,
  matchesPeopleDiscoveryFilters,
  isPrivateCallOrHiddenRoom,
  registerDiscoverRoutes,
} from '../../../server/discoverRoutes';
import {
  formatScheduledRoomTimes,
  buildRoomRescheduleDedupeKey,
  buildRoomCancelDedupeKey,
  validateAndNormalizeScheduledStartTime,
  validateIanaTimeZone,
  createScheduledVoiceRoom,
  rescheduleScheduledRoom,
} from '../voiceRoomService';
import { CANONICAL_CATEGORIES } from '../../data/categories';

function createMockApp() {
  const routes = new Map<string, (req: any, res: any) => Promise<any>>();
  const app: any = {
    get(path: string, handler: (req: any, res: any) => Promise<any>) {
      routes.set(`GET ${path}`, handler);
    },
  };
  return {
    app,
    async call(method: string, path: string, query: Record<string, any> = {}) {
      const handler = routes.get(`${method} ${path}`);
      if (!handler) throw new Error(`Route not registered: ${method} ${path}`);
      let statusCode = 200;
      let payload: any = undefined;
      const req = { query, headers: { authorization: 'Bearer mock' } };
      const res = {
        status(code: number) {
          statusCode = code;
          return res;
        },
        json(data: any) {
          payload = data;
          return res;
        },
      };
      await handler(req, res);
      return { statusCode, payload };
    },
  };
}

describe('Phase 2 Discover & Social Experience', () => {
  const NOW_MS = Date.parse('2026-12-18T18:00:00.000Z');

  it('preserves all 22 canonical safe categories', () => {
    expect(CANONICAL_CATEGORIES).toHaveLength(22);
    const ids = new Set(CANONICAL_CATEGORIES.map(c => c.id));
    expect(ids.size).toBe(22);
  });

  describe('Privacy hardening (gender, online status, recently active, followers)', () => {
    it('strips gender when fieldVisibility.gender restricts viewer or value is prefer_not_to_say', () => {
      const hidden = stripProfilePIIForDiscover(
        {
          displayName: 'Maya',
          gender: 'Female',
          fieldVisibility: { gender: 'only_me' },
          profileVisibility: 'public',
        },
        'u_maya',
        { viewerIsFollowing: false, viewerIsFollower: false, nowMs: NOW_MS }
      );
      expect(hidden?.gender).toBeNull();
      expect(matchesPeopleDiscoveryFilters(hidden!, { gender: 'Female' })).toBe(false);

      const followersOnly = stripProfilePIIForDiscover(
        {
          displayName: 'Ken',
          gender: 'Male',
          fieldVisibility: { gender: 'followers' },
          profileVisibility: 'public',
        },
        'u_ken',
        { viewerIsFollowing: false, viewerIsFollower: false, nowMs: NOW_MS }
      );
      expect(followersOnly?.gender).toBeNull();

      const followersVisible = stripProfilePIIForDiscover(
        {
          displayName: 'Ken',
          gender: 'Male',
          fieldVisibility: { gender: 'followers' },
          profileVisibility: 'public',
        },
        'u_ken',
        { viewerIsFollowing: true, viewerIsFollower: false, nowMs: NOW_MS }
      );
      expect(followersVisible?.gender).toBe('Male');
      expect(matchesPeopleDiscoveryFilters(followersVisible!, { gender: 'Male' })).toBe(true);

      const declined = stripProfilePIIForDiscover(
        {
          displayName: 'Sam',
          gender: 'prefer_not_to_say',
          profileVisibility: 'public',
        },
        'u_sam',
        { viewerIsFollowing: true, viewerIsFollower: true, nowMs: NOW_MS }
      );
      expect(declined?.gender).toBeNull();
    });

    it('strictly gates lastActiveAtMs and isRecentlyActive behind online visibility', () => {
      const hiddenOnline = stripProfilePIIForDiscover(
        {
          displayName: 'Hidden User',
          showOnlineStatus: false,
          isOnline: true,
          lastActiveAt: NOW_MS - 10 * 60 * 1000,
          profileVisibility: 'public',
        },
        'u_hidden',
        { viewerIsFollowing: true, viewerIsFollower: true, nowMs: NOW_MS }
      );
      expect(hiddenOnline?.isOnline).toBe(false);
      expect(hiddenOnline?.showOnlineStatus).toBe(false);
      expect(hiddenOnline?.lastActiveAtMs).toBeUndefined();
      expect(hiddenOnline?.isRecentlyActive).toBe(false);

      const recentVisible = stripProfilePIIForDiscover(
        {
          displayName: 'Recent User',
          showOnlineStatus: true,
          isOnline: false,
          lastActiveAt: NOW_MS - 2 * 60 * 60 * 1000, // 2h ago
          profileVisibility: 'public',
        },
        'u_recent',
        { viewerIsFollowing: false, viewerIsFollower: false, nowMs: NOW_MS }
      );
      expect(recentVisible?.isRecentlyActive).toBe(true);
      expect(recentVisible?.lastActiveAtMs).toBe(NOW_MS - 2 * 60 * 60 * 1000);

      const staleVisible = stripProfilePIIForDiscover(
        {
          displayName: 'Stale User',
          showOnlineStatus: true,
          isOnline: false,
          lastActiveAt: NOW_MS - 48 * 60 * 60 * 1000, // 48h ago
          profileVisibility: 'public',
        },
        'u_stale',
        { viewerIsFollowing: false, viewerIsFollower: false, nowMs: NOW_MS }
      );
      expect(staleVisible?.isRecentlyActive).toBe(false);
    });

    it('omits followersCount when hidden and strips email/private fields', () => {
      const card = stripProfilePIIForDiscover(
        {
          displayName: 'Elena',
          email: 'elena@example.com',
          followersCount: 120,
          fieldVisibility: { followers: 'only_me' },
          profileVisibility: 'public',
          spendableDiamondBalance: 500,
        },
        'u_elena',
        { viewerIsFollowing: false, viewerIsFollower: false, nowMs: NOW_MS }
      );
      expect(card?.followersCount).toBeUndefined();
      expect(card?.email).toBeUndefined();
      expect(card?.spendableDiamondBalance).toBeUndefined();
    });

    it('supports the following segment in People discovery filters', () => {
      expect(
        matchesPeopleDiscoveryFilters({ isFollowing: true }, { segment: 'following' })
      ).toBe(true);
      expect(
        matchesPeopleDiscoveryFilters({ isFollowing: false }, { segment: 'following' })
      ).toBe(false);
    });

    it('keeps private rooms and 1-on-1 calls excluded from discovery', () => {
      expect(
        isPrivateCallOrHiddenRoom(
          'call_123',
          { hostUserId: 'other', visibility: 'public' },
          'viewer',
          new Set()
        )
      ).toBe(true);
      expect(
        isPrivateCallOrHiddenRoom(
          'room_priv',
          { hostUserId: 'other', visibility: 'private' },
          'viewer',
          new Set(['other'])
        )
      ).toBe(true);
      expect(
        isPrivateCallOrHiddenRoom(
          'room_foll',
          { hostUserId: 'other', visibility: 'followers_only' },
          'viewer',
          new Set(['other'])
        )
      ).toBe(false);
      expect(
        isPrivateCallOrHiddenRoom(
          'room_foll',
          { hostUserId: 'other', visibility: 'followers_only' },
          'viewer',
          new Set()
        )
      ).toBe(true);
    });
  });

  describe('Discover routes (/rooms, /category, /network)', () => {
    function buildRoutesHarness() {
      const mock = createMockApp();
      const docs: Record<string, Record<string, any>> = {
        'users/viewer': {
          displayName: 'Viewer',
          nativeLanguages: ['English'],
          learningLanguages: ['Spanish'],
          interests: ['Travel'],
        },
        'users/alice': {
          displayName: 'Alice Host',
          profileVisibility: 'public',
          showOnlineStatus: true,
          isOnline: true,
          lastActiveAt: NOW_MS - 30 * 1000,
          isLiveStreaming: true,
          currentStreamRoomId: 'room_live_pub',
          interests: ['Travel', 'Food & Cooking'],
          followersCount: 42,
        },
        'users/bob': {
          displayName: 'Bob Learner',
          profileVisibility: 'public',
          showOnlineStatus: true,
          isOnline: false,
          lastActiveAt: NOW_MS - 3 * 60 * 60 * 1000,
          isLiveStreaming: true,
          currentStreamRoomId: 'room_private_secret',
          interests: ['Travel'],
          followersCount: 8,
        },
        'users/charlie': {
          displayName: 'Charlie Quiet',
          profileVisibility: 'public',
          showOnlineStatus: false,
          isOnline: true,
          lastActiveAt: NOW_MS - 1 * 60 * 1000,
          interests: ['Music'],
        },
      };

      const collections: Record<string, Array<{ id: string; data: Record<string, any> }>> = {
        'users/viewer/following': [
          { id: 'alice', data: { targetName: 'Alice Host' } },
          { id: 'bob', data: { targetName: 'Bob Learner' } },
          { id: 'charlie', data: { targetName: 'Charlie Quiet' } },
        ],
        'users/viewer/followers': [{ id: 'alice', data: { followerName: 'Alice Host' } }],
        'users/viewer/blocks': [],
        publicProfiles: [
          { id: 'alice', data: docs['users/alice'] },
          { id: 'bob', data: docs['users/bob'] },
          { id: 'charlie', data: docs['users/charlie'] },
        ],
        rooms: [
          {
            id: 'room_live_pub',
            data: {
              title: 'Travel Spanish Cafe',
              language: 'Spanish',
              category: 'Travel',
              level: 'Intermediate',
              visibility: 'public',
              status: 'active',
              hostUserId: 'alice',
              hostName: 'Alice Host',
              participantsCount: 4,
              lastActivityAt: NOW_MS,
              createdAt: NOW_MS - 60_000,
            },
          },
          {
            id: 'room_live_foll',
            data: {
              title: 'Followers Music Chat',
              language: 'English',
              category: 'Music',
              level: 'Beginner',
              visibility: 'followers_only',
              status: 'active',
              hostUserId: 'bob',
              hostName: 'Bob Learner',
              participantsCount: 2,
              lastActivityAt: NOW_MS,
              createdAt: NOW_MS - 30_000,
            },
          },
          {
            id: 'room_sched_pub',
            data: {
              title: 'Cooking Vocab Live',
              language: 'Spanish',
              category: 'Food & Cooking',
              level: 'Beginner',
              visibility: 'public',
              status: 'scheduled',
              isScheduled: true,
              hostUserId: 'stranger',
              hostName: 'Chef Ana',
              scheduledStartTime: '2026-12-20T15:00:00.000Z',
              scheduledTimeZone: 'Europe/Madrid',
              interestedUids: ['viewer', 'alice'],
              participantsCount: 1,
              lastActivityAt: NOW_MS,
            },
          },
          {
            id: 'room_private_secret',
            data: {
              title: 'Secret Private Room',
              language: 'English',
              visibility: 'private',
              status: 'active',
              hostUserId: 'bob',
              participantsCount: 2,
              lastActivityAt: NOW_MS,
            },
          },
        ],
      };

      registerDiscoverRoutes({
        app: mock.app,
        getNow: () => NOW_MS,
        requireAuthUser: async () => ({ uid: 'viewer', token: 'tok', decoded: {} }),
        enforceRateLimit: async () => true,
        fetchFirestoreDocWithFallback: async path => {
          if (docs[path]) return { exists: true, data: docs[path] };
          return { exists: false, data: undefined };
        },
        fetchCollectionDocsWithFallback: async col => collections[col] || [],
        isAdminPermissionDenied: () => false,
      });

      return mock;
    }

    it('returns interestedPeopleCounts and supports proficiency, host, visibility, and followed_hosts filters', async () => {
      const mock = buildRoutesHarness();

      const allRes = await mock.call('GET', '/api/discover/rooms');
      expect(allRes.statusCode).toBe(200);
      expect(allRes.payload.interestedPeopleCounts.travel_adventure).toBe(2);
      expect(allRes.payload.interestedPeopleCounts.music_singing).toBe(1);
      expect(allRes.payload.activeRooms.map((r: any) => r.id)).not.toContain('room_private_secret');

      const sched = allRes.payload.scheduledRooms.find((r: any) => r.id === 'room_sched_pub');
      expect(sched.interestedCount).toBe(2);
      expect(sched.isInterested).toBe(true);

      const levelRes = await mock.call('GET', '/api/discover/rooms', {
        proficiencyLevel: 'Intermediate',
      });
      expect(levelRes.payload.activeRooms.map((r: any) => r.id)).toEqual(['room_live_pub']);

      const hostRes = await mock.call('GET', '/api/discover/rooms', { host: 'Chef Ana' });
      expect(hostRes.payload.scheduledRooms.map((r: any) => r.id)).toEqual(['room_sched_pub']);
      expect(hostRes.payload.activeRooms).toHaveLength(0);

      const visRes = await mock.call('GET', '/api/discover/rooms', {
        visibility: 'followers_only',
      });
      expect(visRes.payload.activeRooms.map((r: any) => r.id)).toEqual(['room_live_foll']);

      const followedRes = await mock.call('GET', '/api/discover/rooms', {
        section: 'followed_hosts',
      });
      expect(followedRes.payload.scheduledRooms).toHaveLength(0);
      expect(followedRes.payload.activeRooms.map((r: any) => r.id)).toEqual(
        expect.arrayContaining(['room_live_pub', 'room_live_foll'])
      );
    });

    it('returns exact interestedPeopleCount in /api/discover/category', async () => {
      const mock = buildRoutesHarness();
      const res = await mock.call('GET', '/api/discover/category', { category: 'travel' });
      expect(res.statusCode).toBe(200);
      expect(res.payload.interestedPeopleCount).toBe(2);
      expect(res.payload.publicLiveCount).toBe(1);
    });

    it('filters network by onlineOnly and recentlyActiveOnly, sorts properly, and hides unauthorized room pointers', async () => {
      const mock = buildRoutesHarness();

      const onlineRes = await mock.call('GET', '/api/discover/network', {
        tab: 'following',
        onlineOnly: 'true',
      });
      expect(onlineRes.statusCode).toBe(200);
      // Charlie has showOnlineStatus: false so must NOT appear in onlineOnly!
      expect(onlineRes.payload.items.map((i: any) => i.uid)).toEqual(['alice']);
      // Full visible network counts remain accurate
      expect(onlineRes.payload.counts).toEqual({ following: 3, followers: 1, mutuals: 1 });

      const recentRes = await mock.call('GET', '/api/discover/network', {
        tab: 'following',
        recentlyActiveOnly: 'true',
        sort: 'recently_active',
      });
      expect(recentRes.payload.items.map((i: any) => i.uid)).toEqual(['alice', 'bob']);
      // Bob's pointer to a private unauthorized room MUST be scrubbed
      const bobItem = recentRes.payload.items.find((i: any) => i.uid === 'bob');
      expect(bobItem.currentStreamRoomId).toBeUndefined();
      expect(bobItem.isLiveStreaming).toBe(false);
      // Alice's public room title IS included
      const aliceItem = recentRes.payload.items.find((i: any) => i.uid === 'alice');
      expect(aliceItem.currentRoomTitle).toBe('Travel Spanish Cafe');

      const nameRes = await mock.call('GET', '/api/discover/network', {
        tab: 'following',
        sort: 'name_asc',
      });
      expect(nameRes.payload.items.map((i: any) => i.uid)).toEqual(['alice', 'bob', 'charlie']);
    });
  });

  describe('Scheduled rooms timezone display & deduplicated notification keys', () => {
    it('shows host timezone only when different from viewer local timezone', () => {
      const sameTz = formatScheduledRoomTimes(
        '2026-12-20T15:00:00.000Z',
        'America/Los_Angeles',
        'America/Los_Angeles'
      );
      expect(sameTz.showHostZone).toBe(false);
      expect(sameTz.hostLabel).toBeNull();

      const diffTz = formatScheduledRoomTimes(
        '2026-12-20T15:00:00.000Z',
        'Asia/Tokyo',
        'America/New_York'
      );
      expect(diffTz.showHostZone).toBe(true);
      expect(diffTz.hostLabel).toBeTruthy();
      expect(diffTz.localLabel).toBeTruthy();
      expect(diffTz.localLabel).not.toBe(diffTz.hostLabel);
    });

    it('generates deterministic, length-bounded notification dedupe keys', () => {
      const k1 = buildRoomRescheduleDedupeKey(
        'scheduled_abc123',
        '2026-12-21T16:30:00.000Z',
        'user_42'
      );
      const k2 = buildRoomRescheduleDedupeKey(
        'scheduled_abc123',
        '2026-12-21T16:30:00.000Z',
        'user_42'
      );
      const k3 = buildRoomRescheduleDedupeKey(
        'scheduled_abc123',
        '2026-12-22T16:30:00.000Z',
        'user_42'
      );
      expect(k1).toBe(k2);
      expect(k1).not.toBe(k3);
      expect(k1.length).toBeLessThanOrEqual(120);

      const c1 = buildRoomCancelDedupeKey('scheduled_abc123', 'user_42');
      const c2 = buildRoomCancelDedupeKey('scheduled_abc123', 'user_42');
      expect(c1).toBe(c2);
      expect(c1.length).toBeLessThanOrEqual(120);
    });

    it('normalizes valid future scheduling dates to UTC ISO-8601 and rejects invalid or past dates', () => {
      const refNow = Date.parse('2026-12-19T12:00:00.000Z');
      expect(validateAndNormalizeScheduledStartTime('2026-12-20T15:30:00Z', refNow)).toBe(
        '2026-12-20T15:30:00.000Z'
      );
      expect(validateAndNormalizeScheduledStartTime('2026-12-20T15:30:00+02:00', refNow)).toBe(
        '2026-12-20T13:30:00.000Z'
      );
      // Local datetime-local string parses and normalizes to UTC ISO ending in Z
      const localNormalized = validateAndNormalizeScheduledStartTime('2026-12-25T09:15', refNow);
      expect(localNormalized).toMatch(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/);

      // Invalid / malformed / impossible calendar / past dates
      expect(() => validateAndNormalizeScheduledStartTime('', refNow)).toThrow();
      expect(() => validateAndNormalizeScheduledStartTime('not-a-date', refNow)).toThrow();
      expect(() => validateAndNormalizeScheduledStartTime('2026-02-29T10:00:00Z', refNow)).toThrow();
      expect(() => validateAndNormalizeScheduledStartTime('2026-02-30T10:00:00Z', refNow)).toThrow();
      expect(() => validateAndNormalizeScheduledStartTime('2026-13-01T10:00:00Z', refNow)).toThrow();
      expect(() => validateAndNormalizeScheduledStartTime('2026-12-20T25:00:00Z', refNow)).toThrow();
      expect(() => validateAndNormalizeScheduledStartTime('2026-12-19T10:00:00Z', refNow)).toThrow();
    });

    it('validates supported IANA timezones and rejects invalid identifiers', () => {
      expect(validateIanaTimeZone('UTC')).toBe('UTC');
      expect(validateIanaTimeZone('America/New_York')).toBe('America/New_York');
      expect(validateIanaTimeZone('Europe/Madrid')).toBe('Europe/Madrid');
      expect(validateIanaTimeZone('Asia/Tokyo')).toBe('Asia/Tokyo');
      expect(validateIanaTimeZone('Etc/GMT+5')).toBe('Etc/GMT+5');
      expect(validateIanaTimeZone('America/Argentina/Buenos_Aires')).toBe(
        'America/Argentina/Buenos_Aires'
      );

      expect(() => validateIanaTimeZone('')).toThrow();
      expect(() => validateIanaTimeZone('X')).toThrow();
      expect(() => validateIanaTimeZone('Mars/Olympus')).toThrow();
      expect(() => validateIanaTimeZone('Invalid/Zone')).toThrow();
      expect(() => validateIanaTimeZone('UTC<script>')).toThrow();
      expect(() => validateIanaTimeZone('A'.repeat(65))).toThrow();
    });

    it('keeps legacy scheduled room formatting backward-compatible', () => {
      const legacy = formatScheduledRoomTimes('2026-12-25T15:00', 'Europe/Madrid', 'America/New_York');
      expect(legacy.localLabel).toBeTruthy();
      expect(legacy.showHostZone).toBe(true);
      expect(legacy.hostLabel).toBeTruthy();
    });

    it('rejects invalid dates and timezones in createScheduledVoiceRoom and rescheduleScheduledRoom before writing', async () => {
      const mockHost: any = { uid: 'host_1', displayName: 'Host' };
      await expect(
        createScheduledVoiceRoom(
          {
            title: 'Test',
            topic: 'Topic',
            language: 'English',
            level: 'Beginner (A1-A2)',
            scheduledStartTime: '2026-02-30T12:00:00Z',
            scheduledTimeZone: 'UTC',
          },
          mockHost
        )
      ).rejects.toThrow();

      await expect(
        createScheduledVoiceRoom(
          {
            title: 'Test',
            topic: 'Topic',
            language: 'English',
            level: 'Beginner (A1-A2)',
            scheduledStartTime: '2099-01-01T12:00:00Z',
            scheduledTimeZone: 'Mars/Olympus',
          },
          mockHost
        )
      ).rejects.toThrow(/timezone/i);

      await expect(
        rescheduleScheduledRoom('scheduled_1', mockHost, {
          newStartTimeIso: '2020-01-01T12:00:00Z',
          timeZone: 'UTC',
        })
      ).rejects.toThrow(/future/i);

      await expect(
        rescheduleScheduledRoom('scheduled_1', mockHost, {
          newStartTimeIso: '2099-01-01T12:00:00Z',
          timeZone: 'Invalid/Zone',
        })
      ).rejects.toThrow(/timezone/i);
    });
  });
});

