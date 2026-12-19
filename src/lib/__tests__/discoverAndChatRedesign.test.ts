import express from 'express';
import type { Server } from 'http';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { afterAll, beforeAll, beforeEach, describe, expect, test } from 'vitest';
import {
  CANONICAL_CATEGORIES,
  getVisibleCategories,
  isExcludedLegacyCategory,
  matchesCategoryFilter,
  normalizeInterestsToCategories,
  resolveCanonicalCategory,
} from '../../data/categories';
import {
  AUTO_CONTEXT_WALLPAPER_ID,
  CHAT_WALLPAPERS,
  MAX_WALLPAPER_DIM,
  MIN_WALLPAPER_DIM,
  clampWallpaperDim,
  isSafeWallpaperValue,
  resolveConversationContextWallpaper,
  resolveEffectiveChatWallpaper,
  resolveWallpaperPreset,
} from '../../data/chatWallpapers';
import { ChatWallpaperLayer } from '../../components/chat/ChatWallpaperLayer';
import { MessageItem } from '../../components/chat/MessageItem';
import { buildPublicProfileSyncPayload } from '../userService';
import { PRIVATE_FINANCIAL_FIELDS } from '../../../server/economyEngine';
import {
  computeLanguageMatchScore,
  isLiveDiscoveryRoomActive,
  isPrivateCallOrHiddenRoom,
  registerDiscoverRoutes,
  stripProfilePIIForDiscover,
} from '../../../server/discoverRoutes';
import { isRoomVisibleInPublicDiscovery } from '../voiceRoomService';

describe('Canonical Safe Taxonomy & Dating Removal', () => {
  test('never exposes dating/18+ categories and preserves 22 safe categories', () => {
    const visible = getVisibleCategories();
    expect(visible.length).toBe(22);
    expect(visible.some(c => c.id === 'dating_romance')).toBe(false);
    expect(visible.some(c => c.name.toLowerCase().includes('dating'))).toBe(false);
  });

  test('detects and excludes all legacy dating/18+ tokens', () => {
    expect(isExcludedLegacyCategory('dating_romance')).toBe(true);
    expect(isExcludedLegacyCategory('Online Dating & Serious Relationships (18+)')).toBe(true);
    expect(isExcludedLegacyCategory('18+')).toBe(true);
    expect(isExcludedLegacyCategory('Cooking')).toBe(false);
    expect(resolveCanonicalCategory('dating_romance')).toBeNull();
    expect(resolveCanonicalCategory('Online Dating & Serious Relationships (18+)')).toBeNull();
  });

  test('maps legacy category aliases and profile interests cleanly', () => {
    expect(resolveCanonicalCategory('Culinary Traditions')?.id).toBe('cooking_baking');
    expect(resolveCanonicalCategory('Literature')?.id).toBe('books_reading');
    expect(resolveCanonicalCategory('Anime & Manga')?.id).toBe('movies_tv_anime');
    expect(resolveCanonicalCategory('Architecture')?.id).toBe('art_crafts');

    const normalized = normalizeInterestsToCategories([
      'Culinary Traditions',
      'Literature',
      'dating_romance',
      'Tech & AI',
    ]);
    expect(normalized.map(c => c.id)).toEqual([
      'cooking_baking',
      'books_reading',
      'tech_programming',
    ]);
    expect(
      matchesCategoryFilter(
        { category: 'Culinary Traditions', tags: ['Recipes'] },
        'Cooking, Recipes & Baking'
      )
    ).toBe(true);
  });
});

