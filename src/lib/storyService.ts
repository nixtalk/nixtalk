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
import { UserProfile } from '../types';

export interface UserStory {
  id: string;
  authorUid: string;
  authorName: string;
  authorAvatar: string;
  content: string;
  mediaUrl?: string;
  mediaType?: 'image' | 'text';
  backgroundColor?: string;
  createdAt?: any;
  expiresAt?: any;
}

export async function publishStory(
  author: UserProfile,
  content: string,
  mediaUrl?: string,
  backgroundColor: string = '#7958F5'
): Promise<string> {
  const storiesCol = collection(db, 'stories');

  // Expiry is 24 hours from now
  const now = new Date();
  const expiresAt = new Date(now.getTime() + 24 * 60 * 60 * 1000);

  try {
    const docRef = await addDoc(storiesCol, {
      authorUid: author.uid,
      authorName: author.displayName || 'User',
      authorAvatar: author.photoURL || author.avatar || '',
      content: content.trim(),
      mediaUrl: mediaUrl || '',
      mediaType: mediaUrl ? 'image' : 'text',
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
