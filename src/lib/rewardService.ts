import {
  doc,
  getDoc,
  setDoc,
  updateDoc,
  collection,
  query,
  getDocs,
  orderBy,
  limit,
  serverTimestamp,
  increment,
  onSnapshot,
} from 'firebase/firestore';
import { db, auth, handleFirestoreError, OperationType } from './firebase';

export interface DiamondTransaction {
  id: string;
  userId: string;
  amount: number;
  type: 'daily_activity' | 'follower_reward' | 'competition_reward' | 'spent';
  description: string;
  timestamp: any;
}

export interface CompetitionLeaderboardItem {
  uid: string;
  displayName: string;
  photoURL?: string;
  countryFlag?: string;
  nativeLanguages?: string[];
  learningLanguages?: string[];
  score: number;
  rank: number;
  weeklyVocabCount: number;
  weeklyQuizScore: number;
  weeklySpeakingMinutes: number;
}

export interface RewardActionResult {
  success: boolean;
  message: string;
  diamondsEarned: number;
  statusCode?: number;
  alreadyClaimed?: boolean;
}

let activityHeartbeatUnavailable = false;

export function resetActivityHeartbeatAvailabilityForTests(): void {
  activityHeartbeatUnavailable = false;
}

/**
 * Send server-clocked activity heartbeat to accrue verified daily practice time.
 */
export async function sendActivityHeartbeat(
  action: 'start' | 'heartbeat' | 'stop',
  sessionId: string,
  sessionType: 'voice_room' | 'app' | 'learning' | 'practice' = 'app'
): Promise<{ success: boolean; activeMillis?: number; eligible?: boolean; unavailable?: boolean }> {
  if (activityHeartbeatUnavailable) {
    return { success: false, unavailable: true };
  }
  try {
    const idToken = await auth.currentUser?.getIdToken();
    if (!idToken) {
      return { success: false };
    }
    const res = await fetch('/api/rewards/activity-heartbeat', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${idToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ action, sessionId, sessionType }),
    });
    if (!res.ok) {
      if (res.status === 503) {
        const errData = await res.json().catch(() => null);
        if (errData?.code === 'firestore_permission_denied') {
          activityHeartbeatUnavailable = true;
          return { success: false, unavailable: true };
        }
      }
      return { success: false };
    }
    return await res.json();
  } catch {
    return { success: false };
  }
}

/**
 * Claim Daily Activity Reward (5 Diamonds for 30 mins server-verified active time)
 */
export async function claimDailyActivityReward(): Promise<RewardActionResult> {
  try {
    const idToken = await auth.currentUser?.getIdToken();
    if (!idToken) {
      return {
        success: false,
        message: 'Please sign in to claim your daily reward.',
        diamondsEarned: 0,
        statusCode: 401,
      };
    }
    const res = await fetch('/api/rewards/claim', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${idToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({}),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data?.success) {
      return {
        success: false,
        message: data?.error || data?.message || 'Failed to claim reward',
        diamondsEarned: 0,
        statusCode: res.status,
        alreadyClaimed: res.status === 409 || data?.code === 'already_claimed',
      };
    }
    return {
      success: true,
      message: data.message || 'Reward claimed successfully',
      diamondsEarned: typeof data.diamondsEarned === 'number' ? data.diamondsEarned : 5,
      statusCode: res.status,
    };
  } catch {
    return { success: false, message: 'Failed to claim reward', diamondsEarned: 0 };
  }
}

/**
 * Process Follower Reward (Safely reward 1 Diamond per unique new follower)
 */
export async function rewardFollowerBonus(
  targetUserId: string
): Promise<RewardActionResult> {
  if (!targetUserId || auth.currentUser?.uid === targetUserId) {
    return {
      success: false,
      message: 'Invalid follower reward target.',
      diamondsEarned: 0,
      statusCode: 400,
    };
  }

  try {
    const idToken = await auth.currentUser?.getIdToken();
    if (!idToken) {
      console.warn('[RewardService]: Cannot process follower bonus without active auth token.');
      return {
        success: false,
        message: 'Authentication required to process follower reward.',
        diamondsEarned: 0,
        statusCode: 401,
      };
    }

    const res = await fetch('/api/rewards/follower', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${idToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ targetUserId }),
    });
    const data = await res.json().catch(() => ({}));
    const alreadyClaimed = res.status === 409 || data?.code === 'already_claimed';

    if (!res.ok || !data?.success) {
      const errorMsg = data?.error || data?.message || `Follower reward request failed (${res.status})`;
      if (!alreadyClaimed) {
        console.warn('[RewardService]: Follower reward rejected:', res.status, errorMsg);
      }
      return {
        success: false,
        message: errorMsg,
        diamondsEarned: 0,
        statusCode: res.status,
        alreadyClaimed,
      };
    }

    return {
      success: true,
      message: data.message || 'Follower reward processed',
      diamondsEarned: typeof data.diamondsEarned === 'number' ? data.diamondsEarned : 1,
      statusCode: res.status,
    };
  } catch (err) {
    console.warn('[RewardService]: Follower reward network error:', err);
    return {
      success: false,
      message: 'Failed to process follower reward',
      diamondsEarned: 0,
    };
  }
}

/**
 * Fetch Diamond Transaction History for active user
 */
export function subscribeTransactionHistory(
  userId: string,
  onUpdate: (transactions: DiamondTransaction[]) => void
): () => void {
  if (!userId) {
    onUpdate([]);
    return () => {};
  }

  const txCol = collection(db, 'users', userId, 'transactions');
  const q = query(txCol, orderBy('timestamp', 'desc'), limit(50));

  return onSnapshot(
    q,
    snapshot => {
      const list = snapshot.docs.map(d => ({ id: d.id, ...d.data() } as DiamondTransaction));
      onUpdate(list);
    },
    err => {
      console.warn('Transaction history listener notice:', err);
      onUpdate([]);
    }
  );
}

/**
 * Fetch Weekly Language Learning Competition Leaderboard from server-authoritative endpoint.
 */
export async function fetchWeeklyCompetitionLeaderboard(
  _currentUserId?: string
): Promise<CompetitionLeaderboardItem[]> {
  try {
    const idToken = await auth.currentUser?.getIdToken();
    if (!idToken) return [];
    const res = await fetch('/api/discover/leaderboard', {
      headers: {
        Authorization: `Bearer ${idToken}`,
        Accept: 'application/json',
      },
    });
    if (!res.ok) return [];
    const data = await res.json();
    const items = Array.isArray(data?.items) ? data.items : [];
    return items.map((item: any) => ({
      uid: item.uid,
      displayName: item.displayName || 'Language Learner',
      photoURL: item.photoURL || '',
      countryFlag: item.countryFlag || '🌐',
      nativeLanguages: item.nativeLanguages || [],
      learningLanguages: item.learningLanguages || [],
      score: Number(item.score || 0),
      rank: Number(item.rank || 0),
      weeklyVocabCount: 0,
      weeklyQuizScore: 0,
      weeklySpeakingMinutes: Number(item.activeMinutes || 0),
    }));
  } catch (err) {
    console.warn('Leaderboard fetch notice:', err);
    return [];
  }
}
