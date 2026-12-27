import {
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  writeBatch,
  runTransaction,
  query,
  where,
  orderBy,
  limit,
  startAfter,
  onSnapshot,
  serverTimestamp,
  increment,
  arrayUnion,
  arrayRemove,
  Timestamp,
} from 'firebase/firestore';
import { db, auth, handleFirestoreError, OperationType } from './firebase';
import { setBlockIndexEntry } from './blockIndex';
import { readVisibleProfile } from './profileAccess';
import { removeStoredParticipantEmails, withoutParticipantEmails } from './participantPrivacy';
import {
  CommunicationPermissionStatus,
  ConversationInvitation,
  ConversationPermission,
  DEFAULT_GROUP_DISCOVERY_SETTINGS,
  DEFAULT_GROUP_PERMISSIONS,
  GroupDiscoverySettings,
  GroupInviteLink,
  GroupJoinRequest,
  GroupPermissions,
  GroupRole,
  TemporarySessionState,
  normalizeMessagePrivacyPolicy,
} from '../types';
import { getPairId, getPairRelationshipState } from './invitationService';
import { createAppNotification } from './notificationService';
import { isSafeWallpaperValue } from '../data/chatWallpapers';

export interface FirestoreMessage {
  id: string;
  clientMessageId?: string;
  conversationId: string;
  senderId: string;
  senderName: string;
  senderPhotoURL?: string;
  content: string;
  timestamp: any;
  expiresAt?: number | null;
  sessionId?: string | null;
  replyToMessageId?: string;
  replyToMessageContent?: string;
  status: 'sending' | 'uploading' | 'sent' | 'delivered' | 'read' | 'failed';
  uploadProgress?: number;
  isOptimistic?: boolean;
  deliveredTo?: string[];
  deliveredAtMap?: Record<string, any>;
  readBy: string[];
  readAtMap?: Record<string, any>;
  attachment?: {
    type: 'image' | 'video' | 'audio' | 'document';
    url: string;
    name: string;
    size?: string;
    duration?: string;
    publicId?: string;
    resourceType?: string;
  } | null;
  deletedFor?: string[];
  starredBy?: string[];
  isDeleted?: boolean;
  deletedBy?: string;
  messageType?: 'user' | 'system' | 'gift';
  giftPayload?: {
    giftId: string;
    giftName: string;
    giftIcon: string;
    quantity: number;
    totalDiamondCost: number;
    recipientUid: string;
    recipientName: string;
    senderUid?: string;
    senderName?: string;
    giftTransactionId?: string;
  };
  systemEvent?: {
    kind: 'disappearing_messages';
    enabled: boolean;
    minutes: number | null;
    actorUid: string;
    actorName?: string;
  };
  replyTo?: {
    messageId: string;
    content: string;
    senderName: string;
  };
  callInfo?: {
    type: 'audio' | 'video';
    status: 'completed' | 'missed' | 'declined' | 'cancelled';
    duration?: number;
  };
}

export interface FirestoreParticipant {
  displayName: string;
  photoURL?: string;
  nativeLanguage?: string;
}

export interface FirestoreConversation {
  id: string;
  isGroup: boolean;
  name: string;
  photoURL?: string;
  topic?: string;
  category?: string;
  description?: string;
  targetLanguage?: string;
  languageFlag?: string;
  ownerId?: string;
  roles?: Record<string, GroupRole>;
  permissions?: GroupPermissions;
  participantUids: string[];
  participants: Record<string, FirestoreParticipant>;
  adminUids: string[];
  lastMessage: string;
  lastMessageSenderId?: string;
  lastMessageSenderName?: string;
  lastMessageTime?: any;
  unreadCounts: Record<string, number>;
  lastReadMessageId?: Record<string, string>;
  lastReadMessageTime?: Record<string, any>;
  retentionMode?: 'saved' | 'temporary' | 'temporary_messages';
  retentionMinutes?: number | null;
  retentionPolicy?: Record<string, number>; // minutes to retain messages
  retentionUpdatedBy?: string;
  retentionUpdatedAt?: any;
  temporarySession?: TemporarySessionState | null;
  activeInviteCode?: string | null;
  archivedBy?: Record<string, boolean>;
  mutedBy?: Record<string, boolean>;
  pinnedBy?: Record<string, boolean>;
  pinnedMessage?: {
    messageId: string;
    content: string;
    senderName: string;
    pinnedBy: string;
    attachmentType?: string | null;
    pinnedAt: number;
  } | null;
  unreadBy?: Record<string, boolean>;
  wallpaperBy?: Record<string, string>;
  clearedAt?: Record<string, any>;
  deletedBy?: Record<string, any>;
  createdAt?: any;
  updatedAt?: any;
}

// In-memory deduplication sets to ensure idempotence
const inFlightDeliveredAcks = new Set<string>();
const inFlightReadAcks = new Set<string>();
const acknowledgedConvWatermark = new Map<string, string>();
// Scoped ONLY to background delivery/read receipt batching so Starter-Tier Admin unavailability
// does not spam repeated failed requests; never bypasses explicit user actions or rate/privacy checks.
let backgroundReceiptDelegatedUntil = 0;
const RECEIPT_DELEGATION_WINDOW_MS = 60 * 1000;

export function generateClientMessageId(): string {
  const rand =
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID().replace(/-/g, '').slice(0, 12)
      : Math.random().toString(36).slice(2, 14);
  return `cmsg_${Date.now().toString(36)}_${rand}`;
}

export function isValidClientMessageId(val: unknown): val is string {
  return typeof val === 'string' && /^[a-zA-Z0-9_-]{8,128}$/.test(val);
}

const getMessageTimestampMillis = (val: any): number => {
  if (!val) return 0;
  if (typeof val.toMillis === 'function') return val.toMillis();
  if (typeof val.seconds === 'number') return val.seconds * 1000;
  if (val instanceof Date) return val.getTime();
  if (typeof val === 'number') return val;
  return 0;
};

/**
 * Reconciles authoritative Firestore snapshot messages with local optimistic/pending messages
 * strictly by message identity (`id` and `clientMessageId`) so duplicates never appear and
 * distinct messages with identical media or text never collide.
 */
export function reconcileConversationMessages(
  serverMsgs: FirestoreMessage[],
  pendingMsgs: FirestoreMessage[]
): FirestoreMessage[] {
  const dedupedServer: FirestoreMessage[] = [];
  const seenServerIds = new Set<string>();
  const seenClientIds = new Set<string>();

  for (const msg of serverMsgs) {
    if (!msg) continue;
    const msgId = msg.id;
    const cId = msg.clientMessageId;

    if (msgId && seenServerIds.has(msgId)) continue;
    if (cId && seenClientIds.has(cId)) continue;

    if (msgId) seenServerIds.add(msgId);
    if (cId) seenClientIds.add(cId);
    dedupedServer.push(msg);
  }

  const unresolvedPending: FirestoreMessage[] = [];
  const seenPendingIds = new Set<string>();

  for (const pending of pendingMsgs) {
    if (!pending) continue;
    const pId = pending.id;
    const pClientId = pending.clientMessageId || pending.id;

    if (
      (pId && (seenServerIds.has(pId) || seenClientIds.has(pId))) ||
      (pClientId && (seenServerIds.has(pClientId) || seenClientIds.has(pClientId)))
    ) {
      continue;
    }

    if (pId && seenPendingIds.has(pId)) continue;
    if (pClientId && seenPendingIds.has(pClientId)) continue;

    if (pId) seenPendingIds.add(pId);
    if (pClientId) seenPendingIds.add(pClientId);
    unresolvedPending.push(pending);
  }

  if (unresolvedPending.length === 0) {
    return dedupedServer;
  }

  return [...dedupedServer, ...unresolvedPending].sort((a, b) => {
    const tA = getMessageTimestampMillis(a.timestamp);
    const tB = getMessageTimestampMillis(b.timestamp);
    if (tA !== tB) return tA - tB;
    return 0;
  });
}

/**
 * Pure helper computing the exact NixTalk message status:
 * 1. 'failed' / 'sending' / 'uploading' -> Local lifecycle before server commit
 * 2. 'sent' -> Sent to server, recipient is currently offline
 * 3. 'delivered' -> Recipient is online in app, hasn't opened/seen the message yet
 * 4. 'read' -> Recipient opened & visually saw the message
 */
export function deriveEffectiveMessageStatus(
  msg: Pick<FirestoreMessage, 'senderId' | 'status' | 'deliveredTo' | 'readBy'>,
  participantUids: string[] = []
): 'sending' | 'uploading' | 'sent' | 'delivered' | 'read' | 'failed' {
  if (msg.status === 'failed') return 'failed';
  if (msg.status === 'uploading') return 'uploading';
  if (msg.status === 'sending') return 'sending';

  const otherUids = participantUids.filter(id => id && id !== msg.senderId);
  const readByOther = otherUids.some(id => msg.readBy?.includes(id));
  if (msg.status === 'read' || readByOther) return 'read';

  const deliveredToOther = otherUids.some(id => msg.deliveredTo?.includes(id));
  if (msg.status === 'delivered' || deliveredToOther) return 'delivered';

  return 'sent';
}

/**
 * Deterministic single-conversation unread count helper that excludes deleted chats.
 */
export function getVisibleConversationUnreadCount(
  conv: Partial<FirestoreConversation> | null | undefined,
  userId?: string | null
): number {
  if (!conv || !userId) return 0;
  if (conv.deletedBy?.[userId]) return 0;
  const count = Number(conv.unreadCounts?.[userId] || 0);
  if (Number.isFinite(count) && count > 0) {
    return count;
  }
  return conv.unreadBy?.[userId] ? 1 : 0;
}

/**
 * Deterministic total unread counter shared across Sidebar, MobileBottomNav, and App badge.
 */
export function computeTotalUnreadCount(
  conversations: Array<Partial<FirestoreConversation>>,
  userId?: string | null
): number {
  if (!userId || !Array.isArray(conversations) || conversations.length === 0) return 0;
  return conversations.reduce((sum, conv) => sum + getVisibleConversationUnreadCount(conv, userId), 0);
}

/**
 * Pure Phase 2 helper: determines whether a user can be discovered inside a given group-creation context.
 * Strictly hides 'private' profiles across all discovery contexts.
 */
export function canUserDiscoverForGroup(
  user: { profileVisibility?: string; groupDiscovery?: Partial<GroupDiscoverySettings> },
  context: 'suggestion' | 'follower' | 'username'
): boolean {
  if (!user || user.profileVisibility === 'private') return false;
  const gd: GroupDiscoverySettings = {
    ...DEFAULT_GROUP_DISCOVERY_SETTINGS,
    ...(user.groupDiscovery || {}),
  };
  if (context === 'suggestion') return gd.allowMemberSuggestions !== false;
  if (context === 'follower') return gd.allowFollowerDiscovery !== false;
  if (context === 'username') return gd.allowUsernameDiscovery !== false;
  return false;
}

/**
 * Pure helper formatting a Disappearing Messages TTL in human-friendly text.
 */
export function formatDisappearingDurationLabel(minutes?: number | null): string {
  if (typeof minutes !== 'number' || !Number.isFinite(minutes) || minutes <= 0) {
    return 'Off';
  }
  const rounded = Math.round(minutes);
  if (rounded % 10080 === 0) {
    const weeks = rounded / 10080;
    return weeks === 1 ? '7 days' : `${weeks} weeks`;
  }
  if (rounded >= 1440 && rounded % 1440 === 0) {
    const days = rounded / 1440;
    return days === 1 ? '24 hours' : `${days} days`;
  }
  if (rounded >= 60 && rounded % 60 === 0) {
    const hours = rounded / 60;
    return hours === 1 ? '1 hour' : `${hours} hours`;
  }
  return rounded === 1 ? '1 minute' : `${rounded} minutes`;
}

/**
 * Pure helper deriving canonical ON/OFF Disappearing Messages state from a conversation document.
 * Always treats retentionMode === 'saved' as authoritatively OFF.
 */
export function getConversationDisappearingState(
  conv?: Pick<FirestoreConversation, 'retentionMode' | 'retentionMinutes' | 'retentionPolicy'> | null
): { enabled: boolean; minutes: number | null; label: string } {
  if (!conv) return { enabled: false, minutes: null, label: 'Off' };
  if (conv.retentionMode === 'saved') {
    return { enabled: false, minutes: null, label: 'Off' };
  }
  const isTempMode = conv.retentionMode === 'temporary_messages' || conv.retentionMode === 'temporary';
  const rawMinutes =
    typeof conv.retentionMinutes === 'number' && conv.retentionMinutes > 0
      ? conv.retentionMinutes
      : typeof conv.retentionPolicy?.global === 'number' && conv.retentionPolicy.global > 0
      ? conv.retentionPolicy.global
      : isTempMode
      ? 1440
      : 0;

  if (!isTempMode && rawMinutes <= 0) {
    return { enabled: false, minutes: null, label: 'Off' };
  }
  const normalized = Math.min(43200, Math.max(1, Math.round(rawMinutes)));
  return {
    enabled: true,
    minutes: normalized,
    label: formatDisappearingDurationLabel(normalized),
  };
}

/**
 * Pure Phase 3 helper: computes authoritative message expiration epoch ms from retention settings.
 * Explicitly returns null whenever retentionMode === 'saved'.
 */
export function computeMessageExpiration(
  retentionMode?: string,
  retentionMinutes?: number | null,
  policyGlobalMinutes?: number | null,
  nowMs: number = Date.now()
): number | null {
  if (retentionMode === 'saved') return null;
  const effectiveMinutes =
    typeof retentionMinutes === 'number' && retentionMinutes > 0
      ? retentionMinutes
      : typeof policyGlobalMinutes === 'number' && policyGlobalMinutes > 0
      ? policyGlobalMinutes
      : retentionMode === 'temporary_messages' || retentionMode === 'temporary'
      ? 1440
      : 0;
  if (effectiveMinutes <= 0) return null;
  return nowMs + effectiveMinutes * 60_000;
}

