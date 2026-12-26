import {
  doc,
  setDoc,
  updateDoc,
  serverTimestamp,
} from 'firebase/firestore';
import { db } from './firebase';
import { sendActivityHeartbeat } from './rewardService';

export interface ActiveSession {
  id: string;
  userId: string;
  sessionType: 'voice_room' | 'app';
  startedAt: any;
  endedAt?: any;
  durationMillis?: number;
}

let activeSessionId: string | null = null;
let activeSessionType: 'voice_room' | 'app' = 'app';
let activeUserId: string | null = null;
let sessionStartTime: number = 0;
let heartbeatInterval: any = null;
let visibilityCleanup: (() => void) | null = null;

function clearLifecycleListeners() {
  if (visibilityCleanup) {
    visibilityCleanup();
    visibilityCleanup = null;
  }
}

export async function startActiveSession(
  userId: string,
  sessionType: 'voice_room' | 'app' = 'app'
): Promise<string | null> {
  if (!userId) return null;

  // End existing session if any
  if (activeSessionId) {
    await stopActiveSession(userId);
  }

  const sessionId = `session_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`;
  activeSessionId = sessionId;
  activeSessionType = sessionType;
  activeUserId = userId;
  sessionStartTime = Date.now();

  const sessionRef = doc(db, 'users', userId, 'activeSessions', sessionId);
  const userRef = doc(db, 'users', userId);

  try {
    await setDoc(sessionRef, {
      id: sessionId,
      userId,
      sessionType,
      startedAt: serverTimestamp(),
    });

    await updateDoc(userRef, {
      isOnline: true,
      lastActiveAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    }).catch(() => {});

    const haltHeartbeatPolling = () => {
      if (heartbeatInterval) {
        clearInterval(heartbeatInterval);
        heartbeatInterval = null;
      }
      clearLifecycleListeners();
    };

    const isVisible = typeof document === 'undefined' || document.visibilityState === 'visible';
    let heartbeatStopped = false;
    if (isVisible) {
      const startRes = await sendActivityHeartbeat('start', sessionId, sessionType);
      if (startRes?.unavailable) {
        heartbeatStopped = true;
      }
    }

    if (!heartbeatStopped) {
      // Periodic server-clocked heartbeat every 45s while foregrounded and active
      if (heartbeatInterval) clearInterval(heartbeatInterval);
      heartbeatInterval = setInterval(async () => {
        const visible = typeof document === 'undefined' || document.visibilityState === 'visible';
        if (activeSessionId && userId && visible) {
          const hbRes = await sendActivityHeartbeat('heartbeat', activeSessionId, activeSessionType);
          if (hbRes?.unavailable) {
            haltHeartbeatPolling();
          }
        }
      }, 45000);

      clearLifecycleListeners();
      if (typeof document !== 'undefined' && typeof window !== 'undefined') {
        const onVisibility = () => {
          if (!activeSessionId || !activeUserId) return;
          if (document.visibilityState === 'visible') {
            void sendActivityHeartbeat('start', activeSessionId, activeSessionType).then(res => {
              if (res?.unavailable) haltHeartbeatPolling();
            });
          } else {
            void sendActivityHeartbeat('stop', activeSessionId, activeSessionType);
          }
        };
        const onPageHide = () => {
          if (activeSessionId && activeUserId) {
            void sendActivityHeartbeat('stop', activeSessionId, activeSessionType);
          }
        };
        document.addEventListener('visibilitychange', onVisibility);
        window.addEventListener('pagehide', onPageHide);
        visibilityCleanup = () => {
          document.removeEventListener('visibilitychange', onVisibility);
          window.removeEventListener('pagehide', onPageHide);
        };
      }
    } else {
      haltHeartbeatPolling();
    }

    return sessionId;
  } catch (err) {
    console.warn('Failed to start active session:', err);
    return null;
  }
}

export async function stopActiveSession(userId: string): Promise<void> {
  if (!activeSessionId || !userId) return;

  const sessionId = activeSessionId;
  const sessionType = activeSessionType;
  activeSessionId = null;
  activeUserId = null;

  clearLifecycleListeners();

  if (heartbeatInterval) {
    clearInterval(heartbeatInterval);
    heartbeatInterval = null;
  }

  const elapsed = Math.max(0, Date.now() - sessionStartTime);
  const sessionRef = doc(db, 'users', userId, 'activeSessions', sessionId);

  try {
    await updateDoc(sessionRef, {
      endedAt: serverTimestamp(),
      durationMillis: elapsed,
    }).catch(() => {});

    await sendActivityHeartbeat('stop', sessionId, sessionType);
  } catch (err) {
    console.warn('Failed to stop active session:', err);
  }
}

export function formatActiveTime(totalMillis?: number): string {
  if (!totalMillis || totalMillis <= 0) return 'Just started';

  const totalMinutes = Math.floor(totalMillis / (1000 * 60));
  if (totalMinutes < 1) return '< 1 min active';
  if (totalMinutes < 60) return `${totalMinutes} min${totalMinutes > 1 ? 's' : ''} active`;

  const hours = Math.floor(totalMinutes / 60);
  const remainingMins = totalMinutes % 60;
  if (remainingMins === 0) return `${hours} hr${hours > 1 ? 's' : ''} active`;
  return `${hours}h ${remainingMins}m active`;
}
