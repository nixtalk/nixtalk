import {
  collection,
  doc,
  addDoc,
  updateDoc,
  onSnapshot,
  query,
  where,
  serverTimestamp,
  getDoc,
  setDoc,
  deleteDoc,
  orderBy,
  limit,
} from 'firebase/firestore';
import { db, auth, handleFirestoreError, OperationType, safeFirestoreWrite } from './firebase';
import { realtimeWsClient } from './realtimeWsClient';
import { UserProfile } from '../types';

export interface FirestoreCall {
  id: string;
  callerUid: string;
  callerName: string;
  callerAvatar?: string;
  recipientUid: string;
  recipientName: string;
  recipientAvatar?: string;
  status: 'incoming' | 'accepted' | 'declined' | 'ended' | 'missed';
  type: 'audio' | 'video';
  roomId: string;
  createdAt: any;
  updatedAt: any;
  startedAt?: any;
  endedAt?: any;
  isScreenSharing?: boolean;
  screenSharingUid?: string | null;
  offer?: { type: string; sdp: string };
  answer?: { type: string; sdp: string };
  renegotiateRequested?: any;
}

export type CallFailureCategory =
  | 'none'
  | 'media_permission'
  | 'device_availability'
  | 'signaling'
  | 'ice_connectivity'
  | 'authentication'
  | 'browser_capability';

export function classifyCallError(err: unknown): {
  category: CallFailureCategory;
  message: string;
} {
  const msg = err instanceof Error ? err.message : String(err || '');
  const name = (err as any)?.name || '';
  const lower = msg.toLowerCase();

  if (
    lower.includes('unauthenticated') ||
    lower.includes('authentication required') ||
    lower.includes('sign in') ||
    lower.includes('401') ||
    lower.includes('id token')
  ) {
    return { category: 'authentication', message: msg || 'Authentication required to place calls.' };
  }

  if (
    name === 'NotAllowedError' ||
    name === 'PermissionDeniedError' ||
    name === 'SecurityError' ||
    lower.includes('permission') ||
    lower.includes('restricted by ai studio') ||
    lower.includes('denied')
  ) {
    return { category: 'media_permission', message: msg || 'Media permission was denied.' };
  }

  if (
    name === 'NotFoundError' ||
    name === 'DevicesNotFoundError' ||
    name === 'NotReadableError' ||
    name === 'TrackStartError' ||
    name === 'OverconstrainedError' ||
    lower.includes('no microphone') ||
    lower.includes('no camera') ||
    lower.includes('busy')
  ) {
    return { category: 'device_availability', message: msg || 'Requested media device is unavailable.' };
  }

  if (
    name === 'NotSupportedError' ||
    lower.includes('not supported') ||
    lower.includes('getdisplaymedia') ||
    lower.includes('screen capture is unavailable') ||
    lower.includes('embedded')
  ) {
    return { category: 'browser_capability', message: msg || 'Feature unsupported in this browser.' };
  }

  if (
    lower.includes('ice') ||
    lower.includes('stun') ||
    lower.includes('turn') ||
    lower.includes('peer connection')
  ) {
    return { category: 'ice_connectivity', message: msg || 'Peer connection ICE negotiation failed.' };
  }

  if (
    lower.includes('firestore') ||
    lower.includes('signaling') ||
    lower.includes('websocket') ||
    lower.includes('call doc')
  ) {
    return { category: 'signaling', message: msg || 'Call signaling failed.' };
  }

  return { category: 'signaling', message: msg || 'Call error occurred.' };
}

const inFlightCallStarts = new Set<string>();
const activeOutgoingCallTargets = new Map<string, string>(); // callId -> pairKey

export function clearActiveCallLock(callId?: string, pairKey?: string): void {
  if (callId) {
    const mappedPair = activeOutgoingCallTargets.get(callId);
    if (mappedPair) {
      activeOutgoingCallTargets.delete(callId);
    }
  }
  if (pairKey) {
    inFlightCallStarts.delete(pairKey);
    for (const [cid, p] of activeOutgoingCallTargets.entries()) {
      if (p === pairKey) activeOutgoingCallTargets.delete(cid);
    }
  }
}

