import { afterAll, beforeEach, describe, expect, test } from 'vitest';
import { deleteApp, initializeApp } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import { runPrivacyCleanup } from '../privacyCleanup';

// Runs only against the local emulator. Without its address this file never opens a connection.
describe.skipIf(!process.env.FIRESTORE_EMULATOR_HOST)('One-time privacy cleanup (local emulator)', () => {
  const app = process.env.FIRESTORE_EMULATOR_HOST ? initializeApp({ projectId: 'demo-cleanup' }, 'cleanup') : (null as any);
  const db = app ? getFirestore(app) : (null as any);
  const oddUid = 'odd.uid-1';

  const dump = async () => {
    const all: Record<string, any> = {};
    for (const name of ['users', 'conversations', 'publicProfiles', 'economyConfigs', 'blockedByIndex']) {
      for (const doc of (await db.collection(name).get()).docs) all[doc.ref.path] = doc.data();
    }
    return all;
  };

  beforeEach(async () => {
    for (const name of ['users', 'conversations', 'publicProfiles', 'economyConfigs', 'blockedByIndex']) {
      await db.recursiveDelete(db.collection(name));
    }
    await db.doc('users/a').set({ uid: 'a', displayName: 'A', email: 'a@x.test', creatorVerified: true, creatorStatus: 'approved', followersCount: 3 });
    await db.doc(`users/${oddUid}`).set({ uid: oddUid, email: 'odd@x.test' });
    await db.doc('users/c').set({ uid: 'c' });
    await db.doc('users/a/blocks/c').set({ blockedUid: 'c' });
    await db.doc('conversations/g').set({
      isGroup: true, lastMessage: 'keep',
      participants: { a: { displayName: 'A', email: 'a@x.test' }, [oddUid]: { displayName: 'O', email: 'odd@x.test' }, c: { displayName: 'C' } },
    });
    await db.doc('publicProfiles/a').set({ uid: 'a', creatorVerified: true, creatorStatus: 'approved', followersCount: 3, bio: 'keep' });
    await db.doc('publicProfiles/c').set({ uid: 'c', creatorVerified: true, vipTier: 'diamond', followersCount: 999, bio: 'keep' });
    await db.doc('economyConfigs/current').set({ version: 4, updatedByUid: 'adm', updatedByEmail: 'adm@x.test', creatorPolicy: { creatorSharePct: 50 } });
  });
  afterAll(() => app && deleteApp(app));

  const counts = { userEmails: 2, conversationsWithEmails: 1, configEmails: 1, publicProfilesCorrected: 1, publicProfilesCreated: 1, usersWithBadges: 1, usersWithBalanceInUserDocument: 0, blockIndexEntries: 1, skippedBecauseChanged: 0 };

  test('a dry run reports the work and changes nothing', async () => {
    const before = await dump();
    const report = await runPrivacyCleanup({ db });
    expect(report).toMatchObject({ apply: false, ...counts });
    expect(await dump()).toEqual(before);
    expect(JSON.stringify(report)).not.toContain('@');
  });

  test('a real run removes only what it should, with a small page size, and a second run finds nothing', async () => {
    expect(await runPrivacyCleanup({ db, apply: true, pageSize: 1 })).toMatchObject({ apply: true, ...counts });
    const after = await dump();
    expect(JSON.stringify(after)).not.toContain('@');
    expect(after['users/a']).toEqual({ uid: 'a', displayName: 'A', creatorVerified: true, creatorStatus: 'approved', followersCount: 3 });
    expect(after['conversations/g']).toEqual({
      isGroup: true, lastMessage: 'keep', participants: { a: { displayName: 'A' }, [oddUid]: { displayName: 'O' }, c: { displayName: 'C' } },
    });
    expect(after['publicProfiles/a']).toMatchObject({ creatorVerified: true, followersCount: 3, bio: 'keep' });
    expect(after['publicProfiles/c']).toEqual({ uid: 'c', bio: 'keep' });
    expect(after['economyConfigs/current']).toEqual({ version: 4, updatedByUid: 'adm', creatorPolicy: { creatorSharePct: 50 } });
    expect(after['blockedByIndex/c']).toEqual({ uids: { a: true } });
    expect(await runPrivacyCleanup({ db, apply: true })).toMatchObject({
      userEmails: 0, conversationsWithEmails: 0, configEmails: 0, publicProfilesCorrected: 0, publicProfilesCreated: 0, blockIndexEntries: 0,
    });
  });

  test('a document changed during the run is skipped, not overwritten', async () => {
    const collection = db.collection.bind(db);
    let interfered = false;
    const busyDb = new Proxy(db, {
      get: (target, key) => {
        if (key !== 'collection') return typeof target[key] === 'function' ? target[key].bind(target) : target[key];
        return (name: string) => {
          if (name !== 'conversations') return collection(name);
          const real = collection(name);
          return { orderBy: (f: any) => ({ limit: (n: number) => ({ get: async () => {
            const snap = await real.orderBy(f).limit(n).get();
            if (!interfered) { interfered = true; await db.doc('conversations/g').update({ lastMessage: 'newer' }); }
            return snap;
          } }) }) };
        };
      },
    });
    const report = await runPrivacyCleanup({ db: busyDb, apply: true });
    expect(report).toMatchObject({ conversationsWithEmails: 0, skippedBecauseChanged: 1 });
    expect((await db.doc('conversations/g').get()).data().lastMessage).toBe('newer');
  });

  test('missing public profiles follow each privacy setting, and existing ones are left alone', async () => {
    const full = {
      displayName: 'P', email: 'p@x.test', bio: 'my bio', nativeLanguages: ['Urdu'], countryCode: 'PK', photoURL: null, username: 7,
      isOnline: true, isLiveStreaming: true, currentStreamRoomId: 'r', diamondsBalance: 50, vipTier: 'gold', followersCount: 2, role: 'admin',
    };
    await db.doc('users/open').set({ uid: 'open', ...full });
    await db.doc('users/mixed').set({ uid: 'mixed', ...full, fieldVisibility: { bio: 'only_me', nativeLanguage: 'followers', country: 'mutual_followers' } });
    await db.doc('users/partners').set({ uid: 'partners', ...full, profileVisibility: 'partners', showOnlineStatus: false });
    await db.doc('users/hidden').set({ uid: 'hidden', ...full, profileVisibility: 'private' });
    await db.doc('users/gone').set({ uid: 'gone', ...full, accountDeleted: true });

    expect(await runPrivacyCleanup({ db })).toMatchObject({ publicProfilesCreated: 4, usersWithBadges: 6, usersWithBalanceInUserDocument: 5 });
    expect((await db.collection('publicProfiles').get()).size).toBe(2);
    expect(await runPrivacyCleanup({ db, apply: true, pageSize: 2 })).toMatchObject({ publicProfilesCreated: 4, skippedBecauseChanged: 0 });

    const read = async (path: string) => {
      const { updatedAt, ...data } = (await db.doc(`publicProfiles/${path}`).get()).data() || {};
      return data as Record<string, any>;
    };
    expect(await read('open')).toEqual({
      uid: 'open', displayName: 'P', profileVisibility: 'public', bio: 'my bio', nativeLanguages: ['Urdu'], countryCode: 'PK',
      isOnline: false, isLiveStreaming: false, vipTier: 'gold', followersCount: 2, badgeCheck: 1,
    });
    const mixed = await read('mixed');
    for (const field of ['bio', 'nativeLanguages', 'countryCode', 'email', 'role', 'diamondsBalance']) expect(mixed).not.toHaveProperty(field);
    expect(await read('mixed/restricted/followers')).toEqual({ nativeLanguages: ['Urdu'] });
    expect(await read('mixed/restricted/mutual_followers')).toEqual({ countryCode: 'PK' });
    expect(await read('partners')).toEqual({ uid: 'partners', displayName: 'P', profileVisibility: 'partners', showOnlineStatus: false, vipTier: 'gold', badgeCheck: 1 });
    expect(await read('partners/restricted/followers')).toMatchObject({ bio: 'my bio', followersCount: 2 });
    expect(await read('partners/restricted/followers')).not.toHaveProperty('isOnline');
    for (const uid of ['hidden', 'gone']) expect((await db.doc(`publicProfiles/${uid}`).get()).exists).toBe(false);
    expect((await db.doc('users/open').get()).data()).toMatchObject({ diamondsBalance: 50, vipTier: 'gold' });
    expect(await runPrivacyCleanup({ db, apply: true })).toMatchObject({ publicProfilesCreated: 0, publicProfilesCorrected: 0 });
  });

  test('leftover public profiles of private and deleted accounts are removed, others stay', async () => {
    await db.doc('users/a').update({ profileVisibility: 'private' });
    await db.doc('users/c').update({ accountDeleted: true });
    await db.doc('publicProfiles/a/restricted/followers').set({ bio: 'old' });
    await db.doc(`publicProfiles/${oddUid}`).set({ uid: oddUid, bio: 'keep' });
    expect(await runPrivacyCleanup({ db })).toMatchObject({ publicProfilesRemoved: 2, publicProfilesCreated: 0 });
    expect((await db.collection('publicProfiles').get()).size).toBe(3);
    expect(await runPrivacyCleanup({ db, apply: true })).toMatchObject({ publicProfilesRemoved: 2, publicProfilesCreated: 0 });
    expect((await db.collection('publicProfiles').get()).docs.map((d: any) => d.id)).toEqual([oddUid]);
    expect((await db.doc('publicProfiles/a/restricted/followers').get()).exists).toBe(false);
  });

  test('a privacy setting changed during the run is kept', async () => {
    await db.doc('users/a').update({ messagePrivacy: 'everyone' });
    // Nothing else is left to do, so the first transaction is the one that saves the settings.
    await db.doc('blockedByIndex/c').set({ uids: { a: true } });
    await db.doc(`publicProfiles/${oddUid}`).set({ uid: oddUid });
    const real = db.runTransaction.bind(db);
    let changed = false;
    const busyDb = new Proxy(db, {
      get: (target, key) => {
        if (key !== 'runTransaction') return typeof target[key] === 'function' ? target[key].bind(target) : target[key];
        return async (work: any) => {
          if (!changed) { changed = true; await db.doc('users/a/privacy/settings').set({ messagePrivacy: 'nobody' }); }
          return real(work);
        };
      },
    });
    expect(await runPrivacyCleanup({ db: busyDb, apply: true })).toMatchObject({ privacySettingsFilled: 0, skippedBecauseChanged: 1 });
    expect((await db.doc('users/a/privacy/settings').get()).data().messagePrivacy).toBe('nobody');
  });
});