/**
 * Pure Phase 3 helper: filters out expired temporary messages regardless of client timer state.
 */
export function filterActiveTemporaryMessages<T extends { expiresAt?: number | null }>(
  messages: T[],
  nowMs: number = Date.now()
): T[] {
  return messages.filter(m => !m.expiresAt || typeof m.expiresAt !== 'number' || m.expiresAt > nowMs);
}

/**
 * Pure Phase 3 helper: detects whether a conversation's temporary session has ended or timed out.
 */
export function isTemporarySessionLocked(
  conv?: Partial<FirestoreConversation> | null,
  nowMs: number = Date.now()
): boolean {
  if (!conv || conv.retentionMode === 'saved') return false;
  const sess = conv.temporarySession;
  if (!sess) return false;
  if (sess.status === 'ended') return true;
  if (sess.status === 'active' && typeof sess.endsAt === 'number' && sess.endsAt <= nowMs) {
    return true;
  }
  return false;
}

/**
 * Normalizes a conversation snapshot/object when Disappearing Messages is OFF (Saved mode).
 * Clears any stale temporarySession state and normalizes retentionMode/retentionMinutes
 * without mutating historical message expiresAt values.
 */
export function normalizeConversationRetentionState<
  T extends Partial<FirestoreConversation>
>(conv: T): T {
  const disappearingEnabled = getConversationDisappearingState(conv).enabled;
  if (disappearingEnabled) {
    return conv;
  }
  return {
    ...conv,
    retentionMode: 'saved' as const,
    retentionMinutes: null,
    temporarySession: null,
  };
}

/**
 * Canonical UI & messaging state helper for Temporary Session vs Disappearing Messages.
 * When Disappearing Messages is OFF (normal Saved mode, including legacy docs where retentionMode is unset),
 * residual active or ended temporary sessions never show timers, expired banners, lock the composer, or block messaging.
 */
export function getEffectiveTemporarySessionUiState(
  conv?: Partial<FirestoreConversation> | null,
  nowMs: number = Date.now()
): {
  disappearingEnabled: boolean;
  hasActiveSession: boolean;
  isSessionLocked: boolean;
  showBanner: boolean;
  showLockedComposer: boolean;
} {
  const disappearingEnabled = getConversationDisappearingState(conv).enabled;
  if (!disappearingEnabled) {
    return {
      disappearingEnabled: false,
      hasActiveSession: false,
      isSessionLocked: false,
      showBanner: false,
      showLockedComposer: false,
    };
  }
  const sess = conv?.temporarySession;
  const hasActiveSession = Boolean(
    sess &&
      sess.status === 'active' &&
      typeof sess.endsAt === 'number' &&
      sess.endsAt > nowMs
  );
  const isSessionLocked = Boolean(
    sess &&
      (sess.status === 'ended' ||
        (sess.status === 'active' && typeof sess.endsAt === 'number' && sess.endsAt <= nowMs))
  );
  return {
    disappearingEnabled: true,
    hasActiveSession,
    isSessionLocked,
    showBanner: Boolean(sess && (hasActiveSession || isSessionLocked)),
    showLockedComposer: isSessionLocked,
  };
}

/**
 * Pure Phase 2 helper: resolves a user's effective role inside a group conversation.
 */
export function getEffectiveGroupRole(
  conv: Partial<FirestoreConversation> | null | undefined,
  uid: string
): GroupRole {
  if (!conv || !uid) return 'member';
  const mapped = conv.roles?.[uid];
  if (mapped === 'owner' || mapped === 'admin' || mapped === 'moderator' || mapped === 'member') {
    return mapped;
  }
  if (conv.ownerId === uid) return 'owner';
  if (conv.adminUids?.includes(uid)) return 'admin';
  return 'member';
}

/**
 * Pure Phase 2 & 3 helper: validates whether a participant can post in a conversation.
 */
export function canUserSendMessageInGroup(
  conv: Partial<FirestoreConversation> | null | undefined,
  uid: string,
  nowMs: number = Date.now()
): { allowed: boolean; reason?: string } {
  if (!conv) return { allowed: true };
  if (isTemporarySessionLocked(conv, nowMs)) {
    return {
      allowed: false,
      reason: 'This temporary session has ended. Ask a group admin to extend or restart the session before sending new messages.',
    };
  }
  if (!conv.isGroup) return { allowed: true };
  const role = getEffectiveGroupRole(conv, uid);
  const sendRule = conv.permissions?.whoCanSendMessages || 'everyone';
  if (sendRule === 'admins_only' && role !== 'owner' && role !== 'admin') {
    return {
      allowed: false,
      reason: 'Only group Owners and Admins can send messages in this group.',
    };
  }
  if (sendRule === 'moderators_plus' && role === 'member') {
    return {
      allowed: false,
      reason: 'Only Owners, Admins, and Moderators can send messages in this group.',
    };
  }
  return { allowed: true };
}

/**
 * Converts technical / raw Firebase errors into user-friendly messages
 */
export function getFriendlyErrorMessage(err: unknown): string {
  if (!err) return 'An unexpected error occurred. Please try again.';
  const rawMsg = err instanceof Error ? err.message : String(err);
  const isBrowserOffline =
    typeof navigator !== 'undefined' && navigator.onLine === false;

  if (rawMsg.includes('Unsupported file format') || rawMsg.includes('Unsupported attachment')) {
    return rawMsg;
  }
  if (rawMsg.includes('size exceeds') || rawMsg.includes('File is too large')) {
    return rawMsg;
  }

  if (rawMsg.startsWith('{') && rawMsg.includes('authInfo')) {
    try {
      const parsed = JSON.parse(rawMsg);
      const innerErr = String(parsed.error || '');
      const lowerInner = innerErr.toLowerCase();
      if (lowerInner.includes('missing or insufficient permissions') || lowerInner.includes('permission')) {
        return 'Permission denied: Direct messaging requires mutual following or updated user privacy settings.';
      }
      if (lowerInner.includes('unauthenticated') || lowerInner.includes('auth') || lowerInner.includes('token')) {
        return 'Session authentication expired. Please refresh or sign in again and retry.';
      }
      if (lowerInner.includes('resource-exhausted') || lowerInner.includes('quota')) {
        return 'Service write quota reached. Please try again later.';
      }
      if (lowerInner.includes('undefined')) {
        return 'Unable to save message due to an invalid field value.';
      }
      if (lowerInner.includes('not found')) {
        return 'The requested conversation was not found.';
      }
      if (isBrowserOffline) {
        return 'Device appears offline. Check your internet connection and tap Retry.';
      }
      if (lowerInner.includes('unavailable') || lowerInner.includes('offline') || lowerInner.includes('deadline')) {
        return 'Messaging database channel was temporarily interrupted. Tap Retry.';
      }
      return 'Message service request failed. Please tap Retry.';
    } catch {
      // Fall through if parse fails
    }
  }

  const lowerMsg = rawMsg.toLowerCase();

  if (
    lowerMsg.includes('storage service is unavailable') ||
    lowerMsg.includes('firebase storage') ||
    lowerMsg.includes('cloudinary') ||
    lowerMsg.includes('media upload') ||
    lowerMsg.includes('attachment upload')
  ) {
    return 'Media upload server error. Please try again in a moment.';
  }
  if (lowerMsg.includes('resource-exhausted') || lowerMsg.includes('quota')) {
    return 'Service write quota reached. Please try again later.';
  }
  if (
    lowerMsg.includes('unauthenticated') ||
    lowerMsg.includes('id token') ||
    lowerMsg.includes('session expired') ||
    lowerMsg.includes('must be signed in') ||
    lowerMsg.includes('authentication required')
  ) {
    return 'Your session authentication expired. Please refresh or sign in again and retry.';
  }

  if (rawMsg.includes('Missing or insufficient permissions') || rawMsg.includes('permission-denied') || rawMsg.includes('PERMISSION_DENIED')) {
    return 'Permission denied: Direct messaging requires mutual following or updated user privacy settings.';
  }
  if (
    lowerMsg.includes('network error') ||
    lowerMsg.includes('network unavailable') ||
    lowerMsg.includes('appear to be offline') ||
    lowerMsg.includes('failed to fetch') ||
    lowerMsg.includes('offline') ||
    lowerMsg.includes('internet connectivity')
  ) {
    if (isBrowserOffline) {
      return 'Device appears offline. Check your internet connection and tap Retry.';
    }
    return 'Messaging service request was interrupted. Your connection may still be active — tap Retry.';
  }

  if (rawMsg.length > 150 || rawMsg.includes('{') || rawMsg.includes('firebase')) {
    return 'Could not process your request. Please try again.';
  }

  return rawMsg;
}

export type CommunicationPrivacyPolicy =
  | 'mutual_followers'
  | 'following'
  | 'followers'
  | 'followers_only'
  | 'everyone'
  | 'nobody';

export interface MessagingPermissionDetails {
  allowed: boolean;
  status?: CommunicationPermissionStatus;
  reason?: string;
  policy: 'mutual_followers' | 'following' | 'followers' | 'everyone' | 'nobody';
  permissionSource?: 'policy' | 'invitation_permission' | 'blocked' | 'self' | 'restricted';
  canSendInvitation?: boolean;
  requiresFollow?: boolean;
  isRevoked?: boolean;
  isBlocked?: boolean;
  existingInvitation?: ConversationInvitation | null;
  activePermission?: ConversationPermission | null;
  cooldownUntilMs?: number | null;
}

export function deriveCanonicalPermissionStatus(
  details: Pick<MessagingPermissionDetails, 'allowed' | 'isBlocked' | 'isRevoked' | 'requiresFollow' | 'permissionSource'>
): CommunicationPermissionStatus {
  if (details.allowed) return 'allowed';
  if (details.isBlocked || details.permissionSource === 'blocked') return 'blocked';
  if (details.isRevoked) return 'permission_revoked';
  if (details.requiresFollow) return 'follow_required';
  if (details.permissionSource === 'self') return 'recipient_restricted';
  return 'invitation_required';
}

/**
 * Check unified communication permission (chat access, direct messages, voice calls, video calls)
 * with authoritative backend and client Firestore fallback.
 */
