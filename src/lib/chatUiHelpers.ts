import {
  FirestoreConversation,
  getVisibleConversationUnreadCount,
} from './messagingService';

export type ChatListFilter = 'all' | 'direct' | 'groups' | 'unread' | 'archived';

export const LONG_PRESS_DURATION_MS = 480;
export const LONG_PRESS_MOVE_THRESHOLD_PX = 10;

export const getTimestampMillis = (val: any): number => {
  if (!val) return 0;
  if (typeof val.toMillis === 'function') return val.toMillis();
  if (typeof val.seconds === 'number') return val.seconds * 1000;
  if (val instanceof Date) return val.getTime();
  if (typeof val === 'number') return val;
  return 0;
};

export const isConversationDeletedForUser = (
  conv: FirestoreConversation,
  uid: string
): boolean => {
  if (!uid || !conv.deletedBy?.[uid]) return false;
  const deletedTime = getTimestampMillis(conv.deletedBy[uid]);
  const lastTime = getTimestampMillis(conv.lastMessageTime || conv.updatedAt);
  return lastTime <= deletedTime;
};

export const isConversationArchivedForUser = (
  conv: FirestoreConversation,
  uid: string
): boolean => {
  return Boolean(uid && conv.archivedBy?.[uid]);
};

export const isConversationMutedForUser = (
  conv: FirestoreConversation,
  uid: string
): boolean => {
  return Boolean(uid && conv.mutedBy?.[uid]);
};

export const isConversationPinnedForUser = (
  conv: FirestoreConversation,
  uid: string
): boolean => {
  return Boolean(uid && conv.pinnedBy?.[uid]);
};

export interface FilterConversationsResult {
  conversations: FirestoreConversation[];
  archivedCount: number;
}

export function filterAndSortConversations(params: {
  conversations: FirestoreConversation[];
  uid: string;
  searchQuery: string;
  filterType: ChatListFilter;
  getPartnerName?: (conv: FirestoreConversation) => string;
}): FilterConversationsResult {
  const { conversations, uid, searchQuery, filterType, getPartnerName } = params;
  const normalizedQuery = searchQuery.trim().toLowerCase();

  let archivedCount = 0;

  const filtered = conversations
    .filter(conv => {
      if (isConversationDeletedForUser(conv, uid)) return false;

      const isArchived = isConversationArchivedForUser(conv, uid);
      if (isArchived) {
        archivedCount += 1;
      }

      if (filterType === 'archived') {
        if (!isArchived) return false;
      } else if (isArchived) {
        return false;
      }

      const searchTarget = !conv.isGroup
        ? (getPartnerName ? getPartnerName(conv) : conv.name) || ''
        : conv.name || '';

      const matchesSearch =
        !normalizedQuery ||
        searchTarget.toLowerCase().includes(normalizedQuery) ||
        (conv.lastMessage || '').toLowerCase().includes(normalizedQuery);

      if (!matchesSearch) return false;

      if (filterType === 'direct') return !conv.isGroup;
      if (filterType === 'groups') return conv.isGroup;
      if (filterType === 'unread') {
        return getVisibleConversationUnreadCount(conv, uid) > 0;
      }
      return true;
    })
    .sort((a, b) => {
      const isPinnedA = isConversationPinnedForUser(a, uid) ? 1 : 0;
      const isPinnedB = isConversationPinnedForUser(b, uid) ? 1 : 0;
      if (isPinnedA !== isPinnedB) return isPinnedB - isPinnedA;

      const timeA = getTimestampMillis(a.lastMessageTime || a.updatedAt);
      const timeB = getTimestampMillis(b.lastMessageTime || b.updatedAt);
      return timeB - timeA;
    });

  return {
    conversations: filtered,
    archivedCount,
  };
}

export function toggleConversationSelection(
  selectedIds: string[],
  convId: string
): string[] {
  if (!convId) return selectedIds;
  return selectedIds.includes(convId)
    ? selectedIds.filter(id => id !== convId)
    : [...selectedIds, convId];
}

export function shouldCancelLongPress(
  startX: number,
  startY: number,
  currentX: number,
  currentY: number,
  thresholdPx: number = LONG_PRESS_MOVE_THRESHOLD_PX
): boolean {
  const dx = currentX - startX;
  const dy = currentY - startY;
  return Math.hypot(dx, dy) > thresholdPx;
}

export function clampContextMenuPosition(
  x: number,
  y: number,
  menuWidth: number,
  menuHeight: number,
  viewportWidth: number,
  viewportHeight: number,
  padding: number = 12
): { left: number; top: number } {
  const maxLeft = Math.max(padding, viewportWidth - menuWidth - padding);
  const maxTop = Math.max(padding, viewportHeight - menuHeight - padding);
  return {
    left: Math.min(Math.max(padding, x), maxLeft),
    top: Math.min(Math.max(padding, y), maxTop),
  };
}

export interface MenuDismissalInput {
  showChatMenu: boolean;
  inChatMenu: boolean;
  convRowMenuId: string | null;
  inConvRowMenu: boolean;
  onSameConvRowTrigger: boolean;
  openMessageMenuId: string | null;
  inMessageMenu: boolean;
}

export function getMenuDismissalUpdates(input: MenuDismissalInput): {
  closeChatMenu: boolean;
  closeConvRowMenu: boolean;
  closeMessageMenu: boolean;
} {
  return {
    closeChatMenu: input.showChatMenu && !input.inChatMenu,
    closeConvRowMenu:
      Boolean(input.convRowMenuId) && !input.inConvRowMenu && !input.onSameConvRowTrigger,
    closeMessageMenu: Boolean(input.openMessageMenuId) && !input.inMessageMenu,
  };
}
