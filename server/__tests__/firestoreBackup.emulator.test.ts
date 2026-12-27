import fs from 'fs';
import os from 'os';
import path from 'path';
import { afterAll, beforeEach, describe, expect, test } from 'vitest';
import { deleteApp, initializeApp } from 'firebase-admin/app';
import { GeoPoint, getFirestore, Timestamp } from 'firebase-admin/firestore';
import { backupFirestore, compareBackup, readBackup, restoreDocuments } from '../firestoreBackup';
import { runPrivacyCleanup } from '../privacyCleanup';

// Synthetic data on the local emulator only. Without its address this file never opens a connection.
describe.skipIf(!process.env.FIRESTORE_EMULATOR_HOST)('Free backup, cleanup and restore (local emulator)', () => {
  const app = process.env.FIRESTORE_EMULATOR_HOST ? initializeApp({ projectId: 'demo-backup' }, 'backup') : (null as any);
  const db = app ? getFirestore(app) : (null as any);
  let directory: string;

  beforeEach(async () => {
    for (const collection of await db.listCollections()) await db.recursiveDelete(collection);
    directory = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'nt-')), 'backup');
    await db.doc('users/a').set({
      uid: 'a', email: 'a@x.test', messagePrivacy: 'everyone', fieldVisibility: { bio: 'only_me' },
      at: new Timestamp(1_700_000_000, 123_456_000), place: new GeoPoint(1.5, -2), raw: Buffer.from([0, 255]),
      friend: db.doc('users/b'), odd: { $type: 'map-like', list: [1, null, 'ا'] }, huge: Infinity,
    });
    await db.doc('publicProfiles/a').set({ uid: 'a', bio: 'secret', displayName: 'A' });
    await db.doc('users/a/creatorEarningsLedger/l').set({ creatorShareCents: 5, sourceOrderIds: ['o'], sourceOrderAllocations: [{ orderId: 'o' }] });
    await db.doc('users/a/giftHistory/r').set({ direction: 'received', sourceOrderIds: ['o'] });
    await db.doc('users/a/giftHistory/s').set({ direction: 'sent', sourceOrderIds: ['mine'] });
    await db.doc('giftTransactions/t').set({ sourceOrderIds: ['o'] });
    // The parent "gone" does not exist.
    await db.doc('users/gone/transactions/x').set({ amount: 1 });
  });
  afterAll(() => app && deleteApp(app));

  test('keeps every document and type, and writes a private file', async () => {
    const manifest = await backupFirestore({ db, directory });
    expect(manifest.documents).toBe(7);
    expect(manifest.collections['users/*/transactions']).toBe(1);
    expect(fs.statSync(path.join(directory, 'backup.jsonl')).mode & 0o777).toBe(0o600);
    expect(await compareBackup({ db, directory })).toEqual({ changed: [], added: [], missing: [] });
    await expect(backupFirestore({ db, directory })).rejects.toThrow(/exist/);
  });

  test('restores a deleted and a damaged document exactly, and only when told to', async () => {
    await backupFirestore({ db, directory });
    const before = (await db.doc('users/a').get()).data();
    await db.doc('users/a').set({ uid: 'broken' });
    await db.doc('giftTransactions/t').delete();
    const paths = ['users/a', 'giftTransactions/t'];
    await restoreDocuments({ db, directory, paths });
    expect(await compareBackup({ db, directory })).toEqual({ changed: ['users/a'], added: [], missing: ['giftTransactions/t'] });
    await restoreDocuments({ db, directory, paths, apply: true });
    expect(await compareBackup({ db, directory })).toEqual({ changed: [], added: [], missing: [] });
    expect((await db.doc('users/a').get()).data()).toEqual(before);
    await expect(restoreDocuments({ db, directory, paths: ['users/none'] })).rejects.toThrow(/not in this backup/);
  });

  test('refuses a damaged file and stops before the free quota ends', async () => {
    await backupFirestore({ db, directory });
    fs.appendFileSync(path.join(directory, 'backup.jsonl'), '{"path":"users/z","data":{}}\n');
    await expect(readBackup(directory)).rejects.toThrow(/does not match/);
    await expect(backupFirestore({ db, directory: `${directory}2`, maxReads: 5 })).rejects.toThrow(/free daily quota/);
    expect(fs.existsSync(path.join(`${directory}2`, 'manifest.json'))).toBe(false);
  });

  test('backup, dry run, cleanup and undo work together', async () => {
    await backupFirestore({ db, directory });
    const planned = await runPrivacyCleanup({ db });
    expect(planned).toMatchObject({ apply: false, userEmails: 1, publicProfilesCorrected: 1, privacySettingsFilled: 1, giftRecordsWithOrderIds: 2 });
    expect((await compareBackup({ db, directory })).changed).toEqual([]);

    expect(await runPrivacyCleanup({ db, apply: true })).toEqual({ ...planned, apply: true });
    expect((await db.doc('publicProfiles/a').get()).data()).toEqual({ uid: 'a', displayName: 'A' });
    expect((await db.doc('users/a/creatorEarningsLedger/l').get()).data()).toEqual({ creatorShareCents: 5 });
    expect((await db.doc('users/a/giftHistory/s').get()).data()).toEqual({ direction: 'sent', sourceOrderIds: ['mine'] });
    expect((await db.doc('giftTransactions/t').get()).data()).toEqual({ sourceOrderIds: ['o'] });
    expect((await db.doc('users/a/privacy/settings').get()).data()).toMatchObject({ messagePrivacy: 'everyone' });

    const { changed, added } = await compareBackup({ db, directory });
    expect(changed.sort()).toEqual(['publicProfiles/a', 'users/a', 'users/a/creatorEarningsLedger/l', 'users/a/giftHistory/r']);
    expect(added).toEqual(['users/a/privacy/settings']);
    await restoreDocuments({ db, directory, paths: changed, apply: true });
    expect((await compareBackup({ db, directory })).changed).toEqual([]);
  });
});