export function hasActiveOutgoingCallTo(callerUid: string, recipientUid: string): boolean {
  const pairKey = `${callerUid}_${recipientUid}`;
  if (inFlightCallStarts.has(pairKey)) return true;
  for (const p of activeOutgoingCallTargets.values()) {
    if (p === pairKey) return true;
  }
  return false;
}

/**
 * Start a 1:1 call
 */
export async function initiateCall(
  caller: UserProfile,
  recipient: { uid: string; displayName: string; photoURL?: string },
  type: 'audio' | 'video' = 'audio'
): Promise<{ callId: string; roomId: string; call: FirestoreCall }> {
  const currentAuth = auth.currentUser;
  if (!currentAuth) {
    throw new Error('Authentication required: Please sign in before starting a call.');
  }

  const callerUid = currentAuth.uid || caller.uid;
  const pairKey = `${callerUid}_${recipient.uid}`;

  if (hasActiveOutgoingCallTo(callerUid, recipient.uid)) {
    throw new Error('A call with this partner is already in progress.');
  }

  inFlightCallStarts.add(pairKey);

  const callsCol = collection(db, 'calls');
  const roomId = `call_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;

  const callData = {
    callerUid: callerUid,
    callerName: caller.displayName || caller.name || currentAuth?.displayName || 'User',
    callerAvatar: caller.photoURL || caller.avatar || currentAuth?.photoURL || '',
    recipientUid: recipient.uid,
    recipientName: recipient.displayName || 'Language Partner',
    recipientAvatar: recipient.photoURL || '',
    status: 'incoming',
    type,
    roomId,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  try {
    // Check if either user has blocked the other OR target user's privacy policy restricts calls
    const [callerBlockDoc, recipientBlockDoc] = await Promise.all([
      getDoc(doc(db, 'users', callerUid, 'blocks', recipient.uid)).catch(() => null),
      getDoc(doc(db, 'users', recipient.uid, 'blocks', callerUid)).catch(() => null),
    ]);

    if (callerBlockDoc && 'exists' in callerBlockDoc && callerBlockDoc.exists()) {
      throw new Error('Please unblock this user before initiating a voice or video call.');
    }
    if (recipientBlockDoc && 'exists' in recipientBlockDoc && recipientBlockDoc.exists()) {
      throw new Error('You cannot call this user because direct communication is restricted.');
    }

    const { checkMessagingPermission } = await import('./messagingService');
    const perm = await checkMessagingPermission(recipient.uid);
    if (!perm.allowed) {
      throw new Error(perm.reason || 'You cannot call this user because their privacy settings restrict direct communication.');
    }

    realtimeWsClient.setUser(callerUid);

    console.log('[Call Service]: Attempting to create call signaling doc with data:', callData);
    const docRef = await safeFirestoreWrite(() => addDoc(callsCol, callData));
    const resolvedCallId =
      docRef?.id || `ws_call_${Date.now()}_${Math.random().toString(36).substring(2, 8)}`;

    activeOutgoingCallTargets.set(resolvedCallId, pairKey);

    const resolvedCall: FirestoreCall = {
      id: resolvedCallId,
      ...callData,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    } as FirestoreCall;

    // Relay real-time invite immediately over WebSocket (sub-5ms delivery + works under Firestore quota pressure)
    realtimeWsClient.send({
      type: 'call_invite',
      call: resolvedCall,
    });

    // Trigger push notification for recipient
    try {
      const idToken = await currentAuth?.getIdToken().catch(() => null);
      fetch('/api/notifications/push', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(idToken ? { Authorization: `Bearer ${idToken}` } : {}),
        },
        body: JSON.stringify({
          recipientUid: recipient.uid,
          title: `Incoming ${type} call`,
          body: `${callData.callerName} is calling you...`,
          data: { type: 'call', callId: resolvedCallId, roomId },
        }),
      }).catch(() => {});
    } catch {}

    return { callId: resolvedCallId, roomId, call: resolvedCall };
  } catch (err) {
    console.error('[Call Service]: Failed to create call signaling doc:', err);
    if (
      !(err instanceof Error) ||
      (!err.message.includes('unblock') &&
        !err.message.includes('restricted') &&
        !err.message.includes('following') &&
        !err.message.includes('followers') &&
        !err.message.includes('not accepting') &&
        !err.message.includes('privacy') &&
        !err.message.includes('Authentication required') &&
        !err.message.includes('already in progress'))
    ) {
      handleFirestoreError(err, OperationType.CREATE, 'calls');
    }
    throw err;
  } finally {
    inFlightCallStarts.delete(pairKey);
  }
}

/**
 * Respond to an incoming call
 */
export async function respondToCall(
  callId: string,
  status: 'accepted' | 'declined',
  targetUid?: string
): Promise<void> {
  if (status === 'declined') {
    clearActiveCallLock(callId);
  }

  realtimeWsClient.send({
    type: 'call_status',
    callId,
    status,
    ...(targetUid ? { targetUid } : {}),
  });

  if (callId.startsWith('ws_call_')) return;

  const callRef = doc(db, 'calls', callId);
  try {
    const updates: any = {
      status,
      updatedAt: serverTimestamp(),
    };
    if (status === 'accepted') {
      updates.startedAt = serverTimestamp();
    }
    await safeFirestoreWrite(() => updateDoc(callRef, updates));
  } catch (err) {
    console.warn('[Call Service]: respondToCall Firestore notice:', err);
  }
}

/**
 * End an active or pending call
 */
export async function endCall(callId: string, targetUid?: string): Promise<void> {
  clearActiveCallLock(callId);

  realtimeWsClient.send({
    type: 'call_status',
    callId,
    status: 'ended',
    ...(targetUid ? { targetUid } : {}),
  });

  if (callId.startsWith('ws_call_')) return;

  const callRef = doc(db, 'calls', callId);
  try {
    await safeFirestoreWrite(() =>
      updateDoc(callRef, {
        status: 'ended',
        endedAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
        isScreenSharing: false,
        screenSharingUid: null,
      })
    );
  } catch (err) {
    // Ignore if document doesn't exist
  }
}

function getCallTimestampMs(raw: any): number {
  if (!raw) return 0;
  if (typeof raw === 'number') return raw;
  if (typeof raw.toMillis === 'function') return raw.toMillis();
  if (typeof raw.seconds === 'number') return raw.seconds * 1000;
  return 0;
}

/**
 * Subscribe to incoming calls for the current user (filters stale calls > 90s and picks newest)
 */
export function subscribeToIncomingCalls(userId: string, onCall: (call: FirestoreCall) => void) {
  if (!userId) return () => {};

  const q = query(
    collection(db, 'calls'),
    where('recipientUid', '==', userId),
    where('status', '==', 'incoming'),
    limit(10)
  );

  return onSnapshot(q, snapshot => {
    if (snapshot.empty) return;
    const now = Date.now();
    const candidates = snapshot.docs
      .map(d => ({ id: d.id, ...d.data() } as FirestoreCall))
      .filter(c => {
        const createdMs = getCallTimestampMs(c.createdAt) || getCallTimestampMs(c.updatedAt);
        // Allow serverTimestamp pending (0) or fresh calls within 90s
        return createdMs === 0 || now - createdMs <= 90_000;
      });

    if (candidates.length === 0) return;

    candidates.sort((a, b) => getCallTimestampMs(b.createdAt) - getCallTimestampMs(a.createdAt));
    onCall(candidates[0]);
  }, error => {
    console.warn('[Call Service]: Incoming call subscription notice:', error);
  });
}

/**
 * Subscribe to status of a specific call (for the caller)
 */
export function subscribeToCallStatus(callId: string, onUpdate: (call: FirestoreCall) => void) {
  return onSnapshot(doc(db, 'calls', callId), doc => {
    if (doc.exists()) {
      const data = { id: doc.id, ...doc.data() } as FirestoreCall;
      if (data.status === 'ended' || data.status === 'declined' || data.status === 'missed') {
        clearActiveCallLock(callId);
      }
      onUpdate(data);
    }
  }, error => {
    console.warn('[Call Service]: Call status subscription notice:', error);
  });
}
