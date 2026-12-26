import { afterAll, beforeEach, describe, expect, test } from 'vitest';
import { deleteApp, initializeApp } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import {
  createEconomyPlan,
  getEffectiveEconomyConfig,
  reviewCreatorApplication,
  updateEconomyConfiguration,
  updateEconomyPlan,
} from '../economyEngine';

describe.skipIf(!process.env.FIRESTORE_EMULATOR_HOST)('Release 1 server changes (local emulator)', () => {
  const app = process.env.FIRESTORE_EMULATOR_HOST ? initializeApp({ projectId: 'demo-server1' }, 'server1') : (null as any);
  const db = app ? getFirestore(app) : (null as any);
  const withLock = <T>(_key: string, run: () => Promise<T>) => run();
  const actor = { actorUid: 'adm', actorEmail: 'adm@x.test' };
  const read = async (path: string) => (await db.doc(path).get()).data();

  beforeEach(async () => {
    for (const name of ['users', 'publicProfiles', 'creatorApplications', 'economyConfigs', 'economyConfigHistory', 'economyAuditLogs']) {
      await db.recursiveDelete(db.collection(name));
    }
    await db.doc('users/c').set({ uid: 'c', displayName: 'C', creatorStatus: 'approved', creatorVerified: true });
    await db.doc('creatorApplications/c').set({ uid: 'c', status: 'approved' });
  });
  afterAll(() => app && deleteApp(app));

  test('suspending a creator removes the public badge too', async () => {
    await db.doc('publicProfiles/c').set({ uid: 'c', creatorStatus: 'approved', creatorVerified: true, bio: 'keep' });
    await reviewCreatorApplication({ db, targetUid: 'c', decision: 'suspend', reviewNote: 'x', ...actor });
    expect(await read('users/c')).toMatchObject({ creatorStatus: 'suspended', creatorVerified: false });
    expect(await read('publicProfiles/c')).toMatchObject({ creatorStatus: 'suspended', creatorVerified: false, bio: 'keep' });
  });

  test('a private creator does not get a public profile from a review', async () => {
    await reviewCreatorApplication({ db, targetUid: 'c', decision: 'suspend', reviewNote: 'x', ...actor });
    expect(await read('users/c')).toMatchObject({ creatorStatus: 'suspended' });
    expect(await read('publicProfiles/c')).toBeUndefined();
  });

  test('no config change publishes the admin email, and an old one disappears', async () => {
    const start = await getEffectiveEconomyConfig(db);
    await db.doc('economyConfigs/current').set({ ...start, updatedByEmail: 'old-admin@x.test' });
    const expectClean = async () => {
      const config = await read('economyConfigs/current');
      expect(config.updatedByUid).toBe('adm');
      expect(JSON.stringify(config)).not.toContain('@');
      expect(config.creatorPolicy).toEqual(start.creatorPolicy);
    };
    await updateEconomyConfiguration({ db, patch: { updatedByEmail: 'sneaky@x.test' } as any, withLock, ...actor });
    await expectClean();
    await createEconomyPlan({
      db, planType: 'holder', withLock, ...actor,
      plan: { id: 'holder_test', name: 'Test', level: 50, minPurchasedBalance: 99_000_000 },
    });
    await expectClean();
    await updateEconomyPlan({ db, planType: 'holder', planId: 'holder_test', patch: { name: 'Renamed' }, withLock, ...actor });
    await expectClean();
    const logs = (await db.collection('economyAuditLogs').get()).docs.map((d: any) => d.data().actorEmail);
    expect(logs).toEqual(['adm@x.test', 'adm@x.test', 'adm@x.test']);
  });
});