describe('Space-Aware Subtle Monochrome Doodle Chat Wallpapers & Precedence', () => {
  test('blocks arbitrary external URLs, data URIs, javascript:, and XSS payloads', () => {
    expect(isSafeWallpaperValue('https://evil.com/tracker.png')).toBe(false);
    expect(isSafeWallpaperValue('http://example.com/bg.jpg')).toBe(false);
    expect(isSafeWallpaperValue('data:image/svg+xml,<svg onload=alert(1)>')).toBe(false);
    expect(isSafeWallpaperValue('javascript:alert(1)')).toBe(false);
    expect(isSafeWallpaperValue('url(https://attacker.tld/a.png)')).toBe(false);
    expect(isSafeWallpaperValue('<script>alert(1)</script>')).toBe(false);
    expect(isSafeWallpaperValue('unknown_preset')).toBe(false);
  });

  test('permits auto_context, 9 subtle monochrome doodle packs, patterns, gradients, solids, default, and legacy gradients', () => {
    expect(isSafeWallpaperValue(AUTO_CONTEXT_WALLPAPER_ID)).toBe(true);
    const doodlePresets = CHAT_WALLPAPERS.filter(w => w.kind === 'doodle');
    expect(doodlePresets.length).toBe(9);
    for (const preset of doodlePresets) {
      expect(isSafeWallpaperValue(preset.id)).toBe(true);
      expect(resolveWallpaperPreset(preset.id)?.id).toBe(preset.id);
      // Confirm subtle low-contrast ink calibration (0.03-0.06 light, 0.04-0.08 dark)
      const lightAlpha = Number(preset.lightInk.match(/([\d.]+)\)$/)?.[1] || 0);
      const darkAlpha = Number(preset.darkInk.match(/([\d.]+)\)$/)?.[1] || 0);
      expect(lightAlpha).toBeGreaterThanOrEqual(0.03);
      expect(lightAlpha).toBeLessThanOrEqual(0.06);
      expect(darkAlpha).toBeGreaterThanOrEqual(0.04);
      expect(darkAlpha).toBeLessThanOrEqual(0.08);
    }

    for (const preset of CHAT_WALLPAPERS) {
      expect(isSafeWallpaperValue(preset.id)).toBe(true);
      expect(resolveWallpaperPreset(preset.id)?.id).toBe(preset.id);
    }
    expect(isSafeWallpaperValue('')).toBe(true);
    expect(
      isSafeWallpaperValue(
        'linear-gradient(135deg, rgba(121, 88, 245, 0.22) 0%, rgba(56, 120, 246, 0.16) 100%)'
      )
    ).toBe(true);
  });

  test('resolves space-aware monochrome doodle purely from explicit space/group metadata', () => {
    expect(resolveConversationContextWallpaper({ category: 'Travel & Adventure' }).id).toBe('doodle_travel');
    expect(resolveConversationContextWallpaper({ category: 'Technology, AI & Programming' }).id).toBe('doodle_tech');
    expect(resolveConversationContextWallpaper({ category: 'Cooking, Recipes & Baking' }).id).toBe('doodle_food');
    expect(resolveConversationContextWallpaper({ category: 'Music, Singing & Artists' }).id).toBe('doodle_music');
    expect(resolveConversationContextWallpaper({ category: 'Education, Study & Career Development' }).id).toBe('doodle_education');
    expect(resolveConversationContextWallpaper({ topic: 'Acoustic Voice Room Check-in' }).id).toBe('doodle_voice');
    expect(resolveConversationContextWallpaper({ targetLanguage: 'Spanish' }).id).toBe('doodle_language');
    expect(resolveConversationContextWallpaper({ isGroup: true, targetLanguage: 'Multi-Language' }).id).toBe('doodle_social');
    expect(resolveConversationContextWallpaper({ isGroup: false }).id).toBe('doodle_general');
  });

  test('clamps wallpaper dim between 0 and 40', () => {
    expect(clampWallpaperDim(-10)).toBe(MIN_WALLPAPER_DIM);
    expect(clampWallpaperDim(0)).toBe(0);
    expect(clampWallpaperDim(24.6)).toBe(25);
    expect(clampWallpaperDim(95)).toBe(MAX_WALLPAPER_DIM);
    expect(clampWallpaperDim(undefined)).toBe(0);
  });

  test('enforces 4-tier precedence: conversation override > user global default > space-aware context default > plain surface', () => {
    const convWin = resolveEffectiveChatWallpaper({
      conversationWallpaper: 'pattern_atlas',
      userDefaultWallpaper: 'pattern_calligraphy',
      userWallpaperDim: 25,
      conversationMeta: { category: 'Technology, AI & Programming' },
    });
    expect(convWin.source).toBe('conversation');
    expect(convWin.preset.id).toBe('pattern_atlas');
    expect(convWin.dimPercent).toBe(25);

    const explicitPlainConvOverride = resolveEffectiveChatWallpaper({
      conversationWallpaper: 'default',
      userDefaultWallpaper: 'pattern_calligraphy',
      userWallpaperDim: 25,
      conversationMeta: { category: 'Travel & Adventure' },
    });
    expect(explicitPlainConvOverride.source).toBe('conversation');
    expect(explicitPlainConvOverride.preset.id).toBe('default');
    expect(explicitPlainConvOverride.dimPercent).toBe(0);

    const globalFallback = resolveEffectiveChatWallpaper({
      conversationWallpaper: '',
      userDefaultWallpaper: 'pattern_waveforms',
      userWallpaperDim: 30,
      conversationMeta: { category: 'Travel & Adventure' },
    });
    expect(globalFallback.source).toBe('global_default');
    expect(globalFallback.preset.id).toBe('pattern_waveforms');
    expect(globalFallback.dimPercent).toBe(30);

    const contextAutoFallback = resolveEffectiveChatWallpaper({
      conversationWallpaper: '',
      userDefaultWallpaper: 'auto_context',
      userWallpaperDim: 10,
      conversationMeta: { category: 'Travel & Adventure' },
    });
    expect(contextAutoFallback.source).toBe('context_default');
    expect(contextAutoFallback.preset.id).toBe('doodle_travel');
    expect(contextAutoFallback.dimPercent).toBe(10);

    const unsetUserAutoSpace = resolveEffectiveChatWallpaper({
      conversationWallpaper: '',
      userDefaultWallpaper: undefined,
      userWallpaperDim: 10,
      conversationMeta: { category: 'Cooking, Recipes & Baking' },
    });
    expect(unsetUserAutoSpace.source).toBe('context_default');
    expect(unsetUserAutoSpace.preset.id).toBe('doodle_food');

    const invalidClearedToGlobal = resolveEffectiveChatWallpaper({
      conversationWallpaper: 'https://evil.com/x.jpg',
      userDefaultWallpaper: 'solid_linen',
      userWallpaperDim: 15,
    });
    expect(invalidClearedToGlobal.source).toBe('global_default');
    expect(invalidClearedToGlobal.preset.id).toBe('solid_linen');

    const systemDefault = resolveEffectiveChatWallpaper({
      conversationWallpaper: '',
      userDefaultWallpaper: 'default',
      userWallpaperDim: 35,
    });
    expect(systemDefault.source).toBe('system_default');
    expect(systemDefault.preset.id).toBe('default');
    expect(systemDefault.dimPercent).toBe(0);
  });
});

