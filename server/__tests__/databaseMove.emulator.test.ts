import fs from 'fs';
import os from 'os';
import path from 'path';
import { afterAll, beforeEach, describe, expect, test } from 'vitest';
import { deleteApp, initializeApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { GeoPoint, getFirestore, Timestamp } from 'firebase-admin/firestore';
import { backupFirestore } from '../firestoreBackup';
import { backupAccounts, moveAccounts, moveDocuments } from '../databaseMove';

const authHost = process.env.FIREBASE_AUTH_EMULATOR_HOST;
const enabled = Boolean(process.env.FIRESTORE_EMULATOR_HOST && authHost);

/** Signs in like the app does. The emulator must run with --project demo-new, which owns these requests. */
async function client(method: string, body: object) {
  const res = await fetch(`http://${authHost}/identitytoolkit.googleapis.com/v1/accounts:${method}?key=fake`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ returnSecureToken: true, ...body }),
  });
  return (await res.json()) as any;
}
const googleSignIn = (sub: string, email: string) => client('signInWithIdp', {
  requestUri: 'http://localhost', returnIdpCredential: true,
  postBody: `providerId=google.com&id_token=${encodeURIComponent(JSON.stringify({ sub, email, email_verified: true }))}`,
});

// Invented people and data on the local emulators only. Without their addresses this file opens no connection.
describe.skipIf(!enabled)('Move to a new project (local emulators)', () => {
  const start = (projectId: string) => {
    const app = initializeApp({ projectId }, projectId);
    return { app, auth: getAuth(app), db: getFirestore(app) };
  };
  const from = enabled ? start('demo-old') : (null as any);
  const to = enabled ? start('demo-new') : (null as any);
  const createGoogleUser = async (uid: string, sub: string, email: string) => {
    await from.auth.importUsers([{ uid, email, emailVerified: true, providerData: [{ providerId: 'google.com', uid: sub, email }] }]);
    return uid;
  };
  let directory: string;
  let ids: { google: string; email: string; both: string };

  beforeEach(async () => {
    for (const { auth, db } of [from, to]) {
      for (const collection of await db.listCollections()) await db.recursiveDelete(collection);
      const { users } = await auth.listUsers();
      if (users.length) await auth.deleteUsers(users.map((user: any) => user.uid));
    }
    const google = await createGoogleUser('uid-google', 'g-1', 'google@x.test');
    const email = (await from.auth.createUser({ email: 'mail@x.test', password: 'old-password', emailVerified: true, displayName: 'Mail' })).uid;
    const both = await createGoogleUser('uid-both', 'g-2', 'both@x.test');
    await from.auth.updateUser(both, { password: 'old-password' });
    await from.auth.setCustomUserClaims(both, { level: 2 });
    ids = { google, email, both };

    for (const uid of Object.values(ids)) {
      await from.db.doc(`users/${uid}`).set({ uid, createdAt: new Timestamp(1_700_000_000, 5_000), place: new GeoPoint(1, 2), friend: from.db.doc(`users/${google}`) });
      await from.db.doc(`users/${uid}/private/financial`).set({ rewardDiamondsBalance: 7, purchasedDiamondsBalance: 0 });
      await from.db.doc(`users/${uid}/pushTokens/t`).set({ token: 'x' });
    }
    await from.db.doc('conversations/c').set({ participantUids: [google, email] });
    for (let i = 0; i < 450; i += 1) await from.db.doc(`conversations/c/messages/${i}`).set({ text: `سلام ${i}`, at: Timestamp.fromMillis(i) });
    await from.db.doc('calls/k').set({ status: 'ended' });
    await from.db.doc('calls/k/callerCandidates/z').set({ candidate: 'x' });
    directory = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'nt-')), 'backup');
    await backupFirestore({ db: from.db, directory });
    await backupAccounts({ auth: from.auth, directory });
  }, 60_000);
  afterAll(() => enabled && Promise.all([deleteApp(from.app), deleteApp(to.app)]));

  test('a dry run writes nothing and reports counts without private data', async () => {
    const accounts = await moveAccounts({ auth: to.auth, directory });
    const documents = await moveDocuments({ db: to.db, directory });
    expect(accounts).toEqual({ apply: false, accounts: 3, alreadyThere: 0, written: 0, needNewPassword: 2, onlyPassword: 1, accountsWithoutProfile: 0, profilesWithoutAccount: 0 });
    expect(documents).toMatchObject({ apply: false, toCopy: 458, alreadyThere: 0, written: 0, leftBehind: 4 });
    expect(JSON.stringify([accounts, documents])).not.toMatch(/x\.test|demo-old/);
    expect(await to.db.listCollections()).toEqual([]);
    expect((await to.auth.listUsers()).users).toEqual([]);
  });

  test('copies every account and document with the same IDs, balances and types', async () => {
    expect((await moveAccounts({ auth: to.auth, directory, apply: true })).written).toBe(3);
    expect((await moveDocuments({ db: to.db, directory, apply: true })).written).toBe(458);

    const user = (await to.db.doc(`users/${ids.email}`).get()).data();
    expect(user.createdAt.isEqual(new Timestamp(1_700_000_000, 5_000))).toBe(true);
    expect(user.friend.path).toBe(`users/${ids.google}`);
    expect(user.friend.firestore).toBe(to.db);
    expect((await to.db.doc(`users/${ids.email}/private/financial`).get()).data()).toEqual({ rewardDiamondsBalance: 7, purchasedDiamondsBalance: 0 });
    expect((await to.db.doc(`users/${ids.email}/pushTokens/t`).get()).exists).toBe(false);
    expect((await to.db.doc('calls/k').get()).exists).toBe(true);

    const both = await to.auth.getUser(ids.both);
    expect(both).toMatchObject({ email: 'both@x.test', emailVerified: true, customClaims: { level: 2 } });
    expect(both.providerData.map((p: any) => [p.providerId, p.uid])).toEqual([['google.com', 'g-2']]);
    expect(fs.readFileSync(path.join(directory, 'accounts.json'), 'utf8')).not.toMatch(/passwordHash|fakeHash/);
  });

  test('people reach their own account again, with Google or after a password reset', async () => {
    await moveAccounts({ auth: to.auth, directory, apply: true });
    expect(await googleSignIn('g-1', 'google@x.test')).toMatchObject({ localId: ids.google });
    expect(await googleSignIn('g-2', 'both@x.test')).toMatchObject({ localId: ids.both });
    // Another Google account must not get in.
    expect((await googleSignIn('g-9', 'new@x.test')).localId).not.toBe(ids.google);

    const password = (value: string) => client('signInWithPassword', { email: 'mail@x.test', password: value });
    expect((await password('old-password')).error).toBeTruthy();
    const link = new URL(await to.auth.generatePasswordResetLink('mail@x.test'));
    await client('resetPassword', { oobCode: link.searchParams.get('oobCode'), newPassword: 'new-password' });
    expect(await password('new-password')).toMatchObject({ localId: ids.email });
    expect((await to.auth.listUsers()).users).toHaveLength(4);
  });

  test('a second run changes nothing, and a half finished run can continue', async () => {
    await moveAccounts({ auth: to.auth, directory, apply: true });
    await moveDocuments({ db: to.db, directory, apply: true });
    expect(await moveAccounts({ auth: to.auth, directory, apply: true })).toMatchObject({ alreadyThere: 3, written: 0 });
    expect(await moveDocuments({ db: to.db, directory, apply: true })).toMatchObject({ alreadyThere: 458, written: 0 });
    await to.db.doc('conversations/c/messages/3').delete();
    expect(await moveDocuments({ db: to.db, directory, apply: true })).toMatchObject({ alreadyThere: 457, written: 1 });
  });

  test('refuses a used database, a changed document and a foreign account, and writes nothing', async () => {
    await to.db.doc('users/x/deep/hidden').set({ a: 1 });
    await expect(moveDocuments({ db: to.db, directory, apply: true })).rejects.toThrow(/1 other and 0 different/);
    await to.db.doc('users/x/deep/hidden').delete();
    await to.db.doc('conversations/c').set({ participantUids: [] });
    await expect(moveDocuments({ db: to.db, directory, apply: true })).rejects.toThrow(/0 other and 1 different/);
    expect((await to.db.doc(`users/${ids.email}`).get()).exists).toBe(false);

    await to.auth.createUser({ uid: 'stranger' });
    await expect(moveAccounts({ auth: to.auth, directory, apply: true })).rejects.toThrow(/not in this backup/);
    await to.auth.deleteUser('stranger');
    await to.auth.createUser({ uid: ids.email, email: 'other@x.test' });
    await expect(moveAccounts({ auth: to.auth, directory, apply: true })).rejects.toThrow(/other details/);
    expect((await to.auth.listUsers()).users).toHaveLength(1);
  });

  test('refuses a changed account file and more writes than the free limit', async () => {
    const file = path.join(directory, 'accounts.json');
    fs.writeFileSync(file, fs.readFileSync(file, 'utf8').replace('mail@x.test', 'evil@x.test'));
    await expect(moveAccounts({ auth: to.auth, directory })).rejects.toThrow(/changed or is damaged/);
    await expect(moveDocuments({ db: to.db, directory, apply: true, maxWrites: 10 })).rejects.toThrow(/free daily limit/);
    expect(await to.db.listCollections()).toEqual([]);
  });
});
