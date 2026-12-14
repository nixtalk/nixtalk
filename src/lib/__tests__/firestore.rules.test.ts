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
const hasEmulator = Boolean(process.env.FIRESTORE_EMULATOR_HOST);
const hostPort = process.env.FIRESTORE_EMULATOR_HOST || '127.0.0.1:8080';
const [host, portStr] = hostPort.split(':');
const port = parseInt(portStr, 10) || 8080;

beforeAll(async () => {
  if (!hasEmulator) {
    console.warn('[Test Warning]: FIRESTORE_EMULATOR_HOST is not set. Skipping live emulator rules tests.');
    return;
  }
  try {
    testEnv = await initializeTestEnvironment({
      projectId: 'demo-nixtalk-security',
      firestore: {
        host,
        port,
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

beforeEach(async () => {
  if (testEnv) {
    await testEnv.clearFirestore();
  }
});

describe.skipIf(!hasEmulator)('Firestore Security Rules — Messaging Privacy & Isolation', () => {
  // ----------------------------------------------------
  // SECTION 1: Baseline Profile & Field Tampering
  // ----------------------------------------------------
  test('Baseline: should deny client-side diamond balance tampering', async () => {
    await testEnv.withSecurityRulesDisabled(async (context) => {
      await context.firestore().doc('users/alice').set({
        uid: 'alice',
        diamondsBalance: 100,
      });
    });
    const alice = testEnv.authenticatedContext('alice', { email_verified: true });
    await assertFails(
      alice.firestore().doc('users/alice').update({ diamondsBalance: 9999 })
    );
  });

  test('Baseline: should permit valid user profile updates', async () => {
    await testEnv.withSecurityRulesDisabled(async (context) => {
      await context.firestore().doc('users/alice').set({
        uid: 'alice',
        displayName: 'Alice',
      });
    });
    const alice = testEnv.authenticatedContext('alice', { email_verified: true });
    await assertSucceeds(
      alice.firestore().doc('users/alice').update({
        bio: 'Learning Spanish!',
        targetLanguageCode: 'es',
      })
    );
  });

  // ----------------------------------------------------
  // SECTION 2: Policy 'everyone' & Block Overrides
  // ----------------------------------------------------
  test('Policy everyone: allows direct message from stranger when unblocked', async () => {
    await testEnv.withSecurityRulesDisabled(async (context) => {
      await context.firestore().doc('users/alice').set({ uid: 'alice', messagePrivacy: 'everyone' });
      await context.firestore().doc('users/bob').set({ uid: 'bob', messagePrivacy: 'everyone' });
    });

    const alice = testEnv.authenticatedContext('alice', { email_verified: true });
    await assertSucceeds(
      alice.firestore().doc('conversations/direct_alice_bob').set({
        id: 'direct_alice_bob',
        isGroup: false,
        participantUids: ['alice', 'bob'],
      })
    );
    await assertSucceeds(
      alice.firestore().doc('conversations/direct_alice_bob/messages/m1').set({
        senderId: 'alice',
        status: 'sent',
        content: 'Hello Bob!',
      })
    );
  });

  test('Policy everyone: denies conversation creation when recipient blocked sender', async () => {
    await testEnv.withSecurityRulesDisabled(async (context) => {
      await context.firestore().doc('users/alice').set({ uid: 'alice', messagePrivacy: 'everyone' });
      await context.firestore().doc('users/bob').set({ uid: 'bob', messagePrivacy: 'everyone' });
      await context.firestore().doc('users/bob/blocks/alice').set({ blockedUid: 'alice' });
    });

    const alice = testEnv.authenticatedContext('alice', { email_verified: true });
    await assertFails(
      alice.firestore().doc('conversations/direct_alice_bob').set({
        id: 'direct_alice_bob',
        isGroup: false,
        participantUids: ['alice', 'bob'],
      })
    );
  });

  test('Policy everyone: denies conversation creation when sender blocked recipient', async () => {
    await testEnv.withSecurityRulesDisabled(async (context) => {
      await context.firestore().doc('users/alice').set({ uid: 'alice', messagePrivacy: 'everyone' });
      await context.firestore().doc('users/bob').set({ uid: 'bob', messagePrivacy: 'everyone' });
      await context.firestore().doc('users/alice/blocks/bob').set({ blockedUid: 'bob' });
    });

    const alice = testEnv.authenticatedContext('alice', { email_verified: true });
    await assertFails(
      alice.firestore().doc('conversations/direct_alice_bob').set({
        id: 'direct_alice_bob',
        isGroup: false,
        participantUids: ['alice', 'bob'],
      })
    );
  });

  // ----------------------------------------------------
  // SECTION 3: Policy 'nobody'
  // ----------------------------------------------------
  test('Policy nobody: rejects new conversation creation and new messages', async () => {
    await testEnv.withSecurityRulesDisabled(async (context) => {
      await context.firestore().doc('users/alice').set({ uid: 'alice', messagePrivacy: 'everyone' });
      await context.firestore().doc('users/bob').set({ uid: 'bob', messagePrivacy: 'nobody' });
      await context.firestore().doc('users/alice/followers/bob').set({ followerUid: 'bob' });
      await context.firestore().doc('users/bob/followers/alice').set({ followerUid: 'alice' });
    });

    const alice = testEnv.authenticatedContext('alice', { email_verified: true });
    await assertFails(
      alice.firestore().doc('conversations/direct_alice_bob').set({
        id: 'direct_alice_bob',
        isGroup: false,
        participantUids: ['alice', 'bob'],
      })
    );
  });

  test('Policy nobody: changing privacy to nobody blocks subsequent messages in existing conversation', async () => {
    await testEnv.withSecurityRulesDisabled(async (context) => {
      await context.firestore().doc('users/alice').set({ uid: 'alice', messagePrivacy: 'everyone' });
      await context.firestore().doc('users/bob').set({ uid: 'bob', messagePrivacy: 'everyone' });
      await context.firestore().doc('conversations/direct_alice_bob').set({
        id: 'direct_alice_bob',
        isGroup: false,
        participantUids: ['alice', 'bob'],
      });
      // Bob now changes privacy to nobody
      await context.firestore().doc('users/bob').update({ messagePrivacy: 'nobody' });
    });

    const alice = testEnv.authenticatedContext('alice', { email_verified: true });
    await assertFails(
      alice.firestore().doc('conversations/direct_alice_bob/messages/m_after').set({
        senderId: 'alice',
        status: 'sent',
        content: 'Are you still there?',
      })
    );
  });

  // ----------------------------------------------------
  // SECTION 4: Policy 'following' (Recipient must follow sender)
  // ----------------------------------------------------
  test('Policy following: allows message when recipient follows sender', async () => {
    await testEnv.withSecurityRulesDisabled(async (context) => {
      await context.firestore().doc('users/alice').set({ uid: 'alice', messagePrivacy: 'everyone' });
      await context.firestore().doc('users/bob').set({ uid: 'bob', messagePrivacy: 'following' });
      // Bob follows Alice
      await context.firestore().doc('users/alice/followers/bob').set({ followerUid: 'bob' });
      await context.firestore().doc('users/bob/following/alice').set({ targetUid: 'alice' });
    });

    const alice = testEnv.authenticatedContext('alice', { email_verified: true });
    await assertSucceeds(
      alice.firestore().doc('conversations/direct_alice_bob').set({
        id: 'direct_alice_bob',
        isGroup: false,
        participantUids: ['alice', 'bob'],
      })
    );
    await assertSucceeds(
      alice.firestore().doc('conversations/direct_alice_bob/messages/m1').set({
        senderId: 'alice',
        status: 'sent',
        content: 'Hi Bob, thanks for following me!',
      })
    );
  });

  test('Policy following: denies message when recipient does NOT follow sender (even if sender follows recipient)', async () => {
    await testEnv.withSecurityRulesDisabled(async (context) => {
      await context.firestore().doc('users/alice').set({ uid: 'alice', messagePrivacy: 'everyone' });
      await context.firestore().doc('users/bob').set({ uid: 'bob', messagePrivacy: 'following' });
      // Alice follows Bob, but Bob DOES NOT follow Alice
      await context.firestore().doc('users/bob/followers/alice').set({ followerUid: 'alice' });
      await context.firestore().doc('users/alice/following/bob').set({ targetUid: 'bob' });
    });

    const alice = testEnv.authenticatedContext('alice', { email_verified: true });
    await assertFails(
      alice.firestore().doc('conversations/direct_alice_bob').set({
        id: 'direct_alice_bob',
        isGroup: false,
        participantUids: ['alice', 'bob'],
      })
    );
  });

  // ----------------------------------------------------
  // SECTION 4B: Policy 'followers' & Unified Call Privacy
  // ----------------------------------------------------
  test('Policy followers: allows messaging and calls when sender follows recipient', async () => {
    await testEnv.withSecurityRulesDisabled(async (context) => {
      await context.firestore().doc('users/alice').set({ uid: 'alice', messagePrivacy: 'everyone' });
      await context.firestore().doc('users/bob').set({ uid: 'bob', messagePrivacy: 'followers' });
      // Alice follows Bob
      await context.firestore().doc('users/bob/followers/alice').set({ followerUid: 'alice' });
    });

    const alice = testEnv.authenticatedContext('alice', { email_verified: true });
    await assertSucceeds(
      alice.firestore().doc('conversations/direct_alice_bob').set({
        id: 'direct_alice_bob',
        isGroup: false,
        participantUids: ['alice', 'bob'],
      })
    );
    await assertSucceeds(
      alice.firestore().doc('calls/call_alice_bob_1').set({
        callerUid: 'alice',
        recipientUid: 'bob',
        type: 'video',
        status: 'incoming',
      })
    );
  });

  test('Policy followers & nobody: denies outgoing call creation when privacy restricts sender', async () => {
    await testEnv.withSecurityRulesDisabled(async (context) => {
      await context.firestore().doc('users/alice').set({ uid: 'alice', messagePrivacy: 'everyone' });
      await context.firestore().doc('users/bob').set({ uid: 'bob', messagePrivacy: 'followers' });
      await context.firestore().doc('users/carol').set({ uid: 'carol', messagePrivacy: 'nobody' });
    });

    const alice = testEnv.authenticatedContext('alice', { email_verified: true });
    // Alice does NOT follow Bob -> call blocked
    await assertFails(
      alice.firestore().doc('calls/call_alice_bob_denied').set({
        callerUid: 'alice',
        recipientUid: 'bob',
        type: 'audio',
        status: 'incoming',
      })
    );
    // Carol set nobody -> call blocked
    await assertFails(
      alice.firestore().doc('calls/call_alice_carol_denied').set({
        callerUid: 'alice',
        recipientUid: 'carol',
        type: 'video',
        status: 'incoming',
      })
    );
  });

  // ----------------------------------------------------
  // SECTION 5: Policy 'mutual_followers' (Default)
  // ----------------------------------------------------
  test('Policy mutual_followers: allows when reciprocal follow relationships exist', async () => {
    await testEnv.withSecurityRulesDisabled(async (context) => {
      await context.firestore().doc('users/alice').set({ uid: 'alice' }); // defaults to mutual_followers
      await context.firestore().doc('users/bob').set({ uid: 'bob', messagePrivacy: 'mutual_followers' });
      await context.firestore().doc('users/alice/followers/bob').set({ followerUid: 'bob' });
      await context.firestore().doc('users/bob/followers/alice').set({ followerUid: 'alice' });
    });

    const alice = testEnv.authenticatedContext('alice', { email_verified: true });
    await assertSucceeds(
      alice.firestore().doc('conversations/direct_alice_bob').set({
        id: 'direct_alice_bob',
        isGroup: false,
        participantUids: ['alice', 'bob'],
      })
    );
    await assertSucceeds(
      alice.firestore().doc('conversations/direct_alice_bob/messages/m1').set({
        senderId: 'alice',
        status: 'sent',
        content: 'Mutual chat',
      })
    );
  });

  test('Policy mutual_followers: denies when only one party follows the other', async () => {
    await testEnv.withSecurityRulesDisabled(async (context) => {
      await context.firestore().doc('users/alice').set({ uid: 'alice' });
      await context.firestore().doc('users/bob').set({ uid: 'bob', messagePrivacy: 'mutual_followers' });
      // Only Alice follows Bob
      await context.firestore().doc('users/bob/followers/alice').set({ followerUid: 'alice' });
    });

    const alice = testEnv.authenticatedContext('alice', { email_verified: true });
    await assertFails(
      alice.firestore().doc('conversations/direct_alice_bob').set({
        id: 'direct_alice_bob',
        isGroup: false,
        participantUids: ['alice', 'bob'],
      })
    );
  });

  // ----------------------------------------------------
  // SECTION 6: Dynamic Blocking in Existing Conversations
  // ----------------------------------------------------
  test('Dynamic blocking: recipient blocking sender stops subsequent messages in existing conversation', async () => {
    await testEnv.withSecurityRulesDisabled(async (context) => {
      await context.firestore().doc('users/alice').set({ uid: 'alice', messagePrivacy: 'everyone' });
      await context.firestore().doc('users/bob').set({ uid: 'bob', messagePrivacy: 'everyone' });
      await context.firestore().doc('conversations/direct_alice_bob').set({
        id: 'direct_alice_bob',
        isGroup: false,
        participantUids: ['alice', 'bob'],
      });
      // Bob subsequently blocks Alice
      await context.firestore().doc('users/bob/blocks/alice').set({ blockedUid: 'alice' });
    });

    const alice = testEnv.authenticatedContext('alice', { email_verified: true });
    await assertFails(
      alice.firestore().doc('conversations/direct_alice_bob/messages/m_blocked').set({
        senderId: 'alice',
        status: 'sent',
        content: 'Trying to reach you after block',
      })
    );
  });

  test('Dynamic blocking: sender blocking recipient also stops subsequent messages in existing conversation', async () => {
    await testEnv.withSecurityRulesDisabled(async (context) => {
      await context.firestore().doc('users/alice').set({ uid: 'alice', messagePrivacy: 'everyone' });
      await context.firestore().doc('users/bob').set({ uid: 'bob', messagePrivacy: 'everyone' });
      await context.firestore().doc('conversations/direct_alice_bob').set({
        id: 'direct_alice_bob',
        isGroup: false,
        participantUids: ['alice', 'bob'],
      });
      // Alice blocked Bob
      await context.firestore().doc('users/alice/blocks/bob').set({ blockedUid: 'bob' });
    });

    const alice = testEnv.authenticatedContext('alice', { email_verified: true });
    await assertFails(
      alice.firestore().doc('conversations/direct_alice_bob/messages/m_blocked_sender').set({
        senderId: 'alice',
        status: 'sent',
        content: 'I blocked you but try to message',
      })
    );
  });

  test('Dynamic blocking: blocked sender cannot push conversation metadata updates', async () => {
    await testEnv.withSecurityRulesDisabled(async (context) => {
      await context.firestore().doc('users/alice').set({ uid: 'alice', messagePrivacy: 'everyone' });
      await context.firestore().doc('users/bob').set({ uid: 'bob', messagePrivacy: 'everyone' });
      await context.firestore().doc('conversations/direct_alice_bob').set({
        id: 'direct_alice_bob',
        isGroup: false,
        participantUids: ['alice', 'bob'],
        lastMessage: 'Old message',
        lastMessageSenderId: 'alice',
      });
      // Bob blocks Alice
      await context.firestore().doc('users/bob/blocks/alice').set({ blockedUid: 'alice' });
    });

    const alice = testEnv.authenticatedContext('alice', { email_verified: true });
    await assertFails(
      alice.firestore().doc('conversations/direct_alice_bob').update({
        lastMessage: 'Spam preview',
        lastMessageSenderId: 'alice',
      })
    );
  });

  // ----------------------------------------------------
  // SECTION 7: Conversation Mutation & Group Bypass Defenses
  // ----------------------------------------------------
  test('Participant integrity: cannot mutate participantUids in existing conversation', async () => {
    await testEnv.withSecurityRulesDisabled(async (context) => {
      await context.firestore().doc('conversations/direct_alice_bob').set({
        id: 'direct_alice_bob',
        isGroup: false,
        participantUids: ['alice', 'bob'],
      });
    });

    const alice = testEnv.authenticatedContext('alice', { email_verified: true });
    await assertFails(
      alice.firestore().doc('conversations/direct_alice_bob').update({
        participantUids: ['alice', 'bob', 'eve'],
      })
    );
  });

  test('Group status integrity: cannot mutate isGroup from false to true in existing conversation', async () => {
    await testEnv.withSecurityRulesDisabled(async (context) => {
      await context.firestore().doc('conversations/direct_alice_bob').set({
        id: 'direct_alice_bob',
        isGroup: false,
        participantUids: ['alice', 'bob'],
      });
    });

    const alice = testEnv.authenticatedContext('alice', { email_verified: true });
    await assertFails(
      alice.firestore().doc('conversations/direct_alice_bob').update({
        isGroup: true,
      })
    );
  });

  test('Anti-bypass: denies forging isGroup:true with only 2 participants on creation', async () => {
    await testEnv.withSecurityRulesDisabled(async (context) => {
      await context.firestore().doc('users/alice').set({ uid: 'alice', messagePrivacy: 'everyone' });
      await context.firestore().doc('users/bob').set({ uid: 'bob', messagePrivacy: 'nobody' });
    });

    const alice = testEnv.authenticatedContext('alice', { email_verified: true });
    await assertFails(
      alice.firestore().doc('conversations/group_fake').set({
        id: 'group_fake',
        isGroup: true,
        participantUids: ['alice', 'bob'],
      })
    );
  });

  test('Group creation: allows legitimate group with 3 or more participants', async () => {
    await testEnv.withSecurityRulesDisabled(async (context) => {
      await context.firestore().doc('users/alice').set({ uid: 'alice' });
      await context.firestore().doc('users/bob').set({ uid: 'bob' });
      await context.firestore().doc('users/carol').set({ uid: 'carol' });
    });

    const alice = testEnv.authenticatedContext('alice', { email_verified: true });
    await assertSucceeds(
      alice.firestore().doc('conversations/group_legit').set({
        id: 'group_legit',
        isGroup: true,
        participantUids: ['alice', 'bob', 'carol'],
      })
    );
  });

  test('Group messaging: enrolled members can send messages to valid group', async () => {
    await testEnv.withSecurityRulesDisabled(async (context) => {
      await context.firestore().doc('conversations/group_spanish_club').set({
        id: 'group_spanish_club',
        isGroup: true,
        participantUids: ['alice', 'bob', 'carol'],
      });
    });

    const bob = testEnv.authenticatedContext('bob', { email_verified: true });
    await assertSucceeds(
      bob.firestore().doc('conversations/group_spanish_club/messages/m1').set({
        senderId: 'bob',
        status: 'sent',
        content: 'Hola a todos!',
      })
    );
  });

  test('Group messaging: non-enrolled user cannot send message to group', async () => {
    await testEnv.withSecurityRulesDisabled(async (context) => {
      await context.firestore().doc('conversations/group_spanish_club').set({
        id: 'group_spanish_club',
        isGroup: true,
        participantUids: ['alice', 'bob', 'carol'],
      });
    });

    const eve = testEnv.authenticatedContext('eve', { email_verified: true });
    await assertFails(
      eve.firestore().doc('conversations/group_spanish_club/messages/m_intruder').set({
        senderId: 'eve',
        status: 'sent',
        content: 'I crashed your group',
      })
    );
  });

  // ----------------------------------------------------
  // SECTION 8: Data Integrity & Malformed Payloads
  // ----------------------------------------------------
  test('Data integrity: denies direct messaging oneself', async () => {
    await testEnv.withSecurityRulesDisabled(async (context) => {
      await context.firestore().doc('users/alice').set({ uid: 'alice', messagePrivacy: 'everyone' });
    });

    const alice = testEnv.authenticatedContext('alice', { email_verified: true });
    await assertFails(
      alice.firestore().doc('conversations/direct_alice_alice').set({
        id: 'direct_alice_alice',
        isGroup: false,
        participantUids: ['alice', 'alice'],
      })
    );
  });

  test('Data integrity: denies direct conversation with 3 participants when isGroup is false', async () => {
    await testEnv.withSecurityRulesDisabled(async (context) => {
      await context.firestore().doc('users/alice').set({ uid: 'alice' });
      await context.firestore().doc('users/bob').set({ uid: 'bob' });
      await context.firestore().doc('users/carol').set({ uid: 'carol' });
    });

    const alice = testEnv.authenticatedContext('alice', { email_verified: true });
    await assertFails(
      alice.firestore().doc('conversations/direct_malformed').set({
        id: 'direct_malformed',
        isGroup: false,
        participantUids: ['alice', 'bob', 'carol'],
      })
    );
  });

  test('Data integrity: denies conversation creation when caller is not in participantUids', async () => {
    await testEnv.withSecurityRulesDisabled(async (context) => {
      await context.firestore().doc('users/bob').set({ uid: 'bob' });
      await context.firestore().doc('users/carol').set({ uid: 'carol' });
    });

    const alice = testEnv.authenticatedContext('alice', { email_verified: true });
    await assertFails(
      alice.firestore().doc('conversations/direct_bob_carol').set({
        id: 'direct_bob_carol',
        isGroup: false,
        participantUids: ['bob', 'carol'],
      })
    );
  });

  test('Data integrity: denies conversation creation when recipient profile does not exist', async () => {
    await testEnv.withSecurityRulesDisabled(async (context) => {
      await context.firestore().doc('users/alice').set({ uid: 'alice' });
      // 'ghost_user' has NO profile document in users/
    });

    const alice = testEnv.authenticatedContext('alice', { email_verified: true });
    await assertFails(
      alice.firestore().doc('conversations/direct_alice_ghost').set({
        id: 'direct_alice_ghost',
        isGroup: false,
        participantUids: ['alice', 'ghost_user'],
      })
    );
  });

  test('Data integrity: denies conversation when recipient has unknown/invalid privacy policy', async () => {
    await testEnv.withSecurityRulesDisabled(async (context) => {
      await context.firestore().doc('users/alice').set({ uid: 'alice' });
      await context.firestore().doc('users/bob').set({ uid: 'bob', messagePrivacy: 'unsupported_policy_string' });
    });

    const alice = testEnv.authenticatedContext('alice', { email_verified: true });
    await assertFails(
      alice.firestore().doc('conversations/direct_alice_bob').set({
        id: 'direct_alice_bob',
        isGroup: false,
        participantUids: ['alice', 'bob'],
      })
    );
  });

  // ----------------------------------------------------
  // SECTION 9: Message Access, Identity Forgery & Lifecycle
  // ----------------------------------------------------
  test('Message security: denies forging senderId on message creation', async () => {
    await testEnv.withSecurityRulesDisabled(async (context) => {
      await context.firestore().doc('conversations/direct_alice_bob').set({
        id: 'direct_alice_bob',
        isGroup: false,
        participantUids: ['alice', 'bob'],
      });
    });

    const alice = testEnv.authenticatedContext('alice', { email_verified: true });
    // Alice tries to impersonate Bob by forging senderId: 'bob'
    await assertFails(
      alice.firestore().doc('conversations/direct_alice_bob/messages/m_spoofed').set({
        senderId: 'bob',
        status: 'sent',
        content: 'Forged message from Bob',
      })
    );
  });

  test('Message security: denies non-participant from reading messages', async () => {
    await testEnv.withSecurityRulesDisabled(async (context) => {
      await context.firestore().doc('conversations/direct_alice_bob').set({
        id: 'direct_alice_bob',
        isGroup: false,
        participantUids: ['alice', 'bob'],
      });
      await context.firestore().doc('conversations/direct_alice_bob/messages/m1').set({
        senderId: 'alice',
        status: 'sent',
        content: 'Confidential message',
      });
    });

    const eve = testEnv.authenticatedContext('eve', { email_verified: true });
    await assertFails(
      eve.firestore().doc('conversations/direct_alice_bob/messages/m1').get()
    );
  });

  test('Message security: denies non-participant from modifying message receipts', async () => {
    await testEnv.withSecurityRulesDisabled(async (context) => {
      await context.firestore().doc('conversations/direct_alice_bob').set({
        id: 'direct_alice_bob',
        isGroup: false,
        participantUids: ['alice', 'bob'],
      });
      await context.firestore().doc('conversations/direct_alice_bob/messages/m1').set({
        senderId: 'alice',
        status: 'sent',
        content: 'Confidential message',
      });
    });

    const eve = testEnv.authenticatedContext('eve', { email_verified: true });
    await assertFails(
      eve.firestore().doc('conversations/direct_alice_bob/messages/m1').update({
        readBy: ['eve'],
      })
    );
  });

  test('Message security: denies participant from editing another participant message text', async () => {
    await testEnv.withSecurityRulesDisabled(async (context) => {
      await context.firestore().doc('conversations/direct_alice_bob').set({
        id: 'direct_alice_bob',
        isGroup: false,
        participantUids: ['alice', 'bob'],
      });
      await context.firestore().doc('conversations/direct_alice_bob/messages/m1').set({
        senderId: 'alice',
        status: 'sent',
        content: 'Original message',
        isDeleted: false,
      });
    });

    const bob = testEnv.authenticatedContext('bob', { email_verified: true });
    await assertFails(
      bob.firestore().doc('conversations/direct_alice_bob/messages/m1').update({
        content: 'Tampered message',
      })
    );
  });

  test('Message security: allows sender to soft delete (delete for everyone)', async () => {
    await testEnv.withSecurityRulesDisabled(async (context) => {
      await context.firestore().doc('conversations/direct_alice_bob').set({
        id: 'direct_alice_bob',
        isGroup: false,
        participantUids: ['alice', 'bob'],
      });
      await context.firestore().doc('conversations/direct_alice_bob/messages/m1').set({
        senderId: 'alice',
        status: 'sent',
        content: 'Oops',
        isDeleted: false,
      });
    });

    const alice = testEnv.authenticatedContext('alice', { email_verified: true });
    await assertSucceeds(
      alice.firestore().doc('conversations/direct_alice_bob/messages/m1').update({
        content: '[Message deleted]',
        isDeleted: true,
        deletedBy: 'alice',
      })
    );
  });

  test('Message security: denies hard deletion of messages by any participant', async () => {
    await testEnv.withSecurityRulesDisabled(async (context) => {
      await context.firestore().doc('conversations/direct_alice_bob').set({
        id: 'direct_alice_bob',
        isGroup: false,
        participantUids: ['alice', 'bob'],
      });
      await context.firestore().doc('conversations/direct_alice_bob/messages/m1').set({
        senderId: 'alice',
        status: 'sent',
        content: 'Cannot hard delete this',
      });
    });

    const alice = testEnv.authenticatedContext('alice', { email_verified: true });
    await assertFails(
      alice.firestore().doc('conversations/direct_alice_bob/messages/m1').delete()
    );
  });

  // ----------------------------------------------------
  // SECTION 9: Follow, Following & Block Subcollections
  // ----------------------------------------------------
  test('Follow rules: allows initial create and idempotent update by follower, denies spoofing', async () => {
    const alice = testEnv.authenticatedContext('alice', { email_verified: true });
    const followerDoc = alice.firestore().doc('users/bob/followers/alice');

    await assertSucceeds(
      followerDoc.set({
        followerUid: 'alice',
        followerName: 'Alice',
        followerAvatar: '',
      })
    );

    // Re-writing existing follower doc (idempotent update) must also succeed for the same follower
    await assertSucceeds(
      followerDoc.set({
        followerUid: 'alice',
        followerName: 'Alice Updated',
        followerAvatar: '',
      })
    );

    // Spoofing another user's follower slot or mismatched followerUid must be denied
    await assertFails(
      alice.firestore().doc('users/bob/followers/charlie').set({
        followerUid: 'charlie',
        followerName: 'Spoofed',
      })
    );
    await assertFails(
      followerDoc.set({
        followerUid: 'charlie',
        followerName: 'Mismatched',
      })
    );
  });

  test('Following & block rules: allows idempotent update by owner, denies cross-user tampering', async () => {
    const alice = testEnv.authenticatedContext('alice', { email_verified: true });
    const followingDoc = alice.firestore().doc('users/alice/following/bob');
    const blockDoc = alice.firestore().doc('users/alice/blocks/bob');

    await assertSucceeds(followingDoc.set({ targetUid: 'bob', targetName: 'Bob' }));
    await assertSucceeds(followingDoc.set({ targetUid: 'bob', targetName: 'Bob Renamed' }));

    await assertSucceeds(blockDoc.set({ blockedUid: 'bob', blockedName: 'Bob' }));
    await assertSucceeds(blockDoc.set({ blockedUid: 'bob', blockedName: 'Bob Blocked' }));

    const bob = testEnv.authenticatedContext('bob', { email_verified: true });
    await assertFails(bob.firestore().doc('users/alice/following/charlie').set({ targetUid: 'charlie' }));
    await assertFails(bob.firestore().doc('users/alice/blocks/charlie').set({ blockedUid: 'charlie' }));
  });

  // ----------------------------------------------------
  // SECTION 10: Voice Room Governance, Message TTL & Calls Candidates
  // ----------------------------------------------------
  test('Voice room governance: denies non-host closing room or self-promoting to coHost/speaker', async () => {
    await testEnv.withSecurityRulesDisabled(async (context) => {
      await context.firestore().doc('rooms/room_gov_1').set({
        id: 'room_gov_1',
        title: 'Spanish Practice',
        topic: 'Travel',
        language: 'Spanish',
        hostUserId: 'alice',
        currentHostUid: 'alice',
        coHostUids: ['bob'],
        moderatorUids: ['dan'],
        speakerUids: ['alice', 'bob'],
        listenerUids: ['charlie', 'dan'],
        handRaisedUids: [],
        invitedListenerUids: [],
        mutedSpeakerUids: ['bob', 'dan'],
        isHostless: false,
        status: 'active',
        participantsMeta: {
          alice: { uid: 'alice', displayName: 'Alice', role: 'host' },
          bob: { uid: 'bob', displayName: 'Bob', role: 'speaker' },
          charlie: { uid: 'charlie', displayName: 'Charlie', role: 'listener' },
          dan: { uid: 'dan', displayName: 'Dan', role: 'moderator' },
        },
      });
    });

    const charlie = testEnv.authenticatedContext('charlie', { email_verified: true });
    const bob = testEnv.authenticatedContext('bob', { email_verified: true });
    const alice = testEnv.authenticatedContext('alice', { email_verified: true });
    const dan = testEnv.authenticatedContext('dan', { email_verified: true });

    // Listener cannot close room
    await assertFails(
      charlie.firestore().doc('rooms/room_gov_1').update({ status: 'closing' })
    );

    // Co-Host (non-acting host) cannot close room or edit coHostUids
    await assertFails(
      bob.firestore().doc('rooms/room_gov_1').update({ status: 'closing' })
    );
    await assertFails(
      bob.firestore().doc('rooms/room_gov_1').update({ coHostUids: ['bob', 'charlie'] })
    );

    // Listener cannot self-promote to speaker without stage invite
    await assertFails(
      charlie.firestore().doc('rooms/room_gov_1').update({
        speakerUids: ['alice', 'bob', 'charlie'],
        listenerUids: ['dan'],
        participantsMeta: {
          alice: { uid: 'alice', displayName: 'Alice', role: 'host' },
          bob: { uid: 'bob', displayName: 'Bob', role: 'speaker' },
          charlie: { uid: 'charlie', displayName: 'Charlie', role: 'speaker' },
          dan: { uid: 'dan', displayName: 'Dan', role: 'moderator' },
        },
      })
    );

    // Co-Host attempting to unmute themselves: DENY
    await assertFails(
      bob.firestore().doc('rooms/room_gov_1').update({
        mutedSpeakerUids: ['dan'],
        participantsMeta: {
          alice: { uid: 'alice', displayName: 'Alice', role: 'host' },
          bob: { uid: 'bob', displayName: 'Bob', role: 'speaker', isMuted: false },
          charlie: { uid: 'charlie', displayName: 'Charlie', role: 'listener' },
          dan: { uid: 'dan', displayName: 'Dan', role: 'moderator' },
        },
      })
    );

    // Moderator attempting to unmute themselves: DENY
    await assertFails(
      dan.firestore().doc('rooms/room_gov_1').update({
        mutedSpeakerUids: ['bob'],
        participantsMeta: {
          alice: { uid: 'alice', displayName: 'Alice', role: 'host' },
          bob: { uid: 'bob', displayName: 'Bob', role: 'speaker' },
          charlie: { uid: 'charlie', displayName: 'Charlie', role: 'listener' },
          dan: { uid: 'dan', displayName: 'Dan', role: 'moderator', isMuted: false },
        },
      })
    );

    // Unauthorized user changing mute state: DENY
    await assertFails(
      charlie.firestore().doc('rooms/room_gov_1').update({
        mutedSpeakerUids: [],
      })
    );

    // Authorized Co-Host muting another participant: ALLOW
    await assertSucceeds(
      bob.firestore().doc('rooms/room_gov_1').update({
        mutedSpeakerUids: ['bob', 'dan', 'charlie'],
        participantsMeta: {
          alice: { uid: 'alice', displayName: 'Alice', role: 'host' },
          bob: { uid: 'bob', displayName: 'Bob', role: 'speaker' },
          charlie: { uid: 'charlie', displayName: 'Charlie', role: 'listener', isMuted: true },
          dan: { uid: 'dan', displayName: 'Dan', role: 'moderator' },
        },
      })
    );

    // Host unmuting a Co-Host: ALLOW
    await assertSucceeds(
      alice.firestore().doc('rooms/room_gov_1').update({
        mutedSpeakerUids: ['dan', 'charlie'],
        participantsMeta: {
          alice: { uid: 'alice', displayName: 'Alice', role: 'host' },
          bob: { uid: 'bob', displayName: 'Bob', role: 'speaker', isMuted: false },
          charlie: { uid: 'charlie', displayName: 'Charlie', role: 'listener', isMuted: true },
          dan: { uid: 'dan', displayName: 'Dan', role: 'moderator' },
        },
      })
    );

    // Host leaving cannot hand host directly to arbitrary unprivileged listener charlie
    await assertFails(
      alice.firestore().doc('rooms/room_gov_1').update({
        speakerUids: ['bob'],
        listenerUids: ['charlie'],
        handRaisedUids: [],
        currentHostUid: 'charlie',
        isHostless: false,
        status: 'active',
        participantsMeta: {
          bob: { uid: 'bob', displayName: 'Bob', role: 'speaker' },
          charlie: { uid: 'charlie', displayName: 'Charlie', role: 'listener' },
        },
      })
    );

    // Host can close room
    await assertSucceeds(
      alice.firestore().doc('rooms/room_gov_1').update({ status: 'closing' })
    );
  });

  test('Message TTL: denies reading expired message documents', async () => {
    await testEnv.withSecurityRulesDisabled(async (context) => {
      await context.firestore().doc('conversations/direct_alice_bob').set({
        id: 'direct_alice_bob',
        isGroup: false,
        participantUids: ['alice', 'bob'],
      });
      await context.firestore().doc('conversations/direct_alice_bob/messages/m_expired').set({
        senderId: 'alice',
        status: 'sent',
        content: 'Self destructed',
        expiresAt: 1000,
      });
    });

    const alice = testEnv.authenticatedContext('alice', { email_verified: true });
    await assertFails(
      alice.firestore().doc('conversations/direct_alice_bob/messages/m_expired').get()
    );
  });

  test('Calls ICE candidates: isolates caller vs callee candidates and denies non-participants', async () => {
    await testEnv.withSecurityRulesDisabled(async (context) => {
      await context.firestore().doc('calls/call_123').set({
        id: 'call_123',
        callerUid: 'alice',
        recipientUid: 'bob',
        status: 'incoming',
      });
      await context.firestore().doc('calls/call_123/callerCandidates/c1').set({ candidate: 'ice-1' });
    });

    const alice = testEnv.authenticatedContext('alice', { email_verified: true });
    const bob = testEnv.authenticatedContext('bob', { email_verified: true });
    const eve = testEnv.authenticatedContext('eve', { email_verified: true });

    await assertSucceeds(alice.firestore().doc('calls/call_123/callerCandidates/c2').set({ candidate: 'ice-2' }));
    await assertSucceeds(bob.firestore().doc('calls/call_123/callerCandidates/c1').get());
    await assertFails(bob.firestore().doc('calls/call_123/callerCandidates/c3').set({ candidate: 'spoof' }));
    await assertFails(alice.firestore().doc('calls/call_123/calleeCandidates/c4').set({ candidate: 'spoof' }));
    await assertFails(eve.firestore().doc('calls/call_123/callerCandidates/c1').get());
  });

  // ----------------------------------------------------
  // SECTION 11: Tier 1A-Cleanup Closed Room Recovery & Immutability
  // ----------------------------------------------------
  test('Closed room cleanup recovery: allows host to complete incomplete cleanup but blocks unauthorized users, field tampering, and completed rooms', async () => {
    await testEnv.withSecurityRulesDisabled(async (context) => {
      await context.firestore().doc('rooms/room_closed_pending').set({
        id: 'room_closed_pending',
        title: 'Closed Room Pending Cleanup',
        hostUserId: 'alice',
        currentHostUid: 'alice',
        speakerUids: ['alice', 'bob'],
        listenerUids: ['charlie'],
        isHostless: false,
        isScheduled: false,
        status: 'closed',
        cleanupStatus: 'pending',
      });
      await context.firestore().doc('rooms/room_closed_malformed').set({
        id: 'room_closed_malformed',
        title: 'Closed Room Malformed State',
        hostUserId: 'alice',
        currentHostUid: 'alice',
        speakerUids: ['alice'],
        listenerUids: [],
        isHostless: false,
        isScheduled: false,
        status: 'ended',
        cleanupStatus: 'corrupted_unknown',
      });
      await context.firestore().doc('rooms/room_closed_done').set({
        id: 'room_closed_done',
        title: 'Already Cleaned Room',
        hostUserId: 'alice',
        currentHostUid: 'alice',
        speakerUids: [],
        listenerUids: [],
        isHostless: false,
        isScheduled: false,
        status: 'closed',
        cleanupStatus: 'completed',
      });
    });

    const alice = testEnv.authenticatedContext('alice', { email_verified: true });
    const bob = testEnv.authenticatedContext('bob', { email_verified: true });
    const { serverTimestamp } = await import('firebase/firestore');

    // Non-host former speaker cannot update cleanup metadata
    await assertFails(
      bob.firestore().doc('rooms/room_closed_pending').update({
        cleanupStatus: 'completed',
        cleanedAt: serverTimestamp(),
      })
    );

    // Host cannot spoof status, ownership, or speakerUids alongside cleanup
    await assertFails(
      alice.firestore().doc('rooms/room_closed_pending').update({
        status: 'active',
        cleanupStatus: 'completed',
        cleanedAt: serverTimestamp(),
      })
    );
    await assertFails(
      alice.firestore().doc('rooms/room_closed_pending').update({
        speakerUids: [],
        cleanupStatus: 'pending',
      })
    );

    // Host cannot set ISO string instead of Firestore timestamp on cleanedAt
    await assertFails(
      alice.firestore().doc('rooms/room_closed_pending').update({
        cleanupStatus: 'completed',
        cleanedAt: '2026-11-22T00:00:00.000Z',
      })
    );

    // Host can complete cleanup cleanly on incomplete closed room & malformed ended room
    await assertSucceeds(
      alice.firestore().doc('rooms/room_closed_pending').update({
        cleanupStatus: 'completed',
        cleanedAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
        cleanupStats: { messagesDeleted: 2, assetsDeleted: 1, presenceDeleted: 1 },
      })
    );
    await assertSucceeds(
      alice.firestore().doc('rooms/room_closed_malformed').update({
        cleanupStatus: 'completed',
        cleanedAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      })
    );

    // Completed closed room is strictly immutable afterwards
    await assertFails(
      alice.firestore().doc('rooms/room_closed_done').update({
        cleanupStatus: 'pending',
      })
    );
    await assertFails(
      alice.firestore().doc('rooms/room_closed_pending').update({
        cleanupStatus: 'failed',
      })
    );
  });

  test('Email verification & email immutability: denies unverified users everywhere and prevents email tampering', async () => {
    await testEnv.withSecurityRulesDisabled(async (context) => {
      await context.firestore().doc('users/unverified_uid').set({
        uid: 'unverified_uid',
        email: 'unverified@example.com',
        displayName: 'Unverified User',
      });
      await context.firestore().doc('users/alice').set({
        uid: 'alice',
        email: 'alice@example.com',
        displayName: 'Alice',
      });
    });

    const unverifiedNoClaim = testEnv.authenticatedContext('unverified_uid');
    const unverifiedFalse = testEnv.authenticatedContext('unverified_uid', {
      email: 'unverified@example.com',
      email_verified: false,
    });

    await assertFails(unverifiedNoClaim.firestore().doc('users/unverified_uid').get());
    await assertFails(unverifiedFalse.firestore().doc('users/unverified_uid').get());
    await assertFails(
      unverifiedFalse.firestore().doc('users/unverified_uid').set({
        uid: 'unverified_uid',
        displayName: 'Bypass Attempt',
      })
    );
    await assertFails(unverifiedFalse.firestore().doc('vocabulary_master/item_1').get());

    // Verified Alice cannot overwrite her Firestore email with another user email
    const aliceVerified = testEnv.authenticatedContext('alice', {
      email: 'alice@example.com',
      email_verified: true,
    });
    await assertFails(
      aliceVerified.firestore().doc('users/alice').update({
        email: 'victim@example.com',
      })
    );
  });
});

describe.skipIf(!hasEmulator)('Firestore Security Rules — Learning & Vocabulary Per-User Isolation', () => {
  test('allows verified owner CRUD on vocabulary_wishlist including SM-2 updates and denies cross-user or unverified access', async () => {
    await testEnv.withSecurityRulesDisabled(async (context) => {
      await context.firestore().doc('users/alice/vocabulary_wishlist/vocab_1').set({
        id: 'vocab_1',
        userId: 'alice',
        wordOrPhrase: 'commute',
        meaning: 'Travel regularly between home and work.',
        targetLanguageCode: 'en',
        nativeLanguageCode: 'ur',
        status: 'learning',
        reviewCount: 0,
      });
      await context.firestore().doc('users/alice/courseProgress/prog_1').set({
        courseId: 'en_academy_grammar',
        lessonId: 'en_gram_m01_t01',
        status: 'completed',
      });
      await context.firestore().doc('users/alice/writingEvaluations/eval_1').set({
        userId: 'alice',
        score: 88,
        originalText: 'I commute by train.',
      });
      await context.firestore().doc('users/alice/pronunciationAssessments/pron_1').set({
        userId: 'alice',
        pronunciationScore: 90,
      });
    });

    const aliceVerified = testEnv.authenticatedContext('alice', {
      email: 'alice@example.com',
      email_verified: true,
    });
    const bobVerified = testEnv.authenticatedContext('bob', {
      email: 'bob@example.com',
      email_verified: true,
    });
    const aliceUnverified = testEnv.authenticatedContext('alice', {
      email: 'alice@example.com',
      email_verified: false,
    });

    // Verified owner can read, list, create, update (edit + SM-2), and delete own vocabulary
    await assertSucceeds(aliceVerified.firestore().doc('users/alice/vocabulary_wishlist/vocab_1').get());
    await assertSucceeds(aliceVerified.firestore().collection('users/alice/vocabulary_wishlist').get());
    await assertSucceeds(
      aliceVerified.firestore().doc('users/alice/vocabulary_wishlist/vocab_2').set({
        id: 'vocab_2',
        userId: 'alice',
        wordOrPhrase: 'clarify',
        meaning: 'Make an idea clearer.',
        targetLanguageCode: 'en',
        nativeLanguageCode: 'ur',
        status: 'learning',
      })
    );
    await assertSucceeds(
      aliceVerified.firestore().doc('users/alice/vocabulary_wishlist/vocab_1').update({
        meaning: 'Updated meaning for commute',
        reviewCount: 1,
        nextReviewAt: '2026-12-10T00:00:00.000Z',
        usedInSentenceCount: 1,
      })
    );
    await assertSucceeds(
      aliceVerified.firestore().doc('users/alice/vocabulary_wishlist/vocab_2').delete()
    );

    // Cross-user isolation: Bob cannot read, list, create, update, or delete Alice's learning data
    await assertFails(bobVerified.firestore().doc('users/alice/vocabulary_wishlist/vocab_1').get());
    await assertFails(bobVerified.firestore().collection('users/alice/vocabulary_wishlist').get());
    await assertFails(
      bobVerified.firestore().doc('users/alice/vocabulary_wishlist/vocab_spoof').set({
        id: 'vocab_spoof',
        userId: 'alice',
        wordOrPhrase: 'spoof',
      })
    );
    await assertFails(
      bobVerified.firestore().doc('users/alice/vocabulary_wishlist/vocab_1').update({ meaning: 'hijacked' })
    );
    await assertFails(bobVerified.firestore().doc('users/alice/vocabulary_wishlist/vocab_1').delete());

    await assertFails(bobVerified.firestore().collection('users/alice/courseProgress').get());
    await assertFails(bobVerified.firestore().doc('users/alice/courseProgress/prog_1').get());
    await assertFails(bobVerified.firestore().collection('users/alice/writingEvaluations').get());
    await assertFails(bobVerified.firestore().collection('users/alice/pronunciationAssessments').get());

    // Unverified user denied even for own UID
    await assertFails(aliceUnverified.firestore().doc('users/alice/vocabulary_wishlist/vocab_1').get());
    await assertFails(aliceUnverified.firestore().collection('users/alice/vocabulary_wishlist').get());

    // Malformed document ID rejected by isValidId guard
    await assertFails(
      aliceVerified.firestore().doc('users/alice/vocabulary_wishlist/bad.id$').set({
        wordOrPhrase: 'invalid',
      })
    );
  });
});

describe.skipIf(!hasEmulator)('Firestore Security Rules — User Creation, Active Time & Reward Integrity', () => {
  test('allows legitimate initial user profile creation with zero initial balance and denies forged balance/role', async () => {
    const alice = testEnv.authenticatedContext('alice', {
      email: 'alice@example.com',
      email_verified: true,
    });

    await assertSucceeds(
      alice.firestore().doc('users/alice').set({
        uid: 'alice',
        email: 'alice@example.com',
        displayName: 'Alice',
        nativeLanguages: ['English'],
        learningLanguages: ['Spanish'],
        diamondsBalance: 0,
        hoursSpoken: 0,
        streakDays: 0,
        totalActiveTimeMillis: 0,
        followersCount: 0,
        followingCount: 0,
      })
    );

    const bob = testEnv.authenticatedContext('bob', {
      email: 'bob@example.com',
      email_verified: true,
    });
    await assertFails(
      bob.firestore().doc('users/bob').set({
        uid: 'bob',
        email: 'bob@example.com',
        displayName: 'Bob',
        diamondsBalance: 5000,
      })
    );

    const charlie = testEnv.authenticatedContext('charlie', {
      email: 'charlie@example.com',
      email_verified: true,
    });
    await assertFails(
      charlie.firestore().doc('users/charlie').set({
        uid: 'charlie',
        displayName: 'Charlie',
        isAdmin: true,
        role: 'admin',
      })
    );
  });

  test('denies client updates to totalActiveTimeMillis, diamondsBalance, role, or isAdmin while allowing profile updates', async () => {
    await testEnv.withSecurityRulesDisabled(async (context) => {
      await context.firestore().doc('users/alice').set({
        uid: 'alice',
        displayName: 'Alice',
        diamondsBalance: 10,
        totalActiveTimeMillis: 120000,
      });
    });

    const alice = testEnv.authenticatedContext('alice', { email_verified: true });
    await assertFails(alice.firestore().doc('users/alice').update({ totalActiveTimeMillis: 3600000 }));
    await assertFails(alice.firestore().doc('users/alice').update({ diamondsBalance: 999 }));
    await assertFails(alice.firestore().doc('users/alice').update({ isAdmin: true }));
    await assertFails(alice.firestore().doc('users/alice').update({ role: 'admin' }));

    await assertSucceeds(
      alice.firestore().doc('users/alice').update({
        displayName: 'Alice Updated',
        bio: 'Practicing daily!',
      })
    );
  });

  test('blocks direct client writes to dailyClaims, dailyActivity, followerRewards, and transactions', async () => {
    await testEnv.withSecurityRulesDisabled(async (context) => {
      await context.firestore().doc('users/alice').set({ uid: 'alice', diamondsBalance: 5 });
      await context.firestore().doc('users/alice/transactions/tx_server').set({
        id: 'tx_server',
        userId: 'alice',
        amount: 5,
        type: 'daily_activity',
      });
    });

    const alice = testEnv.authenticatedContext('alice', { email_verified: true });
    await assertFails(alice.firestore().doc('users/alice/dailyClaims/2026-12-10').set({ claimedAt: new Date() }));
    await assertFails(alice.firestore().doc('users/alice/dailyActivity/2026-12-10').set({ activeMillis: 1800000 }));
    await assertFails(alice.firestore().doc('users/alice/followerRewards/follower_bob').set({ followerUid: 'bob' }));
    await assertFails(
      alice.firestore().doc('users/alice/transactions/tx_fake').set({
        id: 'tx_fake',
        userId: 'alice',
        amount: 100,
        type: 'daily_activity',
      })
    );
    await assertFails(alice.firestore().doc('users/alice/transactions/tx_server').delete());

    // Owner read of server-created transaction history still succeeds
    await assertSucceeds(alice.firestore().collection('users/alice/transactions').get());
  });
});