describe('Discover Privacy, PII Stripping & Room Visibility Guards', () => {
  test('strips email & financial/economy fields and respects fieldVisibility + profileVisibility', () => {
    const hidden = stripProfilePIIForDiscover(
      {
        displayName: 'Hidden User',
        profileVisibility: 'private',
      },
      'u_hidden',
      { viewerIsFollowing: true, viewerIsFollower: true, nowMs: Date.now() }
    );
    expect(hidden).toBeNull();

    const partnersOnlyNonPartner = stripProfilePIIForDiscover(
      {
        displayName: 'Partner User',
        profileVisibility: 'partners',
      },
      'u_partner',
      { viewerIsFollowing: false, viewerIsFollower: false, nowMs: Date.now() }
    );
    expect(partnersOnlyNonPartner).toBeNull();

    const sanitized = stripProfilePIIForDiscover(
      {
        displayName: 'Elena',
        email: 'elena@private.com',
        diamondsBalance: 5000,
        earnedDiamondsBalance: 4500,
        payoutDestinationEncrypted: { ciphertext: 'secret' },
        countryName: 'Spain',
        countryCode: 'ES',
        nativeLanguages: ['Spanish'],
        learningLanguages: ['Japanese'],
        interests: ['Culinary Traditions', 'dating_romance'],
        fieldVisibility: {
          country: 'only_me',
          bio: 'mutual_followers',
        },
        bio: 'Secret bio',
      },
      'u_elena',
      { viewerIsFollowing: true, viewerIsFollower: false, nowMs: Date.now() }
    );

    expect(sanitized).not.toBeNull();
    expect(sanitized?.email).toBeUndefined();
    expect(sanitized?.diamondsBalance).toBeUndefined();
    expect(sanitized?.earnedDiamondsBalance).toBeUndefined();
    expect(sanitized?.payoutDestinationEncrypted).toBeUndefined();
    expect(sanitized?.countryName).toBeUndefined();
    expect(sanitized?.countryCode).toBeUndefined();
    expect(sanitized?.bio).toBe('');
    expect(sanitized?.interests).toEqual(['Culinary Traditions']);
  });

  test('never surfaces call_* rooms, Private Call rooms, dating rooms, or closed rooms', () => {
    const followingSet = new Set(['host_followed']);
    expect(
      isPrivateCallOrHiddenRoom('call_1234', { hostUserId: 'host_followed' }, 'viewer_1', followingSet)
    ).toBe(true);
    expect(
      isRoomVisibleInPublicDiscovery('call_1234', { hostUserId: 'host_1', category: 'Private' }, 'viewer_1')
    ).toBe(false);
    expect(
      isPrivateCallOrHiddenRoom(
        'room_dating',
        { hostUserId: 'host_1', category: 'Online Dating & Serious Relationships (18+)' },
        'viewer_1',
        followingSet
      )
    ).toBe(true);
    expect(
      isPrivateCallOrHiddenRoom(
        'room_priv',
        { hostUserId: 'host_1', visibility: 'private' },
        'viewer_1',
        followingSet
      )
    ).toBe(true);
    expect(
      isPrivateCallOrHiddenRoom(
        'room_followers_ok',
        { hostUserId: 'host_followed', visibility: 'followers_only' },
        'viewer_1',
        followingSet
      )
    ).toBe(false);
    expect(
      isPrivateCallOrHiddenRoom(
        'room_followers_outsider',
        { hostUserId: 'host_stranger', visibility: 'followers_only' },
        'viewer_1',
        followingSet
      )
    ).toBe(true);
    expect(
      isLiveDiscoveryRoomActive({ status: 'closed', participantsCount: 2 }, Date.now())
    ).toBe(false);
  });

  test('scores reciprocal language & canonical topic alignment accurately', () => {
    const viewer = {
      nativeLanguages: ['English'],
      learningLanguages: ['Spanish'],
      interests: ['Cooking, Recipes & Baking'],
    };
    const reciprocal = computeLanguageMatchScore(viewer, {
      nativeLanguages: ['Spanish'],
      learningLanguages: ['English'],
      interests: ['Culinary Traditions'],
      isOnline: true,
    });
    const unrelated = computeLanguageMatchScore(viewer, {
      nativeLanguages: ['Korean'],
      learningLanguages: ['German'],
      interests: ['Gaming & Esports'],
      isOnline: false,
    });
    expect(reciprocal).toBeGreaterThan(unrelated);
  });
});