export async function checkMessagingPermission(targetUid: string): Promise<MessagingPermissionDetails> {
  const currentUser = auth.currentUser;
  if (!currentUser || !targetUid) {
    return {
      allowed: false,
      status: 'recipient_restricted',
      reason: 'You must be signed in to communicate with other users.',
      policy: 'nobody',
      permissionSource: 'restricted',
      canSendInvitation: false,
    };
  }
  if (currentUser.uid === targetUid) {
    return {
      allowed: false,
      status: 'recipient_restricted',
      reason: 'You cannot message or call yourself.',
      policy: 'nobody',
      permissionSource: 'self',
      canSendInvitation: false,
    };
  }

  try {
    const idToken = await currentUser.getIdToken();
    const res = await fetch('/api/messages/check-permission', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${idToken}`,
      },
      body: JSON.stringify({ targetUid }),
    });

    const data = await res.json().catch(() => null);

    if (res.ok && data && typeof data.allowed === 'boolean' && !data.delegatedToClient) {
      // Enrich with local pair invitation state when denied so callers know pending/revoked details
      if (!data.allowed && data.permissionSource !== 'blocked') {
        const rel = await getPairRelationshipState(currentUser.uid, targetUid);
        const enriched: MessagingPermissionDetails = {
          ...data,
          policy: normalizeMessagePrivacyPolicy(data.policy),
          canSendInvitation: data.permissionSource !== 'blocked',
          isRevoked: Boolean(rel.revokedPermission),
          existingInvitation: rel.pendingSentInvitation || rel.pendingReceivedInvitation || null,
          cooldownUntilMs: rel.cooldownUntilMs || null,
        };
        enriched.status = data.status || deriveCanonicalPermissionStatus(enriched);
        return enriched;
      }
      const okRes: MessagingPermissionDetails = {
        ...data,
        policy: normalizeMessagePrivacyPolicy(data.policy),
      };
      okRes.status = data.status || deriveCanonicalPermissionStatus(okRes);
      return okRes;
    }

    if (res.status === 403) {
      return {
        allowed: false,
        status: data?.status || 'recipient_restricted',
        reason: data?.reason || data?.error || 'Direct communication is restricted.',
        policy: normalizeMessagePrivacyPolicy(data?.policy || 'nobody'),
        permissionSource: data?.permissionSource || 'restricted',
        canSendInvitation: Boolean(data?.canSendInvitation),
        isBlocked: Boolean(data?.isBlocked),
      };
    }

    if (res.status === 401) {
      return {
        allowed: false,
        status: 'recipient_restricted',
        reason: 'Authentication required to verify messaging permission.',
        policy: 'nobody',
        permissionSource: 'restricted',
        canSendInvitation: false,
      };
    }
  } catch (err) {
    console.warn('[Messaging]: Server permission check unavailable, evaluating via client Firestore:', err);
  }

  // Authoritative client Firestore evaluation (subject to Firestore security rules; fails closed in catch)
  try {
    const [targetData, targetPrivacyDoc, senderBlockDoc, targetBlockDoc, relState] = await Promise.all([
      readVisibleProfile(targetUid),
      getDoc(doc(db, 'users', targetUid, 'privacy', 'settings')).catch(() => null),
      getDoc(doc(db, 'users', targetUid, 'blocks', currentUser.uid)).catch(() => null),
      getDoc(doc(db, 'users', currentUser.uid, 'blocks', targetUid)).catch(() => null),
      getPairRelationshipState(currentUser.uid, targetUid),
    ]);

    if (senderBlockDoc && 'exists' in senderBlockDoc && senderBlockDoc.exists()) {
      return {
        allowed: false,
        status: 'blocked',
        reason: 'You cannot view chats, message, or call this user.',
        policy: 'nobody',
        permissionSource: 'blocked',
        canSendInvitation: false,
        isBlocked: true,
      };
    }
    if (targetBlockDoc && 'exists' in targetBlockDoc && targetBlockDoc.exists()) {
      return {
        allowed: false,
        status: 'blocked',
        reason: 'You have blocked this user. Unblock them to message or call.',
        policy: 'nobody',
        permissionSource: 'blocked',
        canSendInvitation: false,
        isBlocked: true,
      };
    }

    const subPrivacyData =
      targetPrivacyDoc && 'exists' in targetPrivacyDoc && targetPrivacyDoc.exists()
        ? targetPrivacyDoc.data()
        : null;

    const rawPolicy =
      (targetData?.messagePrivacy && typeof targetData.messagePrivacy === 'string'
        ? targetData.messagePrivacy
        : subPrivacyData?.messagePrivacy && typeof subPrivacyData.messagePrivacy === 'string'
        ? subPrivacyData.messagePrivacy
        : 'mutual_followers');

    const policy = normalizeMessagePrivacyPolicy(rawPolicy);

    // Pair-specific active conversation permission overrides restrictive global policy
    // WITHOUT modifying the recipient's global privacy setting
    if (relState.activePermission) {
      return {
        allowed: true,
        status: 'allowed',
        policy,
        permissionSource: 'invitation_permission',
        canSendInvitation: false,
        requiresFollow: false,
        isRevoked: false,
        isBlocked: false,
        activePermission: relState.activePermission,
      };
    }

    const pendingInv = relState.pendingSentInvitation || relState.pendingReceivedInvitation || null;
    const isRevoked = Boolean(relState.revokedPermission);

    if (policy === 'nobody') {
      return {
        allowed: false,
        status: isRevoked ? 'permission_revoked' : 'invitation_required',
        reason: isRevoked
          ? 'Private conversation permission was revoked. Send a new conversation invitation to reconnect.'
          : 'You cannot text or call this user directly because they only accept private conversations through an invitation.',
        policy: 'nobody',
        permissionSource: 'restricted',
        canSendInvitation: true,
        requiresFollow: false,
        isRevoked,
        isBlocked: false,
        existingInvitation: pendingInv,
        cooldownUntilMs: relState.cooldownUntilMs,
      };
    }
    if (policy === 'everyone') {
      return {
        allowed: true,
        status: 'allowed',
        policy: 'everyone',
        permissionSource: 'policy',
        canSendInvitation: false,
        requiresFollow: false,
        isRevoked: false,
        isBlocked: false,
      };
    }
    if (policy === 'mutual_followers') {
      const [f1, f2] = await Promise.all([
        getDoc(doc(db, 'users', currentUser.uid, 'followers', targetUid)).catch(() => null),
        getDoc(doc(db, 'users', targetUid, 'followers', currentUser.uid)).catch(() => null),
      ]);
      const targetFollowsSender = Boolean(f1 && 'exists' in f1 && f1.exists());
      const senderFollowsTarget = Boolean(f2 && 'exists' in f2 && f2.exists());
      const isMutual = targetFollowsSender && senderFollowsTarget;
      if (!isMutual) {
        const requiresFollow = !senderFollowsTarget;
        return {
          allowed: false,
          status: isRevoked ? 'permission_revoked' : requiresFollow ? 'follow_required' : 'invitation_required',
          reason: isRevoked
            ? 'Private conversation permission ended. Follow each other or send a conversation invitation to reconnect.'
            : 'Direct messages, voice calls, and video calls to this user require mutual following or an accepted conversation invitation.',
          policy: 'mutual_followers',
          permissionSource: 'restricted',
          canSendInvitation: true,
          requiresFollow,
          isRevoked,
          isBlocked: false,
          existingInvitation: pendingInv,
          cooldownUntilMs: relState.cooldownUntilMs,
        };
      }
      return { allowed: true, status: 'allowed', policy: 'mutual_followers', permissionSource: 'policy' };
    }
    if (policy === 'following') {
      const targetFollowsSender = await getDoc(doc(db, 'users', currentUser.uid, 'followers', targetUid)).catch(() => null);
      if (!targetFollowsSender || !('exists' in targetFollowsSender) || !targetFollowsSender.exists()) {
        return {
          allowed: false,
          status: isRevoked ? 'permission_revoked' : 'invitation_required',
          reason: 'This user only allows direct communication from people they follow. You can send them a conversation invitation.',
          policy: 'following',
          permissionSource: 'restricted',
          canSendInvitation: true,
          requiresFollow: false,
          isRevoked,
          isBlocked: false,
          existingInvitation: pendingInv,
          cooldownUntilMs: relState.cooldownUntilMs,
        };
      }
      return { allowed: true, status: 'allowed', policy: 'following', permissionSource: 'policy' };
    }
    if (policy === 'followers') {
      const senderFollowsTarget = await getDoc(doc(db, 'users', targetUid, 'followers', currentUser.uid)).catch(() => null);
      if (!senderFollowsTarget || !('exists' in senderFollowsTarget) || !senderFollowsTarget.exists()) {
        return {
          allowed: false,
          status: isRevoked ? 'permission_revoked' : 'follow_required',
          reason: 'This user only allows messages and calls from their followers. Follow them first or send a conversation invitation.',
          policy: 'followers',
          permissionSource: 'restricted',
          canSendInvitation: true,
          requiresFollow: true,
          isRevoked,
          isBlocked: false,
          existingInvitation: pendingInv,
          cooldownUntilMs: relState.cooldownUntilMs,
        };
      }
      return { allowed: true, status: 'allowed', policy: 'followers', permissionSource: 'policy' };
    }

    return {
      allowed: false,
      status: 'recipient_restricted',
      reason: 'Direct communication is restricted by this user\'s privacy settings.',
      policy: 'nobody',
      permissionSource: 'restricted',
      canSendInvitation: true,
    };
  } catch (clientErr: any) {
    console.warn('[Messaging]: Client permission check error:', clientErr?.message || clientErr);
    return {
      allowed: false,
      status: 'recipient_restricted',
      reason: 'Unable to verify communication permissions right now. Please try again.',
      policy: 'nobody',
      permissionSource: 'restricted',
      canSendInvitation: false,
    };
  }
}

export const checkCommunicationPermission = checkMessagingPermission;

/**
 * Deterministic direct conversation ID generation
 */
export function getDirectConversationId(uidA: string, uidB: string): string {
  const sorted = [uidA, uidB].sort();
  return `direct_${sorted[0]}_${sorted[1]}`;
}

/**
 * Fetch or create a direct conversation between two users
 */
export async function getOrCreateDirectConversation(
  currentUser: { uid: string; displayName: string; photoURL?: string; nativeLanguage?: string },
  targetUser: { uid: string; displayName: string; photoURL?: string; nativeLanguage?: string },
  retentionMode: 'saved' | 'temporary' = 'saved'
): Promise<string> {
  if (currentUser.uid === targetUser.uid) {
    throw new Error('You cannot start a direct conversation with yourself.');
  }

  const conversationId = getDirectConversationId(currentUser.uid, targetUser.uid);
  const convRef = doc(db, 'conversations', conversationId);

  try {
    const snap = await getDoc(convRef);
    if (snap.exists()) {
      return conversationId;
    }

    // Create new direct conversation
    const newConv: FirestoreConversation = {
      id: conversationId,
      isGroup: false,
      name: targetUser.displayName || 'Language Partner',
      photoURL: targetUser.photoURL || '',
      participantUids: [currentUser.uid, targetUser.uid],
      participants: {
        [currentUser.uid]: {
          displayName: currentUser.displayName,
          photoURL: currentUser.photoURL || '',
          nativeLanguage: currentUser.nativeLanguage || 'English',
        },
        [targetUser.uid]: {
          displayName: targetUser.displayName,
          photoURL: targetUser.photoURL || '',
          nativeLanguage: targetUser.nativeLanguage || 'Spanish',
        },
      },
      adminUids: [],
      lastMessage: 'Conversation started',
      lastMessageSenderId: currentUser.uid,
      lastMessageSenderName: currentUser.displayName,
      lastMessageTime: serverTimestamp(),
      unreadCounts: {
        [currentUser.uid]: 0,
        [targetUser.uid]: 0,
      },
      retentionMode,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };

    await setDoc(convRef, newConv);
    return conversationId;
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `conversations/${conversationId}`);
  }
}

/**
 * Create a new group conversation
 */
export async function createGroupConversation(
  currentUser: { uid: string; displayName: string; photoURL?: string },
  groupName: string,
  members: { uid: string; displayName: string; photoURL?: string }[],
  topic?: string,
  retentionMode: 'saved' | 'temporary' = 'saved'
): Promise<string> {
  const { conversationId } = await createGroupConversationAdvanced({
    currentUser,
    name: groupName,
    topic,
    members,
    retentionMode: retentionMode === 'temporary' ? 'temporary_messages' : 'saved',
    generateInitialInviteLink: false,
  });
  return conversationId;
}

/**
 * Send a real-time message (text and/or media attachment) with authoritative security and delivery tracking
 */
export async function sendTextMessage(
  conversationId: string,
  currentUser: { uid: string; displayName: string; photoURL?: string },
  content: string,
  targetRecipientUid?: string,
  attachment?: FirestoreMessage['attachment'],
  replyTo?: FirestoreMessage['replyTo'],
  clientMessageId?: string
): Promise<FirestoreMessage> {
  const stableClientMsgId = isValidClientMessageId(clientMessageId) ? clientMessageId : undefined;
  let trimmed = content ? content.trim() : '';
  if (!trimmed && !attachment) {
    throw new Error('Message content or attachment is required.');
  }

  // Populate default description if sending attachment without text
  if (!trimmed && attachment) {
    trimmed =
      attachment.type === 'audio'
        ? '🎵 Voice Message'
        : attachment.type === 'video'
        ? '🎥 Video'
        : attachment.type === 'image'
        ? '📷 Photo'
        : '📄 Document';
  }

  const lastMessageText = trimmed;

  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    throw new Error('Network unavailable. Message not sent — check your internet connection and tap Retry.');
  }

  if (!auth.currentUser) {
    throw new Error('Authentication required: Please sign in again to send messages.');
  }

  // 1. If direct conversation and recipient UID provided, always enforce server send/rate-limit/privacy first
  if (targetRecipientUid && targetRecipientUid !== currentUser.uid) {
    try {
      let idToken;
      try {
        idToken = await auth.currentUser?.getIdToken();
      } catch (e) {
        console.warn('[Messaging]: Failed to get ID token, retrying...', e);
        idToken = await auth.currentUser?.getIdToken(true);
      }

      if (idToken) {
        const res = await fetch('/api/messages/send-direct', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${idToken}`,
          },
          body: JSON.stringify({
            recipientUid: targetRecipientUid,
            content: trimmed,
            attachment: attachment || null,
            senderProfile: {
              displayName: currentUser.displayName,
              photoURL: currentUser.photoURL || '',
            },
            replyTo: replyTo || null,
            ...(stableClientMsgId ? { clientMessageId: stableClientMsgId } : {}),
          }),
        });

        const data = await res.json().catch(() => ({}));

        if (res.ok) {
          if (data.success && data.messageId) {
            return {
              id: data.messageId,
              ...(stableClientMsgId ? { clientMessageId: stableClientMsgId } : {}),
              conversationId: data.conversationId || conversationId,
              senderId: currentUser.uid,
              senderName: currentUser.displayName,
              senderPhotoURL: currentUser.photoURL || '',
              content: trimmed,
              timestamp: new Date(),
              status: 'sent',
              expiresAt: typeof data.expiresAt === 'number' ? data.expiresAt : null,
              deliveredTo: [],
              readBy: [currentUser.uid],
              attachment: attachment || null,
              ...(replyTo ? { replyTo } : {}),
            };
          }
          if (!data.delegatedToClient) {
            throw new Error(data.error || 'Failed to send direct message.');
          }
        } else {
          // Never bypass explicit validation, auth, permission, or rate-limit rejections via client fallback
          if ([400, 401, 403, 404, 409, 429].includes(res.status)) {
            throw new Error(
              data.error ||
                (res.status === 429
                  ? 'Too many messages sent. Please slow down and try again.'
                  : 'You do not have permission to send direct messages to this user.')
            );
          }
          // Only fall back to client Firestore rules when Admin Firestore is unavailable/unprovisioned (503)
          if (res.status !== 503 || !data.delegatedToClient) {
            throw new Error(data.error || `Message delivery service failed (${res.status}).`);
          }
          console.warn('[Messaging]: Server Admin Firestore unavailable; falling back to client Firestore with security rules:', data.error);
        }
      }
    } catch (apiErr: any) {
      const msg = String(apiErr?.message || '');
      if (
        msg.includes('permission') ||
        msg.includes('follow') ||
        msg.includes('blocked') ||
        msg.includes('session has ended') ||
        msg.includes('Too many') ||
        msg.includes('Rate limit') ||
        msg.includes('exceeds') ||
        msg.includes('required')
      ) {
        throw apiErr;
      }
      console.warn('[Messaging]: Server direct send network notice, using client Firestore:', apiErr);
    }
  }

  // 2. Direct Firestore fallback (guaranteeing parent conversation doc exists FIRST)
  const convRef = doc(db, 'conversations', conversationId);
  const messagesCol = collection(db, 'conversations', conversationId, 'messages');

  try {
    // Pre-check unified privacy & block policy before fallback write
    if (targetRecipientUid && targetRecipientUid !== currentUser.uid) {
      const perm = await checkMessagingPermission(targetRecipientUid);
      if (!perm.allowed) {
        throw new Error(perm.reason || 'You do not have permission to send direct messages to this user.');
      }
    }
    // Ensure parent conversation document exists and validate group/session/retention rules
    const convSnap = await getDoc(convRef);
    let existingConvData: Partial<FirestoreConversation> | null = convSnap.exists()
      ? (convSnap.data() as FirestoreConversation)
      : null;

    if (existingConvData) {
      const normalizedConvForSend = getConversationDisappearingState(existingConvData).enabled
        ? existingConvData
        : { ...existingConvData, retentionMode: 'saved' as const };
      const groupSendCheck = canUserSendMessageInGroup(normalizedConvForSend, currentUser.uid);
      if (!groupSendCheck.allowed) {
        throw new Error(groupSendCheck.reason || 'Sending messages is currently restricted in this conversation.');
      }
    } else if (conversationId.startsWith('direct_')) {
      const parts = conversationId.replace('direct_', '').split('_');
      if (parts.length === 2) {
        const otherUid = parts[0] === currentUser.uid ? parts[1] : parts[0];
        const otherData = await readVisibleProfile(otherUid).catch(() => null);

        await setDoc(convRef, {
          id: conversationId,
          isGroup: false,
          name: otherData?.displayName || 'Language Partner',
          photoURL: otherData?.photoURL || '',
          participantUids: [currentUser.uid, otherUid],
          participants: {
            [currentUser.uid]: {
              displayName: currentUser.displayName,
              photoURL: currentUser.photoURL || '',
            },
            [otherUid]: {
              displayName: otherData?.displayName || 'Partner',
              photoURL: otherData?.photoURL || '',
            },
          },
          adminUids: [],
          lastMessage: lastMessageText,
          lastMessageSenderId: currentUser.uid,
          lastMessageSenderName: currentUser.displayName,
          lastMessageTime: serverTimestamp(),
          unreadCounts: {
            [currentUser.uid]: 0,
            [otherUid]: 1,
          },
          retentionMode: 'saved',
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
    }

    const computedExpiresAt = computeMessageExpiration(
      existingConvData?.retentionMode,
      existingConvData?.retentionMinutes,
      existingConvData?.retentionPolicy?.global
    );

    const messageDocRef = stableClientMsgId
      ? doc(messagesCol, stableClientMsgId)
      : doc(messagesCol);

    if (stableClientMsgId) {
      const existingMsgSnap = await getDoc(messageDocRef).catch(() => null);
      if (existingMsgSnap && 'exists' in existingMsgSnap && existingMsgSnap.exists()) {
        const existingData = existingMsgSnap.data() as FirestoreMessage;
        if (existingData.senderId === currentUser.uid) {
          return {
            ...existingData,
            id: existingData.id || existingMsgSnap.id,
            clientMessageId: existingData.clientMessageId || stableClientMsgId,
          };
        }
      }
    }

    const messagePayload: any = {
      id: messageDocRef.id,
      ...(stableClientMsgId ? { clientMessageId: stableClientMsgId } : {}),
      conversationId,
      senderId: currentUser.uid,
      senderName: currentUser.displayName,
      senderPhotoURL: currentUser.photoURL || '',
      content: trimmed,
      timestamp: serverTimestamp(),
      status: 'sent',
      deliveredTo: [],
      deliveredAtMap: {},
      readBy: [currentUser.uid],
      readAtMap: { [currentUser.uid]: serverTimestamp() },
      attachment: attachment || null,
    };

    if (computedExpiresAt) {
      messagePayload.expiresAt = computedExpiresAt;
    }
    if (
      getConversationDisappearingState(existingConvData).enabled &&
      existingConvData?.temporarySession?.status === 'active' &&
      existingConvData.temporarySession.id
    ) {
      messagePayload.sessionId = existingConvData.temporarySession.id;
    }

    if (replyTo) {
      messagePayload.replyTo = replyTo;
    }

    await setDoc(messageDocRef, messagePayload);

    // Update conversation metadata & unread counts
    const updatedSnap = await getDoc(convRef);
    if (updatedSnap.exists()) {
      const convData = updatedSnap.data() as FirestoreConversation;
      const updateData: Record<string, any> = {
        lastMessage: lastMessageText,
        lastMessageSenderId: currentUser.uid,
        lastMessageSenderName: currentUser.displayName,
        lastMessageTime: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };

      convData.participantUids?.forEach(uid => {
        if (uid !== currentUser.uid) {
          updateData[`unreadCounts.${uid}`] = increment(1);
        }
      });

      await updateDoc(convRef, updateData);
    }

    return messagePayload;
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `conversations/${conversationId}/messages`);
    throw err;
  }
}

/**
 * Acknowledge receipt/delivery of incoming messages
 */
export async function acknowledgeMessagesDelivered(
  conversationId: string,
  currentUserId: string,
  messages: FirestoreMessage[]
): Promise<void> {
  if (!conversationId || !currentUserId || messages.length === 0) return;

  const unacknowledged = messages.filter(
    m =>
      m.id &&
      !m.isOptimistic &&
      m.status !== 'sending' &&
      m.status !== 'uploading' &&
      m.status !== 'failed' &&
      !m.id.startsWith('temp_') &&
      m.senderId !== currentUserId &&
      (!m.deliveredTo || !m.deliveredTo.includes(currentUserId)) &&
      !inFlightDeliveredAcks.has(`${conversationId}_${m.id}_${currentUserId}`)
  );

  if (unacknowledged.length === 0) return;

  const msgIds = unacknowledged.map(m => m.id);
  msgIds.forEach(id => inFlightDeliveredAcks.add(`${conversationId}_${id}_${currentUserId}`));
  let persisted = false;

  try {
    if (Date.now() >= backgroundReceiptDelegatedUntil) {
      try {
        const idToken = await auth.currentUser?.getIdToken();
        if (idToken) {
          const res = await fetch('/api/messages/acknowledge-delivery', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${idToken}`,
            },
            body: JSON.stringify({ conversationId, messageIds: msgIds }),
          });
          const data = await res.json().catch(() => ({}));
          if (res.ok && data.success && !data.delegatedToClient) {
            persisted = true;
            return;
          }
          if ((res.status === 503 || res.ok) && data.delegatedToClient) {
            backgroundReceiptDelegatedUntil = Date.now() + RECEIPT_DELEGATION_WINDOW_MS;
          } else if (res.status === 403 || res.status === 429) {
            return;
          }
        }
      } catch (err) {
        console.warn('[Messaging]: Server delivery ack notice:', err);
      }
    }

    const batch = writeBatch(db);
    unacknowledged.forEach(m => {
      const msgRef = doc(db, 'conversations', conversationId, 'messages', m.id);
      const updates: any = {
        deliveredTo: arrayUnion(currentUserId),
        [`deliveredAtMap.${currentUserId}`]: serverTimestamp(),
      };
      if (m.status === 'sent') {
        updates.status = 'delivered';
      }
      batch.update(msgRef, updates);
    });
    await batch.commit();
    persisted = true;
  } catch (err) {
    console.warn('[Messaging]: Client delivery ack notice:', err);
  } finally {
    if (!persisted) {
      msgIds.forEach(id => inFlightDeliveredAcks.delete(`${conversationId}_${id}_${currentUserId}`));
    }
  }
}

/**
 * Globally acknowledge delivery across all incoming unread conversations whenever user is online in app,
 * so Condition 3 ("delivered") triggers even if user hasn't opened that specific chat yet.
 */
export async function acknowledgeIncomingConversationsDelivered(
  userId: string,
  conversations: FirestoreConversation[]
): Promise<void> {
  if (!userId || userId === 'user_current' || conversations.length === 0) return;
  if (typeof navigator !== 'undefined' && navigator.onLine === false) return;

  const candidates = conversations.filter(conv => {
    const unread = conv.unreadCounts?.[userId] || 0;
    if (unread <= 0) return false;
    if (conv.lastMessageSenderId === userId) return false;
    const stamp =
      (conv.lastMessageTime?.toMillis?.() || conv.updatedAt?.toMillis?.() || conv.lastMessageTime?.seconds || 0) +
      ':' +
      unread;
    return acknowledgedConvWatermark.get(`${userId}_${conv.id}`) !== stamp;
  });

  if (candidates.length === 0) return;

  await Promise.all(
    candidates.slice(0, 10).map(async conv => {
      const unread = conv.unreadCounts?.[userId] || 0;
      const stamp =
        (conv.lastMessageTime?.toMillis?.() || conv.updatedAt?.toMillis?.() || conv.lastMessageTime?.seconds || 0) +
        ':' +
        unread;
      try {
        const snap = await getDocs(
          query(
            collection(db, 'conversations', conv.id, 'messages'),
            orderBy('timestamp', 'desc'),
            limit(20)
          )
        );
        const recentMsgs = snap.docs.map(d => {
          const data = d.data() as FirestoreMessage;
          return { ...data, id: data.id || d.id };
        });
        await acknowledgeMessagesDelivered(conv.id, userId, recentMsgs);
        acknowledgedConvWatermark.set(`${userId}_${conv.id}`, stamp);
      } catch (err) {
        console.warn('[Messaging]: Global delivery ack notice:', err);
      }
    })
  );
}

/**
 * Mark messages as read by recipient
 */
export async function markMessagesAsRead(
  conversationId: string,
  currentUserId: string,
  messages: FirestoreMessage[],
  sendReadReceipts: boolean = true
): Promise<void> {
  if (!conversationId || !currentUserId) return;

  const unreadMessages = messages.filter(
    m =>
      m.id &&
      !m.isOptimistic &&
      m.status !== 'sending' &&
      m.status !== 'uploading' &&
      m.status !== 'failed' &&
      !m.id.startsWith('temp_') &&
      m.senderId !== currentUserId &&
      (!m.readBy || !m.readBy.includes(currentUserId)) &&
      !inFlightReadAcks.has(`${conversationId}_${m.id}_${currentUserId}`)
  );

  // Even if all messages are already in `readBy` (or conversation is empty), always ensure
  // conversation-level unread counters (`unreadCounts` & `unreadBy`) are cleared so stale badges never persist.
  if (unreadMessages.length === 0) {
    await markConversationAsRead(conversationId, currentUserId);
    return;
  }

  const messageIds = unreadMessages.map(m => m.id);
  messageIds.forEach(id => inFlightReadAcks.add(`${conversationId}_${id}_${currentUserId}`));
  let persisted = false;

  try {
    // 1. Try server endpoint unless temporarily throttled for Starter-Tier receipt batching
    if (Date.now() >= backgroundReceiptDelegatedUntil) {
      try {
        const idToken = await auth.currentUser?.getIdToken();
        if (idToken) {
          const res = await fetch('/api/messages/mark-read', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${idToken}`,
            },
            body: JSON.stringify({ conversationId, messageIds }),
          });
          const data = await res.json().catch(() => ({}));
          if (res.ok && data.success && !data.delegatedToClient && (data.readCount > 0 || !sendReadReceipts)) {
            persisted = true;
            return;
          }
          if ((res.status === 503 || res.ok) && data.delegatedToClient) {
            backgroundReceiptDelegatedUntil = Date.now() + RECEIPT_DELEGATION_WINDOW_MS;
          } else if (res.status === 403 || res.status === 429) {
            return;
          }
        }
      } catch (err) {
        console.warn('[Messaging]: Server mark-read notice:', err);
      }
    }

    // 2. Client-side batch update
    const batch = writeBatch(db);
    const convRef = doc(db, 'conversations', conversationId);

    let latestMsg = unreadMessages[0];
    unreadMessages.forEach(m => {
      const timeM = m.timestamp?.toMillis ? m.timestamp.toMillis() : (m.timestamp?.seconds ? m.timestamp.seconds * 1000 : 0);
      const timeL = latestMsg.timestamp?.toMillis ? latestMsg.timestamp.toMillis() : (latestMsg.timestamp?.seconds ? latestMsg.timestamp.seconds * 1000 : 0);
      if (timeM > timeL) latestMsg = m;
    });

    batch.update(convRef, {
      [`unreadCounts.${currentUserId}`]: 0,
      [`unreadBy.${currentUserId}`]: false,
      [`lastReadMessageId.${currentUserId}`]: latestMsg.id,
      [`lastReadMessageTime.${currentUserId}`]: latestMsg.timestamp || serverTimestamp(),
      updatedAt: serverTimestamp(),
    });

    if (sendReadReceipts) {
      unreadMessages.forEach(m => {
        const msgRef = doc(db, 'conversations', conversationId, 'messages', m.id);
        batch.update(msgRef, {
          readBy: arrayUnion(currentUserId),
          deliveredTo: arrayUnion(currentUserId),
          status: 'read',
          [`readAtMap.${currentUserId}`]: serverTimestamp(),
          [`deliveredAtMap.${currentUserId}`]: m.deliveredAtMap?.[currentUserId] || serverTimestamp(),
        });
      });
    }

    await batch.commit();
    persisted = true;
  } catch (err) {
    console.warn('[Messaging]: Client mark-read error:', err);
  } finally {
    if (!persisted || !sendReadReceipts) {
      messageIds.forEach(id => inFlightReadAcks.delete(`${conversationId}_${id}_${currentUserId}`));
    }
  }
}

