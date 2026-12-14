import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  onSnapshot,
  query,
  runTransaction,
  serverTimestamp,
  setDoc,
  Unsubscribe,
  updateDoc,
  where,
} from 'firebase/firestore';
import { auth, db, handleFirestoreError, OperationType } from './firebase';
import {
  createAppNotification,
  markNotificationAsRead,
  triggerPushNotification,
} from './notificationService';
import {
  ConversationInvitation,
  ConversationPermission,
  UserProfile,
} from '../types';

export const INVITATION_MAX_LENGTH = 300;
export const INVITATION_COOLDOWN_MS = 2 * 60 * 1000; // 2 minutes cooldown after decline or cancel
export const INVITATION_EXPIRY_MS = 14 * 24 * 60 * 60 * 1000; // 14 days
export const MAX_PENDING_SENT_INVITATIONS = 15;

export const DEFAULT_INVITATION_MESSAGE =
  "Hi! I'd love to start a private conversation with you on NixTalk to practice languages together.";

export const SUGGESTED_INVITATION_TEMPLATES: string[] = [
  "Hi! I'd love to practice languages with you in a private chat.",
  'Hello! Would you like to exchange language tips and voice messages?',
  "Hey! I noticed we're learning compatible languages — can we connect?",
];

export interface InvitationActorProfile {
  uid: string;
  displayName: string;
  photoURL?: string;
  email?: string;
  nativeLanguage?: string;
}

export interface PairRelationshipState {
  pairId: string;
  activePermission: ConversationPermission | null;
  revokedPermission: ConversationPermission | null;
  pendingSentInvitation: ConversationInvitation | null;
  pendingReceivedInvitation: ConversationInvitation | null;
  cooldownUntilMs: number | null;
}

export function sortPairUids(uidA: string, uidB: string): [string, string] {
  return [uidA, uidB].sort() as [string, string];
}

export function getPairId(uidA: string, uidB: string): string {
  const [a, b] = sortPairUids(uidA, uidB);
  return `${a}_${b}`;
}

export function validateInvitationMessage(raw?: string | null): {
  valid: boolean;
  sanitized: string;
  error?: string;
} {
  const trimmed = (raw ?? '').trim().replace(/\s+/g, ' ');
  if (!trimmed) {
    return { valid: true, sanitized: DEFAULT_INVITATION_MESSAGE };
  }
  if (trimmed.length > INVITATION_MAX_LENGTH) {
    return {
      valid: false,
      sanitized: trimmed.slice(0, INVITATION_MAX_LENGTH),
      error: `Invitation message cannot exceed ${INVITATION_MAX_LENGTH} characters.`,
    };
  }
  return { valid: true, sanitized: trimmed };
}

export function toTimestampMs(val: any): number {
  if (!val) return 0;
  if (typeof val === 'number') return val;
  if (typeof val?.toMillis === 'function') return val.toMillis();
  if (typeof val?.seconds === 'number') return val.seconds * 1000;
  if (val instanceof Date) return val.getTime();
  return 0;
}

export function isInvitationExpired(
  inv: Pick<ConversationInvitation, 'status' | 'expiresAt'>,
  nowMs: number = Date.now()
): boolean {
  if (inv.status === 'expired') return true;
  if (inv.status !== 'pending') return false;
  return typeof inv.expiresAt === 'number' && inv.expiresAt > 0 && inv.expiresAt <= nowMs;
}

/**
 * Fetches current pair permission and pending / recent invitations cleanly using participant-scoped queries.
 */
