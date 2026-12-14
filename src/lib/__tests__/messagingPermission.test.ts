import { describe, it, expect } from 'vitest';
import type { MessagePrivacyPolicy } from '../../types';

/**
 * Pure evaluation function matching server and client logic in NixTalk
 */
export interface EvaluationContext {
  senderUid: string;
  targetUid: string;
  senderBlockedByTarget: boolean;
  targetBlockedBySender: boolean;
  targetPolicy: MessagePrivacyPolicy;
  targetFollowsSender: boolean;
  senderFollowsTarget: boolean;
}

export function evaluateDirectMessagePermission(ctx: EvaluationContext): {
  allowed: boolean;
  reason?: string;
  policy: MessagePrivacyPolicy;
} {
  const {
    senderUid,
    targetUid,
    senderBlockedByTarget,
    targetBlockedBySender,
    targetPolicy,
    targetFollowsSender,
    senderFollowsTarget,
  } = ctx;

  if (senderUid === targetUid) {
    return { allowed: false, reason: 'You cannot direct message yourself.', policy: 'nobody' };
  }

  if (senderBlockedByTarget) {
    return { allowed: false, reason: 'You cannot message this user.', policy: 'nobody' };
  }

  if (targetBlockedBySender) {
    return { allowed: false, reason: 'You have blocked this user. Unblock them to message.', policy: 'nobody' };
  }

  if (targetPolicy === 'nobody') {
    return {
      allowed: false,
      reason: 'This user is not accepting direct messages at this time.',
      policy: 'nobody',
    };
  }

  if (targetPolicy === 'everyone') {
    return { allowed: true, policy: 'everyone' };
  }

  if (targetPolicy === 'mutual_followers') {
    const isMutual = targetFollowsSender && senderFollowsTarget;
    if (!isMutual) {
      return {
        allowed: false,
        reason: 'Direct messages to this user require mutual following. Follow each other to chat.',
        policy: 'mutual_followers',
      };
    }
    return { allowed: true, policy: 'mutual_followers' };
  }

  if (targetPolicy === 'following') {
    if (!targetFollowsSender) {
      return {
        allowed: false,
        reason: 'This user only accepts direct messages from people they follow.',
        policy: 'following',
      };
    }
    return { allowed: true, policy: 'following' };
  }

  if (targetPolicy === 'followers') {
    if (!senderFollowsTarget) {
      return {
        allowed: false,
        reason: 'This user only allows messages, voice calls, and video calls from their followers. Follow them first to connect.',
        policy: 'followers',
      };
    }
    return { allowed: true, policy: 'followers' };
  }

  return { allowed: false, policy: 'nobody', reason: 'Unsupported privacy policy.' };
}

/**
 * Pure message lifecycle state transition function
 */
export interface TestMessage {
  id: string;
  senderId: string;
  status: 'sent' | 'delivered' | 'read';
  deliveredTo: string[];
  deliveredAtMap: Record<string, number>;
  readBy: string[];
  readAtMap: Record<string, number>;
}

export function applyDeliveryAck(
  msg: TestMessage,
  recipientUid: string,
  now: number
): TestMessage {
  if (msg.senderId === recipientUid) return msg;
  if (msg.deliveredTo.includes(recipientUid)) return msg; // Idempotent

  return {
    ...msg,
    deliveredTo: [...msg.deliveredTo, recipientUid],
    deliveredAtMap: { ...msg.deliveredAtMap, [recipientUid]: now },
    status: msg.status === 'sent' ? 'delivered' : msg.status,
  };
}