/**
 * Mark a conversation as read by the current user
 */
export async function markConversationAsRead(
  conversationId: string,
  currentUserId: string
): Promise<void> {
  if (!conversationId || !currentUserId) return;
  const convRef = doc(db, 'conversations', conversationId);
  try {
    await updateDoc(convRef, {
      [`unreadCounts.${currentUserId}`]: 0,
      [`unreadBy.${currentUserId}`]: false,
    });
  } catch (err) {
    // Ignored
  }
}

/**
 * Subscribe to the real-time conversation list for the active user
 */
export function subscribeToUserConversations(
  userId: string,
  onUpdate: (conversations: FirestoreConversation[], meta?: { rawCount: number; lastDoc: any }) => void,
  onError: (err: any) => void,
  limitCount: number = 60
) {
  const safeLimit = Math.max(20, Math.min(500, Math.floor(limitCount)));
  const q = query(
    collection(db, 'conversations'),
    where('participantUids', 'array-contains', userId),
    limit(safeLimit)
  );

  return onSnapshot(
    q,
    snapshot => {
      const convs: FirestoreConversation[] = snapshot.docs.map(d => {
        const data = d.data() as FirestoreConversation;
        void removeStoredParticipantEmails(d.id, data, userId);
        return normalizeConversationRetentionState({ ...withoutParticipantEmails(data), id: data.id || d.id });
      });
      convs.sort((a, b) => {
        const timeA = a.updatedAt?.toMillis ? a.updatedAt.toMillis() : a.updatedAt?.seconds ? a.updatedAt.seconds * 1000 : 0;
        const timeB = b.updatedAt?.toMillis ? b.updatedAt.toMillis() : b.updatedAt?.seconds ? b.updatedAt.seconds * 1000 : 0;
        return timeB - timeA;
      });
      const lastDoc = snapshot.docs.length > 0 ? snapshot.docs[snapshot.docs.length - 1] : null;
      onUpdate(convs, { rawCount: snapshot.docs.length, lastDoc });
    },
    error => {
      onError(error);
    }
  );
}