export async function getPairRelationshipState(
  currentUid: string,
  targetUid: string
): Promise<PairRelationshipState> {
  const pairId = getPairId(currentUid, targetUid);
  const empty: PairRelationshipState = {
    pairId,
    activePermission: null,
    revokedPermission: null,
    pendingSentInvitation: null,
    pendingReceivedInvitation: null,
    cooldownUntilMs: null,
  };

  if (!currentUid || !targetUid || currentUid === targetUid) return empty;

  try {
    const [permSnap, invSnap] = await Promise.all([
      getDoc(doc(db, 'conversationPermissions', pairId)).catch(() => null),
      getDocs(
        query(
          collection(db, 'conversationInvitations'),
          where('participantUids', 'array-contains', currentUid),
          limit(50)
        )
      ).catch(() => null),
    ]);

    if (permSnap && 'exists' in permSnap && permSnap.exists()) {
      const p = { id: permSnap.id, ...(permSnap.data() as any) } as ConversationPermission;
      if (p.status === 'active') {
        empty.activePermission = p;
      } else if (p.status === 'revoked') {
        empty.revokedPermission = p;
      }
    }

    if (invSnap && 'docs' in invSnap && !empty.activePermission) {
      const nowMs = Date.now();
      const pairInvites = invSnap.docs
        .map(d => ({ id: d.id, ...(d.data() as any) }) as ConversationInvitation)
        .filter(inv => inv.pairId === pairId);

      for (const inv of pairInvites) {
        if (inv.status === 'pending' && !isInvitationExpired(inv, nowMs)) {
          if (inv.senderId === currentUid) {
            empty.pendingSentInvitation = inv;
          } else if (inv.recipientId === currentUid) {
            empty.pendingReceivedInvitation = inv;
          }
        } else if (
          (inv.status === 'declined' || inv.status === 'cancelled') &&
          inv.senderId === currentUid
        ) {
          const respondedMs = toTimestampMs(inv.respondedAt) || toTimestampMs(inv.updatedAt);
          if (respondedMs > 0 && nowMs - respondedMs < INVITATION_COOLDOWN_MS) {
            const candidateUntil = respondedMs + INVITATION_COOLDOWN_MS;
            if (!empty.cooldownUntilMs || candidateUntil > empty.cooldownUntilMs) {
              empty.cooldownUntilMs = candidateUntil;
            }
          }
        }
      }
    }

    return empty;
  } catch (err) {
    console.warn('[InvitationService]: Relationship state read notice:', err);
    return empty;
  }
}

/**
 * Real-time listener over both `conversationPermissions/{pairId}` and `conversationInvitations`
 * so pending/accepted/revoked UI never falls out of sync after accept, decline, cancel, or revoke.
 */
export function subscribePairRelationshipState(
  currentUid: string,
  targetUid: string,
  onUpdate: (state: PairRelationshipState) => void,
  onError?: (err: unknown) => void
): Unsubscribe {
  const pairId = currentUid && targetUid ? getPairId(currentUid, targetUid) : '';
  const buildEmpty = (): PairRelationshipState => ({
    pairId,
    activePermission: null,
    revokedPermission: null,
    pendingSentInvitation: null,
    pendingReceivedInvitation: null,
    cooldownUntilMs: null,
  });

  if (!currentUid || !targetUid || currentUid === targetUid || currentUid === 'user_current') {
    onUpdate(buildEmpty());
    return () => {};
  }

  let latestPerm: ConversationPermission | null = null;
  let latestPairInvites: ConversationInvitation[] = [];

  const emit = () => {
    const state = buildEmpty();
    if (latestPerm?.status === 'active') {
      state.activePermission = latestPerm;
      // Active permission always supersedes any stale pending or cooldown state
      onUpdate(state);
      return;
    }
    if (latestPerm?.status === 'revoked') {
      state.revokedPermission = latestPerm;
    }
    const nowMs = Date.now();
    for (const inv of latestPairInvites) {
      if (inv.status === 'pending' && !isInvitationExpired(inv, nowMs)) {
        if (inv.senderId === currentUid) {
          state.pendingSentInvitation = inv;
        } else if (inv.recipientId === currentUid) {
          state.pendingReceivedInvitation = inv;
        }
      } else if (
        (inv.status === 'declined' || inv.status === 'cancelled') &&
        inv.senderId === currentUid
      ) {
        const respondedMs = toTimestampMs(inv.respondedAt) || toTimestampMs(inv.updatedAt);
        if (respondedMs > 0 && nowMs - respondedMs < INVITATION_COOLDOWN_MS) {
          const candidateUntil = respondedMs + INVITATION_COOLDOWN_MS;
          if (!state.cooldownUntilMs || candidateUntil > state.cooldownUntilMs) {
            state.cooldownUntilMs = candidateUntil;
          }
        }
      }
    }
    onUpdate(state);
  };

  const unsubPerm = onSnapshot(
    doc(db, 'conversationPermissions', pairId),
    snap => {
      latestPerm = snap.exists()
        ? ({ id: snap.id, ...(snap.data() as any) } as ConversationPermission)
        : null;
      emit();
    },
    err => {
      console.warn('[InvitationService]: Pair perm snapshot notice:', err);
      onError?.(err);
    }
  );

  const unsubInv = onSnapshot(
    query(
      collection(db, 'conversationInvitations'),
      where('participantUids', 'array-contains', currentUid),
      limit(50)
    ),
    snap => {
      latestPairInvites = snap.docs
        .map(d => ({ id: d.id, ...(d.data() as any) }) as ConversationInvitation)
        .filter(inv => inv.pairId === pairId);
      emit();
    },
    err => {
      console.warn('[InvitationService]: Pair invites snapshot notice:', err);
      onError?.(err);
    }
  );

  return () => {
    unsubPerm();
    unsubInv();
  };
}