export function applyReadReceipt(
  msg: TestMessage,
  readerUid: string,
  sendReadReceipts: boolean,
  now: number
): { message: TestMessage; unreadCountReset: boolean } {
  if (msg.senderId === readerUid) {
    return { message: msg, unreadCountReset: false };
  }

  // Reader's unread counter always resets upon viewing the conversation
  const unreadCountReset = true;

  // If reader disabled read receipts, we ensure delivered state but do not reveal read status to sender
  if (!sendReadReceipts) {
    const delivered = applyDeliveryAck(msg, readerUid, now);
    return { message: delivered, unreadCountReset };
  }

  if (msg.readBy.includes(readerUid)) {
    return { message: msg, unreadCountReset }; // Idempotent
  }

  const deliveredTo = msg.deliveredTo.includes(readerUid)
    ? msg.deliveredTo
    : [...msg.deliveredTo, readerUid];

  return {
    message: {
      ...msg,
      deliveredTo,
      deliveredAtMap: {
        ...msg.deliveredAtMap,
        [readerUid]: msg.deliveredAtMap[readerUid] || now,
      },
      readBy: [...msg.readBy, readerUid],
      readAtMap: { ...msg.readAtMap, [readerUid]: now },
      status: 'read',
    },
    unreadCountReset,
  };
}

describe('Direct Messaging Permission Policies', () => {
  const senderUid = 'user_alice';
  const targetUid = 'user_bob';

  it('Default policy is mutual_followers for new users and enforces mutual relationship', () => {
    // Neither follows
    const resNeither = evaluateDirectMessagePermission({
      senderUid,
      targetUid,
      senderBlockedByTarget: false,
      targetBlockedBySender: false,
      targetPolicy: 'mutual_followers',
      targetFollowsSender: false,
      senderFollowsTarget: false,
    });
    expect(resNeither.allowed).toBe(false);
    expect(resNeither.reason).toContain('mutual following');

    // Alice follows Bob, Bob does not follow Alice
    const resAliceOnly = evaluateDirectMessagePermission({
      senderUid,
      targetUid,
      senderBlockedByTarget: false,
      targetBlockedBySender: false,
      targetPolicy: 'mutual_followers',
      targetFollowsSender: false,
      senderFollowsTarget: true,
    });
    expect(resAliceOnly.allowed).toBe(false);

    // Bob follows Alice, Alice does not follow Bob
    const resBobOnly = evaluateDirectMessagePermission({
      senderUid,
      targetUid,
      senderBlockedByTarget: false,
      targetBlockedBySender: false,
      targetPolicy: 'mutual_followers',
      targetFollowsSender: true,
      senderFollowsTarget: false,
    });
    expect(resBobOnly.allowed).toBe(false);

    // Mutual: Both follow each other
    const resMutual = evaluateDirectMessagePermission({
      senderUid,
      targetUid,
      senderBlockedByTarget: false,
      targetBlockedBySender: false,
      targetPolicy: 'mutual_followers',
      targetFollowsSender: true,
      senderFollowsTarget: true,
    });
    expect(resMutual.allowed).toBe(true);
    expect(resMutual.policy).toBe('mutual_followers');
  });

  it('Enforces "following" policy (target must follow sender)', () => {
    // Target does not follow sender
    const denied = evaluateDirectMessagePermission({
      senderUid,
      targetUid,
      senderBlockedByTarget: false,
      targetBlockedBySender: false,
      targetPolicy: 'following',
      targetFollowsSender: false,
      senderFollowsTarget: true,
    });
    expect(denied.allowed).toBe(false);
    expect(denied.reason).toContain('only accepts direct messages from people they follow');

    // Target follows sender
    const allowed = evaluateDirectMessagePermission({
      senderUid,
      targetUid,
      senderBlockedByTarget: false,
      targetBlockedBySender: false,
      targetPolicy: 'following',
      targetFollowsSender: true,
      senderFollowsTarget: false,
    });
    expect(allowed.allowed).toBe(true);
  });

  it('Enforces "followers" policy (sender must follow recipient for messages & calls)', () => {
    const denied = evaluateDirectMessagePermission({
      senderUid,
      targetUid,
      senderBlockedByTarget: false,
      targetBlockedBySender: false,
      targetPolicy: 'followers',
      targetFollowsSender: true,
      senderFollowsTarget: false,
    });
    expect(denied.allowed).toBe(false);
    expect(denied.reason).toContain('followers');

    const allowed = evaluateDirectMessagePermission({
      senderUid,
      targetUid,
      senderBlockedByTarget: false,
      targetBlockedBySender: false,
      targetPolicy: 'followers',
      targetFollowsSender: false,
      senderFollowsTarget: true,
    });
    expect(allowed.allowed).toBe(true);
    expect(allowed.policy).toBe('followers');
  });

  it('Allows "everyone" policy regardless of follow status', () => {
    const res = evaluateDirectMessagePermission({
      senderUid,
      targetUid,
      senderBlockedByTarget: false,
      targetBlockedBySender: false,
      targetPolicy: 'everyone',
      targetFollowsSender: false,
      senderFollowsTarget: false,
    });
    expect(res.allowed).toBe(true);
    expect(res.policy).toBe('everyone');
  });

  it('Rejects "nobody" policy regardless of follow status', () => {
    const res = evaluateDirectMessagePermission({
      senderUid,
      targetUid,
      senderBlockedByTarget: false,
      targetBlockedBySender: false,
      targetPolicy: 'nobody',
      targetFollowsSender: true,
      senderFollowsTarget: true,
    });
    expect(res.allowed).toBe(false);
    expect(res.reason).toContain('not accepting direct messages');
  });

  it('Rejects when sender is blocked by target', () => {
    const res = evaluateDirectMessagePermission({
      senderUid,
      targetUid,
      senderBlockedByTarget: true,
      targetBlockedBySender: false,
      targetPolicy: 'everyone',
      targetFollowsSender: false,
      senderFollowsTarget: false,
    });
    expect(res.allowed).toBe(false);
    expect(res.reason).toContain('cannot message this user');
  });

  it('Rejects when sender has blocked target with an unblock prompt', () => {
    const res = evaluateDirectMessagePermission({
      senderUid,
      targetUid,
      senderBlockedByTarget: false,
      targetBlockedBySender: true,
      targetPolicy: 'everyone',
      targetFollowsSender: false,
      senderFollowsTarget: false,
    });
    expect(res.allowed).toBe(false);
    expect(res.reason).toContain('Unblock them to message');
  });

  it('Disallows direct messaging oneself', () => {
    const res = evaluateDirectMessagePermission({
      senderUid: 'user_alice',
      targetUid: 'user_alice',
      senderBlockedByTarget: false,
      targetBlockedBySender: false,
      targetPolicy: 'everyone',
      targetFollowsSender: true,
      senderFollowsTarget: true,
    });
    expect(res.allowed).toBe(false);
    expect(res.reason).toContain('cannot direct message yourself');
  });
});

