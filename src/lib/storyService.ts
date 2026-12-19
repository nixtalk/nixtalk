import {
  collection,
  doc,
  setDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  limit,
  onSnapshot,
  serverTimestamp,
  Timestamp,
  addDoc,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from './firebase';
import { uploadMediaSigned, type UploadResult } from './storageService';
import { UserProfile } from '../types';

export interface UserStory {
  id: string;
  authorUid: string;
  authorName: string;
  authorAvatar: string;
  content: string;
  mediaUrl?: string;
  mediaPublicId?: string;
  mediaResourceType?: string;
  mediaType?: 'image' | 'video' | 'text';
  backgroundColor?: string;
  createdAt?: any;
  expiresAt?: any;
}

/**
 * Uploads an authenticated, UID-scoped Story image or video to Cloudinary (`nixtalk_stories/{uid}`).
 * Preserves existing URL-only story support and never uses unsigned presets.
 */
export async function uploadStoryMedia(
  file: File,
  authorUid: string,
  onProgress?: (percent: number) => void
): Promise<UploadResult> {
  if (!file) throw new Error('Please choose an image or video file for your story.');
  const mime = (file.type || '').toLowerCase().trim();
  if (!mime.startsWith('image/') && !mime.startsWith('video/')) {
    throw new Error('Stories only support image or video files.');
  }
  return uploadMediaSigned(file, 'nixtalk_stories', onProgress, undefined, authorUid);
}

export async function publishStory(
  author: UserProfile,
  content: string,
  mediaUrl?: string,
  backgroundColor: string = '#7958F5',
  mediaMeta?: { publicId?: string; resourceType?: string }
): Promise<string> {
  const storiesCol = collection(db, 'stories');

  // Expiry is 24 hours from now
  const now = new Date();
  const expiresAt = new Date(now.getTime() + 24 * 60 * 60 * 1000);

  try {
    const inferredType: 'image' | 'video' | 'text' = mediaUrl
      ? mediaMeta?.resourceType === 'video'
        ? 'video'
        : 'image'
      : 'text';
    const docRef = await addDoc(storiesCol, {
      authorUid: author.uid,
      authorName: author.displayName || 'User',
      authorAvatar: author.photoURL || author.avatar || '',
      content: content.trim(),
      mediaUrl: mediaUrl || '',
      ...(mediaMeta?.publicId ? { mediaPublicId: mediaMeta.publicId } : {}),
      ...(mediaMeta?.resourceType ? { mediaResourceType: mediaMeta.resourceType } : {}),
      mediaType: inferredType,
      backgroundColor,
      createdAt: serverTimestamp(),
      expiresAt: Timestamp.fromDate(expiresAt),
    });

    return docRef.id;
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, 'stories');
    throw err;
  }
}

export function subscribeUserActiveStories(
  authorUid: string,
  callback: (stories: UserStory[]) => void
): () => void {
  if (!authorUid) {
    callback([]);
    return () => {};
  }

  const storiesCol = collection(db, 'stories');
  const nowTimestamp = Timestamp.now();
  const q = query(
    storiesCol,
    where('authorUid', '==', authorUid),
    where('expiresAt', '>', nowTimestamp),
    orderBy('expiresAt', 'asc'),
    limit(50)
  );

  return onSnapshot(
    q,
    snap => {
      const activeStories: UserStory[] = snap.docs.map(d => {
        const data = d.data();
        return {
          id: d.id,
          authorUid: data.authorUid,
          authorName: data.authorName,
          authorAvatar: data.authorAvatar,
          content: data.content,
          mediaUrl: data.mediaUrl,
          ...(data.mediaPublicId ? { mediaPublicId: data.mediaPublicId } : {}),
          ...(data.mediaResourceType ? { mediaResourceType: data.mediaResourceType } : {}),
          mediaType: data.mediaType,
          backgroundColor: data.backgroundColor,
          createdAt: data.createdAt,
          expiresAt: data.expiresAt,
        };
      });
      callback(activeStories);
    },
    err => {
      console.warn('Stories snapshot listener error:', err);
      callback([]);
    }
  );
}

export async function deleteStory(storyId: string, authorUid: string): Promise<void> {
  const storyRef = doc(db, 'stories', storyId);
  try {
    await deleteDoc(storyRef);
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `stories/${storyId}`);
  }
}
