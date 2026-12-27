import { beforeEach, describe, expect, test, vi } from 'vitest';
import { readFileSync, readdirSync } from 'fs';
import { join, resolve } from 'path';

const store = vi.hoisted(() => ({
  docs: new Map<string, any>(),
  writes: [] as Array<{ op: string; path: string; data: any }>,
  failWrites: false,
}));

vi.mock('firebase/firestore', () => {
  const REMOVED = '__delete__';
  const write = (op: string) => async (ref: any, data: any) => {
    store.writes.push({ op, path: ref.path, data });
    if (store.failWrites) throw new Error('permission-denied');
  };
  return {
    doc: (_db: any, ...parts: string[]) => ({ path: parts.join('/') }),
    collection: (_db: any, ...parts: string[]) => ({ path: parts.join('/') }),
    query: (ref: any) => ref,
    limit: () => null,
    startAfter: () => null,
    getDoc: async (ref: any) => ({
      id: ref.path.split('/').pop(),
      exists: () => store.docs.has(ref.path),
      data: () => store.docs.get(ref.path),
    }),
    getDocs: async (ref: any) => {
      const docs = (store.docs.get(ref.path) || []).map((id: string) => ({ id }));
      return { docs, size: docs.length, metadata: { fromCache: false } };
    },
    setDoc: write('set'),
    updateDoc: write('update'),
    deleteDoc: async (ref: any) => void store.writes.push({ op: 'delete', path: ref.path, data: null }),
    addDoc: write('add'),
    deleteField: () => REMOVED,
    serverTimestamp: () => 'now',
  };
});
vi.mock('../firebase', () => ({
  db: {},
  auth: { currentUser: null },
  handleFirestoreError: (err: unknown) => { throw err; },
  OperationType: {},
}));

import { getBadgeSignature, getUserProfile, removeStoredAccountEmail, syncOwnPublicProfile, updateUserProfile } from '../userService';
import { findRemovableEmailOwners, removeStoredParticipantEmails, withoutParticipantEmails } from '../participantPrivacy';
import { backfillBlockIndex, setBlockIndexEntry } from '../blockIndex';

const REMOVED = '__delete__';

beforeEach(() => {
  store.docs.clear();
  store.writes.length = 0;
  store.failWrites = false;
  const saved = new Map<string, string>();
  vi.stubGlobal('window', {
    localStorage: { getItem: (k: string) => saved.get(k) ?? null, setItem: (k: string, v: string) => saved.set(k, v) },
  });
  vi.spyOn(console, 'warn').mockImplementation(() => {});
});

describe('Public profile sync', () => {
  test('takes badges from the protected document, never from app state', async () => {
    store.docs.set('users/u1', { vipTier: 'gold', vipTierName: 'Gold', followersCount: 7 });
    await syncOwnPublicProfile('u1', {
      displayName: 'Ada', bio: 'Hi', email: 'ada@x.test',
      creatorVerified: true, creatorStatus: 'approved', vipTier: 'diamond', followersCount: 9999, holderLevel: 6,
    });
    const { data } = store.writes[0];
    expect(data).toMatchObject({ displayName: 'Ada', bio: 'Hi', vipTier: 'gold', followersCount: 7 });
    expect(data.creatorVerified).toBe(REMOVED);
    expect(data.creatorStatus).toBe(REMOVED);
    expect(data.holderLevel).toBe(REMOVED);
    expect(JSON.stringify(data)).not.toContain('@');
  });

  test('a private profile is still deleted, and a missing user writes nothing', async () => {
    await syncOwnPublicProfile('u1', { displayName: 'Ada', profileVisibility: 'private' });
    const [first, ...restricted] = store.writes;
    expect(first).toEqual({ op: 'delete', path: 'publicProfiles/u1', data: null });
    // The copies for followers are emptied as well.
    expect(restricted.map((w: any) => [w.path, Object.keys(w.data)])).toEqual([
      ['publicProfiles/u1/restricted/followers', ['updatedAt']],
      ['publicProfiles/u1/restricted/mutual_followers', ['updatedAt']],
    ]);
    store.writes.length = 0;
    await syncOwnPublicProfile('u2', { displayName: 'Bo' });
    expect(store.writes).toEqual([]);
  });

  test('the signature changes with a badge and not with a counter', () => {
    expect(getBadgeSignature({ vipTier: 'gold' })).not.toBe(getBadgeSignature({ vipTier: 'none' }));
    expect(getBadgeSignature({ vipTier: 'gold', followersCount: 1 })).toBe(getBadgeSignature({ vipTier: 'gold', followersCount: 2 }));
  });
});

