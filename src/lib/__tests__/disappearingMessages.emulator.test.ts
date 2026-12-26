import {
  assertFails,
  assertSucceeds,
  initializeTestEnvironment,
  RulesTestEnvironment,
} from '@firebase/rules-unit-testing';
import {
  afterAll,
  beforeAll,
  beforeEach,
  describe,
  expect,
  test,
} from 'vitest';
import { readFileSync } from 'fs';
import { resolve } from 'path';
import {
  buildDisappearingSystemNoticeText,
  computeMessageExpiration,
  filterActiveTemporaryMessages,
  getConversationDisappearingState,
} from '../messagingService';

let testEnv!: RulesTestEnvironment;
const hasEmulator = Boolean(process.env.FIRESTORE_EMULATOR_HOST);
const hostPort = process.env.FIRESTORE_EMULATOR_HOST || '127.0.0.1:8080';
const [host, portStr] = hostPort.split(':');
const port = parseInt(portStr, 10) || 8080;

beforeAll(async () => {
  if (!hasEmulator) return;
  testEnv = await initializeTestEnvironment({
    projectId: 'demo-nixtalk-disappearing',
    firestore: {
      host,
      port,
      rules: readFileSync(resolve(__dirname, '../../../firestore.rules'), 'utf8'),
    },
  });
}, 30000);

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

function waitForCondition(predicate: () => boolean, timeoutMs = 4000): Promise<void> {
  return new Promise((resolvePromise, rejectPromise) => {
    const start = Date.now();
    const tick = () => {
      if (predicate()) return resolvePromise();
      if (Date.now() - start > timeoutMs) {
        return rejectPromise(new Error('Timed out waiting for real-time Firestore sync condition'));
      }
      setTimeout(tick, 25);
    };
    tick();
  });
}

