import {
  doc,
  setDoc,
  collection,
  query,
  orderBy,
  limit,
  onSnapshot,
  updateDoc,
  writeBatch,
  getDocs,
  where,
  serverTimestamp,
  Unsubscribe,
} from 'firebase/firestore';
import { db, auth } from './firebase';
import { AppNotification, AppNotificationType } from '../types';

export async function registerServiceWorkerAndPush(userId: string): Promise<boolean> {
  if (typeof window === 'undefined' || !('serviceWorker' in navigator)) {
    console.warn('[Notification Service]: Service workers not supported.');
    return false;
  }

  try {
    const registration = await navigator.serviceWorker.register('/sw.js');
    console.log('[ServiceWorker]: Registered successfully:', registration.scope);

    if ('Notification' in window) {
      if (Notification.permission === 'default') {
        const permission = await Notification.requestPermission();
        if (permission !== 'granted') {
          console.warn('[Notification Service]: Notification permission denied.');
          return false;
        }
      }

      if (Notification.permission === 'granted' && userId && userId !== 'user_current') {
        // Generate or retrieve device subscription ID
        let deviceToken = localStorage.getItem('nixtalk_push_token');
        if (!deviceToken) {
          deviceToken = `push_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
          localStorage.setItem('nixtalk_push_token', deviceToken);
        }

        // Store token in Firestore for background push notification targeting
        const tokenRef = doc(db, 'users', userId, 'pushTokens', deviceToken);
        await setDoc(
          tokenRef,
          {
            tokenId: deviceToken,
            userId,
            platform: 'web',
            userAgent: navigator.userAgent,
            enabled: true,
            updatedAt: serverTimestamp(),
          },
          { merge: true }
        );
      }
    }

    return true;
  } catch (err) {
    console.warn('[Notification Service]: Setup error:', err);
    return false;
  }
}

export async function triggerPushNotification(params: {
  recipientUid: string;
  title: string;
  body: string;
  data?: { url?: string; conversationId?: string; roomId?: string; invitationId?: string };
}): Promise<void> {
  if (!params.recipientUid || params.recipientUid === 'user_current') return;

  try {
    const idToken = await auth?.currentUser?.getIdToken().catch(() => null);
    await fetch('/api/notifications/push', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(idToken ? { Authorization: `Bearer ${idToken}` } : {}),
      },
      body: JSON.stringify(params),
    });
  } catch (err) {
    console.warn('[Notification Service]: Trigger error:', err);
  }
}

/**
 * Create an in-app notification under users/{recipientId}/notifications/{id}.
 * Supports deterministic dedupeKey as document ID to guarantee idempotence and prevent duplicates.
 */
export async function createAppNotification(params: {
  recipientId: string;
  senderId: string;
  senderName: string;
  senderAvatar?: string;
  type: AppNotificationType;
  title: string;
  body: string;
  invitationId?: string;
  conversationId?: string;
  dedupeKey?: string;
}): Promise<string | null> {
  if (!params.recipientId || !params.senderId || params.recipientId === 'user_current') {
    return null;
  }

  const safeTitle = params.title.trim().slice(0, 140);
  const safeBody = params.body.trim().slice(0, 360);
  const safeId = params.dedupeKey
    ? params.dedupeKey.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 120)
    : `notif_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;

  const notifRef = doc(db, 'users', params.recipientId, 'notifications', safeId);
  const payload: any = {
    id: safeId,
    recipientId: params.recipientId,
    senderId: params.senderId,
    senderName: (params.senderName || 'NixTalk Member').slice(0, 80),
    senderAvatar: (params.senderAvatar || '').slice(0, 1024),
    type: params.type,
    title: safeTitle,
    body: safeBody,
    read: false,
    dedupeKey: params.dedupeKey || safeId,
    createdAt: serverTimestamp(),
  };

  if (params.invitationId) payload.invitationId = params.invitationId;
  if (params.conversationId) payload.conversationId = params.conversationId;

  try {
    await setDoc(notifRef, payload);
    return safeId;
  } catch (err) {
    // Non-fatal so primary workflow (accept/decline/revoke) succeeds even if push/notif creation is throttled or blocked
    console.warn('[Notification Service]: Could not write notification:', err);
    return null;
  }
}

/**
 * Real-time subscription to a user's persistent notifications.
 */
export function subscribeUserNotifications(
  userId: string,
  onUpdate: (notifications: AppNotification[]) => void,
  onError?: (err: unknown) => void
): Unsubscribe {
  if (!userId || userId === 'user_current') {
    onUpdate([]);
    return () => {};
  }

  const q = query(
    collection(db, 'users', userId, 'notifications'),
    orderBy('createdAt', 'desc'),
    limit(50)
  );

  return onSnapshot(
    q,
    snap => {
      const items: AppNotification[] = snap.docs.map(d => ({
        id: d.id,
        ...(d.data() as any),
      }));
      onUpdate(items);
    },
    err => {
      console.warn('[Notification Service]: Notification subscription warning:', err);
      onError?.(err);
    }
  );
}

/**
 * Mark a single notification as read.
 */
export async function markNotificationAsRead(userId: string, notificationId: string): Promise<void> {
  if (!userId || !notificationId || userId === 'user_current') return;
  try {
    await updateDoc(doc(db, 'users', userId, 'notifications', notificationId), {
      read: true,
      readAt: serverTimestamp(),
    });
  } catch (err) {
    console.warn('[Notification Service]: Mark read warning:', err);
  }
}

/**
 * Mark all unread notifications for the user as read.
 * Accepts optional `knownUnreadIds` from active UI state to guarantee every seen alert is cleared
 * even if >50 unread docs exist or query cache lags.
 */
export async function markAllNotificationsAsRead(
  userId: string,
  knownUnreadIds: string[] = []
): Promise<void> {
  if (!userId || userId === 'user_current') return;
  try {
    const q = query(
      collection(db, 'users', userId, 'notifications'),
      where('read', '==', false),
      limit(100)
    );
    const snap = await getDocs(q);
    const idSet = new Set<string>(knownUnreadIds.filter(Boolean));
    snap.docs.forEach(d => idSet.add(d.id));

    if (idSet.size === 0) return;

    const allIds = Array.from(idSet);
    for (let i = 0; i < allIds.length; i += 400) {
      const chunk = allIds.slice(i, i + 400);
      const batch = writeBatch(db);
      chunk.forEach(id => {
        batch.update(doc(db, 'users', userId, 'notifications', id), {
          read: true,
          readAt: serverTimestamp(),
        });
      });
      try {
        await batch.commit();
      } catch {
        // Fallback per-doc so one malformed legacy notification cannot block clearing the rest
        await Promise.allSettled(
          chunk.map(id =>
            updateDoc(doc(db, 'users', userId, 'notifications', id), {
              read: true,
              readAt: serverTimestamp(),
            })
          )
        );
      }
    }
  } catch (err) {
    console.warn('[Notification Service]: Mark all read warning:', err);
  }
}
