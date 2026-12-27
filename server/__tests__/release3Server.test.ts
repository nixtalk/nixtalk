import express from 'express';
import type { Server } from 'http';
import { afterEach, describe, expect, test } from 'vitest';
import { DEFAULT_ECONOMY_CONFIG } from '../../src/lib/economyConfig';
import { assertPatchKeepsCreatorTerms } from '../creatorTermsLock';
import { registerDiscoverRoutes } from '../discoverRoutes';

describe('Diamond value and creator split', () => {
  const change = (creatorPolicy: any) => () => assertPatchKeepsCreatorTerms({ creatorPolicy }, DEFAULT_ECONOMY_CONFIG);

  test('are the approved values', () => {
    expect(DEFAULT_ECONOMY_CONFIG.creatorPolicy).toMatchObject({ diamondNetValueUsdCents: 0.5, creatorSharePct: 50, platformSharePct: 50 });
  });
  test.each([
    [{ diamondNetValueUsdCents: 1 }],
    [{ creatorSharePct: 60, platformSharePct: 40 }],
    [{ creatorSharePct: null }],
  ])('refuse the change %o', policy => {
    expect(change(policy)).toThrow(expect.objectContaining({ statusCode: 403, code: 'creator_terms_locked' }));
  });
  test('do not stand in the way of other settings', () => {
    expect(change({ ...DEFAULT_ECONOMY_CONFIG.creatorPolicy, minWithdrawalPkr: 900 })).not.toThrow();
    expect(() => assertPatchKeepsCreatorTerms({ rewards: {} as any }, DEFAULT_ECONOMY_CONFIG)).not.toThrow();
  });
});

describe('Discovery when only the owner may read a user document', () => {
  let server: Server | undefined;
  afterEach(() => new Promise<void>(done => (server ? server.close(() => done()) : done())));

  test('uses public copies, trusts only checked badges and shows followers what is meant for them', async () => {
    const forbidden = () => Object.assign(new Error('denied'), { statusCode: 403 });
    const base = { profileVisibility: 'public', interests: [], learningLanguages: ['Urdu'] };
    const docs: Record<string, any> = {
      'publicProfiles/friend': {
        ...base, displayName: 'Friend', badgeCheck: 1, vipTier: 'gold', fieldVisibility: { bio: 'followers' },
      },
      'publicProfiles/friend/restricted/followers': { bio: 'for followers', updatedAt: 1 },
    };
    const app = express();
    registerDiscoverRoutes({
      app,
      getNow: () => 1_800_000_000_000,
      requireAuthUser: async () => ({ uid: 'viewer', token: 't', decoded: {} }),
      enforceRateLimit: async () => true,
      isAdminPermissionDenied: () => false,
      fetchFirestoreDocWithFallback: async (path: string) => {
        if (/^users\/[^/]+$/.test(path) || (path.includes('/restricted/') && !docs[path])) throw forbidden();
        return { exists: path in docs, data: docs[path] };
      },
      fetchCollectionDocsWithFallback: async (path: string) => {
        if (path === 'users') throw forbidden();
        return path === 'users/viewer/following' ? [{ id: 'friend', data: { targetName: 'Friend' } }] : [];
      },
      queryDiscoverablePublicProfilesWithFallback: async () => [
        { id: 'friend', data: docs['publicProfiles/friend'] },
        { id: 'old', data: { ...base, displayName: 'Old', vipTier: 'diamond', fieldVisibility: { bio: 'followers' } } },
      ],
    } as any);
    server = await new Promise<Server>(ready => { const s = app.listen(0, '127.0.0.1', () => ready(s)); });
    const get = async (path: string) =>
      (await (await fetch(`http://127.0.0.1:${(server!.address() as any).port}/api/discover/${path}`)).json()).items as any[];

    const people = await get('people');
    expect(people.find(p => p.uid === 'friend')).toMatchObject({ vipTier: 'gold', bio: 'for followers' });
    const old = people.find(p => p.uid === 'old');
    expect(old.vipTier).toBeUndefined();
    expect(old.bio).toBe('');
    const network = await get('network?tab=following');
    expect(network[0]).toMatchObject({ displayName: 'Friend', vipTier: 'gold', bio: 'for followers' });
  });
});