/**
 * Paginated one-time fetch for conversations when a user has more than the default real-time window.
 */
export async function fetchUserConversationsPage(
  userId: string,
  limitCount: number = 60,
  startAfterDoc?: any
): Promise<{ conversations: FirestoreConversation[]; lastDoc: any; hasMore: boolean }> {
  if (!userId) return { conversations: [], lastDoc: null, hasMore: false };
  const safeLimit = Math.max(20, Math.min(200, Math.floor(limitCount)));
  const baseCol = collection(db, 'conversations');
  const q = startAfterDoc
    ? query(baseCol, where('participantUids', 'array-contains', userId), startAfter(startAfterDoc), limit(safeLimit))
    : query(baseCol, where('participantUids', 'array-contains', userId), limit(safeLimit));
  const snapshot = await getDocs(q);
  const conversations: FirestoreConversation[] = snapshot.docs.map(d => {
    const data = d.data() as FirestoreConversation;
    void removeStoredParticipantEmails(d.id, data, userId);
    return normalizeConversationRetentionState({ ...withoutParticipantEmails(data), id: data.id || d.id });
  });
  conversations.sort((a, b) => {
    const timeA = a.updatedAt?.toMillis ? a.updatedAt.toMillis() : a.updatedAt?.seconds ? a.updatedAt.seconds * 1000 : 0;
    const timeB = b.updatedAt?.toMillis ? b.updatedAt.toMillis() : b.updatedAt?.seconds ? b.updatedAt.seconds * 1000 : 0;
    return timeB - timeA;
  });
  return {
    conversations,
    lastDoc: snapshot.docs.length > 0 ? snapshot.docs[snapshot.docs.length - 1] : null,
    hasMore: snapshot.size >= safeLimit,
  };
}

/**
 * Subscribe to real-time messages in a specific conversation
 */
export function subscribeToMessages(
  conversationId: string,
  onUpdate: (messages: FirestoreMessage[]) => void,
  onError: (err: any) => void,
  clearedAt?: any
) {
  let q = query(
    collection(db, 'conversations', conversationId, 'messages'),
    orderBy('timestamp', 'asc'),
    limit(100)
  );

  if (clearedAt) {
    q = query(q, where('timestamp', '>', clearedAt));
  }

  return onSnapshot(
    q,
    snapshot => {
      const msgs: FirestoreMessage[] = snapshot.docs.map(d => {
        const data = d.data() as FirestoreMessage;
        return { ...data, id: data.id || d.id };
      });
      onUpdate(filterActiveTemporaryMessages(msgs));
    },
    error => {
      onError(error);
    }
  );
}

/**
 * Fetch discoverable users from server-authoritative /api/discover/people endpoint
 * (enforcing blocks, profileVisibility, fieldVisibility, and PII stripping).
 */
export async function fetchRegisteredUsers(excludeUid?: string): Promise<{
  uid: string;
  displayName: string;
  photoURL?: string;
  bio?: string;
  nativeLanguages?: string[];
  learningLanguages?: string[];
  proficiencyLevels?: Record<string, string>;
  interests?: string[];
  messagePrivacy?: CommunicationPrivacyPolicy;
  profileVisibility?: 'public' | 'partners' | 'private';
  fieldVisibility?: any;
  showOnlineStatus?: boolean;
  countryCode?: string;
  countryFlag?: string;
  countryName?: string;
  gender?: string | null;
  followersCount?: number;
  followingCount?: number;
  hoursSpoken?: number;
  streakDays?: number;
  totalActiveTimeMillis?: number;
  isOnline?: boolean;
  isFollowing?: boolean;
  isFollower?: boolean;
  isMutual?: boolean;
}[]> {
  try {
    const idToken = await auth.currentUser?.getIdToken();
    if (!idToken) return [];
    const res = await fetch('/api/discover/people?limit=40', {
      headers: {
        Authorization: `Bearer ${idToken}`,
        Accept: 'application/json',
      },
    });
    if (!res.ok) return [];
    const payload = await res.json();
    const items = Array.isArray(payload?.items) ? payload.items : [];
    return items.filter((u: any) => !excludeUid || u.uid !== excludeUid);
  } catch (err) {
    console.warn('[Discover]: Could not load discoverable users:', err);
    return [];
  }
}

/**
 * Delete message for me
 */