/**
 * Sends a private conversation invitation request cleanly without altering recipient's global privacy policy.
 */
export async function sendConversationInvitation(
  sender: InvitationActorProfile | UserProfile,
  recipient: InvitationActorProfile | UserProfile,
  rawMessage?: string
): Promise<{
  invitation: ConversationInvitation;
  alreadyExists?: boolean;
  existingDirection?: 'sent' | 'received';
}> {
  const senderUid = auth.currentUser?.uid || sender.uid;
  const recipientUid = recipient.uid;

  if (!senderUid || !recipientUid) {
    throw new Error('Both sender and recipient accounts are required.');
  }
  if (senderUid === recipientUid) {
    throw new Error('You cannot send a conversation invitation to yourself.');
  }

  const msgValidation = validateInvitationMessage(rawMessage);
  if (!msgValidation.valid) {
    throw new Error(msgValidation.error || 'Invalid invitation message.');
  }

  // Verify no mutual blocks exist
  const [senderBlockedDoc, recipientBlockedDoc] = await Promise.all([
    getDoc(doc(db, 'users', recipientUid, 'blocks', senderUid)).catch(() => null),
    getDoc(doc(db, 'users', senderUid, 'blocks', recipientUid)).catch(() => null),
  ]);

  if (senderBlockedDoc && 'exists' in senderBlockedDoc && senderBlockedDoc.exists()) {
    throw new Error('You cannot send a conversation invitation to this user.');
  }
  if (recipientBlockedDoc && 'exists' in recipientBlockedDoc && recipientBlockedDoc.exists()) {
    throw new Error('You have blocked this user. Unblock them first to connect.');
  }

  const pairId = getPairId(senderUid, recipientUid);
  const sortedPair = sortPairUids(senderUid, recipientUid);

  // Check relationship & anti-spam guards
  const rel = await getPairRelationshipState(senderUid, recipientUid);
  if (rel.activePermission) {
    throw new Error('Private conversation permission is already active with this user.');
  }
  if (rel.pendingSentInvitation) {
    return {
      invitation: rel.pendingSentInvitation,
      alreadyExists: true,
      existingDirection: 'sent',
    };
  }
  if (rel.pendingReceivedInvitation) {
    return {
      invitation: rel.pendingReceivedInvitation,
      alreadyExists: true,
      existingDirection: 'received',
    };
  }
  if (rel.cooldownUntilMs && rel.cooldownUntilMs > Date.now()) {
    const secs = Math.ceil((rel.cooldownUntilMs - Date.now()) / 1000);
    throw new Error(`Please wait ${secs} seconds before sending another invitation to this user.`);
  }

  // Enforce active pending sent cap
  try {
    const sentSnap = await getDocs(
      query(
        collection(db, 'conversationInvitations'),
        where('senderId', '==', senderUid),
        where('status', '==', 'pending'),
        limit(MAX_PENDING_SENT_INVITATIONS + 1)
      )
    );
    const activeSentCount = sentSnap.docs.filter(d => !isInvitationExpired(d.data() as any)).length;
    if (activeSentCount >= MAX_PENDING_SENT_INVITATIONS) {
      throw new Error(
        `You have reached the limit of ${MAX_PENDING_SENT_INVITATIONS} pending invitations. Please cancel older pending requests first.`
      );
    }
  } catch (capErr: any) {
    if (capErr?.message?.includes('reached the limit')) throw capErr;
  }

  const invRef = doc(collection(db, 'conversationInvitations'));
  const expiresAt = Date.now() + INVITATION_EXPIRY_MS;
  const senderName = sender.displayName || (sender as UserProfile).name || 'NixTalk Learner';
  const senderAvatar = sender.photoURL || (sender as UserProfile).avatar || '';
  const recipientName = recipient.displayName || (recipient as UserProfile).name || 'Language Partner';
  const recipientAvatar = recipient.photoURL || (recipient as UserProfile).avatar || '';

  const payload: Omit<ConversationInvitation, 'id'> & { id: string } = {
    id: invRef.id,
    pairId,
    participantUids: sortedPair,
    senderId: senderUid,
    senderName,
    senderAvatar,
    recipientId: recipientUid,
    recipientName,
    recipientAvatar,
    message: msgValidation.sanitized,
    status: 'pending',
    expiresAt,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(invRef, payload);

    // Trigger deduped in-app notification + optional push alert (never expose private chat text)
    await createAppNotification({
      recipientId: recipientUid,
      senderId: senderUid,
      senderName,
      senderAvatar,
      type: 'conversation_invitation',
      title: `${senderName} wants to start a private conversation`,
      body: msgValidation.sanitized,
      invitationId: invRef.id,
      dedupeKey: `conv_inv_${invRef.id}`,
    });

    triggerPushNotification({
      recipientUid,
      title: 'New Conversation Invitation',
      body: `${senderName} sent you a private conversation request on NixTalk.`,
      data: { invitationId: invRef.id, url: '/#chats' },
    }).catch(() => {});

    return { invitation: { ...payload, createdAt: new Date(), updatedAt: new Date() } };
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, `conversationInvitations/${invRef.id}`);
    throw err;
  }
}

