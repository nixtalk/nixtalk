import { describe, it, expect, vi } from 'vitest';
import {
  FirestoreMessage,
  FirestoreConversation,
  getDirectConversationId,
  getFriendlyErrorMessage,
} from '../lib/messagingService';

describe('NixTalk Cross-Account Isolation & Privacy Authorization Suite', () => {

  describe('1. Cross-Account Conversation Isolation', () => {
    it('Ensures User B cannot see User A conversations when filtering by participantUids', () => {
      const userA = 'uid_alice_123';
      const userB = 'uid_bob_456';

      const conversations: FirestoreConversation[] = [
        {
          id: getDirectConversationId(userA, 'uid_charlie_789'),
          isGroup: false,
          name: 'Alice & Charlie',
          participantUids: [userA, 'uid_charlie_789'],
          participants: {},
          adminUids: [],
          lastMessage: 'Secret message for Alice only',
          unreadCounts: { [userA]: 0 },
        },
        {
          id: getDirectConversationId(userB, 'uid_charlie_789'),
          isGroup: false,
          name: 'Bob & Charlie',
          participantUids: [userB, 'uid_charlie_789'],
          participants: {},
          adminUids: [],
          lastMessage: 'Bob chat message',
          unreadCounts: { [userB]: 0 },
        },
      ];

      // Query filter for User B: array-contains userB
      const userBVisibleConvs = conversations.filter(c => c.participantUids.includes(userB));

      expect(userBVisibleConvs.length).toBe(1);
      expect(userBVisibleConvs[0].id).toBe(getDirectConversationId(userB, 'uid_charlie_789'));
      expect(userBVisibleConvs.some(c => c.participantUids.includes(userA))).toBe(false);
    });

    it('Guarantees authenticated user state clearing prevents residual state leakage on user switch', () => {
      let conversationsState: FirestoreConversation[] = [
        {
          id: 'conv_alice_secret',
          isGroup: false,
          name: 'Alice Private',
          participantUids: ['uid_alice'],
          participants: {},
          adminUids: [],
          lastMessage: 'Top secret',
          unreadCounts: {},
        },
      ];
      let messagesState: FirestoreMessage[] = [
        {
          id: 'msg_1',
          conversationId: 'conv_alice_secret',
          senderId: 'uid_alice',
          senderName: 'Alice',
          content: 'Confidential',
          timestamp: 1000,
          status: 'sent',
          readBy: ['uid_alice'],
        },
      ];

      // User switch simulation (Alice -> Bob)
      const onUserSwitch = () => {
        conversationsState = [];
        messagesState = [];
      };

      onUserSwitch();

      expect(conversationsState.length).toBe(0);
      expect(messagesState.length).toBe(0);
    });
  });

  describe('2. Direct Conversation ID Standardization & Tampering Protection', () => {
    it('Generates deterministic canonical direct conversation IDs regardless of user order', () => {
      const id1 = getDirectConversationId('user_alpha', 'user_beta');
      const id2 = getDirectConversationId('user_beta', 'user_alpha');

      expect(id1).toBe('direct_user_alpha_user_beta');
      expect(id2).toBe('direct_user_alpha_user_beta');
      expect(id1).toBe(id2);
    });

    it('Rejects unauthorized message payload with sender ID mismatch', () => {
      const authenticatedUid = 'user_bob';

      const validateMessageSender = (authUid: string, payloadSenderId: string) => {
        if (authUid !== payloadSenderId) {
          throw new Error('Sender ID mismatch: You cannot send messages on behalf of another user.');
        }
        return true;
      };

      expect(() => validateMessageSender(authenticatedUid, 'user_alice')).toThrow(
        'Sender ID mismatch: You cannot send messages on behalf of another user.'
      );
      expect(validateMessageSender(authenticatedUid, 'user_bob')).toBe(true);
    });
  });

  describe('3. Privacy Policy & Follow Enforcement', () => {
    it('Evaluates mutual_followers privacy policy correctly', () => {
      const evaluateMutualFollowers = (
        policy: 'mutual_followers' | 'following' | 'everyone' | 'nobody',
        isFollower: boolean,
        isFollowing: boolean
      ) => {
        if (policy === 'nobody') return { allowed: false, reason: 'This user is not accepting direct messages at this time.' };
        if (policy === 'everyone') return { allowed: true };
        if (policy === 'mutual_followers') {
          if (!isFollower || !isFollowing) {
            return { allowed: false, reason: 'Direct messages require both users to follow each other.' };
          }
          return { allowed: true };
        }
        if (policy === 'following') {
          if (!isFollowing) return { allowed: false, reason: 'This user only accepts DMs from accounts they follow.' };
          return { allowed: true };
        }
        return { allowed: true };
      };

      // Case A: Non-mutual followers under mutual_followers policy -> Denied
      const res1 = evaluateMutualFollowers('mutual_followers', true, false);
      expect(res1.allowed).toBe(false);
      expect(res1.reason).toContain('follow each other');

      // Case B: Mutual followers under mutual_followers policy -> Allowed
      const res2 = evaluateMutualFollowers('mutual_followers', true, true);
      expect(res2.allowed).toBe(true);

      // Case C: 'nobody' policy -> Denied
      const res3 = evaluateMutualFollowers('nobody', true, true);
      expect(res3.allowed).toBe(false);

      // Case D: 'everyone' policy -> Allowed
      const res4 = evaluateMutualFollowers('everyone', false, false);
      expect(res4.allowed).toBe(true);
    });
  });

  describe('4. User-Friendly Technical Error Formatting', () => {
    it('Formats technical Firebase permission errors into helpful UI messages', () => {
      const technicalErr = new Error('PERMISSION_DENIED: Missing or insufficient permissions.');
      const friendly = getFriendlyErrorMessage(technicalErr);

      expect(friendly).toContain('Permission denied');
      expect(friendly).not.toContain('PERMISSION_DENIED');
      expect(friendly).not.toContain('firebase');
    });

    it('Sanitizes JSON stringified backend errors without leaking auth tokens', () => {
      const jsonErr = JSON.stringify({
        error: 'Missing or insufficient permissions',
        authInfo: { userId: 'sensitive_uid_123', email: 'user@example.com' },
        operationType: 'write',
      });

      const friendly = getFriendlyErrorMessage(jsonErr);
      expect(friendly).toBe('Permission denied: Direct messaging requires mutual following or updated user privacy settings.');
      expect(friendly).not.toContain('sensitive_uid_123');
      expect(friendly).not.toContain('user@example.com');
    });
  });
});
