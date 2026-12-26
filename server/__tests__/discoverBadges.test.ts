import express from 'express';
import type { Server } from 'http';
import { afterEach, describe, expect, test } from 'vitest';
import { registerDiscoverRoutes, withConfirmedBadges } from '../discoverRoutes';

let server: Server | undefined;
afterEach(() => new Promise<void>(done => (server ? server.close(() => done()) : done())));

const forbidden = () => Object.assign(new Error('Forbidden: permission denied'), { statusCode: 403 });

async function loadPeople(protectedUsers: Record<string, any>) {
  const app = express();
  const reads: string[] = [];
  const base = { profileVisibility: 'public', interests: [], nativeLanguages: ['English'], learningLanguages: ['Urdu'] };
  registerDiscoverRoutes({
    app,
    getNow: () => 1_800_000_000_000,
    requireAuthUser: async () => ({ uid: 'viewer', token: 't', decoded: {} }),
    enforceRateLimit: async () => true,
    isAdminPermissionDenied: () => false,
    fetchFirestoreDocWithFallback: async (path: string) => {
      reads.push(path);
      if (path in protectedUsers && protectedUsers[path] === 'denied') throw forbidden();
      return { exists: path in protectedUsers, data: protectedUsers[path] };
    },
    fetchCollectionDocsWithFallback: async (path: string) => {
      if (path === 'users') throw forbidden();
      return [];
    },
    queryDiscoverablePublicProfilesWithFallback: async () => [
      { id: 'honest', data: { ...base, displayName: 'Honest', creatorVerified: true, vipTier: 'gold' } },
      { id: 'forger', data: { ...base, displayName: 'Forger', creatorVerified: true, vipTier: 'diamond', holderLevel: 6 } },
      { id: 'hidden', data: { ...base, displayName: 'Hidden', creatorVerified: true } },
      { id: 'plain', data: { ...base, displayName: 'Plain', vipTier: 'none', creatorVerified: false } },
    ],
  } as any);
  server = await new Promise<Server>(ready => {
    const s = app.listen(0, '127.0.0.1', () => ready(s));
  });
  const res = await fetch(`http://127.0.0.1:${(server.address() as any).port}/api/discover/people`);
  const items: any[] = (await res.json()).items;
  return { status: res.status, person: (uid: string) => items.find(item => item.uid === uid), reads };
}

describe('Discovery badges', () => {
  test('shows only badges held by the protected document', async () => {
    const { status, person, reads } = await loadPeople({
      'users/honest': { creatorVerified: true, vipTier: 'gold' },
      'users/forger': { displayName: 'Forger' },
      'users/hidden': 'denied',
    });
    expect(status).toBe(200);
    expect(person('honest')).toMatchObject({ creatorVerified: true, vipTier: 'gold' });
    expect(person('forger').creatorVerified).toBe(false);
    expect(person('forger').vipTier).toBeUndefined();
    expect(person('forger').holderLevel).toBeUndefined();
    expect(person('hidden').creatorVerified).toBe(false);
    // Profiles that claim nothing cost no extra read.
    expect(reads).not.toContain('users/plain');
  });

  test('keeps everything that is not a badge', () => {
    expect(withConfirmedBadges({ bio: 'x', vipTier: 'gold' }, null)).toEqual({ bio: 'x' });
    expect(withConfirmedBadges({ bio: 'x', vipTier: 'none' }, { vipTier: 'gold', email: 'a@x.test' })).toEqual({ bio: 'x', vipTier: 'gold' });
  });
});
