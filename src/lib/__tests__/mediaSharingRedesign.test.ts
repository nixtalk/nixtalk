import { describe, it, expect, vi } from 'vitest';
import fs from 'fs';
import path from 'path';
import {
  MediaQueueItem,
  MAX_MEDIA_QUEUE_ITEMS,
  MAX_ATTACHMENT_SIZE_BYTES,
  appendFilesToMediaQueue,
  removeMediaQueueItem,
  revokeMediaQueueUrls,
  computeOverallQueueProgress,
  collectConversationImageGallery,
  validateAndClassifyMediaFile,
} from '../mediaQueueHelpers';
import {
  FirestoreMessage,
  generateClientMessageId,
  reconcileConversationMessages,
} from '../messagingService';
import {
  LONG_PRESS_DURATION_MS,
  shouldCancelLongPress,
  clampContextMenuPosition,
  getMenuDismissalUpdates,
} from '../chatUiHelpers';
import { canDeleteMessageForEveryone } from '../../components/chat/MessageItem';
import { extractCloudinaryAssetFromUrl } from '../storageService';

const makeFakeFile = (name: string, type: string, sizeBytes: number): File => {
  const bytes = new Uint8Array(Math.min(sizeBytes, 64));
  const f = new File([bytes], name, { type });
  Object.defineProperty(f, 'size', { value: sizeBytes, configurable: true });
  return f;
};

