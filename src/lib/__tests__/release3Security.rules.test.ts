import { afterAll, beforeAll, beforeEach, describe, test } from 'vitest';
import { readFileSync } from 'fs';
import { resolve } from 'path';
import { assertFails, assertSucceeds, initializeTestEnvironment, type RulesTestEnvironment } from '@firebase/rules-unit-testing';
import { arrayUnion, collection, doc, getCountFromServer, getDoc, getDocs, limit, query, setDoc, updateDoc, where } from 'firebase/firestore';

const emulatorHost = process.env.FIRESTORE_EMULATOR_HOST;

describe.skipIf(!emulatorHost)('Release 3 security rules (local emulator)', () => {
  let env: RulesTestEnvironment;
  const as = (uid: string) => env.authenticatedContext(uid, { email: `${uid}@x.test`, email_verified: true }).firestore() as any;
  const seed = (docs: Record<string, any>) =>
    env.withSecurityRulesDisabled(async ctx => {
      await Promise.all(Object.entries(docs).map(([path, data]) => setDoc(doc(ctx.firestore() as any, path), data)));
    });

  beforeAll(async () => {
    const [host, port] = String(emulatorHost).split(':');
    env = await initializeTestEnvironment({
      projectId: 'demo-release3',
      firestore: { host, port: Number(port), rules: readFileSync(resolve(__dirname, '../../../firestore.rules'), 'utf8') },
    });
  });
  afterAll(() => env?.cleanup());
  beforeEach(async () => {
    await env.clearFirestore();
    // fan follows ann. pal and ann follow each other. zed is a stranger.
    await seed({
      'users/ann': { uid: 'ann', displayName: 'Ann', bio: 'hidden bio' },
      'users/fan': { uid: 'fan', displayName: 'Fan' },
      'users/pal': { uid: 'pal', displayName: 'Pal' },
      'users/zed': { uid: 'zed', displayName: 'Zed' },
      'users/ann/followers/fan': { followerUid: 'fan' },
      'users/ann/followers/pal': { followerUid: 'pal' },
      'users/pal/followers/ann': { followerUid: 'ann' },
    });
  });

  describe('Profile privacy', () => {
    test('only the owner reads the full user document', async () => {
      await assertSucceeds(getDoc(doc(as('ann'), 'users/ann')));
      for (const uid of ['fan', 'pal', 'zed']) await assertFails(getDoc(doc(as(uid), 'users/ann')));
    });

    test('a restricted field opens for its audience only', async () => {
      const own = as('ann');
      await assertSucceeds(setDoc(doc(own, 'publicProfiles/ann/restricted/followers'), { bio: 'f' }));
      await assertSucceeds(setDoc(doc(own, 'publicProfiles/ann/restricted/mutual_followers'), { streakDays: 3 }));
      await assertFails(setDoc(doc(own, 'publicProfiles/ann/restricted/everyone'), { bio: 'x' }));
      await assertFails(setDoc(doc(own, 'publicProfiles/ann/restricted/followers'), { email: 'x' }));
      await assertFails(setDoc(doc(as('zed'), 'publicProfiles/ann/restricted/followers'), { bio: 'x' }));
      const read = (uid: string, audience: string) => getDoc(doc(as(uid), `publicProfiles/ann/restricted/${audience}`));
      await assertSucceeds(read('fan', 'followers'));
      await assertFails(read('fan', 'mutual_followers'));
      await assertSucceeds(read('pal', 'mutual_followers'));
      await assertFails(read('zed', 'followers'));
      await seed({ 'users/ann/blocks/fan': { blockedUid: 'fan' } });
      await assertFails(read('fan', 'followers'));
    });

    test('follower lists respect the section and account settings', async () => {
      const list = (uid: string) => getCountFromServer(collection(as(uid), 'users/ann/followers'));
      await assertSucceeds(list('zed'));
      await seed({ 'users/ann': { uid: 'ann', fieldVisibility: { followers: 'followers' } } });
      await assertFails(list('zed'));
      await assertSucceeds(list('fan'));
      await seed({ 'users/ann': { uid: 'ann', fieldVisibility: { followers: 'only_me' } } });
      await assertFails(list('pal'));
      await assertSucceeds(list('ann'));
      await seed({ 'users/ann': { uid: 'ann', profileVisibility: 'private' } });
      await assertFails(list('pal'));
      // Everyone can still see whether they follow someone themselves.
      await assertSucceeds(getDoc(doc(as('fan'), 'users/ann/followers/fan')));
    });

    test('the badge marker has one value', async () => {
      const save = (badgeCheck: number) =>
        setDoc(doc(as('ann'), 'publicProfiles/ann'), { uid: 'ann', displayName: 'Ann', profileVisibility: 'public', badgeCheck });
      await assertSucceeds(save(1));
      await assertFails(save(2));
      await assertFails(setDoc(doc(as('ann'), 'publicProfiles/ann'), {
        uid: 'ann', displayName: 'Ann', profileVisibility: 'public', badgeCheck: 1, vipTier: 'gold',
      }));
    });
  });

  describe('Stories', () => {
    const list = (uid: string) =>
      getDocs(query(collection(as(uid), 'stories'), where('authorUid', '==', 'ann'), limit(50)));
    test.each([
      ['public', { zed: true, fan: true }],
      ['partners', { zed: false, fan: true }],
      ['private', { zed: false, fan: false }],
    ])('of a %s account', async (profileVisibility, allowed) => {
      await seed({ 'users/ann': { uid: 'ann', profileVisibility }, 'stories/s1': { authorUid: 'ann', content: 'hi' } });
      for (const [uid, ok] of Object.entries(allowed)) {
        await (ok ? assertSucceeds : assertFails)(list(uid));
        await (ok ? assertSucceeds : assertFails)(getDoc(doc(as(uid), 'stories/s1')));
      }
      await assertSucceeds(list('ann'));
    });
    test('are closed to a blocked person and cannot be listed without an author', async () => {
      await seed({ 'stories/s1': { authorUid: 'ann', content: 'hi' }, 'users/ann/blocks/zed': { blockedUid: 'zed' } });
      await assertFails(list('zed'));
      await seed({ 'users/ann': { uid: 'ann', profileVisibility: 'private' } });
      await assertFails(getDocs(query(collection(as('fan'), 'stories'), limit(50))));
    });
  });

  describe('Group consent', () => {
    let groups = 0;
    const create = (members: string[]) =>
      setDoc(doc(as('ann'), `conversations/n${groups++}`), {
        isGroup: true, participantUids: ['ann', ...members], ownerId: 'ann', adminUids: ['ann'],
      });
    const add = (...uids: string[]) => updateDoc(doc(as('ann'), 'conversations/g'), { participantUids: arrayUnion(...uids) });
    beforeEach(() => seed({
      'conversations/g': { isGroup: true, participantUids: ['ann', 'fan', 'pal'], ownerId: 'ann', adminUids: ['ann'] },
      'users/amy': { uid: 'amy' },
    }));

    test.each([
      [{ messagePrivacy: 'nobody' }],
      [{ groupDiscovery: { allowGroupInvitations: false } }],
    ])('a person with %o is not added', async settings => {
      await seed({ 'users/zed': { uid: 'zed', ...settings } });
      await assertFails(create(['zed', 'fan']));
      await assertFails(create(['fan', 'zed']));
      await assertFails(add('zed'));
      // Asking to join is consent.
      await seed({ 'conversations/g/joinRequests/zed': { userId: 'zed', status: 'pending' } });
      await assertSucceeds(add('zed'));
    });
    test('others are added one at a time, never in bulk', async () => {
      await assertSucceeds(create(['zed', 'fan']));
      await assertFails(create(['zed', 'fan', 'pal']));
      await assertFails(add('zed', 'amy'));
      await assertSucceeds(add('zed'));
      await assertSucceeds(add('amy'));
    });
    test('one member cannot be swapped for another', async () => {
      await assertFails(updateDoc(doc(as('ann'), 'conversations/g'), { participantUids: ['ann', 'fan', 'zed'] }));
      await assertSucceeds(updateDoc(doc(as('ann'), 'conversations/g'), { participantUids: ['ann', 'fan'] }));
    });
  });

  test('a message carries the real name of its sender', async () => {
    await seed({
      'conversations/g': { isGroup: true, participantUids: ['ann', 'fan', 'pal'], ownerId: 'ann' },
      'rooms/r': { hostUserId: 'ann', status: 'active', visibility: 'public', listenerUids: ['fan'], participantUids: ['fan'] },
    });
    const send = (path: string, senderName: string, extra = {}) =>
      setDoc(doc(as('fan'), path), { senderId: 'fan', senderName, content: 'hi', ...extra });
    await assertFails(send('conversations/g/messages/m1', 'Ann'));
    await assertSucceeds(send('conversations/g/messages/m1', 'Fan'));
    await assertFails(updateDoc(doc(as('fan'), 'conversations/g/messages/m1'), { senderName: 'Ann' }));
    await assertFails(send('rooms/r/messages/m1', 'Ann', { roomId: 'r' }));
    await assertSucceeds(send('rooms/r/messages/m1', 'Fan', { roomId: 'r' }));
  });

  test('a gift record with its payment orders is closed to the recipient', async () => {
    await seed({ 'giftTransactions/t': { senderUid: 'fan', recipientUid: 'ann', sourceOrderIds: ['o1'] } });
    await assertSucceeds(getDoc(doc(as('fan'), 'giftTransactions/t')));
    await assertFails(getDoc(doc(as('ann'), 'giftTransactions/t')));
    await assertFails(getDocs(query(collection(as('ann'), 'giftTransactions'), where('recipientUid', '==', 'ann'))));
  });
});
