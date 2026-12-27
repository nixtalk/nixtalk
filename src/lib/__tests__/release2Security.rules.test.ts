import { afterAll, beforeAll, beforeEach, describe, test } from 'vitest';
import { readFileSync } from 'fs';
import { resolve } from 'path';
import { assertFails, assertSucceeds, initializeTestEnvironment, type RulesTestEnvironment } from '@firebase/rules-unit-testing';
import {
  arrayUnion, collection, deleteDoc, doc, getDoc, getDocs, increment, limit, query, runTransaction, serverTimestamp, setDoc, updateDoc,
} from 'firebase/firestore';

const emulatorHost = process.env.FIRESTORE_EMULATOR_HOST;

describe.skipIf(!emulatorHost)('Release 2 security rules (local emulator)', () => {
  let env: RulesTestEnvironment;
  const as = (uid: string) => env.authenticatedContext(uid, { email: `${uid}@x.test`, email_verified: true }).firestore() as any;
  const seed = (write: (db: any) => Promise<unknown>) =>
    env.withSecurityRulesDisabled(async ctx => { await write(ctx.firestore()); });

  beforeAll(async () => {
    const [host, port] = String(emulatorHost).split(':');
    env = await initializeTestEnvironment({
      projectId: 'demo-release2',
      firestore: { host, port: Number(port), rules: readFileSync(resolve(__dirname, '../../../firestore.rules'), 'utf8') },
    });
  });
  afterAll(() => env?.cleanup());
  beforeEach(() => env.clearFirestore());

  describe('Joining a group', () => {
    const start = (whoCanJoin?: string) =>
      seed(async db => {
        await setDoc(doc(db, 'conversations/g'), {
          isGroup: true, participantUids: ['alice', 'bob', 'carol'], ownerId: 'alice', adminUids: ['alice'], roles: { alice: 'owner' },
          participants: {}, unreadCounts: {}, activeInviteCode: 'CODE1234', ...(whoCanJoin ? { permissions: { whoCanJoin } } : {}),
        });
        await setDoc(doc(db, 'groupInvites/CODE1234'), {
          code: 'CODE1234', groupId: 'g', createdBy: 'alice', usesCount: 0, revoked: false, expiresAt: null, maxUses: null,
        });
      });
    const join = () => {
      const db = as('zed');
      return runTransaction(db, async tx => {
        tx.update(doc(db, 'conversations/g'), { participantUids: arrayUnion('zed'), 'participants.zed': { displayName: 'Z' }, 'roles.zed': 'member' });
        tx.update(doc(db, 'groupInvites/CODE1234'), { usesCount: increment(1) });
      });
    };

    test.each([['approval'], ['invite_only'], [undefined]])('cannot skip the admin when the setting is %s', async setting => {
      await start(setting);
      await assertFails(join());
    });
    test('works directly only for an open group', async () => {
      await start('open');
      await assertSucceeds(join());
    });
    test('the published policy must be the real one and only an admin publishes it', async () => {
      await start('approval');
      const invite = (uid: string) => doc(as(uid), 'groupInvites/CODE1234');
      await assertFails(updateDoc(invite('alice'), { joinPolicy: 'open' }));
      await assertFails(updateDoc(invite('bob'), { joinPolicy: 'approval' }));
      await assertFails(updateDoc(invite('zed'), { joinPolicy: 'approval' }));
      await assertFails(updateDoc(invite('alice'), { joinPolicy: 'approval', usesCount: 0, maxUses: 5 }));
      await assertSucceeds(updateDoc(invite('alice'), { joinPolicy: 'approval' }));
    });
    test('repeating one ID does not make a two-person group', async () => {
      await seed(async db => { for (const uid of ['bob', 'carol']) await setDoc(doc(db, 'users', uid), { uid }); });
      const create = (participantUids: string[]) =>
        setDoc(doc(as('alice'), 'conversations/n'), { isGroup: true, participantUids, ownerId: 'alice' });
      await assertFails(create(['alice', 'alice', 'bob']));
      await assertFails(create(['alice', 'bob', 'bob', 'bob']));
      await assertSucceeds(create(['alice', 'bob', 'carol']));
    });
  });

  test('a member cannot rewrite who sent a message, or when', async () => {
    await seed(async db => {
      await setDoc(doc(db, 'conversations/g'), { isGroup: true, participantUids: ['alice', 'bob', 'carol'], ownerId: 'alice' });
      await setDoc(doc(db, 'conversations/g/messages/m1'), { id: 'm1', senderId: 'bob', senderName: 'Bob', content: 'hi', timestamp: 1 });
    });
    const message = (uid: string) => doc(as(uid), 'conversations/g/messages/m1');
    for (const change of [{ senderName: 'X' }, { senderPhotoURL: 'x' }, { timestamp: 9 }, { replyTo: { id: 'z' } }, { id: 'q' }, { conversationId: 'q' }]) {
      await assertFails(updateDoc(message('carol'), change));
    }
    await assertSucceeds(updateDoc(message('carol'), {
      readBy: arrayUnion('carol'), deliveredTo: arrayUnion('carol'), 'readAtMap.carol': serverTimestamp(), status: 'read',
      starredBy: arrayUnion('carol'), deletedFor: arrayUnion('carol'),
    }));
    await assertSucceeds(updateDoc(message('bob'), { content: 'edited' }));
  });

  describe('Room chat', () => {
    const room = (id: string, extra = {}) =>
      seed(async db => {
        await setDoc(doc(db, 'rooms', id), {
          id, hostUserId: 'alice', currentHostUid: 'alice', coHostUids: ['carol'], moderatorUids: ['dave'], status: 'active',
          visibility: 'public', speakerUids: ['alice'], listenerUids: ['bob'], participantsMeta: {}, ...extra,
        });
        await setDoc(doc(db, 'rooms', id, 'messages/m1'), { senderId: 'alice', roomId: id, content: 'talk' });
        await setDoc(doc(db, 'users/fan/following/alice'), { targetUid: 'alice' });
      });
    const list = (uid: string, id: string) => getDocs(query(collection(as(uid), 'rooms', id, 'messages'), limit(100)));

    test('follows the visibility of the room', async () => {
      await room('pub');
      await room('priv', { visibility: 'private' });
      await room('fans', { visibility: 'followers_only' });
      await room('hidden', { category: 'Private' });
      await room('call_1');
      await assertSucceeds(list('zed', 'pub'));
      await assertSucceeds(list('fan', 'fans'));
      for (const id of ['priv', 'fans', 'hidden', 'call_1']) {
        await assertFails(list('zed', id));
        await assertFails(getDoc(doc(as('zed'), 'rooms', id, 'messages/m1')));
        for (const uid of ['alice', 'bob', 'carol', 'dave']) await assertSucceeds(list(uid, id));
      }
    });
    test('nobody moves a running room back to scheduled', async () => {
      await room('pub');
      for (const uid of ['alice', 'carol', 'dave']) {
        await assertFails(updateDoc(doc(as(uid), 'rooms/pub'), { status: 'scheduled' }));
      }
      await assertSucceeds(updateDoc(doc(as('carol'), 'rooms/pub'), { isLocked: true }));
    });
  });

  test('room invitations need the real shape and respect blocks', async () => {
    await seed(db => setDoc(doc(db, 'users/bob/blocks/dave'), { blockedUid: 'dave' }));
    const invite = (sender: string, extra = {}) =>
      setDoc(doc(as(sender), `users/bob/roomInvitations/i_${sender}`), {
        senderUid: sender, senderName: sender, senderAvatar: '', recipientUid: 'bob', roomId: 'room_1', roomTitle: 'T', roomTopic: '',
        role: 'speaker', status: 'pending', createdAt: 1, expiresAt: 2, ...extra,
      });
    await assertFails(invite('dave'));
    await assertFails(invite('carol', { junk: 1 }));
    await assertFails(invite('carol', { roomTitle: 'x'.repeat(5000) }));
    await assertFails(invite('carol', { senderUid: 'alice' }));
    await assertFails(invite('carol', { recipientUid: 'alice' }));
    await assertFails(invite('carol', { status: 'accepted' }));
    await assertSucceeds(invite('carol'));
  });

  test('stories keep their owner, fields and size', async () => {
    const story = { authorUid: 'bob', authorName: 'Bob', authorAvatar: '', content: 'x', mediaUrl: '', mediaType: 'text', backgroundColor: '#fff', createdAt: serverTimestamp(), expiresAt: new Date() };
    const ref = doc(as('bob'), 'stories/s1');
    await assertFails(setDoc(ref, { ...story, authorVerified: true }));
    await assertFails(setDoc(ref, { ...story, authorName: 'x'.repeat(200) }));
    await assertFails(setDoc(ref, { ...story, authorUid: 'alice' }));
    await assertSucceeds(setDoc(ref, story));
    await assertFails(updateDoc(ref, { authorUid: 'alice' }));
    await assertFails(updateDoc(doc(as('carol'), 'stories/s1'), { content: 'y' }));
    await assertSucceeds(deleteDoc(ref));
  });

  test('profile limits apply to changes, not to old values', async () => {
    await seed(db => setDoc(doc(db, 'users/bob'), { uid: 'bob', displayName: 'B', bio: 'y'.repeat(900) }));
    const ref = doc(as('bob'), 'users/bob');
    await assertFails(updateDoc(ref, { displayName: 'x'.repeat(121) }));
    await assertFails(updateDoc(ref, { bio: 'x'.repeat(501) }));
    await assertFails(updateDoc(ref, { prestigeSettings: { showVipBadge: true, frame: 'gold' } }));
    await assertFails(updateDoc(ref, { prestigeSettings: { showVipBadge: 'x'.repeat(9000) } }));
    await assertSucceeds(updateDoc(ref, { isOnline: true }));
    await assertSucceeds(updateDoc(ref, { displayName: 'New', bio: 'short', prestigeSettings: { showVipBadge: false, showHolderBadge: true } }));
  });
});
