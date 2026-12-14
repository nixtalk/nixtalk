import { describe, it, expect } from 'vitest';
import fs from 'fs';
import path from 'path';
import {
  FirestoreConversation,
  FirestoreMessage,
  generateClientMessageId,
  isValidClientMessageId,
  reconcileConversationMessages,
  deriveEffectiveMessageStatus,
  getConversationDisappearingState,
} from '../messagingService';
import {
  filterAndSortConversations,
  toggleConversationSelection,
  shouldCancelLongPress,
  clampContextMenuPosition,
  getMenuDismissalUpdates,
} from '../chatUiHelpers';
import { getDocumentPreviewSupported } from '../../components/chat/MessageItem';

describe('NixTalk Chat Reconciliation & UX Helpers', () => {
  describe('Phase 2: Client Message ID & Zero-Duplicate Reconciliation', () => {
    it('generates valid, unique Firestore-safe clientMessageId values', () => {
      const ids = new Set<string>();
      for (let i = 0; i < 50; i++) {
        const id = generateClientMessageId();
        expect(isValidClientMessageId(id)).toBe(true);
        expect(ids.has(id)).toBe(false);
        ids.add(id);
      }
      expect(isValidClientMessageId('')).toBe(false);
      expect(isValidClientMessageId('bad/id')).toBe(false);
      expect(isValidClientMessageId('short')).toBe(false);
    });

    it('reconciles optimistic uploading/sending attachment into confirmed Firestore message with zero duplicate bubbles', () => {
      const clientId = generateClientMessageId();
      const pending: FirestoreMessage = {
        id: clientId,
        clientMessageId: clientId,
        isOptimistic: true,
        conversationId: 'direct_u1_u2',
        senderId: 'u1',
        senderName: 'Alice',
        content: '📷 Photo',
        timestamp: 1700000005000,
        status: 'uploading',
        uploadProgress: 80,
        readBy: ['u1'],
        attachment: {
          type: 'image',
          url: 'blob:local-preview-1',
          name: 'photo.jpg',
        },
      };

      // Step 1: Before Firestore snapshot includes the message
      const beforeSnapshot = reconcileConversationMessages([], [pending]);
      expect(beforeSnapshot).toHaveLength(1);
      expect(beforeSnapshot[0].status).toBe('uploading');

      // Step 2: Firestore onSnapshot emits server doc using clientMessageId as doc ID
      const serverDoc: FirestoreMessage = {
        id: clientId,
        clientMessageId: clientId,
        conversationId: 'direct_u1_u2',
        senderId: 'u1',
        senderName: 'Alice',
        content: '📷 Photo',
        timestamp: 1700000006000,
        status: 'sent',
        deliveredTo: [],
        readBy: ['u1'],
        attachment: {
          type: 'image',
          url: 'https://res.cloudinary.com/demo/image/upload/photo.jpg',
          name: 'photo.jpg',
          publicId: 'nixtalk/photo',
          resourceType: 'image',
        },
      };

      const afterSnapshot = reconcileConversationMessages([serverDoc], [pending]);
      expect(afterSnapshot).toHaveLength(1);
      expect(afterSnapshot[0].attachment?.url).toContain('res.cloudinary.com');
      expect(afterSnapshot[0].status).toBe('sent');
    });

    it('reconciles by clientMessageId even when server doc has a separate document ID', () => {
      const clientId = generateClientMessageId();
      const pending: FirestoreMessage = {
        id: clientId,
        clientMessageId: clientId,
        isOptimistic: true,
        conversationId: 'group_1',
        senderId: 'u1',
        senderName: 'Alice',
        content: '🎥 Video',
        timestamp: 1700000010000,
        status: 'sending',
        readBy: ['u1'],
      };
      const serverDoc: FirestoreMessage = {
        id: 'firestore_auto_doc_999',
        clientMessageId: clientId,
        conversationId: 'group_1',
        senderId: 'u1',
        senderName: 'Alice',
        content: '🎥 Video',
        timestamp: 1700000010500,
        status: 'sent',
        readBy: ['u1'],
      };

      const reconciled = reconcileConversationMessages([serverDoc], [pending]);
      expect(reconciled).toHaveLength(1);
      expect(reconciled[0].id).toBe('firestore_auto_doc_999');
    });

    it('keeps rapid consecutive uploads of identical images or identical texts as distinct messages', () => {
      const c1 = generateClientMessageId();
      const c2 = generateClientMessageId();

      const msg1: FirestoreMessage = {
        id: c1,
        clientMessageId: c1,
        isOptimistic: true,
        conversationId: 'direct_u1_u2',
        senderId: 'u1',
        senderName: 'Alice',
        content: '📷 Photo',
        timestamp: 1700000001000,
        status: 'uploading',
        uploadProgress: 90,
        readBy: ['u1'],
        attachment: { type: 'image', url: 'https://cdn/same.png', name: 'same.png' },
      };

      const msg2: FirestoreMessage = {
        id: c2,
        clientMessageId: c2,
        isOptimistic: true,
        conversationId: 'direct_u1_u2',
        senderId: 'u1',
        senderName: 'Alice',
        content: '📷 Photo',
        timestamp: 1700000001200,
        status: 'uploading',
        uploadProgress: 20,
        readBy: ['u1'],
        attachment: { type: 'image', url: 'https://cdn/same.png', name: 'same.png' },
      };

      const result = reconcileConversationMessages([], [msg1, msg2]);
      expect(result).toHaveLength(2);
      expect(result.map(m => m.clientMessageId)).toEqual([c1, c2]);
    });

    it('preserves uploading status in deriveEffectiveMessageStatus', () => {
      expect(
        deriveEffectiveMessageStatus(
          { senderId: 'u1', status: 'uploading', deliveredTo: [], readBy: ['u1'] },
          ['u1', 'u2']
        )
      ).toBe('uploading');
    });
  });

  describe('Phase 3: Conversation List Filtering, Archive, Deleted Visibility & Selection', () => {
    const uid = 'user_me';
    const baseConvs: FirestoreConversation[] = [
      {
        id: 'conv_active',
        isGroup: false,
        name: 'Elena',
        participantUids: [uid, 'u_elena'],
        participants: { u_elena: { displayName: 'Elena' } },
        adminUids: [],
        lastMessage: 'See you soon',
        lastMessageTime: 2000,
        unreadCounts: { [uid]: 1 },
      },
      {
        id: 'conv_pinned',
        isGroup: true,
        name: 'Spanish Study',
        participantUids: [uid, 'u2'],
        participants: {},
        adminUids: [uid],
        lastMessage: 'Hola',
        lastMessageTime: 1000,
        unreadCounts: { [uid]: 0 },
        pinnedBy: { [uid]: true },
      },
      {
        id: 'conv_archived',
        isGroup: false,
        name: 'Marco',
        participantUids: [uid, 'u_marco'],
        participants: { u_marco: { displayName: 'Marco' } },
        adminUids: [],
        lastMessage: 'Archived thread',
        lastMessageTime: 3000,
        unreadCounts: { [uid]: 0 },
        archivedBy: { [uid]: true },
      },
      {
        id: 'conv_deleted',
        isGroup: false,
        name: 'Deleted Chat',
        participantUids: [uid, 'u_del'],
        participants: { u_del: { displayName: 'Deleted Chat' } },
        adminUids: [],
        lastMessage: 'Old',
        lastMessageTime: 1500,
        unreadCounts: { [uid]: 0 },
        deletedBy: { [uid]: 2000 },
      },
    ];

    it('excludes deleted and archived conversations from main list, pins pinned chats first, and counts archived chats', () => {
      const res = filterAndSortConversations({
        conversations: baseConvs,
        uid,
        searchQuery: '',
        filterType: 'all',
        getPartnerName: c => c.name,
      });

      expect(res.archivedCount).toBe(1);
      expect(res.conversations.map(c => c.id)).toEqual(['conv_pinned', 'conv_active']);
    });

    it('shows archived conversations only in archived view', () => {
      const res = filterAndSortConversations({
        conversations: baseConvs,
        uid,
        searchQuery: '',
        filterType: 'archived',
        getPartnerName: c => c.name,
      });

      expect(res.conversations.map(c => c.id)).toEqual(['conv_archived']);
    });

    it('toggles multi-selection, cancels long-press on scroll movement, and clamps context menus to viewport', () => {
      let selected = toggleConversationSelection([], 'c1');
      selected = toggleConversationSelection(selected, 'c2');
      expect(selected).toEqual(['c1', 'c2']);
      selected = toggleConversationSelection(selected, 'c1');
      expect(selected).toEqual(['c2']);

      expect(shouldCancelLongPress(100, 200, 103, 204)).toBe(false);
      expect(shouldCancelLongPress(100, 200, 100, 225)).toBe(true);

      const clamped = clampContextMenuPosition(350, 700, 224, 340, 390, 844);
      expect(clamped.left).toBeLessThanOrEqual(390 - 224 - 12);
      expect(clamped.top).toBeLessThanOrEqual(844 - 340 - 12);
    });
  });

  describe('Phase 4: Document Preview Support', () => {
    it('supports in-app preview for PDF, TXT, and CSV while falling back for DOCX/ZIP', () => {
      expect(getDocumentPreviewSupported('notes.pdf', 'https://res.cloudinary.com/demo/raw/upload/notes.pdf')).toBe(true);
      expect(getDocumentPreviewSupported('vocab.csv', 'https://cdn/vocab.csv')).toBe(true);
      expect(getDocumentPreviewSupported('lesson.txt', 'https://cdn/lesson.txt')).toBe(true);
      expect(getDocumentPreviewSupported('essay.docx', 'https://cdn/essay.docx')).toBe(false);
    });
  });

  describe('Header Disappearing State & Context Menu Dismissal', () => {
    it('hides Disappearing badge when OFF/saved mode and exposes compact timer state when ON', () => {
      const offSaved = getConversationDisappearingState({ retentionMode: 'saved', retentionMinutes: null });
      expect(offSaved.enabled).toBe(false);

      const offUnset = getConversationDisappearingState({});
      expect(offUnset.enabled).toBe(false);

      const on24h = getConversationDisappearingState({
        retentionMode: 'temporary_messages',
        retentionMinutes: 1440,
      });
      expect(on24h.enabled).toBe(true);
      expect(on24h.label).toBe('24 hours');
    });

    it('closes open menus on outside pointerdown while preserving inside-menu clicks and same-trigger toggles', () => {
      // Outside click closes all open menus
      expect(
        getMenuDismissalUpdates({
          showChatMenu: true,
          inChatMenu: false,
          convRowMenuId: 'conv_1',
          inConvRowMenu: false,
          onSameConvRowTrigger: false,
          openMessageMenuId: 'msg_1',
          inMessageMenu: false,
        })
      ).toEqual({
        closeChatMenu: true,
        closeConvRowMenu: true,
        closeMessageMenu: true,
      });

      // Click inside chat header menu or on header 3-dot button preserves menu for its click handler
      expect(
        getMenuDismissalUpdates({
          showChatMenu: true,
          inChatMenu: true,
          convRowMenuId: null,
          inConvRowMenu: false,
          onSameConvRowTrigger: false,
          openMessageMenuId: null,
          inMessageMenu: false,
        })
      ).toEqual({
        closeChatMenu: false,
        closeConvRowMenu: false,
        closeMessageMenu: false,
      });

      // Click inside message menu or on message 3-dot trigger prevents pointerdown unmount before click executes
      expect(
        getMenuDismissalUpdates({
          showChatMenu: false,
          inChatMenu: false,
          convRowMenuId: null,
          inConvRowMenu: false,
          onSameConvRowTrigger: false,
          openMessageMenuId: 'msg_1',
          inMessageMenu: true,
        })
      ).toEqual({
        closeChatMenu: false,
        closeConvRowMenu: false,
        closeMessageMenu: false,
      });

      // Clicking the same row 3-dot button lets onClick toggle cleanly without immediate reopen race
      expect(
        getMenuDismissalUpdates({
          showChatMenu: false,
          inChatMenu: false,
          convRowMenuId: 'conv_1',
          inConvRowMenu: false,
          onSameConvRowTrigger: true,
          openMessageMenuId: null,
          inMessageMenu: false,
        })
      ).toEqual({
        closeChatMenu: false,
        closeConvRowMenu: false,
        closeMessageMenu: false,
      });
    });

    it('portals mobile message context menu with data-message-menu-container, elevates open row z-[200], and includes video/* picker accept', () => {
      const msgItemSrc = fs.readFileSync(
        path.resolve(__dirname, '../../components/chat/MessageItem.tsx'),
        'utf8'
      );
      expect(msgItemSrc).toContain('createPortal(mobileSheet, document.body)');
      const portalStart = msgItemSrc.indexOf('const mobileSheet');
      const portalBlock = msgItemSrc.slice(portalStart, portalStart + 350);
      expect(portalBlock).toContain('data-message-menu-container');
      expect(msgItemSrc).toContain("isMenuOpen ? 'z-[200]' : ''");
      expect(msgItemSrc).toContain('z-[250]');

      const chatsSrc = fs.readFileSync(
        path.resolve(__dirname, '../../components/screens/ChatsScreen.tsx'),
        'utf8'
      );
      expect(chatsSrc).toContain('accept="video/*,video/mp4');
    });
  });
});