describe('HTTP Integration: /api/discover/* Starter-Tier Fallback, Filters, Category Detail & Unified Search', () => {
  let server: Server;
  let baseUrl = '';
  const nowMs = Date.now();

  const docsByPath = new Map<string, Record<string, any>>();
  const collectionsByPath = new Map<string, Array<{ id: string; data: Record<string, any> }>>();
  let simulateUsersList403 = false;
  let simulateDiscoverOutage503 = false;

  function seedCollections() {
    docsByPath.clear();
    collectionsByPath.clear();

    const users = [
      {
        id: 'viewer_1',
        data: {
          uid: 'viewer_1',
          displayName: 'Alex Viewer',
          nativeLanguages: ['English'],
          learningLanguages: ['Spanish'],
          interests: ['Language Practice', 'Tech & AI'],
          profileVisibility: 'public',
          totalActiveTimeMillis: 90 * 60000,
          hoursSpoken: 4.5,
          streakDays: 6,
        },
      },
      {
        id: 'maria',
        data: {
          uid: 'maria',
          displayName: 'Maria Garcia',
          username: 'maria_es',
          email: 'maria@secret.com',
          diamondsBalance: 900,
          countryCode: 'ES',
          countryName: 'Spain',
          nativeLanguages: ['Spanish'],
          learningLanguages: ['English'],
          proficiencyLevels: { English: 'B2' },
          interests: ['Culinary Traditions', 'Travel'],
          profileVisibility: 'public',
          isOnline: true,
          showOnlineStatus: true,
          lastActiveAt: nowMs - 10_000,
          totalActiveTimeMillis: 120 * 60000,
          hoursSpoken: 8,
          streakDays: 10,
        },
      },
      {
        id: 'kenji',
        data: {
          uid: 'kenji',
          displayName: 'Kenji Sato',
          username: 'kenji_jp',
          countryCode: 'JP',
          countryName: 'Japan',
          nativeLanguages: ['Japanese'],
          learningLanguages: ['English'],
          proficiencyLevels: { English: 'C1' },
          interests: ['Tech & AI'],
          profileVisibility: 'public',
          isOnline: false,
          showOnlineStatus: false,
          fieldVisibility: {
            country: 'only_me',
          },
          totalActiveTimeMillis: 45 * 60000,
          hoursSpoken: 3,
          streakDays: 4,
        },
      },
      {
        id: 'blocked_user',
        data: {
          uid: 'blocked_user',
          displayName: 'Blocked Person',
          nativeLanguages: ['Spanish'],
          learningLanguages: ['English'],
          profileVisibility: 'public',
        },
      },
      {
        id: 'blocker_user',
        data: {
          uid: 'blocker_user',
          displayName: 'Blocker Person',
          nativeLanguages: ['Spanish'],
          learningLanguages: ['English'],
          profileVisibility: 'public',
        },
      },
      {
        id: 'private_user',
        data: {
          uid: 'private_user',
          displayName: 'Private Person',
          nativeLanguages: ['French'],
          profileVisibility: 'private',
        },
      },
    ];

    collectionsByPath.set('users', users);
    collectionsByPath.set(
      'publicProfiles',
      users
        .filter(u => u.data.profileVisibility !== 'private')
        .map(u => {
          const { email: _e, diamondsBalance: _d, ...rest } = u.data;
          return { id: u.id, data: rest };
        })
    );
    for (const u of users) {
      docsByPath.set(`users/${u.id}`, u.data);
    }

    // Viewer follows maria, and maria follows viewer back (mutual)
    collectionsByPath.set('users/viewer_1/following', [
      { id: 'maria', data: { targetUid: 'maria' } },
    ]);
    collectionsByPath.set('users/viewer_1/followers', [
      { id: 'maria', data: { followerUid: 'maria' } },
    ]);
    collectionsByPath.set('users/viewer_1/blocks', [
      { id: 'blocked_user', data: { blockedUid: 'blocked_user' } },
    ]);
    docsByPath.set('users/blocker_user/blocks/viewer_1', { blockedUid: 'viewer_1' });

    const rooms = [
      {
        id: 'room_pub_1',
        data: {
          id: 'room_pub_1',
          title: 'Spanish Morning Coffee',
          language: 'Spanish',
          category: 'Language Practice',
          visibility: 'public',
          status: 'active',
          hostUserId: 'maria',
          hostName: 'Maria Garcia',
          participantsCount: 3,
          maxParticipants: 25,
          speakerUids: ['maria'],
          lastActivityAt: nowMs - 5000,
        },
      },
      {
        id: 'room_sched_1',
        data: {
          id: 'room_sched_1',
          title: 'Future AI Practice',
          language: 'English',
          category: 'Technology, AI & Programming',
          visibility: 'public',
          isScheduled: true,
          status: 'scheduled',
          scheduledStartTime: new Date(nowMs + 3600_000).toISOString(),
          hostUserId: 'kenji',
          hostName: 'Kenji Sato',
          participantsCount: 1,
          maxParticipants: 20,
        },
      },
      {
        id: 'room_followers_1',
        data: {
          id: 'room_followers_1',
          title: 'Followers Speaking Circle',
          language: 'Spanish',
          category: 'Cooking, Recipes & Baking',
          visibility: 'followers_only',
          status: 'active',
          hostUserId: 'maria',
          hostName: 'Maria Garcia',
          participantsCount: 2,
          maxParticipants: 10,
          speakerUids: ['maria'],
          lastActivityAt: nowMs - 5000,
        },
      },
      {
        id: 'call_secret_1',
        data: {
          id: 'call_secret_1',
          title: 'Private 1:1 Call',
          category: 'Private',
          purpose: 'Private Call',
          status: 'active',
          hostUserId: 'maria',
          participantsCount: 2,
        },
      },
      {
        id: 'room_dating_legacy',
        data: {
          id: 'room_dating_legacy',
          title: 'Legacy Dating',
          category: 'Online Dating & Serious Relationships (18+)',
          status: 'active',
          hostUserId: 'maria',
          participantsCount: 1,
        },
      },
    ];
    collectionsByPath.set('rooms', rooms);
  }

  beforeEach(() => {
    simulateUsersList403 = false;
    simulateDiscoverOutage503 = false;
  });

  beforeAll(async () => {
    seedCollections();
    const app = express();
    app.use(express.json());

    registerDiscoverRoutes({
      app,
      getNow: () => nowMs,
      requireAuthUser: async (req, res) => {
        const authHeader = String(req.headers.authorization || '');
        if (!authHeader.startsWith('Bearer valid_token_')) {
          res.status(401).json({ error: 'Unauthorized' });
          return null;
        }
        const uid = authHeader.replace('Bearer valid_token_', '');
        return { uid, token: authHeader, decoded: { uid } };
      },
      enforceRateLimit: async () => true,
      fetchFirestoreDocWithFallback: async (docPath: string) => {
        const d = docsByPath.get(docPath);
        return d ? { exists: true, data: d } : { exists: false };
      },
      fetchCollectionDocsWithFallback: async (colPath: string, _idToken?: string, _pageSize?: number) => {
        if (simulateDiscoverOutage503 && (colPath === 'users' || colPath === 'publicProfiles')) {
          const err: any = new Error('Firestore backend temporarily unavailable');
          err.status = 503;
          throw err;
        }
        if (simulateUsersList403 && colPath === 'users') {
          const err: any = new Error('Missing or insufficient permissions');
          err.status = 403;
          throw err;
        }
        return collectionsByPath.get(colPath) || [];
      },
      queryDiscoverablePublicProfilesWithFallback: async (_idToken: string, limitCount = 60) => {
        if (simulateDiscoverOutage503) {
          const err: any = new Error('Firestore backend temporarily unavailable');
          err.status = 503;
          throw err;
        }
        return (collectionsByPath.get('publicProfiles') || []).slice(0, limitCount);
      },
      queryDiscoverableRoomsWithFallback: async (_idToken: string, limitCount = 50) => {
        const all = collectionsByPath.get('rooms') || [];
        if (simulateUsersList403) {
          return all.filter(r => r.data.visibility === 'public').slice(0, limitCount);
        }
        return all.slice(0, limitCount);
      },
      isAdminPermissionDenied: () => false,
    });

    await new Promise<void>(resolve => {
      server = app.listen(0, '127.0.0.1', () => {
        const addr = server.address() as any;
        baseUrl = `http://127.0.0.1:${addr.port}`;
        resolve();
      });
    });
  });

  afterAll(async () => {
    if (server) {
      await new Promise<void>(resolve => server.close(() => resolve()));
    }
  });

  test('rejects unauthenticated requests with 401', async () => {
    const res = await fetch(`${baseUrl}/api/discover/people`);
    expect(res.status).toBe(401);
  });

  test('Starter-tier fallback: 403 on users list degrades cleanly to publicProfiles without returning 500', async () => {
    simulateUsersList403 = true;
    const res = await fetch(`${baseUrl}/api/discover/people?segment=for_you`, {
      headers: { Authorization: 'Bearer valid_token_viewer_1' },
    });
    expect(res.status).toBe(200);
    const body = await res.json();
    const uids = body.items.map((u: any) => u.uid);
    expect(uids).toContain('maria');
    expect(uids).toContain('kenji');
    expect(uids).not.toContain('private_user');
    expect(uids).not.toContain('blocked_user');
  });

  test('Propagates real 503 backend failures as HTTP 503 instead of silently returning empty state', async () => {
    simulateUsersList403 = true;
    simulateDiscoverOutage503 = true;
    const res = await fetch(`${baseUrl}/api/discover/people`, {
      headers: { Authorization: 'Bearer valid_token_viewer_1' },
    });
    expect(res.status).toBe(503);
    const body = await res.json();
    expect(body.error).toContain('Failed to load discovery profiles');
  });

  test('GET /api/discover/people enforces expanded filters AFTER fieldVisibility stripping (prevents hidden-field oracle leaks)', async () => {
    // Maria has visible ES country + B2 English learning
    const esRes = await fetch(`${baseUrl}/api/discover/people?country=ES&learningLanguage=English&proficiencyLevel=B2&onlineOnly=true`, {
      headers: { Authorization: 'Bearer valid_token_viewer_1' },
    });
    expect(esRes.status).toBe(200);
    const esBody = await esRes.json();
    expect(esBody.items.map((u: any) => u.uid)).toEqual(['maria']);

    // Kenji has countryCode='JP' in DB, BUT fieldVisibility.country='only_me' -> filtering country=JP MUST NOT reveal him
    const jpRes = await fetch(`${baseUrl}/api/discover/people?country=JP`, {
      headers: { Authorization: 'Bearer valid_token_viewer_1' },
    });
    expect(jpRes.status).toBe(200);
    const jpBody = await jpRes.json();
    expect(jpBody.items.length).toBe(0);
  });

  test('GET /api/discover/rooms returns public-only counts excluding followers_only and private rooms', async () => {
    const res = await fetch(`${baseUrl}/api/discover/rooms`, {
      headers: { Authorization: 'Bearer valid_token_viewer_1' },
    });
    expect(res.status).toBe(200);
    const body = await res.json();
    const roomIds = body.activeRooms.map((r: any) => r.id);
    expect(roomIds).toContain('room_pub_1');
    expect(roomIds).toContain('room_followers_1');
    expect(roomIds).not.toContain('call_secret_1');
    expect(roomIds).not.toContain('room_dating_legacy');

    // Public-only badge counts exclude followers_only cooking room
    expect(body.publicCategoryCounts['language_practice']).toBe(1);
    expect(body.publicCategoryCounts['cooking_baking']).toBeUndefined();
    expect(body.publicScheduledCounts['tech_programming']).toBe(1);
  });

  test('GET /api/discover/category returns topic detail, interested partners, live & scheduled rooms, and rejects dating/18+', async () => {
    const badRes = await fetch(`${baseUrl}/api/discover/category?category=dating_romance`, {
      headers: { Authorization: 'Bearer valid_token_viewer_1' },
    });
    expect(badRes.status).toBe(400);

    const okRes = await fetch(`${baseUrl}/api/discover/category?category=tech_programming`, {
      headers: { Authorization: 'Bearer valid_token_viewer_1' },
    });
    expect(okRes.status).toBe(200);
    const body = await okRes.json();
    expect(body.category.id).toBe('tech_programming');
    expect(body.publicScheduledCount).toBe(1);
    expect(body.scheduledRooms.map((r: any) => r.id)).toEqual(['room_sched_1']);
    expect(body.interestedPeople.map((u: any) => u.uid)).toContain('kenji');
  });

  test('GET /api/discover/search returns grouped matches respecting privacy & blocks', async () => {
    const res = await fetch(`${baseUrl}/api/discover/search?q=spanish`, {
      headers: { Authorization: 'Bearer valid_token_viewer_1' },
    });
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.people.map((u: any) => u.uid)).toContain('maria');
    expect(body.people.map((u: any) => u.uid)).not.toContain('blocked_user');
    expect(body.liveRooms.map((r: any) => r.id)).toContain('room_pub_1');
    expect(body.networkMatches.map((u: any) => u.uid)).toContain('maria');
  });

  test('GET /api/discover/network returns genuine following, followers, and mutuals counts', async () => {
    const res = await fetch(`${baseUrl}/api/discover/network?tab=mutuals`, {
      headers: { Authorization: 'Bearer valid_token_viewer_1' },
    });
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.counts).toEqual({ following: 1, followers: 1, mutuals: 1 });
    expect(body.items.length).toBe(1);
    expect(body.items[0].uid).toBe('maria');
  });

  test('GET /api/discover/leaderboard returns real sorted scores without fabricated quiz/vocab stats', async () => {
    const res = await fetch(`${baseUrl}/api/discover/leaderboard`, {
      headers: { Authorization: 'Bearer valid_token_viewer_1' },
    });
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.items.length).toBeGreaterThanOrEqual(2);
    expect(body.items[0].uid).toBe('maria');
    expect(body.items[0].rank).toBe(1);
    expect(body.items[0].weeklyVocabCount).toBeUndefined();
    expect(body.items[0].weeklyQuizScore).toBeUndefined();
  });

  test('Public profile sanitization, deleted accounts, and bidirectional blocks in /api/discover/network', async () => {
    const deletedSanitized = stripProfilePIIForDiscover(
      {
        uid: 'deleted_u1',
        displayName: 'Old Member',
        email: 'deleted@secret.com',
        profileVisibility: 'public',
        accountDeleted: true,
        purchasedDiamondsBalance: 999,
      },
      'deleted_u1',
      { viewerIsFollowing: true, viewerIsFollower: true, nowMs: Date.now() }
    );
    expect(deletedSanitized).toBeNull();

    const fullPrivInput: Record<string, any> = {
      uid: 'u_priv_test',
      displayName: 'Safe Learner',
      email: 'private@example.com',
      role: 'admin',
      isAdmin: true,
      profileVisibility: 'public',
      interests: ['Travel & Culture', 'dating_romance'],
    };
    for (const privKey of PRIVATE_FINANCIAL_FIELDS) {
      fullPrivInput[privKey] = 12345;
    }

    const syncPayload = buildPublicProfileSyncPayload('u_priv_test', fullPrivInput);
    expect(syncPayload.email).toBeUndefined();
    expect(syncPayload.role).toBeUndefined();
    expect(syncPayload.isAdmin).toBeUndefined();
    for (const privKey of PRIVATE_FINANCIAL_FIELDS) {
      expect(syncPayload[privKey]).toBeUndefined();
    }
    expect(syncPayload.interests).toEqual(['Travel & Culture']);

    // Verify Starter-tier discovery response also omits all PII & private financial keys
    const peopleRes = await fetch(`${baseUrl}/api/discover/people`, {
      headers: { Authorization: 'Bearer valid_token_viewer_1' },
    });
    expect(peopleRes.status).toBe(200);
    const peopleBody = await peopleRes.json();
    for (const item of peopleBody.items) {
      expect(item.email).toBeUndefined();
      for (const privKey of PRIVATE_FINANCIAL_FIELDS) {
        expect(item[privKey]).toBeUndefined();
      }
    }

    // Reverse block: candidate blocks viewer -> excluded from /api/discover/network + counts adjusted
    const netRes = await fetch(`${baseUrl}/api/discover/network?tab=following`, {
      headers: { Authorization: 'Bearer valid_token_viewer_1' },
    });
    expect(netRes.status).toBe(200);
    const netBody = await netRes.json();
    expect(netBody.counts.following).toBe(1);
    expect(netBody.items.map((x: any) => x.uid)).not.toContain('blocked_user');
  });
});