describe.skipIf(!hasEmulator)(
  'Disappearing Messages — Two-Account Real-Time Sync & Firestore Rules Enforcement',
  () => {
    const convId = 'direct_alice_bob';

    beforeEach(async () => {
      await testEnv.withSecurityRulesDisabled(async (ctx) => {
        const adminDb = ctx.firestore();
        await adminDb.doc('users/alice').set({
          uid: 'alice',
          displayName: 'Alice',
          messagePrivacy: 'everyone',
        });
        await adminDb.doc('users/bob').set({
          uid: 'bob',
          displayName: 'Bob',
          messagePrivacy: 'everyone',
        });
        await adminDb.doc(`conversations/${convId}`).set({
          id: convId,
          isGroup: false,
          participantUids: ['alice', 'bob'],
          retentionMode: 'saved',
          retentionMinutes: null,
          retentionPolicy: { global: 0 },
          lastMessage: '',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        });
      });
    });

    test('Full ON -> Duration Change -> OFF -> Reopen lifecycle with live two-account sync & rules enforcement', async () => {
      const aliceCtx = testEnv.authenticatedContext('alice', { email_verified: true });
      const bobCtx = testEnv.authenticatedContext('bob', { email_verified: true });
      const aliceDb = aliceCtx.firestore();
      const bobDb = bobCtx.firestore();

      // Track real-time synced state across Alice (e.g., Windows/Desktop) and Bob (e.g., Android)
      let aliceConvState: any = null;
      let bobConvState: any = null;
      let aliceMessages: any[] = [];
      let bobMessages: any[] = [];
      let bobNotifications: any[] = [];

      const unsubAliceConv = aliceDb.doc(`conversations/${convId}`).onSnapshot((snap) => {
        aliceConvState = snap.data();
      });
      const unsubBobConv = bobDb.doc(`conversations/${convId}`).onSnapshot((snap) => {
        bobConvState = snap.data();
      });
      const unsubAliceMsgs = aliceDb
        .collection(`conversations/${convId}/messages`)
        .orderBy('timestamp', 'asc')
        .limit(100)
        .onSnapshot((snap) => {
          aliceMessages = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
        });
      const unsubBobMsgs = bobDb
        .collection(`conversations/${convId}/messages`)
        .orderBy('timestamp', 'asc')
        .limit(100)
        .onSnapshot((snap) => {
          bobMessages = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
        });
      const unsubBobNotifs = bobDb
        .collection('users/bob/notifications')
        .limit(20)
        .onSnapshot((snap) => {
          bobNotifications = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
        });

      try {
        await waitForCondition(() => Boolean(aliceConvState) && Boolean(bobConvState));
        expect(getConversationDisappearingState(bobConvState).enabled).toBe(false);

        // 1. When OFF: normal saved message without expiresAt succeeds; spoofing non-null expiresAt is REJECTED by rules
        await assertSucceeds(
          aliceDb.doc(`conversations/${convId}/messages/m1_saved`).set({
            id: 'm1_saved',
            conversationId: convId,
            senderId: 'alice',
            senderName: 'Alice',
            content: 'Hello before disappearing mode',
            timestamp: 100,
            expiresAt: null,
            status: 'sent',
          })
        );
        await assertFails(
          aliceDb.doc(`conversations/${convId}/messages/m_bad_ttl_when_off`).set({
            id: 'm_bad_ttl_when_off',
            conversationId: convId,
            senderId: 'alice',
            senderName: 'Alice',
            content: 'Should not carry TTL while OFF',
            timestamp: 105,
            expiresAt: Date.now() + 60_000,
            status: 'sent',
          })
        );

        // 2. Alice turns Disappearing Messages ON (24h = 1440m), writes system message + notifies Bob
        const onNotice = buildDisappearingSystemNoticeText({
          actorName: 'Alice',
          prevEnabled: false,
          prevMinutes: null,
          nextEnabled: true,
          nextMinutes: 1440,
        });
        await assertSucceeds(
          aliceDb.doc(`conversations/${convId}`).update({
            retentionMode: 'temporary_messages',
            retentionMinutes: 1440,
            retentionPolicy: { global: 1440 },
            retentionUpdatedBy: 'alice',
            lastMessage: onNotice.timelineText,
            updatedAt: new Date().toISOString(),
          })
        );
        await assertSucceeds(
          aliceDb.doc(`conversations/${convId}/messages/sys_on`).set({
            id: 'sys_on',
            conversationId: convId,
            senderId: 'alice',
            senderName: 'Alice',
            content: onNotice.timelineText,
            messageType: 'system',
            systemEvent: {
              kind: 'disappearing_messages',
              enabled: true,
              minutes: 1440,
              actorUid: 'alice',
              actorName: 'Alice',
            },
            timestamp: 200,
            expiresAt: null,
            status: 'sent',
          })
        );
        await assertSucceeds(
          aliceDb.doc('users/bob/notifications/notif_on').set({
            id: 'notif_on',
            recipientId: 'bob',
            senderId: 'alice',
            senderName: 'Alice',
            type: 'disappearing_messages',
            title: onNotice.notificationTitle,
            body: onNotice.notificationBody,
            conversationId: convId,
            read: false,
          })
        );

        // Verify Bob sees ON state + system notification + app notification in real time
        await waitForCondition(
          () =>
            getConversationDisappearingState(bobConvState).enabled === true &&
            bobMessages.some((m) => m.id === 'sys_on') &&
            bobNotifications.some((n) => n.id === 'notif_on')
        );
        expect(getConversationDisappearingState(bobConvState)).toEqual({
          enabled: true,
          minutes: 1440,
          label: '24 hours',
        });

        // 3. When ON: Firestore rules REJECT normal messages without future expiresAt or with past expiresAt
        await assertFails(
          bobDb.doc(`conversations/${convId}/messages/m_missing_ttl`).set({
            id: 'm_missing_ttl',
            conversationId: convId,
            senderId: 'bob',
            senderName: 'Bob',
            content: 'Bypass attempt without TTL',
            timestamp: 210,
            expiresAt: null,
            status: 'sent',
          })
        );
        await assertFails(
          bobDb.doc(`conversations/${convId}/messages/m_past_ttl`).set({
            id: 'm_past_ttl',
            conversationId: convId,
            senderId: 'bob',
            senderName: 'Bob',
            content: 'Already expired timestamp',
            timestamp: 215,
            expiresAt: Date.now() - 10_000,
            status: 'sent',
          })
        );

        const m2OriginalExpiry = computeMessageExpiration('temporary_messages', 1440, 1440)!;
        await assertSucceeds(
          aliceDb.doc(`conversations/${convId}/messages/m2_24h`).set({
            id: 'm2_24h',
            conversationId: convId,
            senderId: 'alice',
            senderName: 'Alice',
            content: '24h disappearing message',
            timestamp: 250,
            expiresAt: m2OriginalExpiry,
            status: 'sent',
          })
        );

        // Also seed an already-expired message from earlier to verify OFF never restores it
        await testEnv.withSecurityRulesDisabled(async (ctx) => {
          await ctx.firestore().doc(`conversations/${convId}/messages/m_already_expired`).set({
            id: 'm_already_expired',
            conversationId: convId,
            senderId: 'alice',
            senderName: 'Alice',
            content: 'Old expired secret',
            timestamp: 260,
            expiresAt: Date.now() - 60_000,
            status: 'sent',
          });
        });
        await assertFails(bobDb.doc(`conversations/${convId}/messages/m_already_expired`).get());

        // 4. Bob changes duration from 24h (1440m) -> 1h (60m)
        const changeNotice = buildDisappearingSystemNoticeText({
          actorName: 'Bob',
          prevEnabled: true,
          prevMinutes: 1440,
          nextEnabled: true,
          nextMinutes: 60,
        });
        await assertSucceeds(
          bobDb.doc(`conversations/${convId}`).update({
            retentionMode: 'temporary_messages',
            retentionMinutes: 60,
            retentionPolicy: { global: 60 },
            retentionUpdatedBy: 'bob',
            lastMessage: changeNotice.timelineText,
            updatedAt: new Date().toISOString(),
          })
        );
        await assertSucceeds(
          bobDb.doc(`conversations/${convId}/messages/sys_change`).set({
            id: 'sys_change',
            conversationId: convId,
            senderId: 'bob',
            senderName: 'Bob',
            content: changeNotice.timelineText,
            messageType: 'system',
            systemEvent: {
              kind: 'disappearing_messages',
              enabled: true,
              minutes: 60,
              actorUid: 'bob',
              actorName: 'Bob',
            },
            timestamp: 300,
            expiresAt: null,
            status: 'sent',
          })
        );

        await waitForCondition(
          () =>
            getConversationDisappearingState(aliceConvState).minutes === 60 &&
            aliceMessages.some((m) => m.id === 'sys_change')
        );

        // Verify immutable expiresAt rule: neither Alice nor Bob can retroactively rewrite m1_saved or m2_24h expiration
        await assertFails(
          aliceDb.doc(`conversations/${convId}/messages/m2_24h`).update({
            expiresAt: Date.now() + 60 * 60_000,
          })
        );
        await assertFails(
          aliceDb.doc(`conversations/${convId}/messages/m1_saved`).update({
            expiresAt: Date.now() + 60 * 60_000,
          })
        );

        const m3HourlyExpiry = computeMessageExpiration('temporary_messages', 60, 60)!;
        await assertSucceeds(
          bobDb.doc(`conversations/${convId}/messages/m3_1h`).set({
            id: 'm3_1h',
            conversationId: convId,
            senderId: 'bob',
            senderName: 'Bob',
            content: '1h disappearing message',
            timestamp: 350,
            expiresAt: m3HourlyExpiry,
            status: 'sent',
          })
        );

        // 5. Bob turns Disappearing Messages OFF
        const offNotice = buildDisappearingSystemNoticeText({
          actorName: 'Bob',
          prevEnabled: true,
          prevMinutes: 60,
          nextEnabled: false,
          nextMinutes: null,
        });
        await assertSucceeds(
          bobDb.doc(`conversations/${convId}`).update({
            retentionMode: 'saved',
            retentionMinutes: null,
            retentionPolicy: { global: 0 },
            retentionUpdatedBy: 'bob',
            lastMessage: offNotice.timelineText,
            updatedAt: new Date().toISOString(),
          })
        );
        await assertSucceeds(
          bobDb.doc(`conversations/${convId}/messages/sys_off`).set({
            id: 'sys_off',
            conversationId: convId,
            senderId: 'bob',
            senderName: 'Bob',
            content: offNotice.timelineText,
            messageType: 'system',
            systemEvent: {
              kind: 'disappearing_messages',
              enabled: false,
              minutes: null,
              actorUid: 'bob',
              actorName: 'Bob',
            },
            timestamp: 400,
            expiresAt: null,
            status: 'sent',
          })
        );

        await waitForCondition(
          () =>
            getConversationDisappearingState(aliceConvState).enabled === false &&
            aliceMessages.some((m) => m.id === 'sys_off')
        );

        // Newly sent message after OFF must NOT have expiresAt
        await assertSucceeds(
          aliceDb.doc(`conversations/${convId}/messages/m4_saved_after_off`).set({
            id: 'm4_saved_after_off',
            conversationId: convId,
            senderId: 'alice',
            senderName: 'Alice',
            content: 'Persistent message after turning OFF',
            timestamp: 450,
            expiresAt: null,
            status: 'sent',
          })
        );
        await assertFails(
          bobDb.doc(`conversations/${convId}/messages/m_bad_post_off_ttl`).set({
            id: 'm_bad_post_off_ttl',
            conversationId: convId,
            senderId: 'bob',
            senderName: 'Bob',
            content: 'Should fail with expiresAt when OFF',
            timestamp: 460,
            expiresAt: Date.now() + 60_000,
            status: 'sent',
          })
        );

        // Already-expired message must remain blocked / never restored, and m2/m3/m1 must still exist untouched
        await assertFails(aliceDb.doc(`conversations/${convId}/messages/m_already_expired`).get());
        await assertFails(
          aliceDb.doc(`conversations/${convId}/messages/m2_24h`).update({ expiresAt: null })
        );
      } finally {
        unsubAliceConv();
        unsubBobConv();
        unsubAliceMsgs();
        unsubBobMsgs();
        unsubBobNotifs();
      }

      // 6. Simulate closing and reopening the conversation cleanly on both accounts
      const reopenedConv = await aliceDb.doc(`conversations/${convId}`).get();
      expect(getConversationDisappearingState(reopenedConv.data() as any)).toEqual({
        enabled: false,
        minutes: null,
        label: 'Off',
      });

      const reopenedSnap = await bobDb
        .collection(`conversations/${convId}/messages`)
        .orderBy('timestamp', 'asc')
        .limit(100)
        .get();
      const visibleAfterReopen = filterActiveTemporaryMessages(
        reopenedSnap.docs.map((d) => ({ id: d.id, ...(d.data() as any) }))
      );

      expect(visibleAfterReopen.map((m) => m.id)).toEqual([
        'm1_saved',
        'sys_on',
        'm2_24h',
        'sys_change',
        'm3_1h',
        'sys_off',
        'm4_saved_after_off',
      ]);
      // Verify old messages retained exact original expiration settings (not retroactively changed)
      expect(visibleAfterReopen.find((m) => m.id === 'm1_saved')?.expiresAt).toBeNull();
      expect(visibleAfterReopen.find((m) => m.id === 'm2_24h')?.expiresAt).toBeGreaterThan(
        visibleAfterReopen.find((m) => m.id === 'm3_1h')?.expiresAt
      );
      expect(visibleAfterReopen.find((m) => m.id === 'm4_saved_after_off')?.expiresAt).toBeNull();
    }, 25000);

    test('Group authorization: only group admins can toggle Disappearing Messages, non-admins are rejected', async () => {
      const groupId = 'group_disapp_1';
      await testEnv.withSecurityRulesDisabled(async (ctx) => {
        await ctx.firestore().doc(`conversations/${groupId}`).set({
          id: groupId,
          isGroup: true,
          name: 'Study Group',
          ownerId: 'alice',
          adminUids: ['alice'],
          roles: { alice: 'owner', bob: 'member', carol: 'member' },
          participantUids: ['alice', 'bob', 'carol'],
          retentionMode: 'saved',
          retentionMinutes: null,
          retentionPolicy: { global: 0 },
        });
      });

      const aliceDb = testEnv.authenticatedContext('alice', { email_verified: true }).firestore();
      const bobDb = testEnv.authenticatedContext('bob', { email_verified: true }).firestore();

      // Member Bob cannot toggle Disappearing Messages
      await assertFails(
        bobDb.doc(`conversations/${groupId}`).update({
          retentionMode: 'temporary_messages',
          retentionMinutes: 60,
          retentionPolicy: { global: 60 },
        })
      );

      // Admin/Owner Alice can toggle Disappearing Messages ON and back OFF
      await assertSucceeds(
        aliceDb.doc(`conversations/${groupId}`).update({
          retentionMode: 'temporary_messages',
          retentionMinutes: 60,
          retentionPolicy: { global: 60 },
        })
      );
      await assertSucceeds(
        aliceDb.doc(`conversations/${groupId}`).update({
          retentionMode: 'saved',
          retentionMinutes: null,
          retentionPolicy: { global: 0 },
        })
      );
    });

    test('Temporary Session ending and Disappearing Messages OFF: turning OFF unblocks normal saved messaging immediately', async () => {
      const sessConvId = 'direct_session_test';
      const now = Date.now();

      await testEnv.withSecurityRulesDisabled(async (ctx) => {
        const adminDb = ctx.firestore();
        await adminDb.doc(`conversations/${sessConvId}`).set({
          id: sessConvId,
          isGroup: false,
          participantUids: ['alice', 'bob'],
          retentionMode: 'temporary_messages',
          retentionMinutes: 60,
          retentionPolicy: { global: 60 },
          temporarySession: {
            id: 'sess_ended_1',
            status: 'ended',
            startedBy: 'alice',
            startedAt: now - 3600_000,
            endsAt: now - 60_000,
            durationMinutes: 60,
          },
          lastMessage: '',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        });
      });

      const aliceDb = testEnv.authenticatedContext('alice', { email_verified: true }).firestore();
      const bobDb = testEnv.authenticatedContext('bob', { email_verified: true }).firestore();

      // 1. While in temporary_messages retention mode with an ended session, rules lock message creation
      await assertFails(
        aliceDb.doc(`conversations/${sessConvId}/messages/msg_locked`).set({
          id: 'msg_locked',
          conversationId: sessConvId,
          senderId: 'alice',
          senderName: 'Alice',
          content: 'This message should be blocked because temporary session ended in temporary mode',
          timestamp: 200,
          expiresAt: Date.now() + 3600_000,
          status: 'sent',
        })
      );

      // 2. Turning Disappearing Messages OFF updates conversation to saved mode and clears temporarySession
      await assertSucceeds(
        aliceDb.doc(`conversations/${sessConvId}`).update({
          retentionMode: 'saved',
          retentionMinutes: null,
          'retentionPolicy.global': 0,
          temporarySession: null,
          updatedAt: new Date().toISOString(),
        })
      );

      // 3. Normal saved message sending succeeds immediately without session restart!
      await assertSucceeds(
        aliceDb.doc(`conversations/${sessConvId}/messages/msg_saved_after_off`).set({
          id: 'msg_saved_after_off',
          conversationId: sessConvId,
          senderId: 'alice',
          senderName: 'Alice',
          content: 'Normal messaging works immediately after Disappearing Messages is turned OFF!',
          timestamp: 300,
          expiresAt: null,
          status: 'sent',
        })
      );

      // 4. Bob (Android) also sends a saved message successfully with zero lockouts
      await assertSucceeds(
        bobDb.doc(`conversations/${sessConvId}/messages/msg_bob_saved_reply`).set({
          id: 'msg_bob_saved_reply',
          conversationId: sessConvId,
          senderId: 'bob',
          senderName: 'Bob',
          content: 'Bob can also message freely now that Disappearing Messages is OFF!',
          timestamp: 400,
          expiresAt: null,
          status: 'sent',
        })
      );

      // 5. Even if an older conversation in saved mode still had an ended temporarySession object stored:
      await testEnv.withSecurityRulesDisabled(async (ctx) => {
        await ctx.firestore().doc(`conversations/${sessConvId}`).update({
          retentionMode: 'saved',
          temporarySession: {
            id: 'old_ended_sess',
            status: 'ended',
            startedBy: 'alice',
            startedAt: now - 7200_000,
            endsAt: now - 3600_000,
            durationMinutes: 60,
          },
        });
      });

      // Rules do NOT lock messaging when retentionMode is 'saved', even with a residual ended session object
      await assertSucceeds(
        aliceDb.doc(`conversations/${sessConvId}/messages/msg_residual_session_ok`).set({
          id: 'msg_residual_session_ok',
          conversationId: sessConvId,
          senderId: 'alice',
          senderName: 'Alice',
          content: 'Saved mode always allows messaging regardless of past ended session history',
          timestamp: 500,
          expiresAt: null,
          status: 'sent',
        })
      );
    });

    test('Atomic writeBatch turning Disappearing Messages OFF succeeds even when previous temporarySession had ended', async () => {
      const batchConvId = 'direct_atomic_off_batch';
      const now = Date.now();

      await testEnv.withSecurityRulesDisabled(async (ctx) => {
        await ctx.firestore().doc(`conversations/${batchConvId}`).set({
          id: batchConvId,
          isGroup: false,
          participantUids: ['alice', 'bob'],
          retentionMode: 'temporary_messages',
          retentionMinutes: 60,
          retentionPolicy: { global: 60 },
          temporarySession: {
            id: 'sess_locked_batch',
            status: 'ended',
            startedBy: 'alice',
            startedAt: now - 3600_000,
            endsAt: now - 60_000,
            durationMinutes: 60,
          },
          lastMessage: '',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        });
      });

      const aliceDb = testEnv.authenticatedContext('alice', { email_verified: true }).firestore();
      const offNotice = buildDisappearingSystemNoticeText({
        actorName: 'Alice',
        prevEnabled: true,
        prevMinutes: 60,
        nextEnabled: false,
        nextMinutes: null,
      });

      const batch = aliceDb.batch();
      batch.update(aliceDb.doc(`conversations/${batchConvId}`), {
        retentionMode: 'saved',
        retentionMinutes: null,
        'retentionPolicy.global': 0,
        temporarySession: null,
        lastMessage: offNotice.timelineText,
        updatedAt: new Date().toISOString(),
      });
      batch.set(aliceDb.doc(`conversations/${batchConvId}/messages/sys_atomic_off`), {
        id: 'sys_atomic_off',
        conversationId: batchConvId,
        senderId: 'alice',
        senderName: 'Alice',
        content: offNotice.timelineText,
        messageType: 'system',
        systemEvent: {
          kind: 'disappearing_messages',
          enabled: false,
          minutes: null,
          actorUid: 'alice',
          actorName: 'Alice',
        },
        timestamp: 250,
        expiresAt: null,
        status: 'sent',
      });

      await assertSucceeds(batch.commit());
    });
  }
);