/**
 * Recipient accepts an invitation atomically in a Firestore transaction:
 * 1) Marks invitation 'accepted'
 * 2) Grants active pair-scoped `conversationPermissions/{pairId}` (never mutates user's global privacy)
 * 3) Ensures direct conversation container exists so both users can message immediately
 */
export async function acceptConversationInvitation(
  invitationId: string,
  acceptor: InvitationActorProfile | UserProfile
): Promise<{ pairId: string; conversationId: string; partnerUid: string }> {
  const acceptorUid = auth.currentUser?.uid || acceptor.uid;
  if (!invitationId || !acceptorUid) {
    throw new Error('Invitation ID and authenticated user are required.');
  }

  const invRef = doc(db, 'conversationInvitations', invitationId);
  let resolvedSenderId = '';
  let resolvedSenderName = 'Language Partner';
  let resolvedSenderAvatar = '';
  let resolvedRecipientId = acceptorUid;
  let resolvedPairId = '';

  try {
    await runTransaction(db, async tx => {
      const invSnap = await tx.get(invRef);
      if (!invSnap.exists()) {
        throw new Error('This conversation invitation no longer exists.');
      }
      const inv = invSnap.data() as ConversationInvitation;

      if (inv.recipientId !== acceptorUid) {
        throw new Error('Only the invitation recipient can accept this request.');
      }
      if (inv.status !== 'pending') {
        throw new Error(`This invitation has already been ${inv.status}.`);
      }
      if (isInvitationExpired(inv)) {
        throw new Error('This conversation invitation has expired.');
      }

      const [userA, userB] = sortPairUids(inv.senderId, inv.recipientId);
      const pairId = `${userA}_${userB}`;
      const conversationId = `direct_${pairId}`;
      const permRef = doc(db, 'conversationPermissions', pairId);

      // Perform reads BEFORE writes
      const [permSnap, blockA, blockB] = await Promise.all([
        tx.get(permRef),
        tx.get(doc(db, 'users', inv.senderId, 'blocks', inv.recipientId)),
        tx.get(doc(db, 'users', inv.recipientId, 'blocks', inv.senderId)),
      ]);

      if (blockA.exists() || blockB.exists()) {
        throw new Error('Cannot accept invitation while either user has blocked the other.');
      }

      resolvedSenderId = inv.senderId;
      resolvedSenderName = inv.senderName || 'Language Partner';
      resolvedSenderAvatar = inv.senderAvatar || '';
      resolvedRecipientId = inv.recipientId;
      resolvedPairId = pairId;

      tx.update(invRef, {
        status: 'accepted',
        conversationId,
        respondedAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });

      tx.set(permRef, {
        id: pairId,
        userA,
        userB,
        participantUids: [userA, userB],
        grantedBy: inv.recipientId,
        grantedTo: inv.senderId,
        invitationId,
        status: 'active',
        createdAt: permSnap.exists() ? permSnap.data()?.createdAt || serverTimestamp() : serverTimestamp(),
        updatedAt: serverTimestamp(),
        revokedAt: null,
        revokedBy: null,
      });
    });

    const conversationId = `direct_${resolvedPairId}`;
    const acceptorName = acceptor.displayName || (acceptor as UserProfile).name || 'NixTalk Learner';
    const acceptorAvatar = acceptor.photoURL || (acceptor as UserProfile).avatar || '';

    // Settle any sibling or cross-direction pending invitations for the same pair so stale banners disappear
    try {
      const pairInvSnap = await getDocs(
        query(
          collection(db, 'conversationInvitations'),
          where('participantUids', 'array-contains', acceptorUid),
          limit(50)
        )
      );
      const siblingPending = pairInvSnap.docs
        .map(d => ({ id: d.id, ...(d.data() as any) }) as ConversationInvitation)
        .filter(inv => inv.pairId === resolvedPairId && inv.id !== invitationId && inv.status === 'pending');

      await Promise.all(
        siblingPending.map(sibling => {
          if (sibling.recipientId === acceptorUid) {
            return updateDoc(doc(db, 'conversationInvitations', sibling.id), {
              status: 'accepted',
              conversationId,
              respondedAt: serverTimestamp(),
              updatedAt: serverTimestamp(),
            }).catch(() => {});
          }
          if (sibling.senderId === acceptorUid) {
            return updateDoc(doc(db, 'conversationInvitations', sibling.id), {
              status: 'cancelled',
              respondedAt: serverTimestamp(),
              updatedAt: serverTimestamp(),
            }).catch(() => {});
          }
          return Promise.resolve();
        })
      );
    } catch {
      // Non-fatal cleanup
    }

    // Ensure direct conversation doc exists (now permitted by active conversationPermission)
    const convRef = doc(db, 'conversations', conversationId);
    const existingConv = await getDoc(convRef).catch(() => null);
    if (!existingConv || !('exists' in existingConv) || !existingConv.exists()) {
      await setDoc(convRef, {
        id: conversationId,
        isGroup: false,
        name: resolvedSenderName,
        photoURL: resolvedSenderAvatar,
        participantUids: sortPairUids(resolvedSenderId, resolvedRecipientId),
        participants: {
          [resolvedSenderId]: {
            displayName: resolvedSenderName,
            photoURL: resolvedSenderAvatar,
            email: '',
          },
          [resolvedRecipientId]: {
            displayName: acceptorName,
            photoURL: acceptorAvatar,
            email: acceptor.email || '',
          },
        },
        adminUids: [],
        lastMessage: 'Conversation invitation accepted',
        lastMessageSenderId: resolvedRecipientId,
        lastMessageSenderName: acceptorName,
        lastMessageTime: serverTimestamp(),
        unreadCounts: {
          [resolvedSenderId]: 0,
          [resolvedRecipientId]: 0,
        },
        retentionMode: 'saved',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      }).catch(convErr => {
        console.warn('[InvitationService]: Conversation bootstrap notice:', convErr);
      });
    }

    // Notify requester cleanly with dedupeKey
    await createAppNotification({
      recipientId: resolvedSenderId,
      senderId: resolvedRecipientId,
      senderName: acceptorName,
      senderAvatar: acceptorAvatar,
      type: 'invitation_accepted',
      title: `${acceptorName} accepted your conversation invitation`,
      body: 'You can now exchange private messages and start 1:1 calls together.',
      invitationId,
      conversationId,
      dedupeKey: `inv_accepted_${invitationId}`,
    });

    triggerPushNotification({
      recipientUid: resolvedSenderId,
      title: 'Conversation Invitation Accepted',
      body: `${acceptorName} accepted your conversation request on NixTalk.`,
      data: { conversationId, invitationId, url: '/#chats' },
    }).catch(() => {});

    // Mark the recipient's incoming invitation alert as read so it never lingers as a ghost unread badge
    markNotificationAsRead(resolvedRecipientId, `conv_inv_${invitationId}`).catch(() => {});

    return { pairId: resolvedPairId, conversationId, partnerUid: resolvedSenderId };
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `conversationInvitations/${invitationId}`);
    throw err;
  }
}