describe('NixTalk Premium Media Sharing & Attachment Redesign', () => {
  describe('1. Multi-Image & Multi-Video Selection Validation', () => {
    it('queues multiple images and multiple videos with unique IDs and original video sizes', () => {
      const img1 = makeFakeFile('trip1.jpg', 'image/jpeg', 600 * 1024);
      const img2 = makeFakeFile('trip2.png', 'image/png', 1.4 * 1024 * 1024);
      const vid1 = makeFakeFile('lesson_clip.mp4', 'video/mp4', 6.5 * 1024 * 1024);
      const vid2 = makeFakeFile('pronunciation.mov', 'video/quicktime', 9.2 * 1024 * 1024);

      let urlCounter = 0;
      const createUrl = () => `blob:mock_${++urlCounter}`;

      const res1 = appendFilesToMediaQueue({
        existing: [],
        files: [img1, img2],
        source: 'gallery',
        createPreviewUrl: createUrl,
      });

      expect(res1.addedCount).toBe(2);
      expect(res1.rejected).toHaveLength(0);
      expect(res1.nextQueue.map(q => q.kind)).toEqual(['image', 'image']);

      const res2 = appendFilesToMediaQueue({
        existing: res1.nextQueue,
        files: [vid1, vid2],
        source: 'video',
        createPreviewUrl: createUrl,
      });

      expect(res2.addedCount).toBe(2);
      expect(res2.nextQueue).toHaveLength(4);
      expect(res2.nextQueue.map(q => q.kind)).toEqual(['image', 'image', 'video', 'video']);
      // Preserves exact original video byte sizes (never compressed/transcoded)
      expect(res2.nextQueue[2].sizeBytes).toBe(6.5 * 1024 * 1024);
      expect(res2.nextQueue[3].sizeBytes).toBe(9.2 * 1024 * 1024);
      // Distinct clientMessageIds
      const ids = new Set(res2.nextQueue.map(q => q.clientMessageId));
      expect(ids.size).toBe(4);
    });

    it('rejects oversized (>15MB), SVG, and dangerous files while keeping valid items in batch', () => {
      const validPhoto = makeFakeFile('ok.webp', 'image/webp', 250 * 1024);
      const hugeVideo = makeFakeFile('4k_raw.mp4', 'video/mp4', MAX_ATTACHMENT_SIZE_BYTES + 1024);
      const svgFile = makeFakeFile('vector.svg', 'image/svg+xml', 4096);
      const exeFile = makeFakeFile('payload.exe', 'application/octet-stream', 4096);

      const res = appendFilesToMediaQueue({
        existing: [],
        files: [validPhoto, hugeVideo, svgFile, exeFile],
        source: 'gallery',
        createPreviewUrl: () => 'blob:ok',
      });

      expect(res.addedCount).toBe(1);
      expect(res.nextQueue[0].name).toBe('ok.webp');
      expect(res.rejected).toHaveLength(3);
      expect(validateAndClassifyMediaFile(hugeVideo).valid).toBe(false);
    });
  });

  describe('2. Add More Accumulation, Queue Removal & Cancel Cleanup', () => {
    it('Add More preserves previously selected items across Photos, Camera, Videos, and Documents', () => {
      let idx = 0;
      const mkUrl = () => `blob:item_${++idx}`;

      const step1 = appendFilesToMediaQueue({
        existing: [],
        files: [makeFakeFile('a.jpg', 'image/jpeg', 120_000)],
        source: 'gallery',
        createPreviewUrl: mkUrl,
      });
      const step2 = appendFilesToMediaQueue({
        existing: step1.nextQueue,
        files: [makeFakeFile('camera_photo_1.jpg', 'image/jpeg', 340_000)],
        source: 'camera',
        createPreviewUrl: mkUrl,
      });
      const step3 = appendFilesToMediaQueue({
        existing: step2.nextQueue,
        files: [makeFakeFile('notes.pdf', 'application/pdf', 512_000)],
        source: 'document',
        createPreviewUrl: mkUrl,
      });

      expect(step3.nextQueue).toHaveLength(3);
      expect(step3.nextQueue.map(i => i.source)).toEqual(['gallery', 'camera', 'document']);
      // Document items do not require blob preview URLs
      expect(step3.nextQueue[2].previewUrl).toBe('');
    });

    it('removes a single item from the queue accurately and caps at MAX_MEDIA_QUEUE_ITEMS', () => {
      const files = Array.from({ length: MAX_MEDIA_QUEUE_ITEMS + 3 }, (_, i) =>
        makeFakeFile(`img_${i}.jpg`, 'image/jpeg', 10_000)
      );
      const res = appendFilesToMediaQueue({
        existing: [],
        files,
        source: 'gallery',
        createPreviewUrl: f => `blob:${f.name}`,
      });

      expect(res.nextQueue).toHaveLength(MAX_MEDIA_QUEUE_ITEMS);
      expect(res.truncatedCount).toBe(3);

      const targetId = res.nextQueue[2].id;
      const removed = removeMediaQueueItem(res.nextQueue, targetId);
      expect(removed.removedItem?.id).toBe(targetId);
      expect(removed.nextQueue).toHaveLength(MAX_MEDIA_QUEUE_ITEMS - 1);
      expect(removed.nextQueue.some(i => i.id === targetId)).toBe(false);
    });

    it('revokes blob preview URLs on queue cancel without throwing', () => {
      const revokeSpy = vi.spyOn(URL, 'revokeObjectURL').mockImplementation(() => {});
      const items: MediaQueueItem[] = [
        {
          id: 'q1',
          clientMessageId: generateClientMessageId(),
          file: makeFakeFile('1.jpg', 'image/jpeg', 1000),
          kind: 'image',
          previewUrl: 'blob:http://localhost/1',
          name: '1.jpg',
          sizeBytes: 1000,
          formattedSize: '1 KB',
          status: 'queued',
          progress: 0,
          source: 'gallery',
        },
        {
          id: 'q2',
          clientMessageId: generateClientMessageId(),
          file: makeFakeFile('2.pdf', 'application/pdf', 2000),
          kind: 'document',
          previewUrl: '',
          name: '2.pdf',
          sizeBytes: 2000,
          formattedSize: '2 KB',
          status: 'queued',
          progress: 0,
          source: 'document',
        },
      ];

      revokeMediaQueueUrls(items);
      expect(revokeSpy).toHaveBeenCalledTimes(1);
      expect(revokeSpy).toHaveBeenCalledWith('blob:http://localhost/1');
      revokeSpy.mockRestore();
    });
  });

  describe('3. Batch Progress, Partial Failure & Zero-Duplicate Retry', () => {
    it('computes accurate overall progress across queued, uploading, sent, and failed items', () => {
      const mkItem = (status: MediaQueueItem['status'], progress: number): MediaQueueItem => ({
        id: Math.random().toString(),
        clientMessageId: generateClientMessageId(),
        file: makeFakeFile('x.jpg', 'image/jpeg', 1000),
        kind: 'image',
        previewUrl: 'blob:x',
        name: 'x.jpg',
        sizeBytes: 1000,
        formattedSize: '1 KB',
        status,
        progress,
        source: 'gallery',
      });

      expect(computeOverallQueueProgress([])).toBe(0);
      expect(
        computeOverallQueueProgress([
          mkItem('sent', 100),
          mkItem('uploading', 50),
          mkItem('queued', 0),
          mkItem('failed', 0),
        ])
      ).toBe(38); // (100 + 50 + 0 + 0) / 4 = 37.5 -> 38
    });

    it('keeps failed upload item retryable without duplicating already-succeeded items', () => {
      const c1 = generateClientMessageId();
      const c2 = generateClientMessageId();
      const c3 = generateClientMessageId();

      const makePending = (cId: string, status: FirestoreMessage['status'], url: string): FirestoreMessage => ({
        id: cId,
        clientMessageId: cId,
        isOptimistic: true,
        conversationId: 'direct_u1_u2',
        senderId: 'u1',
        senderName: 'Alice',
        content: '',
        timestamp: 1700000000000,
        status,
        readBy: ['u1'],
        attachment: {
          type: 'image',
          url,
          name: `${cId}.jpg`,
          publicId: status === 'sent' ? `nixtalk_chats/direct_u1_u2/${cId}` : undefined,
          resourceType: status === 'sent' ? 'image' : undefined,
        },
      });

      // c1 and c3 confirmed in Firestore snapshot; c2 failed locally
      const serverSnapshot: FirestoreMessage[] = [
        makePending(c1, 'sent', 'https://res.cloudinary.com/demo/image/upload/v1/nixtalk_chats/direct_u1_u2/p1.jpg'),
        makePending(c3, 'sent', 'https://res.cloudinary.com/demo/image/upload/v1/nixtalk_chats/direct_u1_u2/p3.jpg'),
      ];
      const pendingLocal: FirestoreMessage[] = [
        makePending(c1, 'uploading', 'blob:p1'),
        makePending(c2, 'failed', 'blob:p2'),
        makePending(c3, 'uploading', 'blob:p3'),
      ];

      const viewAfterPartialFail = reconcileConversationMessages(serverSnapshot, pendingLocal);
      expect(viewAfterPartialFail).toHaveLength(3);
      expect(viewAfterPartialFail.find(m => m.clientMessageId === c1)?.status).toBe('sent');
      expect(viewAfterPartialFail.find(m => m.clientMessageId === c2)?.status).toBe('failed');
      expect(viewAfterPartialFail.find(m => m.clientMessageId === c3)?.status).toBe('sent');

      // Retry only c2 -> c2 lands in Firestore snapshot; zero duplicates!
      const serverAfterRetry: FirestoreMessage[] = [
        ...serverSnapshot,
        makePending(c2, 'sent', 'https://res.cloudinary.com/demo/image/upload/v1/nixtalk_chats/direct_u1_u2/p2.jpg'),
      ];
      const viewAfterRetry = reconcileConversationMessages(serverAfterRetry, [pendingLocal[1]]);
      expect(viewAfterRetry).toHaveLength(3);
      expect(viewAfterRetry.every(m => m.status === 'sent')).toBe(true);
    });

    it('preserves Cloudinary publicId and resourceType metadata extraction for cleanup', () => {
      const imgMeta = extractCloudinaryAssetFromUrl(
        'https://res.cloudinary.com/cz4tbfye/image/upload/v1732500000/nixtalk_chats/direct_u1_u2/photo.jpg'
      );
      expect(imgMeta).toEqual({
        publicId: 'nixtalk_chats/direct_u1_u2/photo',
        resourceType: 'image',
      });

      const vidMeta = extractCloudinaryAssetFromUrl(
        'https://res.cloudinary.com/cz4tbfye/video/upload/v1732500000/nixtalk_chats/direct_u1_u2/clip.mp4'
      );
      expect(vidMeta).toEqual({
        publicId: 'nixtalk_chats/direct_u1_u2/clip',
        resourceType: 'video',
      });

      const rawMeta = extractCloudinaryAssetFromUrl(
        'https://res.cloudinary.com/cz4tbfye/raw/upload/v1732500000/nixtalk_chats/direct_u1_u2/notes.pdf'
      );
      expect(rawMeta).toEqual({
        publicId: 'nixtalk_chats/direct_u1_u2/notes.pdf',
        resourceType: 'raw',
      });
    });
  });

  describe('4. Lightbox Image Gallery Collection & Navigation', () => {
    it('collects non-deleted image attachments in chronological order for swipe/prev/next navigation', () => {
      const msgs: FirestoreMessage[] = [
        {
          id: 'm1',
          conversationId: 'c1',
          senderId: 'u1',
          senderName: 'Alice',
          content: '',
          timestamp: 1000,
          status: 'sent',
          readBy: ['u1'],
          attachment: { type: 'image', url: 'https://cdn/1.jpg', name: '1.jpg' },
        },
        {
          id: 'm2',
          conversationId: 'c1',
          senderId: 'u2',
          senderName: 'Bob',
          content: '',
          timestamp: 2000,
          status: 'sent',
          readBy: ['u2'],
          attachment: { type: 'video', url: 'https://cdn/clip.mp4', name: 'clip.mp4' },
        },
        {
          id: 'm3',
          conversationId: 'c1',
          senderId: 'u1',
          senderName: 'Alice',
          content: '[Message deleted]',
          timestamp: 3000,
          status: 'sent',
          readBy: ['u1'],
          isDeleted: true,
          attachment: null,
        },
        {
          id: 'm4',
          conversationId: 'c1',
          senderId: 'u2',
          senderName: 'Bob',
          content: '',
          timestamp: 4000,
          status: 'sent',
          readBy: ['u2'],
          attachment: { type: 'image', url: 'https://cdn/2.png', name: '2.png' },
        },
      ];

      const gallery = collectConversationImageGallery(msgs);
      expect(gallery).toHaveLength(2);
      expect(gallery.map(g => g.url)).toEqual(['https://cdn/1.jpg', 'https://cdn/2.png']);
    });
  });

  describe('5. Long-Press, Right-Click, 3-Dot Actions & Unauthorized Deletion Prevention', () => {
    it('enforces long-press timing and scroll-move cancellation', () => {
      expect(LONG_PRESS_DURATION_MS).toBeGreaterThanOrEqual(450);
      expect(shouldCancelLongPress(100, 100, 104, 105)).toBe(false);
      expect(shouldCancelLongPress(100, 100, 100, 118)).toBe(true);
    });

    it('prevents unauthorized users from seeing/triggering Delete for Everyone', () => {
      const aliceMsg: Pick<FirestoreMessage, 'senderId' | 'isDeleted'> = {
        senderId: 'user_alice',
        isDeleted: false,
      };

      expect(canDeleteMessageForEveryone(aliceMsg, 'user_alice')).toBe(true);
      expect(canDeleteMessageForEveryone(aliceMsg, 'user_bob')).toBe(false);
      expect(canDeleteMessageForEveryone(aliceMsg, null)).toBe(false);
      expect(
        canDeleteMessageForEveryone({ senderId: 'user_alice', isDeleted: true }, 'user_alice')
      ).toBe(false);
    });

    it('keeps context menus within viewport and closes reliably on outside tap', () => {
      const pos = clampContextMenuPosition(410, 820, 208, 320, 390, 844);
      expect(pos.left).toBeLessThanOrEqual(390 - 208 - 12);
      expect(pos.top).toBeLessThanOrEqual(844 - 320 - 12);

      expect(
        getMenuDismissalUpdates({
          showChatMenu: false,
          inChatMenu: false,
          convRowMenuId: null,
          inConvRowMenu: false,
          onSameConvRowTrigger: false,
          openMessageMenuId: 'm_9',
          inMessageMenu: false,
        })
      ).toEqual({
        closeChatMenu: false,
        closeConvRowMenu: false,
        closeMessageMenu: true,
      });
    });
  });

  describe('6. Component Integration Contracts', () => {
    it('ChatsScreen wires multi-select file inputs, camera confirmation flow, queue sheet, lightbox, and message actions', () => {
      const chatsScreenSrc = fs.readFileSync(
        path.resolve('src/components/screens/ChatsScreen.tsx'),
        'utf8'
      );
      expect(chatsScreenSrc).toContain('MediaSharingSheet');
      expect(chatsScreenSrc).toContain('CameraCaptureModal');
      expect(chatsScreenSrc).toContain('MultiMediaPreviewSheet');
      expect(chatsScreenSrc).toContain('ImageLightboxModal');
      expect(chatsScreenSrc).toContain('ForwardMessageModal');
      expect(chatsScreenSrc).toContain('MessageInfoModal');
      expect(chatsScreenSrc).toContain('onVideoFullscreen');
      expect(chatsScreenSrc).toContain('onCopyMessage={handleCopyMessage}');
      expect(chatsScreenSrc).toContain('onToggleStarMessage={handleToggleStarMessage}');
      expect(chatsScreenSrc).toContain('onTogglePinMessage={handleTogglePinMessage}');
      // Multi-select enabled on gallery, video, and document inputs
      expect((chatsScreenSrc.match(/\bmultiple\b/g) || []).length).toBeGreaterThanOrEqual(3);
    });

    it('MessageItem supports touch long-press and desktop contextmenu without auto-playing videos', () => {
      const messageItemSrc = fs.readFileSync(
        path.resolve('src/components/chat/MessageItem.tsx'),
        'utf8'
      );
      expect(messageItemSrc).toContain('onTouchStart={handleBubbleTouchStart}');
      expect(messageItemSrc).toContain('onTouchMove={handleBubbleTouchMove}');
      expect(messageItemSrc).toContain('onContextMenu={handleBubbleContextMenu}');
      expect(messageItemSrc).toContain("closest('button, a, video, audio, input')");
      expect(messageItemSrc).toContain('allowDeleteForEveryone');
    });

    it('storageService preserves original video files without image compression', () => {
      const storageSrc = fs.readFileSync(
        path.resolve('src/lib/storageService.ts'),
        'utf8'
      );
      expect(storageSrc).toContain("type === 'image' ? await compressImageIfNeeded(rawFile) : rawFile");
    });
  });
});