describe('Chat Wallpaper Context & Actual DOM/SVG Behind-Messages Rendering', () => {
  const NINE_DOODLE_IDS = [
    'doodle_language',
    'doodle_voice',
    'doodle_travel',
    'doodle_education',
    'doodle_tech',
    'doodle_social',
    'doodle_music',
    'doodle_food',
    'doodle_general',
  ];

  test('renders subtle SVG monochrome <pattern> markup for all 9 doodle packs in light & dark themes', () => {
    for (const doodleId of NINE_DOODLE_IDS) {
      const preset = resolveWallpaperPreset(doodleId);
      expect(preset).not.toBeNull();
      expect(preset!.kind).toBe('doodle');

      const lightHtml = renderToStaticMarkup(
        React.createElement(ChatWallpaperLayer, {
          preset,
          dimPercent: 10,
          isDark: false,
          className: 'absolute inset-0',
        })
      );
      const darkHtml = renderToStaticMarkup(
        React.createElement(ChatWallpaperLayer, {
          preset,
          dimPercent: 15,
          isDark: true,
          className: 'absolute inset-0',
        })
      );

      expect(lightHtml).toContain('<svg');
      expect(lightHtml).toContain('<pattern');
      expect(lightHtml).toContain('width="224" height="196"');
      expect(lightHtml).toContain(`nixtalk-wp-${doodleId}-`);
      expect(lightHtml).toContain('rgba(30, 27, 75,');
      expect(lightHtml).toContain('pointer-events-none');
      expect(lightHtml).toContain('aria-hidden="true"');

      expect(darkHtml).toContain('<svg');
      expect(darkHtml).toContain('<pattern');
      expect(darkHtml).toContain('width="224" height="196"');
      expect(darkHtml).toContain('rgba(226, 232, 240,');
      expect(darkHtml).toContain('rgba(10, 8, 28, 0.15)');
    }
  });

  test('messages remain layered above wallpaper backdrop, render all message types cleanly, and category metadata does not read messages', () => {
    const convContext = resolveConversationContextWallpaper({
      category: 'travel_culture',
      topic: 'Tokyo Rail Tips',
      targetLanguage: 'Japanese',
      isGroup: true,
    });
    expect(convContext.id).toBe('doodle_travel');

    const baseUser: any = {
      uid: 'u_me',
      displayName: 'Sofia',
      name: 'Sofia',
      nativeLanguages: ['Spanish'],
      learningLanguages: ['Japanese'],
    };
    const baseConv: any = {
      id: 'conv_test',
      isGroup: false,
      participantUids: ['u_me', 'u_other'],
      participants: {
        u_me: { displayName: 'Sofia' },
        u_other: { displayName: 'Kenji' },
      },
      adminUids: [],
    };
    const noop = () => {};
    const makeProps = (msg: any, isMine: boolean) => ({
      msg,
      isMine,
      currentUser: baseUser,
      activeConversation: baseConv,
      swipeMessageId: null,
      swipeOffset: 0,
      onSwipeStart: noop,
      onSwipeMove: noop,
      onSwipeEnd: noop,
      onOpenMenu: noop,
      openMessageMenuId: null,
      setReplyToMessage: noop,
      setLightboxUrl: noop,
      setConfirmModal: noop,
      setMessages: noop,
      activeConvId: 'conv_test',
      formatTimestamp: () => '10:30 AM',
    });

    const chatStackMarkup = renderToStaticMarkup(
      React.createElement(
        'div',
        { className: 'relative flex-1 min-h-0 flex flex-col overflow-hidden' },
        React.createElement(ChatWallpaperLayer, {
          preset: convContext,
          dimPercent: 5,
          isDark: false,
          className: 'absolute inset-0',
        }),
        React.createElement(
          'div',
          { className: 'relative z-10' },
          React.createElement(MessageItem, makeProps({
            id: 'm1',
            conversationId: 'conv_test',
            senderId: 'u_other',
            senderName: 'Kenji',
            content: 'Incoming text bubble',
            timestamp: Date.now(),
            status: 'read',
          }, false)),
          React.createElement(MessageItem, makeProps({
            id: 'm2',
            conversationId: 'conv_test',
            senderId: 'u_me',
            senderName: 'Sofia',
            content: 'Outgoing text bubble',
            timestamp: Date.now(),
            status: 'read',
            readBy: ['u_me', 'u_other'],
          }, true)),
          React.createElement(MessageItem, makeProps({
            id: 'm3',
            conversationId: 'conv_test',
            senderId: 'u_other',
            senderName: 'Kenji',
            content: '[Message deleted]',
            isDeleted: true,
            timestamp: Date.now(),
          }, false)),
          React.createElement(MessageItem, makeProps({
            id: 'm4',
            conversationId: 'conv_test',
            senderId: 'u_me',
            senderName: 'Sofia',
            content: 'Voice call',
            timestamp: Date.now(),
            callInfo: { callId: 'c1', type: 'audio', status: 'missed', durationSec: 0 },
          }, true)),
          React.createElement(MessageItem, makeProps({
            id: 'm5',
            conversationId: 'conv_test',
            senderId: 'u_other',
            senderName: 'Kenji',
            content: 'Photo note',
            timestamp: Date.now(),
            attachment: { type: 'image', url: 'https://example.com/photo.jpg', name: 'notes.jpg' },
          }, false)),
          React.createElement(MessageItem, makeProps({
            id: 'm6',
            conversationId: 'conv_test',
            senderId: 'system',
            senderName: 'System',
            content: 'Disappearing messages enabled',
            messageType: 'system_retention',
            timestamp: Date.now(),
          }, false))
        )
      )
    );

    const wpIndex = chatStackMarkup.indexOf('nixtalk-wp-doodle_travel-');
    const msgIndex = chatStackMarkup.indexOf('relative z-10');
    expect(wpIndex).toBeGreaterThan(-1);
    expect(msgIndex).toBeGreaterThan(wpIndex);
    expect(chatStackMarkup).toContain('Incoming text bubble');
    expect(chatStackMarkup).toContain('Outgoing text bubble');
    expect(chatStackMarkup).toContain('Message deleted');
    expect(chatStackMarkup).toContain('Voice Call');
    expect(chatStackMarkup).toContain('missed');
    expect(chatStackMarkup).toContain('notes.jpg');
    expect(chatStackMarkup).toContain('Disappearing messages enabled');
    expect(chatStackMarkup).toContain('10:30 AM');

    // Participant isolation: A's per-chat wallpaper does not change B's view
    const participantAView = resolveEffectiveChatWallpaper({
      conversationWallpaper: 'doodle_music',
      userDefaultWallpaper: 'auto_context',
      conversationMeta: { isGroup: false, targetLanguage: 'Spanish' },
    });
    const participantBView = resolveEffectiveChatWallpaper({
      conversationWallpaper: undefined,
      userDefaultWallpaper: 'auto_context',
      conversationMeta: { isGroup: false, targetLanguage: 'Spanish' },
    });
    expect(participantAView.preset.id).toBe('doodle_music');
    expect(participantBView.preset.id).toBe('doodle_language');
  });
});