/**
 * Recipient declines a pending conversation invitation.
 */
export async function declineConversationInvitation(
  invitationId: string,
  recipient: InvitationActorProfile | UserProfile
): Promise<void> {
  const recipientUid = auth.currentUser?.uid || recipient.uid;
  if (!invitationId || !recipientUid) return;

  const invRef = doc(db, 'conversationInvitations', invitationId);
  let senderId = '';

  try {
    await runTransaction(db, async tx => {
      const snap = await tx.get(invRef);
      if (!snap.exists()) {
        throw new Error('Conversation invitation not found.');
      }
      const inv = snap.data() as ConversationInvitation;
      if (inv.recipientId !== recipientUid) {
        throw new Error('Only the recipient can decline this invitation.');
      }
      if (inv.status !== 'pending') {
        throw new Error(`Cannot decline an invitation with status "${inv.status}".`);
      }

      senderId = inv.senderId;
      tx.update(invRef, {
        status: 'declined',
        respondedAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    });

    const recipientName = recipient.displayName || (recipient as UserProfile).name || 'NixTalk Learner';
    const recipientAvatar = recipient.photoURL || (recipient as UserProfile).avatar || '';

    if (senderId) {
      await createAppNotification({
        recipientId: senderId,
        senderId: recipientUid,
        senderName: recipientName,
        senderAvatar: recipientAvatar,
        type: 'invitation_declined',
        title: `${recipientName} declined your conversation request`,
        body: 'Your private conversation invitation was declined.',
        invitationId,
        dedupeKey: `inv_declined_${invitationId}`,
      });
    }
    markNotificationAsRead(recipientUid, `conv_inv_${invitationId}`).catch(() => {});
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `conversationInvitations/${invitationId}`);
    throw err;
  }
}

/**
 * Sender cancels an outgoing pending conversation invitation.
 */
export async function cancelConversationInvitation(
  invitationId: string,
  senderUid?: string
): Promise<void> {
  const uid = auth.currentUser?.uid || senderUid;
  if (!invitationId || !uid) return;

  const invRef = doc(db, 'conversationInvitations', invitationId);
  try {
    await runTransaction(db, async tx => {
      const snap = await tx.get(invRef);
      if (!snap.exists()) {
        throw new Error('Conversation invitation not found.');
      }
      const inv = snap.data() as ConversationInvitation;
      if (inv.senderId !== uid) {
        throw new Error('Only the sender can cancel this invitation.');
      }
      if (inv.status !== 'pending') {
        throw new Error(`Cannot cancel an invitation that is already ${inv.status}.`);
      }

      tx.update(invRef, {
        status: 'cancelled',
        respondedAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `conversationInvitations/${invitationId}`);
    throw err;
  }
}

/**
 * Revokes an invitation-based private conversation permission while preserving prior chat history.
 */
export async function revokeConversationPermission(
  partnerUid: string,
  revoker: InvitationActorProfile | UserProfile
): Promise<{ pairId: string }> {
  const revokerUid = auth.currentUser?.uid || revoker.uid;
  if (!revokerUid || !partnerUid) {
    throw new Error('Partner UID and authenticated user are required.');
  }

  const pairId = getPairId(revokerUid, partnerUid);
  const permRef = doc(db, 'conversationPermissions', pairId);
  let linkedInvitationId = '';

  try {
    await runTransaction(db, async tx => {
      const permSnap = await tx.get(permRef);
      if (!permSnap.exists()) {
        throw new Error('No invitation-granted private permission exists to revoke.');
      }
      const perm = permSnap.data() as ConversationPermission;
      if (perm.userA !== revokerUid && perm.userB !== revokerUid) {
        throw new Error('You do not have permission to modify this relationship.');
      }
      if (perm.status !== 'active') {
        throw new Error('Private conversation permission has already been revoked.');
      }

      linkedInvitationId = perm.invitationId || '';
      const invRef = linkedInvitationId ? doc(db, 'conversationInvitations', linkedInvitationId) : null;
      const invSnap = invRef ? await tx.get(invRef) : null;

      tx.update(permRef, {
        status: 'revoked',
        revokedAt: serverTimestamp(),
        revokedBy: revokerUid,
        updatedAt: serverTimestamp(),
      });

      if (invRef && invSnap && invSnap.exists() && invSnap.data()?.status === 'accepted') {
        tx.update(invRef, {
          status: 'revoked',
          revokedAt: serverTimestamp(),
          revokedBy: revokerUid,
          updatedAt: serverTimestamp(),
        });
      }
    });

    const revokerName = revoker.displayName || (revoker as UserProfile).name || 'NixTalk Learner';
    const revokerAvatar = revoker.photoURL || (revoker as UserProfile).avatar || '';
    const conversationId = `direct_${pairId}`;

    await createAppNotification({
      recipientId: partnerUid,
      senderId: revokerUid,
      senderName: revokerName,
      senderAvatar: revokerAvatar,
      type: 'permission_revoked',
      title: `Private conversation permission ended`,
      body: `${revokerName} revoked private conversation permission. Past messages remain read-only.`,
      invitationId: linkedInvitationId || undefined,
      conversationId,
      dedupeKey: `perm_revoked_${pairId}_${linkedInvitationId || Math.floor(Date.now() / 5000)}`,
    });

    return { pairId };
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `conversationPermissions/${pairId}`);
    throw err;
  }
}

/**
 * Subscribes to incoming invitations for a user (ordered newest first cleanly in memory).
 */
export function subscribeIncomingConversationInvitations(
  userId: string,
  onUpdate: (invitations: ConversationInvitation[]) => void,
  onError?: (err: unknown) => void
): Unsubscribe {
  if (!userId || userId === 'user_current') {
    onUpdate([]);
    return () => {};
  }

  const q = query(
    collection(db, 'conversationInvitations'),
    where('recipientId', '==', userId),
    limit(50)
  );

  return onSnapshot(
    q,
    snap => {
      const nowMs = Date.now();
      const items = snap.docs
        .map(d => ({ id: d.id, ...(d.data() as any) }) as ConversationInvitation)
        .filter(inv => !isInvitationExpired(inv, nowMs))
        .sort((a, b) => toTimestampMs(b.createdAt) - toTimestampMs(a.createdAt));
      onUpdate(items);
    },
    err => {
      console.warn('[InvitationService]: Incoming invitations listener warning:', err);
      onError?.(err);
    }
  );
}

/**
 * Subscribes to outgoing sent invitations for a user.
 */
export function subscribeSentConversationInvitations(
  userId: string,
  onUpdate: (invitations: ConversationInvitation[]) => void,
  onError?: (err: unknown) => void
): Unsubscribe {
  if (!userId || userId === 'user_current') {
    onUpdate([]);
    return () => {};
  }

  const q = query(
    collection(db, 'conversationInvitations'),
    where('senderId', '==', userId),
    limit(50)
  );

  return onSnapshot(
    q,
    snap => {
      const items = snap.docs
        .map(d => ({ id: d.id, ...(d.data() as any) }) as ConversationInvitation)
        .sort((a, b) => toTimestampMs(b.createdAt) - toTimestampMs(a.createdAt));
      onUpdate(items);
    },
    err => {
      console.warn('[InvitationService]: Sent invitations listener warning:', err);
      onError?.(err);
    }
  );
}

/**
 * Subscribes in real time to conversationPermissions/{pairId} for an open 1:1 chat.
 */
export function subscribePairPermission(
  currentUid: string,
  partnerUid: string,
  onUpdate: (perm: ConversationPermission | null) => void,
  onError?: (err: unknown) => void
): Unsubscribe {
  if (!currentUid || !partnerUid || currentUid === partnerUid) {
    onUpdate(null);
    return () => {};
  }

  const pairId = getPairId(currentUid, partnerUid);
  return onSnapshot(
    doc(db, 'conversationPermissions', pairId),
    snap => {
      if (!snap.exists()) {
        onUpdate(null);
      } else {
        onUpdate({ id: snap.id, ...(snap.data() as any) } as ConversationPermission);
      }
    },
    err => {
      console.warn('[InvitationService]: Pair permission listener warning:', err);
      onError?.(err);
    }
  );
}