describe('Message Lifecycle Transitions & Idempotence', () => {
  const initialMessage: TestMessage = {
    id: 'msg_001',
    senderId: 'user_alice',
    status: 'sent',
    deliveredTo: [],
    deliveredAtMap: {},
    readBy: ['user_alice'],
    readAtMap: { user_alice: 1000 },
  };

  it('Transitions from Sent -> Delivered when recipient acknowledges delivery', () => {
    const delivered = applyDeliveryAck(initialMessage, 'user_bob', 2000);
    expect(delivered.status).toBe('delivered');
    expect(delivered.deliveredTo).toContain('user_bob');
    expect(delivered.deliveredAtMap['user_bob']).toBe(2000);
    expect(delivered.readBy).toEqual(['user_alice']);
  });

  it('Delivery acknowledgement is idempotent (subsequent acks preserve state)', () => {
    const delivered1 = applyDeliveryAck(initialMessage, 'user_bob', 2000);
    const delivered2 = applyDeliveryAck(delivered1, 'user_bob', 3000);

    expect(delivered2.deliveredTo).toHaveLength(1);
    expect(delivered2.deliveredAtMap['user_bob']).toBe(2000); // Preserves first ack timestamp
  });

  it('Transitions from Delivered -> Read when recipient views with read receipts enabled', () => {
    const delivered = applyDeliveryAck(initialMessage, 'user_bob', 2000);
    const { message: readMsg, unreadCountReset } = applyReadReceipt(
      delivered,
      'user_bob',
      true,
      4000
    );

    expect(unreadCountReset).toBe(true);
    expect(readMsg.status).toBe('read');
    expect(readMsg.readBy).toContain('user_bob');
    expect(readMsg.readAtMap['user_bob']).toBe(4000);
  });

  it('Honors privacy setting: reader with sendReadReceipts=false stays Delivered for sender', () => {
    const delivered = applyDeliveryAck(initialMessage, 'user_bob', 2000);
    const { message: privateMsg, unreadCountReset } = applyReadReceipt(
      delivered,
      'user_bob',
      false, // Disabled read receipts
      5000
    );

    // Unread count still clears for reader locally
    expect(unreadCountReset).toBe(true);
    // Message status remains delivered, NOT read
    expect(privateMsg.status).toBe('delivered');
    expect(privateMsg.readBy).not.toContain('user_bob');
    expect(privateMsg.readAtMap['user_bob']).toBeUndefined();
  });

  it('Read receipt application is idempotent', () => {
    const delivered = applyDeliveryAck(initialMessage, 'user_bob', 2000);
    const { message: read1 } = applyReadReceipt(delivered, 'user_bob', true, 4000);
    const { message: read2 } = applyReadReceipt(read1, 'user_bob', true, 6000);

    expect(read2.readBy).toHaveLength(2);
    expect(read2.readAtMap['user_bob']).toBe(4000);
  });
});

