import { describe, it, expect, beforeEach } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import {
  getOptimizedCloudinaryUrl,
  getOptimizedCloudinaryVideoPoster,
  isCloudinaryDeliveryUrl,
} from '../cloudinaryUrl';
import { buildUploadFingerprint, clearRecentUploadCache } from '../storageService';

describe('Group A Free Optimizations & Cloudinary Preservation', () => {
  beforeEach(() => {
    clearRecentUploadCache();
  });

  describe('Cloudinary render-time URL optimization', () => {
    const sampleImageUrl =
      'https://res.cloudinary.com/demo/image/upload/v1700000000/nixtalk_profiles/avatar_1.png';
    const sampleVideoUrl =
      'https://res.cloudinary.com/demo/video/upload/v1700000000/nixtalk_stories/clip_1.mp4';
    const sampleRawUrl =
      'https://res.cloudinary.com/demo/raw/upload/v1700000000/nixtalk_docs/notes.pdf';

    it('detects valid Cloudinary delivery URLs and rejects unrelated origins', () => {
      expect(isCloudinaryDeliveryUrl(sampleImageUrl)).toBe(true);
      expect(isCloudinaryDeliveryUrl('https://sub.cloudinary.com/x/image/upload/a.jpg')).toBe(true);
      expect(isCloudinaryDeliveryUrl('https://lh3.googleusercontent.com/a/avatar')).toBe(false);
      expect(isCloudinaryDeliveryUrl('/api/profile-photo/uid123')).toBe(false);
      expect(isCloudinaryDeliveryUrl('data:image/png;base64,iVBOR')).toBe(false);
      expect(isCloudinaryDeliveryUrl('https://evil-cloudinary.com.example.org/image/upload/a.png')).toBe(false);
      expect(isCloudinaryDeliveryUrl(null)).toBe(false);
      expect(isCloudinaryDeliveryUrl(undefined)).toBe(false);
    });

    it('applies f_auto, q_auto, and responsive width caps for image presets', () => {
      expect(getOptimizedCloudinaryUrl(sampleImageUrl, 'avatar_sm')).toBe(
        'https://res.cloudinary.com/demo/image/upload/f_auto,q_auto,w_96,h_96,c_fill,g_face/v1700000000/nixtalk_profiles/avatar_1.png'
      );
      expect(getOptimizedCloudinaryUrl(sampleImageUrl, 'avatar_md')).toBe(
        'https://res.cloudinary.com/demo/image/upload/f_auto,q_auto,w_160,h_160,c_fill,g_face/v1700000000/nixtalk_profiles/avatar_1.png'
      );
      expect(getOptimizedCloudinaryUrl(sampleImageUrl, 'avatar_lg')).toBe(
        'https://res.cloudinary.com/demo/image/upload/f_auto,q_auto,w_256,h_256,c_fill,g_face/v1700000000/nixtalk_profiles/avatar_1.png'
      );
      expect(getOptimizedCloudinaryUrl(sampleImageUrl, 'chat_image')).toBe(
        'https://res.cloudinary.com/demo/image/upload/f_auto,q_auto,w_800,c_limit/v1700000000/nixtalk_profiles/avatar_1.png'
      );
      expect(getOptimizedCloudinaryUrl(sampleImageUrl, 'story_media')).toBe(
        'https://res.cloudinary.com/demo/image/upload/f_auto,q_auto,w_1080,c_limit/v1700000000/nixtalk_profiles/avatar_1.png'
      );
    });

    it('applies video stream optimization and jpg poster extraction for videos only', () => {
      expect(getOptimizedCloudinaryUrl(sampleVideoUrl, 'video_stream')).toBe(
        'https://res.cloudinary.com/demo/video/upload/f_auto,q_auto:eco,w_720,c_limit/v1700000000/nixtalk_stories/clip_1.mp4'
      );
      expect(getOptimizedCloudinaryUrl(sampleVideoUrl, 'video_poster')).toBe(
        'https://res.cloudinary.com/demo/video/upload/so_0,w_640,c_limit,f_jpg,q_auto/v1700000000/nixtalk_stories/clip_1.jpg'
      );
      expect(getOptimizedCloudinaryVideoPoster(sampleVideoUrl)).toBe(
        'https://res.cloudinary.com/demo/video/upload/so_0,w_640,c_limit,f_jpg,q_auto/v1700000000/nixtalk_stories/clip_1.jpg'
      );
      // Extensionless video URL gets .jpg appended
      expect(
        getOptimizedCloudinaryVideoPoster(
          'https://res.cloudinary.com/demo/video/upload/v1700000000/nixtalk_stories/clip_no_ext'
        )
      ).toBe(
        'https://res.cloudinary.com/demo/video/upload/so_0,w_640,c_limit,f_jpg,q_auto/v1700000000/nixtalk_stories/clip_no_ext.jpg'
      );
      // Image URLs are untouched by video presets
      expect(getOptimizedCloudinaryUrl(sampleImageUrl, 'video_poster')).toBe(sampleImageUrl);
      expect(getOptimizedCloudinaryUrl(sampleImageUrl, 'video_stream')).toBe(sampleImageUrl);
      expect(getOptimizedCloudinaryVideoPoster(sampleImageUrl)).toBeUndefined();
    });

    it('never transforms raw documents, non-Cloudinary URLs, or already-transformed URLs', () => {
      expect(getOptimizedCloudinaryUrl(sampleRawUrl, 'chat_image')).toBe(sampleRawUrl);
      expect(getOptimizedCloudinaryUrl('https://example.com/photo.jpg', 'chat_image')).toBe(
        'https://example.com/photo.jpg'
      );
      expect(getOptimizedCloudinaryUrl('/api/profile-photo/u1', 'avatar_md')).toBe(
        '/api/profile-photo/u1'
      );
      const alreadyTransformed =
        'https://res.cloudinary.com/demo/image/upload/w_400,q_auto/v1700000000/nixtalk_profiles/a.png';
      expect(getOptimizedCloudinaryUrl(alreadyTransformed, 'avatar_lg')).toBe(alreadyTransformed);
      expect(getOptimizedCloudinaryUrl('', 'avatar_sm')).toBe('');
    });
  });

  describe('Duplicate upload fingerprint', () => {
    it('matches identical conversation + file metadata and distinguishes differences', () => {
      const f1 = new File(['hello world'], 'photo.jpg', {
        type: 'image/jpeg',
        lastModified: 1700000000000,
      });
      const f1Copy = new File(['hello world'], 'photo.jpg', {
        type: 'image/jpeg',
        lastModified: 1700000000000,
      });
      const fDifferentConv = buildUploadFingerprint('conv_2', f1);
      const fDifferentTime = new File(['hello world'], 'photo.jpg', {
        type: 'image/jpeg',
        lastModified: 1700000001000,
      });
      const fDifferentSize = new File(['hello world!'], 'photo.jpg', {
        type: 'image/jpeg',
        lastModified: 1700000000000,
      });

      expect(buildUploadFingerprint('conv_1', f1)).toBe(buildUploadFingerprint('conv_1', f1Copy));
      expect(buildUploadFingerprint('conv_1', f1)).not.toBe(fDifferentConv);
      expect(buildUploadFingerprint('conv_1', f1)).not.toBe(
        buildUploadFingerprint('conv_1', fDifferentTime)
      );
      expect(buildUploadFingerprint('conv_1', f1)).not.toBe(
        buildUploadFingerprint('conv_1', fDifferentSize)
      );
    });
  });

  describe('Regression contracts for Firestore, media, and Admin SDK retries', () => {
    const read = (relPath: string) =>
      fs.readFileSync(path.resolve(process.cwd(), relPath), 'utf8');

    it('uses lazy loading and async decoding on Avatar and inline chat images', () => {
      const avatarSrc = read('src/components/common/Avatar.tsx');
      const messageItemSrc = read('src/components/chat/MessageItem.tsx');
      const profileModalSrc = read('src/components/common/ParticipantProfileModal.tsx');

      expect(avatarSrc).toContain('getOptimizedCloudinaryUrl');
      expect(avatarSrc).toContain('loading="lazy"');
      expect(avatarSrc).toContain('decoding="async"');

      expect(messageItemSrc).toContain("getOptimizedCloudinaryUrl(attachment.url, 'chat_image')");
      expect(messageItemSrc).toContain('getOptimizedCloudinaryVideoPoster');
      expect(messageItemSrc).toContain('loading="lazy"');
      expect(messageItemSrc).toContain('decoding="async"');

      expect(profileModalSrc).toContain('uploadStoryMedia');
      expect(profileModalSrc).toContain("'story_media'");
    });

    it('bounds Firestore listeners without composite-index breakage or auto-expiring writes', () => {
      const voiceRoomSrc = read('src/lib/voiceRoomService.ts');
      const messagingSrc = read('src/lib/messagingService.ts');
      const followSrc = read('src/lib/followService.ts');
      const roomsScreenSrc = read('src/components/screens/RoomsScreen.tsx');
      const chatsScreenSrc = read('src/components/screens/ChatsScreen.tsx');

      expect(voiceRoomSrc).toContain('fetchOlderRoomChatMessages');
      expect(voiceRoomSrc).toContain('fetchMorePendingRoomInvitations');
      expect(voiceRoomSrc).not.toMatch(/updateDoc\([^)]*expired/);

      expect(messagingSrc).toContain('fetchUserConversationsPage');
      expect(followSrc).toContain('getCountFromServer');
      expect(followSrc).toContain('fetchBlockedUsersPage');

      expect(roomsScreenSrc).toContain('Load earlier messages');
      expect(chatsScreenSrc).toContain('Load more conversations');
    });

    it('stops background Admin SDK cleanup retries when adminFirestoreDenied is true', () => {
      const serverSrc = read('server.ts');
      expect(serverSrc).toContain('if (backgroundIamDisabled || adminFirestoreDenied) return;');
      expect(serverSrc).toContain('adminFirestoreDenied = true');
    });

    it('preserves Cloudinary Base64 fallback and story deletion safety', () => {
      const storageSrc = read('src/lib/storageService.ts');
      const storySrc = read('src/lib/storyService.ts');

      expect(storageSrc).toContain('compressProfilePhotoForFirestore');
      expect(storageSrc).toContain('compressProfilePhotoIfNeeded');
      expect(storySrc).toContain('export async function uploadStoryMedia');
      expect(storySrc).not.toContain('deleteOrphanedAttachment');
    });

    it('defines stories and conversations composite indexes in firestore.indexes.json', () => {
      const indexes = JSON.parse(read('firestore.indexes.json'));
      const hasStoriesIndex = indexes.indexes.some(
        (idx: any) =>
          idx.collectionGroup === 'stories' &&
          idx.fields?.length === 2 &&
          idx.fields[0].fieldPath === 'authorUid' &&
          idx.fields[0].order === 'ASCENDING' &&
          idx.fields[1].fieldPath === 'expiresAt' &&
          idx.fields[1].order === 'ASCENDING'
      );
      const hasConversationsIndex = indexes.indexes.some(
        (idx: any) =>
          idx.collectionGroup === 'conversations' &&
          idx.fields?.length === 2 &&
          idx.fields[0].fieldPath === 'participantUids' &&
          idx.fields[0].arrayConfig === 'CONTAINS' &&
          idx.fields[1].fieldPath === 'updatedAt' &&
          idx.fields[1].order === 'DESCENDING'
      );
      expect(hasStoriesIndex).toBe(true);
      expect(hasConversationsIndex).toBe(true);
    });

    it('uses preparedPhoto in profile fallback, deduplicates in-flight uploads, and guards room auto-scroll', () => {
      const storageSrc = read('src/lib/storageService.ts');
      const roomsScreenSrc = read('src/components/screens/RoomsScreen.tsx');
      const chatsScreenSrc = read('src/components/screens/ChatsScreen.tsx');

      expect(storageSrc).toContain('reader.readAsDataURL(preparedPhoto)');
      expect(storageSrc).not.toContain('reader.readAsDataURL(file)');
      expect(storageSrc).toContain('inFlightUploadsCache');
      expect(storageSrc).toContain('inFlightUploadsCache.delete(uploadFingerprint)');

      expect(roomsScreenSrc).toContain('const isReadingHistory = olderRoomMessagesRef.current.length > 0;');
      expect(roomsScreenSrc).toContain('if (!isReadingHistory)');

      expect(chatsScreenSrc).toContain('handleLoadMoreConversations');
      expect(chatsScreenSrc).toContain('fetchUserConversationsPage');
    });

    it('keeps read-only Diamond Economy fallback strictly read-only and non-admin', () => {
      const roSrc = read('src/lib/economyReadOnlyFallback.ts');
      const modalSrc = read('src/components/economy/EconomyHubModal.tsx');

      expect(roSrc).toContain('isAdmin: false');
      expect(roSrc).not.toMatch(/\b(setDoc|updateDoc|addDoc|deleteDoc|writeBatch|runTransaction)\b/);
      expect(modalSrc).toContain("err?.code === 'firestore_permission_denied'");
      expect(modalSrc).toContain('Read-only mode:');
      expect(modalSrc).toContain('blockIfReadOnly');
    });
  });
});
