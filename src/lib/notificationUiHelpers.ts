import { AppNotification, ConversationInvitation } from '../types';

const SEEN_INVITATIONS_STORAGE_PREFIX = 'nixtalk_seen_invitations_';
const MAX_STORED_SEEN_IDS = 200;

export interface UnseenNotificationSummary {
  unseenCount: number;
  unseenNotificationIds: string[];
  unseenInvitationIds: string[];
  shouldShakeBell: boolean;
}

/**
 * Computes the accurate unseen badge count & bell shake state.
 * - Pending incoming invitations already viewed by the user (in `seenInvitationIds`) are NOT recounted.
 * - Notifications marked `read: true` are NOT recounted.
 * - Duplicate `conversation_invitation` notifications whose invitation is still pending are deduplicated
 *   against `incomingInvitations` so one request is never counted twice.
 */
export function computeUnseenNotificationSummary(params: {
  notifications: AppNotification[];
  incomingInvitations: ConversationInvitation[];
  seenInvitationIds: ReadonlySet<string> | string[];
  isNotificationsOpen?: boolean;
}): UnseenNotificationSummary {
  const seenSet =
    params.seenInvitationIds instanceof Set
      ? params.seenInvitationIds
      : new Set(params.seenInvitationIds);

  const pendingInvIds = new Set(params.incomingInvitations.map(i => i.id));

  const unseenInvitationIds = params.incomingInvitations
    .filter(inv => !seenSet.has(inv.id))
    .map(inv => inv.id);

  const unseenNotificationIds = params.notifications
    .filter(
      n =>
        !n.read &&
        !(n.type === 'conversation_invitation' && n.invitationId && pendingInvIds.has(n.invitationId))
    )
    .map(n => n.id);

  const unseenCount = unseenInvitationIds.length + unseenNotificationIds.length;

  return {
    unseenCount,
    unseenNotificationIds,
    unseenInvitationIds,
    shouldShakeBell: unseenCount > 0 && !params.isNotificationsOpen,
  };
}

/**
 * Returns ALL unread notification document IDs (including hidden duplicate invitation alerts)
 * so opening Notification Center clears every unread Firestore notification cleanly.
 */
export function collectAllUnreadNotificationIds(notifications: AppNotification[]): string[] {
  return notifications.filter(n => !n.read && Boolean(n.id)).map(n => n.id);
}

export function loadSeenInvitationIds(userId?: string | null): Set<string> {
  if (!userId || typeof window === 'undefined' || !window.localStorage) {
    return new Set();
  }
  try {
    const raw = window.localStorage.getItem(`${SEEN_INVITATIONS_STORAGE_PREFIX}${userId}`);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return new Set();
    return new Set(parsed.filter((v): v is string => typeof v === 'string' && v.length > 0));
  } catch {
    return new Set();
  }
}

export function saveSeenInvitationIds(userId: string, ids: ReadonlySet<string>): void {
  if (!userId || typeof window === 'undefined' || !window.localStorage) {
    return;
  }
  try {
    const list = Array.from(ids).slice(-MAX_STORED_SEEN_IDS);
    window.localStorage.setItem(`${SEEN_INVITATIONS_STORAGE_PREFIX}${userId}`, JSON.stringify(list));
  } catch {
    // Ignore storage quota / privacy mode failures
  }
}