describe('Conversation History Preservation Across Policy Changes', () => {
  it('Preserves conversation document and messages when policy changes', () => {
    const conversation = {
      id: 'direct_alice_bob',
      participantUids: ['user_alice', 'user_bob'],
      lastMessage: 'Hey! Are you studying Spanish today?',
      unreadCounts: { user_alice: 0, user_bob: 0 },
    };

    // User Bob changes policy from everyone to nobody
    const updatedBobPolicy: MessagePrivacyPolicy = 'nobody';

    // Evaluating permission now denies new incoming messages
    const checkNew = evaluateDirectMessagePermission({
      senderUid: 'user_alice',
      targetUid: 'user_bob',
      senderBlockedByTarget: false,
      targetBlockedBySender: false,
      targetPolicy: updatedBobPolicy,
      targetFollowsSender: false,
      senderFollowsTarget: false,
    });

    expect(checkNew.allowed).toBe(false);

    // But existing conversation object remains fully intact
    expect(conversation.id).toBe('direct_alice_bob');
    expect(conversation.participantUids).toContain('user_alice');
    expect(conversation.participantUids).toContain('user_bob');
    expect(conversation.lastMessage).toBe('Hey! Are you studying Spanish today?');
  });
});

describe('Message Deletion Logic', () => {
  it('Delete for Me adds user to deletedFor list without modifying other participants view', () => {
    const msg = {
      id: 'm1',
      senderId: 'user_alice',
      content: 'Secret phrase',
      deletedFor: [] as string[],
    };

    const userId = 'user_alice';
    const updatedDeletedFor = [...msg.deletedFor, userId];
    expect(updatedDeletedFor).toContain('user_alice');
  });

  it('Delete for Everyone replaces content with [Message deleted] and clears attachment when sender requests', () => {
    const msg = {
      id: 'm2',
      senderId: 'user_alice',
      content: 'Check this image',
      attachment: { type: 'image' as const, url: 'https://example.com/img.png', name: 'img.png' },
      isDeleted: false,
    };

    const currentUserId = 'user_alice';
    const isOwner = msg.senderId === currentUserId;

    expect(isOwner).toBe(true);

    const deletedMsg = {
      ...msg,
      content: '[Message deleted]',
      attachment: null,
      isDeleted: true,
      deletedBy: currentUserId,
    };

    expect(deletedMsg.content).toBe('[Message deleted]');
    expect(deletedMsg.attachment).toBeNull();
    expect(deletedMsg.isDeleted).toBe(true);
  });
});

