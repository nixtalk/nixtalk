
import {
  assertFails,
  assertSucceeds,
  initializeTestEnvironment,
  RulesTestEnvironment,
} from '@firebase/rules-unit-testing';
import {
  describe,
  test,
  beforeAll,
  afterAll,
} from 'vitest';
import { readFileSync } from 'fs';
import { resolve } from 'path';

let testEnv!: RulesTestEnvironment;
const hasEmulator = Boolean(process.env.FIRESTORE_EMULATOR_HOST);

beforeAll(async () => {
  if (!hasEmulator) {
    console.warn('[Test Warning]: FIRESTORE_EMULATOR_HOST is not set. Skipping live emulator reward concurrency tests.');
    return;
  }
  try {
    testEnv = await initializeTestEnvironment({
      projectId: 'demo-nixtalk-reward-test',
      firestore: {
        rules: readFileSync(resolve(__dirname, '../../../firestore.rules'), 'utf8'),
      },
    });
  } catch (err) {
    console.warn('[Test Warning]: Could not connect to Firestore emulator:', err);
  }
});

afterAll(async () => {
  if (testEnv) {
    await testEnv.cleanup();
  }
});

describe.skipIf(!hasEmulator)('Reward Security Rules Enforcement Tests', () => {
  test('Client writes to dailyClaims, followerRewards, dailyActivity, and transactions are denied', async () => {
    const alice = testEnv.authenticatedContext('alice', { email_verified: true });
    const db = alice.firestore();
    const dayId = new Date().toISOString().split('T')[0];

    await assertFails(db.doc(`users/alice/dailyClaims/${dayId}`).set({ claimedAt: new Date() }));
    await assertFails(db.doc(`users/alice/dailyActivity/${dayId}`).set({ activeMillis: 9999999 }));
    await assertFails(db.doc('users/alice/followerRewards/follower_bob').set({ followerUid: 'bob', createdAt: new Date() }));
    await assertFails(
      db.doc('users/alice/transactions/tx_spoof').set({
        id: 'tx_spoof',
        userId: 'alice',
        amount: 9999,
        type: 'daily_activity',
      })
    );
  });

  test('Verified owner can read own server-written transactions and dailyClaims, but cross-user reads fail', async () => {
    const dayId = new Date().toISOString().split('T')[0];
    await testEnv.withSecurityRulesDisabled(async (context) => {
      await context.firestore().doc(`users/alice/dailyClaims/${dayId}`).set({
        dayId,
        userId: 'alice',
        diamondsEarned: 5,
      });
      await context.firestore().doc('users/alice/transactions/tx_1').set({
        id: 'tx_1',
        userId: 'alice',
        amount: 5,
        type: 'daily_activity',
      });
    });

    const alice = testEnv.authenticatedContext('alice', { email_verified: true });
    const bob = testEnv.authenticatedContext('bob', { email_verified: true });

    await assertSucceeds(alice.firestore().doc(`users/alice/dailyClaims/${dayId}`).get());
    await assertSucceeds(alice.firestore().collection('users/alice/transactions').get());
    await assertFails(bob.firestore().doc(`users/alice/dailyClaims/${dayId}`).get());
    await assertFails(bob.firestore().collection('users/alice/transactions').get());
  });
});
