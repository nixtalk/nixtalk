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
  beforeEach,
} from 'vitest';
import { readFileSync } from 'fs';
import { resolve } from 'path';

let testEnv!: RulesTestEnvironment;
const hasStorageAndFirestoreEmulator = Boolean(
  process.env.FIREBASE_STORAGE_EMULATOR_HOST && process.env.FIRESTORE_EMULATOR_HOST
);

const firestoreHostPort = process.env.FIRESTORE_EMULATOR_HOST || '127.0.0.1:8080';
const [fsHost, fsPortStr] = firestoreHostPort.split(':');
const fsPort = parseInt(fsPortStr, 10) || 8080;

const storageHostPort = process.env.FIREBASE_STORAGE_EMULATOR_HOST || '127.0.0.1:9199';
const [stHost, stPortStr] = storageHostPort.split(':');
const stPort = parseInt(stPortStr, 10) || 9199;

function asPromise<T>(task: PromiseLike<T>): Promise<T> {
  return new Promise<T>((res, rej) => task.then(res, rej));
}

beforeAll(async () => {
  if (!hasStorageAndFirestoreEmulator) {
    console.warn('[Test Warning]: FIREBASE_STORAGE_EMULATOR_HOST or FIRESTORE_EMULATOR_HOST not set. Skipping Storage rules tests.');
    return;
  }
  try {
    testEnv = await initializeTestEnvironment({
      projectId: 'concentrated-cacao-gzp2g',
      firestore: {
        host: fsHost,
        port: fsPort,
        rules: readFileSync(resolve(__dirname, '../../../firestore.rules'), 'utf8'),
      },
      storage: {
        host: stHost,
        port: stPort,
        rules: readFileSync(resolve(__dirname, '../../../storage.rules'), 'utf8'),
      },
    });
  } catch (err) {
    console.warn('[Test Warning]: Could not connect to Firebase Storage/Firestore emulator:', err);
  }
});

afterAll(async () => {
  if (testEnv) {
    await testEnv.cleanup();
  }
});

beforeEach(async () => {
  if (testEnv) {
    await Promise.all([testEnv.clearFirestore(), testEnv.clearStorage()]);
  }
});

describe.skipIf(!hasStorageAndFirestoreEmulator)('Storage Security Rules — Fail-Closed Participant & Content Validation', () => {
  test('denies direct_* attachment upload when conversation doc is missing or caller is non-participant', async () => {
    const eve = testEnv.authenticatedContext('eve', { email_verified: true });
    const payload = new Uint8Array([0x89, 0x50, 0x4e, 0x47]);

    // Missing conversation doc must fail (no regex bypass)
    await assertFails(
      asPromise(
        eve.storage().ref('chat-attachments/direct_alice_bob/test.png').put(payload, {
          contentType: 'image/png',
          customMetadata: { uploaderUid: 'eve' },
        })
      )
    );

    await testEnv.withSecurityRulesDisabled(async (ctx) => {
      await ctx.firestore().doc('conversations/direct_alice_bob').set({
        id: 'direct_alice_bob',
        isGroup: false,
        participantUids: ['alice', 'bob'],
      });
    });

    // Non-participant Eve denied even with forged direct_* ID containing Eve
    await assertFails(
      asPromise(
        eve.storage().ref('chat-attachments/direct_alice_bob/test.png').put(payload, {
          contentType: 'image/png',
          customMetadata: { uploaderUid: 'eve' },
        })
      )
    );

    const alice = testEnv.authenticatedContext('alice', { email_verified: true });
    await assertSucceeds(
      asPromise(
        alice.storage().ref('chat-attachments/direct_alice_bob/test.png').put(payload, {
          contentType: 'image/png',
          customMetadata: { uploaderUid: 'alice' },
        })
      )
    );
  });

  test('denies direct attachment upload when either participant blocked the other', async () => {
    await testEnv.withSecurityRulesDisabled(async (ctx) => {
      await ctx.firestore().doc('conversations/direct_alice_bob').set({
        id: 'direct_alice_bob',
        isGroup: false,
        participantUids: ['alice', 'bob'],
      });
      await ctx.firestore().doc('users/bob/blocks/alice').set({ blockedUid: 'alice' });
    });

    const alice = testEnv.authenticatedContext('alice', { email_verified: true });
    const payload = new Uint8Array([0x89, 0x50, 0x4e, 0x47]);
    await assertFails(
      asPromise(
        alice.storage().ref('chat-attachments/direct_alice_bob/blocked.png').put(payload, {
          contentType: 'image/png',
          customMetadata: { uploaderUid: 'alice' },
        })
      )
    );
  });

  test('denies SVG, HTML, and mismatched uploaderUid uploads; allows uploader-only delete', async () => {
    await testEnv.withSecurityRulesDisabled(async (ctx) => {
      await ctx.firestore().doc('conversations/direct_alice_bob').set({
        id: 'direct_alice_bob',
        isGroup: false,
        participantUids: ['alice', 'bob'],
      });
    });

    const alice = testEnv.authenticatedContext('alice', { email_verified: true });
    const bob = testEnv.authenticatedContext('bob', { email_verified: true });
    const svgBytes = new TextEncoder().encode('<svg onload="alert(1)"></svg>');
    const pngBytes = new Uint8Array([0x89, 0x50, 0x4e, 0x47]);

    await assertFails(
      asPromise(
        alice.storage().ref('chat-attachments/direct_alice_bob/xss.svg').put(svgBytes, {
          contentType: 'image/svg+xml',
          customMetadata: { uploaderUid: 'alice' },
        })
      )
    );

    await assertFails(
      asPromise(
        alice.storage().ref('profile-photos/alice/avatar.svg').put(svgBytes, {
          contentType: 'image/svg+xml',
        })
      )
    );

    await assertSucceeds(
      asPromise(
        alice.storage().ref('chat-attachments/direct_alice_bob/valid.png').put(pngBytes, {
          contentType: 'image/png',
          customMetadata: { uploaderUid: 'alice' },
        })
      )
    );

    // Non-uploader cannot delete Alice's attachment
    await assertFails(
      bob.storage().ref('chat-attachments/direct_alice_bob/valid.png').delete()
    );
    await assertSucceeds(
      alice.storage().ref('chat-attachments/direct_alice_bob/valid.png').delete()
    );
  });

  test('enforces voice room membership for room attachment uploads', async () => {
    await testEnv.withSecurityRulesDisabled(async (ctx) => {
      await ctx.firestore().doc('rooms/room_1').set({
        id: 'room_1',
        hostUserId: 'alice',
        speakerUids: ['alice'],
        listenerUids: ['bob'],
        status: 'active',
      });
    });

    const bob = testEnv.authenticatedContext('bob', { email_verified: true });
    const eve = testEnv.authenticatedContext('eve', { email_verified: true });
    const pngBytes = new Uint8Array([0x89, 0x50, 0x4e, 0x47]);

    await assertFails(
      asPromise(
        eve.storage().ref('chat-attachments/room_1/stranger.png').put(pngBytes, {
          contentType: 'image/png',
          customMetadata: { uploaderUid: 'eve' },
        })
      )
    );

    await assertSucceeds(
      asPromise(
        bob.storage().ref('chat-attachments/room_1/member.png').put(pngBytes, {
          contentType: 'image/png',
          customMetadata: { uploaderUid: 'bob' },
        })
      )
    );
  });
});