describe('Account email', () => {
  test('is removed from what the app reads and writes', async () => {
    store.docs.set('users/u1', { displayName: 'Ada', email: 'ada@x.test' });
    const profile = await getUserProfile('u1');
    expect(profile).toMatchObject({ displayName: 'Ada' });
    expect(profile).not.toHaveProperty('email');
    await updateUserProfile('u1', { bio: 'x', email: 'ada@x.test' } as any);
    expect(store.writes[0].data).toEqual({ bio: 'x', updatedAt: 'now' });
  });

  test('an old stored email is deleted once, and nothing is written when there is none', async () => {
    await removeStoredAccountEmail('u1', { displayName: 'Ada' });
    expect(store.writes).toEqual([]);
    await removeStoredAccountEmail('u1', { email: '' });
    expect(store.writes).toEqual([{ op: 'update', path: 'users/u1', data: { email: REMOVED } }]);
  });
});

describe('Conversation emails', () => {
  const participants = { a: { displayName: 'A', email: 'a@x.test' }, b: { displayName: 'B', email: 'b@x.test' }, c: { displayName: 'C' } };

  test('never reach the screen and leave other fields alone', () => {
    const conversation = { id: 'c1', participants };
    const cleaned = withoutParticipantEmails(conversation);
    expect(cleaned).toEqual({ id: 'c1', participants: { a: { displayName: 'A' }, b: { displayName: 'B' }, c: { displayName: 'C' } } });
    expect(conversation.participants.a.email).toBe('a@x.test');
    const plain = { id: 'c2', participants: { a: { displayName: 'A' } } };
    expect(withoutParticipantEmails(plain)).toBe(plain);
    expect(withoutParticipantEmails({} as any)).toEqual({});
  });

  test('a direct chat clears both, a group clears only your own', async () => {
    expect(findRemovableEmailOwners({ isGroup: false, participants }, 'a')).toEqual(['a', 'b']);
    expect(findRemovableEmailOwners({ isGroup: true, participants }, 'a')).toEqual(['a']);
    expect(findRemovableEmailOwners({ isGroup: true, participants }, 'c')).toEqual([]);
    await removeStoredParticipantEmails('conv1', { isGroup: true, participants }, 'a');
    await removeStoredParticipantEmails('conv1', { isGroup: true, participants }, 'a');
    expect(store.writes).toEqual([{ op: 'update', path: 'conversations/conv1', data: { 'participants.a.email': REMOVED } }]);
  });

  test('a refused cleanup does not throw', async () => {
    store.failWrites = true;
    await expect(removeStoredParticipantEmails('conv2', { isGroup: false, participants }, 'a')).resolves.toBeUndefined();
  });
});

describe('Block index', () => {
  test('adds and removes only the blocker entry', async () => {
    expect(await setBlockIndexEntry('me', 'them', true)).toBe(true);
    expect(await setBlockIndexEntry('me', 'them', false)).toBe(true);
    expect(store.writes.map(w => [w.path, w.data])).toEqual([
      ['blockedByIndex/them', { uids: { me: true } }],
      ['blockedByIndex/them', { uids: { me: REMOVED } }],
    ]);
  });

  test('backfill repeats after a failure and stops after success', async () => {
    store.docs.set('users/me/blocks', ['x', 'y']);
    store.failWrites = true;
    await backfillBlockIndex('me');
    store.failWrites = false;
    await backfillBlockIndex('me');
    expect(store.writes).toHaveLength(4);
    await backfillBlockIndex('me');
    expect(store.writes).toHaveLength(4);
  });
});

describe('Source guards', () => {
  const root = resolve(__dirname, '../../..');
  const files = (dir: string): string[] =>
    readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
      const path = join(dir, entry.name);
      if (entry.isDirectory()) return entry.name === '__tests__' ? [] : files(path);
      return /\.tsx?$/.test(entry.name) ? [path] : [];
    });

  test('no code copies an email into a conversation or a user document', () => {
    const copied = [...files(join(root, 'src')), join(root, 'server.ts')].filter(path =>
      /\bemail:\s*(currentUser|targetUser|acceptor|otherData|recipientData|authUser\.decoded|user|m)\??\.email\b/.test(
        // App state holds the signed-in user's own email for the Settings screen.
        readFileSync(path, 'utf8').replace(/uid: user\.uid,\s+id: user\.uid,\s+email: user\.email \|\| '',/g, '')
      )
    );
    expect(copied.map(path => path.slice(root.length + 1))).toEqual([]);
  });

  test('firebase.json names the database that the app uses', () => {
    const deploy = JSON.parse(readFileSync(join(root, 'firebase.json'), 'utf8'));
    const app = JSON.parse(readFileSync(join(root, 'firebase-applet-config.json'), 'utf8'));
    expect(deploy.firestore.database).toBe(app.firestoreDatabaseId);
  });
});
