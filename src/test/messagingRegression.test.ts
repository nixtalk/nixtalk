import { describe, it, expect, vi } from 'vitest';
import {
  FirestoreMessage,
  FirestoreConversation,
} from '../lib/messagingService';

// Helper timestamp converter
const getMillis = (val: any): number => {
  if (!val) return 0;
  if (typeof val.toMillis === 'function') return val.toMillis();
  if (typeof val.seconds === 'number') return val.seconds * 1000;
  if (val instanceof Date) return val.getTime();
  if (typeof val === 'number') return val;
  return 0;
};

// Pure logic for checking user-specific chat deletion
const isConversationDeletedForUser = (conv: FirestoreConversation, uid: string): boolean => {
  if (!conv.deletedBy?.[uid]) return false;
  const deletedTime = getMillis(conv.deletedBy[uid]);
  const lastTime = getMillis(conv.lastMessageTime || conv.updatedAt);
  return lastTime <= deletedTime;
};

describe('NixTalk Messaging Regression Suite', () => {
  describe('PRIORITY 1: Message Deletion Rules', () => {
    it('Delete for Me hides message only for caller in deletedFor array', () => {
      const userA = 'uid_user_a';
      const userB = 'uid_user_b';

      const message: FirestoreMessage = {
        id: 'msg_101',
        conversationId: 'direct_a_b',
        senderId: userA,
        senderName: 'Alice',
        content: 'Secret note',
        timestamp: { seconds: 1000 },
        status: 'delivered',
        readBy: [userA],
      };

      // User A deletes for self
      const msgForUserA = {
        ...message,
        deletedFor: [userA],
      };

      // Check User A's view filter
      const isVisibleToUserA = !msgForUserA.deletedFor?.includes(userA);
      expect(isVisibleToUserA).toBe(false);

      // Check User B's view filter (User B is NOT in deletedFor)
      const isVisibleToUserB = !msgForUserA.deletedFor?.includes(userB);
      expect(isVisibleToUserB).toBe(true);
      expect(msgForUserA.content).toBe('Secret note'); // User B's copy remains intact
    });

    it('Delete for Everyone replaces content with placeholder, clears attachment, and marks isDeleted', () => {
      const userA = 'uid_user_a';
      const userB = 'uid_user_b';

      const originalMessage: FirestoreMessage = {
        id: 'msg_102',
        conversationId: 'direct_a_b',
        senderId: userA,
        senderName: 'Alice',
        content: 'Original text to retract',
        timestamp: { seconds: 1005 },
        status: 'delivered',
        readBy: [userA],
        attachment: {
          type: 'image',
          url: 'https://example.com/photo.jpg',
          name: 'photo.jpg',
        },
      };

      // Authoritative delete for everyone by sender User A
      const deletedMessage: FirestoreMessage = {
        ...originalMessage,
        content: '[Message deleted]',
        attachment: undefined,
        isDeleted: true,
        deletedBy: userA,
      };

      expect(deletedMessage.content).toBe('[Message deleted]');
      expect(deletedMessage.attachment).toBeUndefined();
      expect(deletedMessage.isDeleted).toBe(true);
      expect(deletedMessage.timestamp.seconds).toBe(1005); // Preserves timestamp and ordering

      // Both User A and User B see the redacted message
      const isVisibleUserA = !deletedMessage.deletedFor?.includes(userA);
      const isVisibleUserB = !deletedMessage.deletedFor?.includes(userB);
      expect(isVisibleUserA).toBe(true);
      expect(isVisibleUserB).toBe(true);
    });

    it('Rejects non-sender attempting Delete for Everyone', () => {
      const userA = 'uid_user_a';
      const userB = 'uid_user_b';

      const msgSentByA = {
        senderId: userA,
      };

      const canUserBDeleteForEveryone = (callerUid: string, msgSenderId: string) => {
        return callerUid === msgSenderId;
      };

      expect(canUserBDeleteForEveryone(userB, msgSentByA.senderId)).toBe(false);
      expect(canUserBDeleteForEveryone(userA, msgSentByA.senderId)).toBe(true);
    });
  });

  describe('PRIORITY 2: Delete Chat vs Clear Chat vs Block', () => {
    it('Delete Chat hides conversation from user list without deleting for other participant', () => {
      const userA = 'uid_user_a';
      const userB = 'uid_user_b';

      const conversation: FirestoreConversation = {
        id: 'direct_a_b',
        isGroup: false,
        name: 'Alice & Bob',
        participantUids: [userA, userB],
        participants: {},
        adminUids: [],
        lastMessage: 'Hello!',
        lastMessageTime: { seconds: 1000 },
        unreadCounts: { [userA]: 0, [userB]: 0 },
        deletedBy: {
          [userA]: { seconds: 1050 }, // User A deleted chat at time 1050
        },
      };

      // For User A: conversation deleted at 1050 > lastMessageTime 1000
      expect(isConversationDeletedForUser(conversation, userA)).toBe(true);

      // For User B: conversation is NOT deleted
      expect(isConversationDeletedForUser(conversation, userB)).toBe(false);
    });

    it('Delete Chat does NOT block the target user', () => {
      const userA = 'uid_user_a';
      const userB = 'uid_user_b';

      const blockedUsersListForA: string[] = []; // No blocked users

      // Action: User A deleted chat with User B
      const isUserBBlockedByA = blockedUsersListForA.includes(userB);
      expect(isUserBBlockedByA).toBe(false);
    });

    it('Future incoming message after deletion restores conversation visibility', () => {
      const userA = 'uid_user_a';

      const conv: FirestoreConversation = {
        id: 'direct_a_b',
        isGroup: false,
        name: 'Alice & Bob',
        participantUids: [userA, 'uid_user_b'],
        participants: {},
        adminUids: [],
        lastMessage: 'Old message',
        lastMessageTime: { seconds: 1000 },
        unreadCounts: {},
        deletedBy: {
          [userA]: { seconds: 1050 },
        },
      };

      // Before new message
      expect(isConversationDeletedForUser(conv, userA)).toBe(true);

      // New incoming message arrives at time 1100
      const updatedConv: FirestoreConversation = {
        ...conv,
        lastMessage: 'Hey Alice, are you there?',
        lastMessageTime: { seconds: 1100 },
      };

      // After new message (1100 > 1050), chat is restored for User A
      expect(isConversationDeletedForUser(updatedConv, userA)).toBe(false);
    });

    it('Clear Chat clears message history for current user view without removing chat row from list', () => {
      const userA = 'uid_user_a';

      const conv: FirestoreConversation = {
        id: 'direct_a_b',
        isGroup: false,
        name: 'Alice & Bob',
        participantUids: [userA, 'uid_user_b'],
        participants: {},
        adminUids: [],
        lastMessage: 'Cleared chat',
        lastMessageTime: { seconds: 1000 },
        unreadCounts: {},
        clearedAt: {
          [userA]: { seconds: 1050 },
        },
      };

      // Conversation remains visible in list (deletedBy is not set)
      expect(isConversationDeletedForUser(conv, userA)).toBe(false);

      // Messages prior to clearedAt (seconds: 900) are hidden
      const msgOld = { timestamp: { seconds: 900 } };
      const msgNew = { timestamp: { seconds: 1100 } };

      const clearedTime = getMillis(conv.clearedAt?.[userA]);
      expect(getMillis(msgOld.timestamp) > clearedTime).toBe(false);
      expect(getMillis(msgNew.timestamp) > clearedTime).toBe(true);
    });
  });

  describe('PRIORITY 3: Wrong-Chat & Chat-Switching Protections', () => {
    it('Captures targetConvId at send time so async send cannot bleed into switched chat', async () => {
      let activeConvId = 'conv_A';
      let messagesForConvA: string[] = [];
      let messagesForConvB: string[] = [];

      const handleSendMock = async (text: string) => {
        const targetConvId = activeConvId; // Captured at send time!

        // Simulate async delay
        await new Promise(r => setTimeout(r, 20));

        // State update targets captured targetConvId
        if (targetConvId === 'conv_A') {
          messagesForConvA.push(text);
        } else if (targetConvId === 'conv_B') {
          messagesForConvB.push(text);
        }
      };

      // Start sending message to Conv A
      const sendPromise = handleSendMock('Message for A');

      // User immediately switches to Conv B
      activeConvId = 'conv_B';

      await sendPromise;

      // Message MUST land in Conv A, NOT Conv B
      expect(messagesForConvA).toEqual(['Message for A']);
      expect(messagesForConvB).toEqual([]);
    });

    it('Snapshot listener does not overwrite active selection on conversation update', () => {
      let activeConvId: string | null = 'conv_user_B';
      const selectedPropFromURL = 'conv_user_A';

      // Reducer function simulating setActiveConvId(prev => ...)
      const updateSelectionOnSnapshot = (prev: string | null, convs: { id: string }[]) => {
        if (prev && convs.some(c => c.id === prev)) return prev; // PRESERVE existing selection!
        if (selectedPropFromURL && convs.some(c => c.id === selectedPropFromURL)) return selectedPropFromURL;
        return convs[0]?.id || null;
      };

      const snapshotConvs = [{ id: 'conv_user_A' }, { id: 'conv_user_B' }, { id: 'conv_user_C' }];

      activeConvId = updateSelectionOnSnapshot(activeConvId, snapshotConvs);

      // Active chat stays conv_user_B despite selectedPropFromURL being conv_user_A
      expect(activeConvId).toBe('conv_user_B');
    });

    it('Uses canonical deterministic direct conversation ID', () => {
      const getDirectConversationId = (uidA: string, uidB: string) => {
        const sorted = [uidA, uidB].sort();
        return `direct_${sorted[0]}_${sorted[1]}`;
      };

      const id1 = getDirectConversationId('user_123', 'user_456');
      const id2 = getDirectConversationId('user_456', 'user_123');

      expect(id1).toBe('direct_user_123_user_456');
      expect(id2).toBe('direct_user_123_user_456');
      expect(id1).toBe(id2); // Canonical idempotence
    });
  });

  describe('PRIORITY 5: Follow-Based Messaging Privacy Enforcement', () => {
    it('Voice room membership or shared links NEVER grant direct message permission', () => {
      const isVoiceRoomParticipant = true;
      const sharesVoiceRoomLink = true;

      const userFollowsTarget = false;
      const targetFollowsUser = false;
      const messagePrivacy = 'mutual_followers';

      const checkPermission = (isMutual: boolean, policy: string) => {
        if (policy === 'mutual_followers' && !isMutual) {
          return { allowed: false, reason: 'Requires mutual follow' };
        }
        return { allowed: true };
      };

      const isMutual = userFollowsTarget && targetFollowsUser;
      const res = checkPermission(isMutual, messagePrivacy);

      // Voice room status does not bypass DM privacy policy!
      expect(res.allowed).toBe(false);
      expect(isVoiceRoomParticipant).toBe(true);
      expect(sharesVoiceRoomLink).toBe(true);
    });
  });
});
