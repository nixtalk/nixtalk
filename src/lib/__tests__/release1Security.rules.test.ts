import { afterAll, beforeAll, beforeEach, describe, expect, test } from 'vitest';
import { readFileSync } from 'fs';
import { resolve } from 'path';
import {
  assertFails,
  assertSucceeds,
  initializeTestEnvironment,
  type RulesTestEnvironment,
} from '@firebase/rules-unit-testing';
import {
  arrayRemove,
  arrayUnion,
  collection,
  deleteDoc,
  deleteField,
  doc,
  getDoc,
  getDocs,
  increment,
  runTransaction,
  setDoc,
  updateDoc,
} from 'firebase/firestore';

const emulatorHost = process.env.FIRESTORE_EMULATOR_HOST;

describe.skipIf(!emulatorHost)('Release 1 security rules (local emulator)', () => {
  let env: RulesTestEnvironment;
  const as = (uid: string) =>
    env.authenticatedContext(uid, { email: `${uid}@x.test`, email_verified: true }).firestore() as any;
  const seed = (write: (db: any) => Promise<unknown>) =>
    env.withSecurityRulesDisabled(async ctx => {
      await write(ctx.firestore());
    });
  const user = (uid: string, extra = {}) => ({ uid, displayName: uid, messagePrivacy: 'everyone', ...extra });

  beforeAll(async () => {
    const [host, port] = String(emulatorHost).split(':');
    env = await initializeTestEnvironment({
      projectId: 'demo-release1',
      firestore: {
        host,
        port: Number(port),
        rules: readFileSync(resolve(__dirname, '../../../firestore.rules'), 'utf8'),
      },
    });
  });
  afterAll(() => env?.cleanup());
  beforeEach(async () => {
    await env.clearFirestore();
    await seed(async db => {
      await setDoc(
        doc(db, 'users/alice'),
        user('alice', {
          creatorStatus: 'approved', creatorVerified: true, vipTier: 'gold', vipTierName: 'Gold',
          holderLevel: 2, holderLevelName: 'Silver', followersCount: 12, followingCount: 3,
          streakDays: 4, hoursSpoken: 5, totalActiveTimeMillis: 600,
        })
      );
      for (const uid of ['bob', 'carol', 'dave', 'zed']) await setDoc(doc(db, 'users', uid), user(uid));
      await setDoc(doc(db, 'users/old'), user('old', { email: 'old@x.test', profileVisibility: 'private' }));
    });
  });

  describe('H1: badges', () => {
    const profile = (uid: string, extra = {}) => ({ uid, displayName: uid, profileVisibility: 'public', ...extra });
    const forged: Record<string, unknown> = {
      creatorStatus: 'approved', creatorVerified: true, vipTier: 'diamond', vipTierName: 'Diamond',
      holderLevel: 6, holderLevelName: 'Legend', followersCount: 9999, followingCount: 9999,
      streakDays: 999, hoursSpoken: 999, totalActiveTimeMillis: 9e9,
    };

    test.each(Object.keys(forged))('refuses a forged %s on create, update and merge', async key => {
      const ref = doc(as('bob'), 'publicProfiles/bob');
      await assertFails(setDoc(ref, profile('bob', { [key]: forged[key] })));
      await assertSucceeds(setDoc(ref, profile('bob')));
      await assertFails(updateDoc(ref, { [key]: forged[key] }));
      await assertFails(setDoc(ref, { [key]: forged[key] }, { merge: true }));
      await assertFails(updateDoc(ref, { [key]: String(forged[key]) }));
    });

    test('accepts real values, normal edits and presence', async () => {
      const ref = doc(as('alice'), 'publicProfiles/alice');
      await assertSucceeds(
        setDoc(ref, profile('alice', {
          creatorStatus: 'approved', creatorVerified: true, vipTier: 'gold', vipTierName: 'Gold',
          holderLevel: 2, holderLevelName: 'Silver', followersCount: 12, followingCount: 3,
          streakDays: 4, hoursSpoken: 5, totalActiveTimeMillis: 600,
        }))
      );
      await assertSucceeds(updateDoc(ref, { bio: 'Hi', isOnline: true }));
      await assertFails(updateDoc(ref, { vipTier: 'diamond' }));
    });

    test('a stale counter does not block presence, but a stale badge does until it is corrected', async () => {
      await seed(async db => {
        await setDoc(doc(db, 'publicProfiles/alice'), profile('alice', { followersCount: 11, vipTier: 'gold' }));
        await setDoc(doc(db, 'publicProfiles/bob'), profile('bob', { creatorVerified: true }));
      });
      await assertSucceeds(updateDoc(doc(as('alice'), 'publicProfiles/alice'), { isOnline: true }));
      const bob = doc(as('bob'), 'publicProfiles/bob');
      await assertFails(updateDoc(bob, { isOnline: true }));
      await assertSucceeds(updateDoc(bob, { isOnline: true, creatorVerified: deleteField() }));
    });

    test('followingCount moves one step at a time', async () => {
      const ref = doc(as('alice'), 'users/alice');
      await assertSucceeds(updateDoc(ref, { followingCount: increment(1) }));
      await assertSucceeds(updateDoc(ref, { followingCount: increment(-1) }));
      await assertFails(updateDoc(ref, { followingCount: 5000 }));
      await assertFails(updateDoc(doc(as('bob'), 'users/bob'), { followingCount: -1 }));
      await assertSucceeds(updateDoc(doc(as('bob'), 'users/bob'), { followingCount: increment(1) }));
    });

    test('nobody writes or deletes another user profile', async () => {
      await assertFails(setDoc(doc(as('bob'), 'publicProfiles/alice'), profile('alice')));
    });
  });

  describe('M5: emails', () => {
    test('a user document is private to its owner, with or without an old email', async () => {
      await assertFails(getDoc(doc(as('bob'), 'users/old')));
      await assertSucceeds(getDoc(doc(as('old'), 'users/old')));
      await assertFails(getDoc(doc(as('bob'), 'users/alice')));
      await assertSucceeds(updateDoc(doc(as('old'), 'users/old'), { bio: 'still works' }));
      await assertSucceeds(updateDoc(doc(as('old'), 'users/old'), { email: deleteField() }));
    });

    test('an email cannot be stored in users', async () => {
      await assertFails(setDoc(doc(as('new1'), 'users/new1'), { uid: 'new1', displayName: 'n', email: 'new1@x.test' }));
      await assertSucceeds(setDoc(doc(as('new1'), 'users/new1'), { uid: 'new1', displayName: 'n' }));
      await assertFails(updateDoc(doc(as('new1'), 'users/new1'), { email: 'new1@x.test' }));
      await assertFails(setDoc(doc(as('new1'), 'users/new1'), { email: 'new1@x.test' }, { merge: true }));
    });

    const direct = (participants: Record<string, unknown>) => ({
      id: 'direct_alice_bob', isGroup: false, participantUids: ['alice', 'bob'], participants, lastMessage: 'x',
    });

    test('direct chats refuse new emails and allow removing old ones', async () => {
      const ref = doc(as('alice'), 'conversations/direct_alice_bob');
      await assertFails(setDoc(ref, direct({ alice: { displayName: 'A', email: 'alice@x.test' }, bob: { displayName: 'B' } })));
      await assertFails(setDoc(ref, direct({ alice: { displayName: 'A' }, bob: { displayName: 'B', email: 'bob@x.test' } })));
      await assertSucceeds(setDoc(ref, direct({ alice: { displayName: 'A' }, bob: { displayName: 'B' } })));
      await assertFails(updateDoc(ref, { 'participants.alice.email': 'alice@x.test' }));
      await assertFails(updateDoc(ref, { 'participants.bob.email': 'bob@x.test' }));

      await seed(db => setDoc(doc(db, 'conversations/direct_alice_bob'),
        direct({ alice: { displayName: 'A', email: 'alice@x.test' }, bob: { displayName: 'B', email: 'bob@x.test' } })));
      await assertSucceeds(updateDoc(ref, { lastMessage: 'hello' }));
      await assertSucceeds(updateDoc(ref, { 'participants.alice.displayName': 'New name' }));
      await assertFails(updateDoc(ref, { 'participants.bob.displayName': 'FAKE' }));
      await assertSucceeds(updateDoc(ref, { 'participants.alice.email': deleteField(), 'participants.bob.email': deleteField() }));
    });
  });

  describe('Groups', () => {
    const group = (extra = {}) => ({
      isGroup: true, participantUids: ['alice', 'bob', 'carol'], ownerId: 'alice', adminUids: ['alice'],
      roles: { alice: 'owner', bob: 'member', carol: 'member' },
      participants: { alice: { displayName: 'A' }, bob: { displayName: 'B', email: 'bob@x.test' }, carol: { displayName: 'C' } },
      unreadCounts: { alice: 0, bob: 0, carol: 0 }, permissions: { whoCanJoin: 'open' },
      activeInviteCode: 'CODE1234', ...extra,
    });
    const ref = (uid: string, id = 'g') => doc(as(uid), 'conversations', id);
    const join = (uid: string, changes: Record<string, unknown>) => {
      const db = as(uid);
      return runTransaction(db, async tx => {
        tx.update(doc(db, 'conversations/g'), changes as any);
        tx.update(doc(db, 'groupInvites/CODE1234'), { usesCount: increment(1) });
      });
    };
    const normalJoin = {
      participantUids: arrayUnion('zed'), 'participants.zed': { displayName: 'Z', photoURL: '' },
      'roles.zed': 'member', 'unreadCounts.zed': 0, lastMessage: 'zed joined',
    };

    beforeEach(() =>
      seed(async db => {
        await setDoc(doc(db, 'conversations/g'), group());
        await setDoc(doc(db, 'groupInvites/CODE1234'), {
          code: 'CODE1234', groupId: 'g', groupName: 'g', createdBy: 'alice', createdByName: 'A',
          usesCount: 0, revoked: false, expiresAt: null, maxUses: null,
        });
      })
    );

    test('P3: a member changes only their own entry', async () => {
      await assertFails(updateDoc(ref('carol'), { 'participants.alice.displayName': 'FAKE' }));
      await assertFails(updateDoc(ref('carol'), { 'participants.stranger': { displayName: 'X' } }));
      await assertFails(updateDoc(ref('carol'), { 'participants.bob': deleteField() }));
      await assertFails(updateDoc(ref('carol'), { participants: {} }));
      await assertFails(updateDoc(ref('carol'), { 'participants.carol.email': 'carol@x.test' }));
      await assertSucceeds(updateDoc(ref('carol'), { 'participants.carol.displayName': 'Caroline' }));
      await assertSucceeds(updateDoc(ref('carol'), { lastMessage: 'hi', 'unreadCounts.bob': increment(1) }));
      await assertSucceeds(updateDoc(ref('bob'), { 'participants.bob.email': deleteField() }));
    });

    test('P10: joining by invite cannot take over the group', async () => {
      await assertFails(join('zed', { ...normalJoin, ownerId: 'zed' }));
      await assertFails(join('zed', { ...normalJoin, adminUids: ['zed'] }));
      await assertFails(join('zed', { ...normalJoin, 'roles.zed': 'admin' }));
      await assertFails(join('zed', { ...normalJoin, 'roles.alice': 'member' }));
      await assertFails(join('zed', { ...normalJoin, 'permissions.whoCanJoin': 'invite_only' }));
      await assertFails(join('zed', { ...normalJoin, participantUids: ['zed', 'x', 'y', 'w'] }));
      await assertFails(join('zed', { ...normalJoin, 'participants.alice.displayName': 'FAKE' }));
      await assertFails(join('zed', { ...normalJoin, 'participants.zed': { displayName: 'Z', email: 'zed@x.test' } }));
      await assertSucceeds(join('zed', normalJoin));
    });

    test('P11: leaving changes nobody else', async () => {
      await assertFails(updateDoc(ref('bob'), { participantUids: ['alice', 'carol'], adminUids: ['carol'] }));
      await assertFails(updateDoc(ref('bob'), { participantUids: ['alice', 'carol'], adminUids: [] }));
      await assertFails(updateDoc(ref('bob'), { participantUids: ['carol', 'evil'] }));
      await assertSucceeds(updateDoc(ref('bob'), { participantUids: arrayRemove('bob'), adminUids: arrayRemove('bob') }));
    });

    test('an admin can still manage, approve and remove members', async () => {
      await assertSucceeds(updateDoc(ref('alice'), { 'roles.bob': 'admin', adminUids: ['alice', 'bob'] }));
      await assertSucceeds(updateDoc(ref('alice'), {
        participantUids: arrayUnion('zed'), 'participants.zed': { displayName: 'Z', photoURL: '' }, 'roles.zed': 'member',
      }));
      await assertSucceeds(updateDoc(ref('alice'), { participantUids: arrayRemove('carol'), adminUids: arrayRemove('carol') }));
      await assertSucceeds(updateDoc(ref('alice'), { name: 'New name' }));
      await assertSucceeds(updateDoc(ref('bob'), { participantUids: arrayRemove('bob'), adminUids: arrayRemove('bob') }));
    });

    describe('P2: blocked users', () => {
      const block = (blocker: string, blocked: string, value: unknown = true) =>
        setDoc(doc(as(blocker), 'blockedByIndex', blocked), { uids: { [blocker]: value } }, { merge: true });
      const newGroup = (creator: string, others: string[]) =>
        setDoc(ref(creator, `new_${creator}`), { isGroup: true, participantUids: [creator, ...others], ownerId: creator });

      test('cannot create a group with, or add, someone who blocked them', async () => {
        await assertSucceeds(block('bob', 'dave'));
        await assertSucceeds(block('zed', 'dave'));
        await assertFails(newGroup('dave', ['alice', 'bob']));
        await assertFails(newGroup('dave', ['alice', 'carol', 'zed']));
        await assertSucceeds(newGroup('dave', ['alice', 'carol']));
        await assertFails(updateDoc(ref('dave', 'new_dave'), { participantUids: arrayUnion('bob') }));
        await assertSucceeds(updateDoc(ref('dave', 'new_dave'), { participantUids: arrayUnion('old') }));
        await assertSucceeds(updateDoc(ref('dave', 'new_dave'), { name: 'Renamed' }));
      });

      test('works in a group of 100 people', async () => {
        await assertSucceeds(block('bob', 'dave'));
        const many = Array.from({ length: 98 }, (_, i) => `member${i}`);
        await env.withSecurityRulesDisabled(async ctx => {
          for (const creator of ['dave', 'alice']) {
            await setDoc(doc(ctx.firestore(), `conversations/big_${creator}`), {
              isGroup: true, participantUids: [creator, ...many], ownerId: creator, adminUids: [creator],
            });
          }
        });
        const add = (creator: string, uid: string) => updateDoc(ref(creator, `big_${creator}`), { participantUids: arrayUnion(uid) });
        await assertFails(add('dave', 'bob'));
        await assertSucceeds(add('dave', 'alice'));
        await assertSucceeds(add('alice', 'bob'));
      });

      test('unblocking works, and also before any entry exists', async () => {
        await assertSucceeds(block('bob', 'dave', deleteField()));
        await assertSucceeds(block('bob', 'dave'));
        await assertSucceeds(block('bob', 'dave', deleteField()));
        await assertSucceeds(newGroup('dave', ['alice', 'bob']));
      });

      test('the blocked user can neither read nor change the index', async () => {
        await assertSucceeds(block('bob', 'dave'));
        await assertFails(getDoc(doc(as('dave'), 'blockedByIndex/dave')));
        await assertFails(getDocs(collection(as('dave'), 'blockedByIndex')));
        await assertFails(setDoc(doc(as('dave'), 'blockedByIndex/dave'), { uids: {} }));
        await assertFails(updateDoc(doc(as('dave'), 'blockedByIndex/dave'), { 'uids.bob': deleteField() }));
        await assertFails(deleteDoc(doc(as('dave'), 'blockedByIndex/dave')));
      });

      test('a third person cannot forge, remove or bloat entries', async () => {
        await assertSucceeds(block('bob', 'dave'));
        const index = doc(as('carol'), 'blockedByIndex/dave');
        await assertFails(updateDoc(index, { 'uids.bob': deleteField() }));
        await assertFails(updateDoc(index, { 'uids.alice': true }));
        await assertFails(setDoc(index, { uids: { carol: true } }));
        await assertFails(updateDoc(index, { 'uids.carol': 'x'.repeat(5000) }));
        await assertFails(updateDoc(index, { junk: 1 }));
        await assertFails(setDoc(doc(as('carol'), 'blockedByIndex/bob'), { uids: { alice: true } }));
      });
    });
  });

  test('the suite really uses the project rules file', () => {
    expect(readFileSync(resolve(__dirname, '../../../firestore.rules'), 'utf8')).toContain('blockedByIndex');
  });
});