export async function deleteMessageForMe(
  conversationId: string,
  messageId: string,
  userId: string
): Promise<void> {
  if (!conversationId || !messageId || !userId) return;

  try {
    const idToken = await auth.currentUser?.getIdToken();
    if (idToken) {
      const res = await fetch('/api/messages/delete', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${idToken}`,
        },
        body: JSON.stringify({ conversationId, messageId, mode: 'for_me' }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.success) {
        return;
      }
      if ([400, 401, 403, 404, 429].includes(res.status)) {
        throw new Error(data.error || 'Unable to delete this message.');
      }
      if (res.status !== 503 || !data.delegatedToClient) {
        throw new Error(data.error || `Delete request failed (${res.status}).`);
      }
    }
  } catch (err: any) {
    if (err?.message && !String(err.message).includes('fetch') && !String(err.message).includes('Network')) {
      if (err.message.includes('Unable to') || err.message.includes('Too many') || err.message.includes('participant') || err.message.includes('not found')) {
        throw err;
      }
    }
    console.warn('[Messaging]: Server delete-for-me notice:', err);
  }

  const msgRef = doc(db, 'conversations', conversationId, 'messages', messageId);
  try {
    await updateDoc(msgRef, {
      deletedFor: arrayUnion(userId),
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `conversations/${conversationId}/messages/${messageId}`);
  }
}

/**
 * Delete message for everyone
 */
export async function deleteMessageForEveryone(
  conversationId: string,
  messageId: string,
  currentUserId: string,
  isAdmin: boolean = false
): Promise<void> {
  if (!conversationId || !messageId || !currentUserId) return;

  try {
    const idToken = await auth.currentUser?.getIdToken();
    if (idToken) {
      const res = await fetch('/api/messages/delete', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${idToken}`,
        },
        body: JSON.stringify({ conversationId, messageId, mode: 'for_everyone' }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.success) {
        return;
      }
      if ([400, 401, 403, 404, 429].includes(res.status)) {
        throw new Error(data.error || 'You do not have permission to delete this message for everyone.');
      }
      if (res.status !== 503 || !data.delegatedToClient) {
        throw new Error(data.error || `Delete request failed (${res.status}).`);
      }
    }
  } catch (err: any) {
    if (
      err.message?.includes('permission') ||
      err.message?.includes('Only the original sender') ||
      err.message?.includes('Too many') ||
      err.message?.includes('participant') ||
      err.message?.includes('not found')
    ) {
      throw err;
    }
    console.warn('[Messaging]: Server delete-for-everyone notice:', err);
  }

  const msgRef = doc(db, 'conversations', conversationId, 'messages', messageId);
  try {
    const snap = await getDoc(msgRef);
    if (!snap.exists()) return;
    const data = snap.data();
    
    if (data.senderId !== currentUserId && !isAdmin) {
      throw new Error('You do not have permission to delete this message for everyone.');
    }

    await updateDoc(msgRef, {
      content: '[Message deleted]',
      attachment: null,
      isDeleted: true,
      deletedBy: currentUserId,
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `conversations/${conversationId}/messages/${messageId}`);
  }
}

/**
 * Clear chat messages for current user only
 */
export async function clearConversationMessages(conversationId: string, userId: string): Promise<void> {
  const convRef = doc(db, 'conversations', conversationId);
  try {
    await updateDoc(convRef, {
      [`clearedAt.${userId}`]: serverTimestamp(),
      [`unreadCounts.${userId}`]: 0,
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `conversations/${conversationId}`);
  }
}

/**
 * Delete chat for current user
 */
export async function deleteConversationForUser(conversationId: string, userId: string): Promise<void> {
  if (!conversationId || !userId) return;

  try {
    const idToken = await auth.currentUser?.getIdToken();
    if (idToken) {
      const res = await fetch('/api/messages/delete-chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${idToken}`,
        },
        body: JSON.stringify({ conversationId }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.success) {
        return;
      }
      if ([400, 401, 403, 404, 429].includes(res.status)) {
        throw new Error(data.error || 'Unable to delete this conversation.');
      }
      if (res.status !== 503 || !data.delegatedToClient) {
        throw new Error(data.error || `Delete chat failed (${res.status}).`);
      }
    }
  } catch (err: any) {
    if (err?.message?.includes('Unable to') || err?.message?.includes('Too many') || err?.message?.includes('participant')) {
      throw err;
    }
    console.warn('[Messaging]: Server delete-chat notice:', err);
  }

  const convRef = doc(db, 'conversations', conversationId);
  try {
    await updateDoc(convRef, {
      [`deletedBy.${userId}`]: serverTimestamp(),
      [`clearedAt.${userId}`]: serverTimestamp(),
      [`unreadCounts.${userId}`]: 0,
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `conversations/${conversationId}`);
  }
}

/**
 * Archive or unarchive a conversation
 */
export async function archiveConversation(
  conversationId: string,
  userId: string,
  isArchived: boolean
): Promise<void> {
  const convRef = doc(db, 'conversations', conversationId);
  try {
    await updateDoc(convRef, {
      [`archivedBy.${userId}`]: isArchived,
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `conversations/${conversationId}`);
  }
}

/**
 * Mute or unmute notifications
 */
export async function toggleMuteConversation(
  conversationId: string,
  userId: string,
  isMuted: boolean
): Promise<void> {
  const convRef = doc(db, 'conversations', conversationId);
  try {
    await updateDoc(convRef, {
      [`mutedBy.${userId}`]: isMuted,
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `conversations/${conversationId}`);
  }
}

/**
 * Block a user
 */
export async function blockUser(currentUserId: string, targetUid: string): Promise<void> {
  const blockRef = doc(db, 'users', currentUserId, 'blocks', targetUid);
  try {
    await setDoc(blockRef, {
      blockedUid: targetUid,
      createdAt: serverTimestamp(),
    });
    await setBlockIndexEntry(currentUserId, targetUid, true);
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, `users/${currentUserId}/blocks/${targetUid}`);
  }
}

/**
 * Unblock a user
 */
export async function unblockUser(currentUserId: string, targetUid: string): Promise<void> {
  const blockRef = doc(db, 'users', currentUserId, 'blocks', targetUid);
  try {
    await deleteDoc(blockRef);
    await setBlockIndexEntry(currentUserId, targetUid, false);
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `users/${currentUserId}/blocks/${targetUid}`);
  }
}

/**
 * Report a user or conversation
 */
export async function reportUser(
  reporterId: string,
  targetId: string,
  targetType: 'user' | 'conversation',
  reason: string,
  details?: string
): Promise<void> {
  const reportRef = collection(db, 'reports');
  try {
    await addDoc(reportRef, {
      reporterId,
      targetId,
      targetType,
      reason,
      details: details || '',
      status: 'pending',
      createdAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, 'reports');
  }
}
/**
 * Toggle per-user star status on a specific message (allowed for any conversation participant).
 */
export async function toggleStarMessage(
  conversationId: string,
  messageId: string,
  userId: string,
  currentlyStarred: boolean
): Promise<void> {
  if (!conversationId || !messageId || !userId) return;
  const msgRef = doc(db, 'conversations', conversationId, 'messages', messageId);
  try {
    await updateDoc(msgRef, {
      starredBy: currentlyStarred ? arrayRemove(userId) : arrayUnion(userId),
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `conversations/${conversationId}/messages/${messageId}`);
  }
}

/**
 * Pin or unpin a message inside a conversation.
 */
export async function togglePinConversationMessage(
  conversationId: string,
  userId: string,
  message: FirestoreMessage | null
): Promise<void> {
  if (!conversationId || !userId) return;
  const convRef = doc(db, 'conversations', conversationId);
  try {
    await updateDoc(convRef, {
      pinnedMessage: message
        ? {
            messageId: message.id,
            content: (message.content || '').slice(0, 240),
            senderName: message.senderName || 'Member',
            pinnedBy: userId,
            attachmentType: message.attachment?.type || null,
            pinnedAt: Date.now(),
          }
        : null,
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `conversations/${conversationId}`);
  }
}

/**
 * Toggle pin status for a conversation
 */
export async function togglePinConversation(
  conversationId: string,
  userId: string,
  isPinned: boolean
): Promise<void> {
  const convRef = doc(db, 'conversations', conversationId);
  try {
    await updateDoc(convRef, {
      [`pinnedBy.${userId}`]: isPinned,
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `conversations/${conversationId}`);
  }
}

/**
 * Toggle manual unread status for a conversation
 */
export async function toggleUnreadStatus(
  conversationId: string,
  userId: string,
  isUnread: boolean
): Promise<void> {
  const convRef = doc(db, 'conversations', conversationId);
  try {
    await updateDoc(convRef, {
      [`unreadBy.${userId}`]: isUnread,
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `conversations/${conversationId}`);
  }
}

export interface UpdateDisappearingMessagesParams {
  conversationId: string;
  enabled: boolean;
  minutes?: number | null;
  actor: { uid: string; displayName: string; photoURL?: string };
  participantUids?: string[];
  conversationName?: string;
}

/**
 * Pure helper generating human-readable system notification copy for Disappearing Messages changes.
 */
export function buildDisappearingSystemNoticeText(params: {
  actorName: string;
  prevEnabled: boolean;
  prevMinutes: number | null;
  nextEnabled: boolean;
  nextMinutes: number | null;
}): { timelineText: string; notificationTitle: string; notificationBody: string } {
  const actor = (params.actorName || 'A participant').trim();
  const nextLabel = formatDisappearingDurationLabel(params.nextMinutes);
  const prevLabel = formatDisappearingDurationLabel(params.prevMinutes);

  if (params.nextEnabled && !params.prevEnabled) {
    return {
      timelineText: `${actor} turned ON Disappearing Messages (${nextLabel}). New messages will auto-expire after ${nextLabel}; earlier messages are unchanged.`,
      notificationTitle: 'Disappearing Messages Turned ON',
      notificationBody: `${actor} turned ON Disappearing Messages (${nextLabel}). Applies to new messages only.`,
    };
  }
  if (params.nextEnabled && params.prevEnabled) {
    return {
      timelineText: `${actor} changed Disappearing Messages timer from ${prevLabel} to ${nextLabel}. New messages will auto-expire after ${nextLabel}; earlier messages keep their original timer.`,
      notificationTitle: 'Disappearing Messages Timer Updated',
      notificationBody: `${actor} changed Disappearing Messages timer to ${nextLabel}. Applies to new messages only.`,
    };
  }
  return {
    timelineText: `${actor} turned OFF Disappearing Messages. New messages will be saved normally. Already-expired messages remain gone and earlier messages will not be deleted.`,
    notificationTitle: 'Disappearing Messages Turned OFF',
    notificationBody: `${actor} turned OFF Disappearing Messages. New messages will no longer auto-expire.`,
  };
}

/**
 * Enable, update duration, or disable Disappearing Messages with synchronized Firestore state,
 * a visible centered system message in the timeline, and real-time partner notifications.
 */
export async function updateDisappearingMessagesSetting(
  params: UpdateDisappearingMessagesParams
): Promise<{ enabled: boolean; minutes: number | null; changed: boolean }> {
  const { conversationId, enabled, minutes, actor, conversationName } = params;
  const convRef = doc(db, 'conversations', conversationId);
  const safeMinutes = enabled
    ? Math.min(43200, Math.max(5, Math.round(typeof minutes === 'number' && minutes > 0 ? minutes : 1440)))
    : null;

  try {
    const convSnap = await getDoc(convRef);
    const convData = convSnap.exists() ? (convSnap.data() as FirestoreConversation) : null;
    const prevState = getConversationDisappearingState(convData);

    const needsSavedCleanup =
      !enabled &&
      Boolean(
        convData &&
          (convData.retentionMode !== 'saved' ||
            convData.temporarySession != null ||
            (typeof convData.retentionMinutes === 'number' && convData.retentionMinutes > 0) ||
            (typeof convData.retentionPolicy?.global === 'number' && convData.retentionPolicy.global > 0))
      );

    const noStateChange =
      prevState.enabled === enabled &&
      (!enabled || prevState.minutes === safeMinutes) &&
      !needsSavedCleanup;
    if (noStateChange) {
      return { enabled: prevState.enabled, minutes: prevState.minutes, changed: false };
    }

    const shouldEmitSystemNotice =
      prevState.enabled !== enabled || (enabled && prevState.minutes !== safeMinutes);

    const notices = buildDisappearingSystemNoticeText({
      actorName: actor.displayName || 'Participant',
      prevEnabled: prevState.enabled,
      prevMinutes: prevState.minutes,
      nextEnabled: enabled,
      nextMinutes: safeMinutes,
    });

    const convUpdatePayload: Record<string, any> = {
      [`retentionPolicy.global`]: enabled ? safeMinutes : 0,
      retentionMode: enabled ? 'temporary_messages' : 'saved',
      retentionMinutes: safeMinutes,
      retentionUpdatedBy: actor.uid,
      retentionUpdatedAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };

    if (shouldEmitSystemNotice) {
      convUpdatePayload.lastMessage = notices.timelineText;
      convUpdatePayload.lastMessageSenderId = actor.uid;
      convUpdatePayload.lastMessageSenderName = actor.displayName || 'Member';
      convUpdatePayload.lastMessageTime = serverTimestamp();
    }

    if (!enabled) {
      // When Disappearing Messages is turned OFF, conversation returns to normal saved mode.
      // Clear any active or ended temporary session state so messaging is unblocked and banners are removed.
      convUpdatePayload.temporarySession = null;
    }

    const batch = writeBatch(db);
    batch.update(convRef, convUpdatePayload);

    if (shouldEmitSystemNotice) {
      const sysMsgRef = doc(collection(db, 'conversations', conversationId, 'messages'));
      batch.set(sysMsgRef, {
        id: sysMsgRef.id,
        conversationId,
        senderId: actor.uid,
        senderName: actor.displayName || 'Member',
        senderPhotoURL: actor.photoURL || '',
        content: notices.timelineText,
        messageType: 'system',
        systemEvent: {
          kind: 'disappearing_messages',
          enabled,
          minutes: safeMinutes,
          actorUid: actor.uid,
          actorName: (actor.displayName || 'Member').slice(0, 80),
        },
        timestamp: serverTimestamp(),
        expiresAt: null,
        status: 'sent',
        deliveredTo: [],
        deliveredAtMap: {},
        readBy: [actor.uid],
        readAtMap: { [actor.uid]: serverTimestamp() },
        attachment: null,
      });
    }

    await batch.commit();

    const recipients = shouldEmitSystemNotice
      ? (params.participantUids || convData?.participantUids || [])
          .filter(uid => Boolean(uid) && uid !== actor.uid)
          .slice(0, 30)
      : [];

    if (recipients.length > 0) {
      const bucket = Math.floor(Date.now() / 3000);
      await Promise.allSettled(
        recipients.map(recipientId =>
          createAppNotification({
            recipientId,
            senderId: actor.uid,
            senderName: actor.displayName || 'Member',
            senderAvatar: actor.photoURL || '',
            type: 'disappearing_messages',
            title: conversationName ? `${notices.notificationTitle} (${conversationName})` : notices.notificationTitle,
            body: notices.notificationBody,
            conversationId,
            dedupeKey: `disapp_${conversationId}_${enabled ? safeMinutes : 'off'}_${recipientId}_${bucket}`,
          })
        )
      );
    }

    return { enabled, minutes: safeMinutes, changed: true };
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `conversations/${conversationId}`);
    throw err;
  }
}

/**
 * Set disappearing messages retention policy (delegates to full sync+notification handler when actor is available).
 */
export async function updateRetentionPolicy(
  conversationId: string,
  minutes: number,
  actor?: { uid: string; displayName: string; photoURL?: string },
  participantUids?: string[],
  conversationName?: string
): Promise<void> {
  const effectiveActor =
    actor ||
    (auth.currentUser
      ? {
          uid: auth.currentUser.uid,
          displayName: auth.currentUser.displayName || 'Member',
          photoURL: auth.currentUser.photoURL || '',
        }
      : null);

  if (effectiveActor?.uid) {
    await updateDisappearingMessagesSetting({
      conversationId,
      enabled: minutes > 0,
      minutes: minutes > 0 ? minutes : null,
      actor: effectiveActor,
      participantUids,
      conversationName,
    });
    return;
  }

  const convRef = doc(db, 'conversations', conversationId);
  try {
    const updatePayload: Record<string, any> = {
      [`retentionPolicy.global`]: minutes > 0 ? minutes : 0,
      retentionMode: minutes > 0 ? 'temporary_messages' : 'saved',
      retentionMinutes: minutes > 0 ? minutes : null,
      updatedAt: serverTimestamp(),
    };
    if (minutes <= 0) {
      updatePayload.temporarySession = null;
    }
    await updateDoc(convRef, updatePayload);
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `conversations/${conversationId}`);
  }
}

/**
 * Set curated chat wallpaper token (rejects external URLs or CSS/HTML injection)
 */
export async function updateChatWallpaper(
  conversationId: string,
  userId: string,
  wallpaperToken: string
): Promise<void> {
  if (!isSafeWallpaperValue(wallpaperToken)) {
    throw new Error('Only built-in NixTalk wallpapers are permitted.');
  }
  const convRef = doc(db, 'conversations', conversationId);
  try {
    await updateDoc(convRef, {
      [`wallpaperBy.${userId}`]: wallpaperToken.trim(),
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `conversations/${conversationId}`);
  }
}

/**
 * Log a call history event into the conversation timeline
 */
export async function logCallHistoryMessage(
  caller: { uid: string; displayName: string; photoURL?: string },
  recipient: { uid: string; displayName: string; photoURL?: string },
  callType: 'audio' | 'video',
  callStatus: 'completed' | 'missed' | 'declined' | 'cancelled',
  durationSecs: number = 0
): Promise<void> {
  if (!caller.uid || !recipient.uid) return;
  try {
    const conversationId = getDirectConversationId(caller.uid, recipient.uid);
    await getOrCreateDirectConversation(caller, { uid: recipient.uid, displayName: recipient.displayName || 'Language Partner', photoURL: recipient.photoURL || '' });

    const messagesRef = collection(db, 'conversations', conversationId, 'messages');
    
    let title = callType === 'video' ? 'Video Call' : 'Voice Call';
    if (callStatus === 'missed') title = `Missed ${callType === 'video' ? 'Video' : 'Voice'} Call`;
    if (callStatus === 'declined') title = `Declined ${callType === 'video' ? 'Video' : 'Voice'} Call`;
    if (callStatus === 'cancelled') title = `Cancelled ${callType === 'video' ? 'Video' : 'Voice'} Call`;

    let durationText = '';
    if (durationSecs > 0) {
      const m = Math.floor(durationSecs / 60);
      const s = durationSecs % 60;
      durationText = ` — ${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
    }

    const content = `${title}${durationText}`;

    const messageData = {
      conversationId,
      senderId: caller.uid,
      senderName: caller.displayName,
      senderPhotoURL: caller.photoURL || '',
      content,
      timestamp: serverTimestamp(),
      status: 'sent',
      deliveredTo: [recipient.uid],
      readBy: [caller.uid],
      callInfo: {
        type: callType,
        status: callStatus,
        duration: durationSecs,
      },
    };

    await addDoc(messagesRef, messageData);
    
    const convRef = doc(db, 'conversations', conversationId);
    await updateDoc(convRef, {
      lastMessage: content,
      lastMessageSenderId: caller.uid,
      lastMessageSenderName: caller.displayName,
      lastMessageTime: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    console.warn('[Messaging]: Error logging call history message:', err);
  }
}

// ============================================================================
// PHASE 2 & 3: PRIVACY-BASED GROUP DISCOVERY, ROLES, INVITES, JOIN REQUESTS,
// TEMPORARY MESSAGES & TEMPORARY SESSIONS
// ============================================================================

export interface DiscoverableGroupCandidate {
  uid: string;
  displayName: string;
  username?: string;
  photoURL?: string;
  nativeLanguages?: string[];
  learningLanguages?: string[];
  profileVisibility?: 'public' | 'partners' | 'private';
  groupDiscovery: GroupDiscoverySettings;
  isFollowing: boolean;
  isFollower: boolean;
  isMutual: boolean;
}

/**
 * Fetches candidate members for Step 2 of Group Creation via server-authoritative
 * /api/discover/group-candidates, excluding private/blocked profiles.
 */
export async function fetchDiscoverableGroupCandidates(
  currentUid: string
): Promise<DiscoverableGroupCandidate[]> {
  if (!currentUid) return [];
  try {
    const idToken = await auth.currentUser?.getIdToken();
    if (!idToken) return [];
    const res = await fetch('/api/discover/group-candidates', {
      headers: {
        Authorization: `Bearer ${idToken}`,
        Accept: 'application/json',
      },
    });
    if (!res.ok) return [];
    const payload = await res.json();
    const items = Array.isArray(payload?.items) ? payload.items : [];
    return items.filter((u: any) => u.uid !== currentUid && u.profileVisibility !== 'private');
  } catch (err) {
    console.warn('[Group Discovery]: Could not load candidates:', err);
    return [];
  }
}

function generateInviteCode(length: number = 8): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < length; i++) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return code;
}

export interface CreateAdvancedGroupParams {
  currentUser: { uid: string; displayName: string; photoURL?: string };
  name: string;
  topic?: string;
  category?: string;
  description?: string;
  targetLanguage?: string;
  languageFlag?: string;
  photoURL?: string;
  members: { uid: string; displayName: string; photoURL?: string }[];
  permissions?: Partial<GroupPermissions>;
  retentionMode?: 'saved' | 'temporary_messages';
  retentionMinutes?: number | null;
  startTemporarySessionMinutes?: number | null;
  generateInitialInviteLink?: boolean;
}

/** Whether `uid` lets `actorUid` add them to a group. Firestore rules make the same check. */
export async function acceptsGroupMembership(actorUid: string, uid: string): Promise<boolean> {
  const [profile, settingsDoc, blockDoc] = await Promise.all([
    readVisibleProfile(uid).catch(() => null),
    getDoc(doc(db, 'users', uid, 'privacy', 'settings')).catch(() => null),
    getDoc(doc(db, 'users', uid, 'blocks', actorUid)).catch(() => null),
  ]);
  const settings = settingsDoc?.exists() ? settingsDoc.data() : {};
  const messagePrivacy = profile?.messagePrivacy ?? settings.messagePrivacy;
  const groupDiscovery = profile?.groupDiscovery ?? settings.groupDiscovery;
  return !blockDoc?.exists() && messagePrivacy !== 'nobody' && groupDiscovery?.allowGroupInvitations !== false;
}

/**
 * Phase 2 & 3: Creates a privacy-governed group conversation with owner/admin roles,
 * granular permissions, decoupled history/TTL settings, optional initial session, and deduped notifications.
 */
export async function createGroupConversationAdvanced(
  params: CreateAdvancedGroupParams
): Promise<{ conversationId: string; inviteCode?: string }> {
  const {
    currentUser,
    name,
    topic,
    category,
    description,
    targetLanguage,
    languageFlag,
    photoURL,
    members,
    permissions,
    retentionMode = 'saved',
    retentionMinutes = null,
    startTemporarySessionMinutes = null,
    generateInitialInviteLink = true,
  } = params;

  const conversationId = `group_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
  const convRef = doc(db, 'conversations', conversationId);

  const uniqueMembers = [
    ...new Map(members.filter(m => m.uid && m.uid !== currentUser.uid).map(m => [m.uid, m] as const)).values(),
  ];
  if (uniqueMembers.length < 2) {
    throw new Error('Choose at least two members for a group.');
  }
  const accepts = await Promise.all(uniqueMembers.map(m => acceptsGroupMembership(currentUser.uid, m.uid)));
  const refusing = uniqueMembers.filter((_, i) => !accepts[i]).map(m => m.displayName);
  if (refusing.length > 0) {
    throw new Error(`These people cannot be added because of their privacy settings: ${refusing.join(', ')}. Remove them and try again.`);
  }

  // Firestore rules check the consent of each new member, two when the group is created and then one at a time.
  const firstMembers = uniqueMembers.slice(0, 2);
  const laterMembers = uniqueMembers.slice(2);
  const participantUids = [currentUser.uid, ...firstMembers.map(m => m.uid)];
  const participantsMap: Record<string, FirestoreParticipant> = {
    [currentUser.uid]: {
      displayName: currentUser.displayName,
      photoURL: currentUser.photoURL || '',
    },
  };
  const unreadMap: Record<string, number> = { [currentUser.uid]: 0 };
  const rolesMap: Record<string, GroupRole> = { [currentUser.uid]: 'owner' };

  firstMembers.forEach(m => {
    participantsMap[m.uid] = {
      displayName: m.displayName,
      photoURL: m.photoURL || '',
    };
    unreadMap[m.uid] = 0;
    rolesMap[m.uid] = 'member';
  });

  const mergedPermissions: GroupPermissions = {
    ...DEFAULT_GROUP_PERMISSIONS,
    ...(permissions || {}),
  };

  let temporarySession: TemporarySessionState | null = null;
  if (
    retentionMode === 'temporary_messages' &&
    startTemporarySessionMinutes &&
    startTemporarySessionMinutes > 0
  ) {
    const nowMs = Date.now();
    temporarySession = {
      id: `sess_${nowMs}`,
      status: 'active',
      startedBy: currentUser.uid,
      startedAt: nowMs,
      endsAt: nowMs + startTemporarySessionMinutes * 60_000,
      durationMinutes: startTemporarySessionMinutes,
      autoDeleteAfterMinutes: retentionMinutes || 1440,
    };
  }

  let inviteCode: string | undefined;
  if (generateInitialInviteLink || mergedPermissions.whoCanJoin !== 'invite_only') {
    inviteCode = generateInviteCode(8);
  }

  const newGroup: FirestoreConversation = {
    id: conversationId,
    isGroup: true,
    name: name.trim(),
    topic: topic?.trim() || 'Language Practice Group',
    ...(category?.trim() ? { category: category.trim() } : {}),
    description: description?.trim() || '',
    targetLanguage: targetLanguage || 'Multi-Language',
    languageFlag: languageFlag || '🌐',
    photoURL: photoURL?.trim() || '',
    ownerId: currentUser.uid,
    roles: rolesMap,
    permissions: mergedPermissions,
    participantUids,
    participants: participantsMap,
    adminUids: [currentUser.uid],
    lastMessage: `${currentUser.displayName} created "${name.trim()}"`,
    lastMessageSenderId: currentUser.uid,
    lastMessageSenderName: currentUser.displayName,
    lastMessageTime: serverTimestamp(),
    unreadCounts: unreadMap,
    retentionMode,
    retentionMinutes: retentionMode === 'temporary_messages' ? (retentionMinutes || 1440) : null,
    retentionPolicy: retentionMode === 'temporary_messages' ? { global: retentionMinutes || 1440 } : { global: 0 },
    temporarySession,
    activeInviteCode: inviteCode || null,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(convRef, newGroup);
    for (const m of laterMembers) {
      await updateDoc(convRef, {
        participantUids: arrayUnion(m.uid),
        [`participants.${m.uid}`]: { displayName: m.displayName, photoURL: m.photoURL || '' },
        [`roles.${m.uid}`]: 'member',
        [`unreadCounts.${m.uid}`]: 0,
        updatedAt: serverTimestamp(),
      });
    }

    if (inviteCode) {
      await setDoc(doc(db, 'groupInvites', inviteCode), {
        code: inviteCode,
        groupId: conversationId,
        groupName: name.trim(),
        createdBy: currentUser.uid,
        createdByName: currentUser.displayName,
        createdAt: serverTimestamp(),
        expiresAt: null,
        maxUses: null,
        usesCount: 0,
        revoked: false,
      });
      await publishJoinPolicy(inviteCode, mergedPermissions.whoCanJoin);
    }

    // Dispatch non-duplicate group_invitation notifications to added members (without leaking private message text)
    await Promise.all(
      uniqueMembers.map(member =>
        createAppNotification({
          recipientId: member.uid,
          senderId: currentUser.uid,
          senderName: currentUser.displayName,
          senderAvatar: currentUser.photoURL || '',
          type: 'group_invitation',
          title: `Added to group "${name.trim()}"`,
          body: `${currentUser.displayName} added you to a ${targetLanguage || 'language'} group conversation.`,
          conversationId,
          dedupeKey: `group_add_${conversationId}_${member.uid}`,
        })
      )
    );

    return { conversationId, inviteCode };
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, `conversations/${conversationId}`);
    throw err;
  }
}

export async function updateGroupDetailsAndPermissions(
  groupId: string,
  updates: {
    name?: string;
    topic?: string;
    description?: string;
    targetLanguage?: string;
    permissions?: GroupPermissions;
    retentionMode?: 'saved' | 'temporary_messages';
    retentionMinutes?: number | null;
  },
  actor?: { uid: string; displayName: string; photoURL?: string },
  notifyMemberUids?: string[]
): Promise<void> {
  if (!groupId) return;
  const payload: Record<string, any> = { updatedAt: serverTimestamp() };
  if (updates.name !== undefined) payload.name = updates.name.trim();
  if (updates.topic !== undefined) payload.topic = updates.topic.trim();
  if (updates.description !== undefined) payload.description = updates.description.trim();
  if (updates.targetLanguage !== undefined) payload.targetLanguage = updates.targetLanguage;
  if (updates.permissions !== undefined) payload.permissions = updates.permissions;
  if (updates.retentionMode !== undefined) {
    payload.retentionMode = updates.retentionMode;
    payload.retentionMinutes = updates.retentionMode === 'temporary_messages' ? (updates.retentionMinutes || 1440) : null;
    payload['retentionPolicy.global'] =
      updates.retentionMode === 'temporary_messages' ? (updates.retentionMinutes || 1440) : 0;
    if (updates.retentionMode === 'saved') {
      payload.temporarySession = null;
    }
  } else if (updates.retentionMinutes !== undefined) {
    payload.retentionMinutes = updates.retentionMinutes;
    payload['retentionPolicy.global'] = updates.retentionMinutes || 0;
  }

  try {
    const convRef = doc(db, 'conversations', groupId);
    const existingSnap =
      updates.retentionMode !== undefined || updates.retentionMinutes !== undefined
        ? await getDoc(convRef)
        : null;
    const prevState = existingSnap?.exists()
      ? getConversationDisappearingState(existingSnap.data() as FirestoreConversation)
      : null;

    await updateDoc(convRef, payload);

    if (updates.permissions) {
      const group = await getDoc(convRef);
      const activeCode = (group.data() as FirestoreConversation | undefined)?.activeInviteCode;
      if (activeCode) await publishJoinPolicy(activeCode, updates.permissions.whoCanJoin);
    }

    const retentionRequested =
      updates.retentionMode !== undefined || updates.retentionMinutes !== undefined;
    if (retentionRequested && prevState && actor) {
      const nextEnabled = updates.retentionMode
        ? updates.retentionMode === 'temporary_messages'
        : Boolean(updates.retentionMinutes && updates.retentionMinutes > 0);
      const nextMinutes = nextEnabled
        ? Math.min(43200, Math.max(5, Math.round(updates.retentionMinutes || 1440)))
        : null;
      const retentionChanged =
        prevState.enabled !== nextEnabled || (nextEnabled && prevState.minutes !== nextMinutes);

      if (retentionChanged) {
        const notices = buildDisappearingSystemNoticeText({
          actorName: actor.displayName || 'Admin',
          prevEnabled: prevState.enabled,
          prevMinutes: prevState.minutes,
          nextEnabled,
          nextMinutes,
        });
        const sysMsgRef = doc(collection(db, 'conversations', groupId, 'messages'));
        await setDoc(sysMsgRef, {
          id: sysMsgRef.id,
          conversationId: groupId,
          senderId: actor.uid,
          senderName: actor.displayName || 'Admin',
          senderPhotoURL: actor.photoURL || '',
          content: notices.timelineText,
          messageType: 'system',
          systemEvent: {
            kind: 'disappearing_messages',
            enabled: nextEnabled,
            minutes: nextMinutes,
            actorUid: actor.uid,
            actorName: (actor.displayName || 'Admin').slice(0, 80),
          },
          timestamp: serverTimestamp(),
          expiresAt: null,
          status: 'sent',
          deliveredTo: [],
          deliveredAtMap: {},
          readBy: [actor.uid],
          readAtMap: { [actor.uid]: serverTimestamp() },
          attachment: null,
        });
      }
    }

    if (actor && notifyMemberUids?.length) {
      const bucket = Math.floor(Date.now() / 10000);
      await Promise.all(
        notifyMemberUids
          .filter(uid => uid !== actor.uid)
          .slice(0, 20)
          .map(uid =>
            createAppNotification({
              recipientId: uid,
              senderId: actor.uid,
              senderName: actor.displayName,
              senderAvatar: actor.photoURL || '',
              type: 'group_update',
              title: 'Group settings updated',
              body: `${actor.displayName} updated group settings or Disappearing Messages.`,
              conversationId: groupId,
              dedupeKey: `grp_upd_${groupId}_${uid}_${bucket}`,
            })
          )
      );
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `conversations/${groupId}`);
  }
}

export async function updateGroupMemberRole(
  groupId: string,
  targetUid: string,
  newRole: GroupRole,
  actor: { uid: string; displayName: string; photoURL?: string }
): Promise<void> {
  if (!groupId || !targetUid) return;
  const convRef = doc(db, 'conversations', groupId);
  try {
    await runTransaction(db, async tx => {
      const snap = await tx.get(convRef);
      if (!snap.exists()) throw new Error('Group conversation not found.');
      const data = snap.data() as FirestoreConversation;
      const currentAdmins = new Set(data.adminUids || []);
      if (newRole === 'owner' || newRole === 'admin') {
        currentAdmins.add(targetUid);
      } else {
        currentAdmins.delete(targetUid);
      }

      const updates: Record<string, any> = {
        [`roles.${targetUid}`]: newRole,
        adminUids: Array.from(currentAdmins),
        updatedAt: serverTimestamp(),
      };
      if (newRole === 'owner') {
        updates.ownerId = targetUid;
        if (actor.uid !== targetUid) {
          updates[`roles.${actor.uid}`] = 'admin';
          currentAdmins.add(actor.uid);
          updates.adminUids = Array.from(currentAdmins);
        }
      }
      tx.update(convRef, updates);
    });

    if (targetUid !== actor.uid) {
      await createAppNotification({
        recipientId: targetUid,
        senderId: actor.uid,
        senderName: actor.displayName,
        senderAvatar: actor.photoURL || '',
        type: 'group_update',
        title: `Group role updated to ${newRole}`,
        body: `${actor.displayName} updated your role in the group to ${newRole}.`,
        conversationId: groupId,
        dedupeKey: `grp_role_${groupId}_${targetUid}_${newRole}_${Math.floor(Date.now() / 5000)}`,
      });
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `conversations/${groupId}`);
    throw err;
  }
}

export async function removeGroupMember(
  groupId: string,
  targetUid: string,
  actor: { uid: string; displayName: string }
): Promise<void> {
  if (!groupId || !targetUid) return;
  const convRef = doc(db, 'conversations', groupId);
  try {
    await updateDoc(convRef, {
      participantUids: arrayRemove(targetUid),
      adminUids: arrayRemove(targetUid),
      lastMessage: targetUid === actor.uid ? `${actor.displayName} left the group` : `${actor.displayName} removed a member`,
      lastMessageTime: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `conversations/${groupId}`);
    throw err;
  }
}

/**
 * Copies the group's join setting to its invite, where a joiner can read it. Until that succeeds the invite
 * has no policy and joining asks an admin, which is always safe.
 */
async function publishJoinPolicy(code: string, whoCanJoin: GroupPermissions['whoCanJoin']): Promise<void> {
  await updateDoc(doc(db, 'groupInvites', code), { joinPolicy: whoCanJoin }).catch(err => {
    console.warn('[Group Invite]: Join policy could not be published:', err);
  });
}

export async function createGroupInviteLink(params: {
  groupId: string;
  groupName: string;
  creator: { uid: string; displayName: string };
  expiresInHours?: number | null;
  maxUses?: number | null;
}): Promise<GroupInviteLink> {
  const code = generateInviteCode(8);
  const expiresAt = params.expiresInHours && params.expiresInHours > 0
    ? Date.now() + params.expiresInHours * 3600_000
    : null;

  const inviteDoc: GroupInviteLink = {
    code,
    groupId: params.groupId,
    groupName: params.groupName,
    createdBy: params.creator.uid,
    createdByName: params.creator.displayName,
    createdAt: serverTimestamp(),
    expiresAt,
    maxUses: params.maxUses && params.maxUses > 0 ? params.maxUses : null,
    usesCount: 0,
    revoked: false,
  };

  try {
    await setDoc(doc(db, 'groupInvites', code), inviteDoc);
    await updateDoc(doc(db, 'conversations', params.groupId), {
      activeInviteCode: code,
      updatedAt: serverTimestamp(),
    });
    const group = await getDoc(doc(db, 'conversations', params.groupId));
    const whoCanJoin = (group.data() as FirestoreConversation | undefined)?.permissions?.whoCanJoin;
    if (whoCanJoin) await publishJoinPolicy(code, whoCanJoin);
    return inviteDoc;
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, `groupInvites/${code}`);
    throw err;
  }
}

export async function revokeGroupInviteLink(groupId: string, code: string): Promise<void> {
  if (!code) return;
  try {
    await updateDoc(doc(db, 'groupInvites', code), {
      revoked: true,
    });
    if (groupId) {
      await updateDoc(doc(db, 'conversations', groupId), {
        activeInviteCode: null,
        updatedAt: serverTimestamp(),
      }).catch(() => {});
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `groupInvites/${code}`);
    throw err;
  }
}

export async function getGroupInviteLink(code: string): Promise<GroupInviteLink | null> {
  const normalized = code.trim().toUpperCase();
  if (!normalized) return null;
  const snap = await getDoc(doc(db, 'groupInvites', normalized));
  if (!snap.exists()) return null;
  return snap.data() as GroupInviteLink;
}

export async function joinGroupViaInviteCode(
  rawCode: string,
  user: { uid: string; displayName: string; photoURL?: string; groupDiscovery?: GroupDiscoverySettings }
): Promise<{
  status: 'joined' | 'already_member' | 'pending_approval';
  conversationId: string;
  groupName: string;
}> {
  const code = rawCode.trim().toUpperCase();
  if (!code) throw new Error('Please enter a valid group invite code.');

  const inviteRef = doc(db, 'groupInvites', code);
  const inviteSnap = await getDoc(inviteRef);
  if (!inviteSnap.exists()) {
    throw new Error('This group invitation link does not exist or has expired.');
  }
  const invite = inviteSnap.data() as GroupInviteLink;
  if (invite.revoked) {
    throw new Error('This group invitation link has been revoked by an admin.');
  }
  if (invite.expiresAt && invite.expiresAt <= Date.now()) {
    throw new Error('This group invitation link has expired.');
  }
  if (invite.maxUses && invite.usesCount >= invite.maxUses) {
    throw new Error('This group invitation link has reached its maximum usage limit.');
  }

  const convRef = doc(db, 'conversations', invite.groupId);
  const groupName = invite.groupName || 'Group';
  // Only members may read the group, so a refused read means the user has not joined yet.
  const convSnap = await getDoc(convRef).catch((err: any) => {
    if (err?.code === 'permission-denied') return null;
    throw err;
  });
  if (convSnap?.exists() && (convSnap.data() as FirestoreConversation).participantUids?.includes(user.uid)) {
    return { status: 'already_member', conversationId: invite.groupId, groupName };
  }

  if (invite.joinPolicy === 'invite_only') {
    throw new Error('This group is Invitation Only. Ask a group admin to add you directly.');
  }

  // Without a confirmed open policy an admin decides, so no group is ever entered against its setting.
  if (invite.joinPolicy !== 'open' || user.groupDiscovery?.requireJoinApproval === true) {
    await setDoc(doc(db, 'conversations', invite.groupId, 'joinRequests', user.uid), {
      id: user.uid,
      groupId: invite.groupId,
      userId: user.uid,
      userName: (user.displayName || 'Learner').slice(0, 80),
      userAvatar: user.photoURL || '',
      status: 'pending',
      viaCode: code,
      createdAt: serverTimestamp(),
    });
    await createAppNotification({
      recipientId: invite.createdBy,
      senderId: user.uid,
      senderName: user.displayName,
      senderAvatar: user.photoURL || '',
      type: 'group_join_request',
      title: `Join request for "${groupName}"`,
      body: `${user.displayName} requested to join via invite code ${code}.`,
      conversationId: invite.groupId,
      dedupeKey: `grp_req_${invite.groupId}_${user.uid}`,
    });

    return { status: 'pending_approval', conversationId: invite.groupId, groupName };
  }

  // Open join with valid link
  await runTransaction(db, async tx => {
    const freshInvite = await tx.get(inviteRef);
    const invData = freshInvite.data() as GroupInviteLink;
    if (!freshInvite.exists() || invData.revoked) {
      throw new Error('Invite link is no longer active.');
    }
    if (invData.expiresAt && invData.expiresAt <= Date.now()) {
      throw new Error('Invite link has expired.');
    }
    if (invData.maxUses && invData.usesCount >= invData.maxUses) {
      throw new Error('Invite link usage limit reached.');
    }

    tx.update(convRef, {
      participantUids: arrayUnion(user.uid),
      [`participants.${user.uid}`]: {
        displayName: user.displayName || 'Learner',
        photoURL: user.photoURL || '',
      },
      [`roles.${user.uid}`]: 'member',
      [`unreadCounts.${user.uid}`]: 0,
      lastMessage: `${user.displayName} joined via invite link`,
      lastMessageTime: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    tx.update(inviteRef, { usesCount: increment(1) });
  });

  await createAppNotification({
    recipientId: invite.createdBy,
    senderId: user.uid,
    senderName: user.displayName,
    senderAvatar: user.photoURL || '',
    type: 'group_update',
    title: `${user.displayName} joined "${groupName}"`,
    body: `${user.displayName} joined the group using an invitation link.`,
    conversationId: invite.groupId,
    dedupeKey: `grp_join_${invite.groupId}_${user.uid}`,
  });

  return { status: 'joined', conversationId: invite.groupId, groupName };
}

export function subscribeToGroupJoinRequests(
  groupId: string,
  onUpdate: (requests: GroupJoinRequest[]) => void
) {
  if (!groupId) {
    onUpdate([]);
    return () => {};
  }
  const q = query(
    collection(db, 'conversations', groupId, 'joinRequests'),
    where('status', '==', 'pending'),
    limit(50)
  );
  return onSnapshot(
    q,
    snap => {
      onUpdate(snap.docs.map(d => ({ id: d.id, ...(d.data() as any) } as GroupJoinRequest)));
    },
    err => console.warn('[Join Requests]: Listener warning:', err)
  );
}

export async function approveGroupJoinRequest(
  groupId: string,
  request: GroupJoinRequest,
  actor: { uid: string; displayName: string; photoURL?: string },
  groupName: string
): Promise<void> {
  const convRef = doc(db, 'conversations', groupId);
  const reqRef = doc(db, 'conversations', groupId, 'joinRequests', request.id);
  try {
    await runTransaction(db, async tx => {
      tx.update(reqRef, {
        status: 'approved',
        reviewedAt: serverTimestamp(),
        reviewedBy: actor.uid,
      });
      tx.update(convRef, {
        participantUids: arrayUnion(request.userId),
        [`participants.${request.userId}`]: {
          displayName: request.userName,
          photoURL: request.userAvatar || '',
        },
        [`roles.${request.userId}`]: 'member',
        [`unreadCounts.${request.userId}`]: 0,
        lastMessage: `${request.userName} joined the group`,
        lastMessageTime: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    });

    await createAppNotification({
      recipientId: request.userId,
      senderId: actor.uid,
      senderName: actor.displayName,
      senderAvatar: actor.photoURL || '',
      type: 'group_update',
      title: `Approved to join "${groupName}"`,
      body: `${actor.displayName} approved your request to join "${groupName}".`,
      conversationId: groupId,
      dedupeKey: `grp_approve_${groupId}_${request.userId}`,
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `conversations/${groupId}/joinRequests/${request.id}`);
    throw err;
  }
}

export async function declineGroupJoinRequest(
  groupId: string,
  request: GroupJoinRequest,
  actor: { uid: string; displayName: string; photoURL?: string },
  groupName: string
): Promise<void> {
  const reqRef = doc(db, 'conversations', groupId, 'joinRequests', request.id);
  try {
    await updateDoc(reqRef, {
      status: 'declined',
      reviewedAt: serverTimestamp(),
      reviewedBy: actor.uid,
    });
    await createAppNotification({
      recipientId: request.userId,
      senderId: actor.uid,
      senderName: actor.displayName,
      senderAvatar: actor.photoURL || '',
      type: 'group_update',
      title: `Join request declined`,
      body: `Your request to join "${groupName}" was declined.`,
      conversationId: groupId,
      dedupeKey: `grp_decline_${groupId}_${request.userId}`,
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `conversations/${groupId}/joinRequests/${request.id}`);
    throw err;
  }
}

/**
 * Phase 3: Start a timed Temporary Session (separate from message TTL expiration).
 */
export async function startTemporarySession(
  conversationId: string,
  durationMinutes: number,
  actor: { uid: string; displayName: string },
  autoDeleteAfterMinutes?: number | null
): Promise<TemporarySessionState> {
  const nowMs = Date.now();
  const safeMins = Math.max(5, Math.min(durationMinutes, 7 * 24 * 60));
  const session: TemporarySessionState = {
    id: `sess_${nowMs}`,
    status: 'active',
    startedBy: actor.uid,
    startedAt: nowMs,
    endsAt: nowMs + safeMins * 60_000,
    durationMinutes: safeMins,
    autoDeleteAfterMinutes: autoDeleteAfterMinutes ?? null,
  };
  await updateDoc(doc(db, 'conversations', conversationId), {
    temporarySession: session,
    updatedAt: serverTimestamp(),
  });
  return session;
}

export async function extendTemporarySession(
  conversationId: string,
  currentSession: TemporarySessionState,
  extraMinutes: number
): Promise<TemporarySessionState> {
  const baseMs = Math.max(Date.now(), currentSession.endsAt || Date.now());
  const nextSession: TemporarySessionState = {
    ...currentSession,
    status: 'active',
    endsAt: baseMs + extraMinutes * 60_000,
    durationMinutes: (currentSession.durationMinutes || 0) + extraMinutes,
  };
  await updateDoc(doc(db, 'conversations', conversationId), {
    temporarySession: nextSession,
    updatedAt: serverTimestamp(),
  });
  return nextSession;
}

export async function closeTemporarySession(
  conversationId: string,
  currentSession: TemporarySessionState | null | undefined,
  actor: { uid: string; displayName: string; photoURL?: string },
  notifyUids: string[] = [],
  groupName: string = 'Conversation'
): Promise<void> {
  const nowMs = Date.now();
  const endedSession: TemporarySessionState = {
    id: currentSession?.id || `sess_${nowMs}`,
    startedBy: currentSession?.startedBy || actor.uid,
    startedAt: currentSession?.startedAt || nowMs,
    endsAt: currentSession?.endsAt || nowMs,
    durationMinutes: currentSession?.durationMinutes || 0,
    status: 'ended',
    endedAt: nowMs,
    endedBy: actor.uid,
    autoDeleteAfterMinutes: currentSession?.autoDeleteAfterMinutes ?? null,
  };
  await updateDoc(doc(db, 'conversations', conversationId), {
    temporarySession: endedSession,
    updatedAt: serverTimestamp(),
  });

  await Promise.all(
    notifyUids
      .filter(uid => uid !== actor.uid)
      .slice(0, 25)
      .map(uid =>
        createAppNotification({
          recipientId: uid,
          senderId: actor.uid,
          senderName: actor.displayName,
          senderAvatar: actor.photoURL || '',
          type: 'session_ended',
          title: `Temporary session ended in "${groupName}"`,
          body: `${actor.displayName} closed the temporary session. New messages are paused until restarted.`,
          conversationId,
          dedupeKey: `sess_end_${conversationId}_${endedSession.id}_${uid}`,
        })
      )
  );
}

/**
 * Clear temporary session and return conversation cleanly to normal permanent saved messaging.
 */
export async function clearTemporarySession(
  conversationId: string,
  actor: { uid: string; displayName: string; photoURL?: string },
  participantUids?: string[],
  groupName?: string
): Promise<void> {
  const res = await updateDisappearingMessagesSetting({
    conversationId,
    enabled: false,
    minutes: null,
    actor,
    participantUids,
    conversationName: groupName,
  });
  if (!res.changed) {
    await updateDoc(doc(db, 'conversations', conversationId), {
      retentionMode: 'saved',
      retentionMinutes: null,
      'retentionPolicy.global': 0,
      temporarySession: null,
      updatedAt: serverTimestamp(),
    });
  }
}
