import {
  doc,
  getDoc,
  setDoc,
  deleteDoc,
  updateDoc,
  increment,
  serverTimestamp,
  onSnapshot,
  collection,
  getDocs,
  getCountFromServer,
  query,
  orderBy,
  limit,
  startAfter,
  writeBatch,
} from 'firebase/firestore';
import { auth, db, handleFirestoreError, OperationType } from './firebase';
import { UserProfile } from '../types';
import { setBlockIndexEntry } from './blockIndex';

const followerCountRefreshListeners = new Map<string, Set<() => void>>();

function notifyFollowerCountChanged(userId: string) {
  const set = followerCountRefreshListeners.get(userId);
  if (!set) return;
  set.forEach(fn => {
    try {
      fn();
    } catch {
      // ignore individual listener errors
    }
  });
}

export async function followUser(
  currentUid: string,
  currentUser: Partial<UserProfile>,
  targetUid: string,
  targetUser: Partial<UserProfile>
): Promise<void> {
  if (!currentUid || !targetUid || currentUid === targetUid || currentUid === 'user_current') {
    return;
  }

  const followerRef = doc(db, 'users', targetUid, 'followers', currentUid);
  const followingRef = doc(db, 'users', currentUid, 'following', targetUid);

  const targetProfileRef = doc(db, 'users', targetUid);
  const currentProfileRef = doc(db, 'users', currentUid);

  const safeFollowerName = String(currentUser.displayName || 'User').slice(0, 120);
  const safeFollowerAvatar = String(currentUser.photoURL || currentUser.avatar || '').slice(0, 2048);
  const safeTargetName = String(targetUser.displayName || 'User').slice(0, 120);
  const safeTargetAvatar = String(targetUser.photoURL || targetUser.avatar || '').slice(0, 2048);

  try {
    const [existingFollower, existingFollowing] = await Promise.all([
      getDoc(followerRef).catch(() => null),
      getDoc(followingRef).catch(() => null),
    ]);

    const alreadyFollower = Boolean(existingFollower?.exists());
    const alreadyFollowing = Boolean(existingFollowing?.exists());

    // Fully idempotent if both relationship docs already exist
    if (alreadyFollower && alreadyFollowing) {
      return;
    }

    // Atomically write relationship records so partial states never occur
    const batch = writeBatch(db);
    batch.set(followerRef, {
      followerUid: currentUid,
      followerName: safeFollowerName,
      followerAvatar: safeFollowerAvatar,
      createdAt: serverTimestamp(),
    });

    batch.set(followingRef, {
      targetUid: targetUid,
      targetName: safeTargetName,
      targetAvatar: safeTargetAvatar,
      createdAt: serverTimestamp(),
    });

    await batch.commit();
    notifyFollowerCountChanged(currentUid);
    notifyFollowerCountChanged(targetUid);

    // Server-authoritative sync of followersCount and followingCount for both accounts
    if (!alreadyFollower) {
      await updateDoc(currentProfileRef, {
        followingCount: increment(1),
        updatedAt: serverTimestamp(),
      }).catch(() => {});
      void import('./economyService')
        .then(({ syncFollowCounts }) => syncFollowCounts(targetUid))
        .catch(() => {});
    }

    // Award safe follower diamond bonus
    try {
      const { rewardFollowerBonus } = await import('./rewardService');
      const rewardResult = await rewardFollowerBonus(targetUid);
      if (!rewardResult.success && !rewardResult.alreadyClaimed) {
        console.warn('[FollowService]: Follower bonus reward notice:', rewardResult.message);
      }
    } catch (rewardErr) {
      console.warn('[FollowService]: Failed to invoke follower bonus reward:', rewardErr);
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `users/${targetUid}/followers/${currentUid}`);
  }
}

export async function unfollowUser(currentUid: string, targetUid: string): Promise<void> {
  if (!currentUid || !targetUid || currentUid === targetUid || currentUid === 'user_current') {
    return;
  }

  const followerRef = doc(db, 'users', targetUid, 'followers', currentUid);
  const followingRef = doc(db, 'users', currentUid, 'following', targetUid);

  const currentProfileRef = doc(db, 'users', currentUid);

  try {
    const existingFollower = await getDoc(followerRef).catch(() => null);
    const wasFollower = Boolean(existingFollower?.exists());

    const batch = writeBatch(db);
    batch.delete(followerRef);
    batch.delete(followingRef);
    await batch.commit();
    notifyFollowerCountChanged(currentUid);
    notifyFollowerCountChanged(targetUid);

    if (wasFollower) {
      await updateDoc(currentProfileRef, {
        followingCount: increment(-1),
        updatedAt: serverTimestamp(),
      }).catch(() => {});
      void import('./economyService')
        .then(({ syncFollowCounts }) => syncFollowCounts(targetUid))
        .catch(() => {});
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `users/${targetUid}/followers/${currentUid}`);
  }
}

export function subscribeFollowStatus(
  currentUid: string,
  targetUid: string,
  callback: (isFollowing: boolean) => void
): () => void {
  if (!currentUid || !targetUid || currentUid === targetUid) {
    callback(false);
    return () => {};
  }

  const followingRef = doc(db, 'users', currentUid, 'following', targetUid);
  return onSnapshot(
    followingRef,
    snap => {
      callback(snap.exists());
    },
    err => {
      console.warn('Follow status snapshot error:', err);
      callback(false);
    }
  );
}

export async function fetchFollowerCountsAggregate(
  userId: string
): Promise<{ followersCount: number; followingCount: number }> {
  if (!userId || userId === 'user_current' || !auth?.currentUser) {
    return { followersCount: 0, followingCount: 0 };
  }
  try {
    const [followersSnap, followingSnap] = await Promise.all([
      getCountFromServer(collection(db, 'users', userId, 'followers')),
      getCountFromServer(collection(db, 'users', userId, 'following')),
    ]);
    return {
      followersCount: Number(followersSnap.data().count || 0),
      followingCount: Number(followingSnap.data().count || 0),
    };
  } catch (err) {
    console.warn('Aggregate count fallback notice:', err);
    try {
      const userSnap = await getDoc(doc(db, 'users', userId));
      const d = userSnap.exists() ? userSnap.data() || {} : {};
      return {
        followersCount: typeof d.followersCount === 'number' ? d.followersCount : 0,
        followingCount: typeof d.followingCount === 'number' ? d.followingCount : 0,
      };
    } catch {
      return { followersCount: 0, followingCount: 0 };
    }
  }
}

/**
 * Provides accurate follower/following counts using Firestore server-side aggregation
 * (getCountFromServer) instead of downloading every follower/following document in real time.
 */
export function subscribeFollowerCounts(
  userId: string,
  callback: (counts: { followersCount: number; followingCount: number }) => void
): () => void {
  if (!userId || userId === 'user_current' || !auth?.currentUser) {
    callback({ followersCount: 0, followingCount: 0 });
    return () => {};
  }

  let active = true;
  const refresh = () => {
    fetchFollowerCountsAggregate(userId).then(counts => {
      if (active) callback(counts);
    });
  };

  refresh();

  let set = followerCountRefreshListeners.get(userId);
  if (!set) {
    set = new Set();
    followerCountRefreshListeners.set(userId, set);
  }
  set.add(refresh);

  return () => {
    active = false;
    const currentSet = followerCountRefreshListeners.get(userId);
    if (currentSet) {
      currentSet.delete(refresh);
      if (currentSet.size === 0) followerCountRefreshListeners.delete(userId);
    }
  };
}

export async function blockUser(
  currentUid: string,
  targetUid: string,
  targetName: string
): Promise<void> {
  if (currentUid === targetUid) return;

  const blockRef = doc(db, 'users', currentUid, 'blocks', targetUid);
  try {
    await setDoc(blockRef, {
      blockedUid: targetUid,
      blockedName: String(targetName || 'User').slice(0, 120),
      createdAt: serverTimestamp(),
    });
    await setBlockIndexEntry(currentUid, targetUid, true);

    // Unfollow and detach reciprocal follower entry automatically
    await unfollowUser(currentUid, targetUid).catch(() => {});
    await deleteDoc(doc(db, 'users', currentUid, 'followers', targetUid)).catch(() => {});
    notifyFollowerCountChanged(currentUid);
    notifyFollowerCountChanged(targetUid);
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `users/${currentUid}/blocks/${targetUid}`);
  }
}

export async function unblockUser(currentUid: string, targetUid: string): Promise<void> {
  const blockRef = doc(db, 'users', currentUid, 'blocks', targetUid);
  try {
    await deleteDoc(blockRef);
    await setBlockIndexEntry(currentUid, targetUid, false);
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `users/${currentUid}/blocks/${targetUid}`);
  }
}

export async function fetchBlockedUsersPage(
  currentUid: string,
  limitCount: number = 50,
  startAfterDoc?: any
): Promise<{ blockedUids: string[]; lastDoc: any; hasMore: boolean }> {
  if (!currentUid || !auth?.currentUser) {
    return { blockedUids: [], lastDoc: null, hasMore: false };
  }
  const safeLimit = Math.max(10, Math.min(200, Math.floor(limitCount)));
  const blocksCol = collection(db, 'users', currentUid, 'blocks');
  const q = startAfterDoc
    ? query(blocksCol, startAfter(startAfterDoc), limit(safeLimit))
    : query(blocksCol, limit(safeLimit));
  const snap = await getDocs(q);
  return {
    blockedUids: snap.docs.map(d => d.id),
    lastDoc: snap.docs.length > 0 ? snap.docs[snap.docs.length - 1] : null,
    hasMore: snap.size >= safeLimit,
  };
}

export function subscribeBlockedUsers(
  currentUid: string,
  callback: (blockedUids: string[]) => void,
  limitCount: number = 100
): () => void {
  if (!currentUid) {
    callback([]);
    return () => {};
  }

  const safeLimit = Math.max(10, Math.min(250, Math.floor(limitCount)));
  const blocksQuery = query(collection(db, 'users', currentUid, 'blocks'), limit(safeLimit));
  return onSnapshot(
    blocksQuery,
    snap => {
      const uids = snap.docs.map(d => d.id);
      callback(uids);
    },
    err => {
      console.warn('Blocked users snapshot error:', err);
      callback([]);
    }
  );
}

export async function fetchFollowingList(
  currentUid: string,
  limitCount: number = 20,
  startAfterDoc?: any
): Promise<{
  items: {
    uid: string;
    displayName: string;
    photoURL?: string;
    countryCode?: string;
    countryFlag?: string;
    bio?: string;
    nativeLanguages?: string[];
    learningLanguages?: string[];
    proficiencyLevels?: Record<string, string>;
    interests?: string[];
    followedAt?: number;
  }[];
  lastDoc: any | null;
}> {
  if (!currentUid) return { items: [], lastDoc: null };
  const followingCol = collection(db, 'users', currentUid, 'following');
  
  let q = query(followingCol, orderBy('createdAt', 'desc'), limit(limitCount));
  if (startAfterDoc) {
    q = query(followingCol, orderBy('createdAt', 'desc'), startAfter(startAfterDoc), limit(limitCount));
  }

  try {
    const snap = await getDocs(q);
    if (snap.empty) return { items: [], lastDoc: null };

    const lastDoc = snap.docs[snap.docs.length - 1];
    const list = await Promise.all(
      snap.docs.map(async docSnap => {
        const targetUid = docSnap.id;
        const targetData = docSnap.data();
        const userDocRef = doc(db, 'users', targetUid);
        const userSnap = await getDoc(userDocRef).catch(() => null);

        if (userSnap && userSnap.exists()) {
          const u = userSnap.data();
          const name = u.displayName || targetData.targetName || 'Learner';
          const avatar = u.photoURL || targetData.targetAvatar || '';
          const cCode = u.countryCode || 'PK';
          const cFlag = u.countryFlag || '🇵🇰';
          const nativeLangs = u.nativeLanguages || ['English'];
          const learningLangs = u.learningLanguages || ['Spanish'];
          return {
            uid: targetUid,
            targetUid,
            displayName: name,
            targetDisplayName: name,
            photoURL: avatar,
            targetPhotoURL: avatar,
            countryCode: cCode,
            targetCountryCode: cCode,
            countryFlag: cFlag,
            targetCountryFlag: cFlag,
            bio: u.bio || '',
            nativeLanguages: nativeLangs,
            targetNativeLanguage: nativeLangs[0] || 'English',
            learningLanguages: learningLangs,
            targetLearningLanguages: learningLangs,
            proficiencyLevels: u.proficiencyLevels || {},
            interests: u.interests || ['Culture', 'Travel'],
            profileVisibility: u.profileVisibility || 'public',
            fieldVisibility: u.fieldVisibility || undefined,
            showOnlineStatus: u.showOnlineStatus !== false,
            followedAt: targetData.createdAt?.toMillis ? targetData.createdAt.toMillis() : Date.now(),
          };
        } else {
          const name = targetData.targetName || 'Learner';
          const avatar = targetData.targetAvatar || '';
          return {
            uid: targetUid,
            targetUid,
            displayName: name,
            targetDisplayName: name,
            photoURL: avatar,
            targetPhotoURL: avatar,
            countryCode: targetData.countryCode || 'PK',
            targetCountryCode: targetData.countryCode || 'PK',
            countryFlag: targetData.countryFlag || '🇵🇰',
            targetCountryFlag: targetData.countryFlag || '🇵🇰',
            bio: '',
            nativeLanguages: ['English'],
            targetNativeLanguage: 'English',
            learningLanguages: ['Spanish'],
            targetLearningLanguages: ['Spanish'],
            proficiencyLevels: {},
            interests: ['Culture'],
            profileVisibility: 'public',
            followedAt: targetData.createdAt?.toMillis ? targetData.createdAt.toMillis() : Date.now(),
          };
        }
      })
    );

    return { items: list, lastDoc };
  } catch (err) {
    console.error('Error fetching following list:', err);
    return { items: [], lastDoc: null };
  }
}

export async function fetchFollowersList(
  currentUid: string,
  limitCount: number = 20,
  startAfterDoc?: any
): Promise<{
  items: {
    uid: string;
    displayName: string;
    photoURL?: string;
    countryCode?: string;
    countryFlag?: string;
    bio?: string;
    nativeLanguages?: string[];
    learningLanguages?: string[];
    proficiencyLevels?: Record<string, string>;
    interests?: string[];
    isFollowingBack?: boolean;
    followedAt?: number;
  }[];
  lastDoc: any | null;
}> {
  if (!currentUid) return { items: [], lastDoc: null };
  const followersCol = collection(db, 'users', currentUid, 'followers');
  
  let q = query(followersCol, orderBy('createdAt', 'desc'), limit(limitCount));
  if (startAfterDoc) {
    q = query(followersCol, orderBy('createdAt', 'desc'), startAfter(startAfterDoc), limit(limitCount));
  }

  try {
    const snap = await getDocs(q);
    if (snap.empty) return { items: [], lastDoc: null };

    const lastDoc = snap.docs[snap.docs.length - 1];

    const followingCol = collection(db, 'users', currentUid, 'following');
    const followingSnap = await getDocs(followingCol).catch(() => null);
    const followingSet = new Set(followingSnap ? followingSnap.docs.map(d => d.id) : []);

    const list = await Promise.all(
      snap.docs.map(async docSnap => {
        const followerUid = docSnap.id;
        const followerData = docSnap.data();
        const userDocRef = doc(db, 'users', followerUid);
        const userSnap = await getDoc(userDocRef).catch(() => null);

        const isFollowingBack = followingSet.has(followerUid);

        if (userSnap && userSnap.exists()) {
          const u = userSnap.data();
          const name = u.displayName || followerData.followerName || 'Learner';
          const avatar = u.photoURL || followerData.followerAvatar || '';
          const cCode = u.countryCode || 'PK';
          const cFlag = u.countryFlag || '🇵🇰';
          const nativeLangs = u.nativeLanguages || ['English'];
          const learningLangs = u.learningLanguages || ['Spanish'];
          return {
            uid: followerUid,
            followerUid,
            displayName: name,
            followerDisplayName: name,
            photoURL: avatar,
            followerPhotoURL: avatar,
            countryCode: cCode,
            followerCountryCode: cCode,
            countryFlag: cFlag,
            followerCountryFlag: cFlag,
            bio: u.bio || '',
            nativeLanguages: nativeLangs,
            followerNativeLanguage: nativeLangs[0] || 'English',
            learningLanguages: learningLangs,
            followerLearningLanguages: learningLangs,
            proficiencyLevels: u.proficiencyLevels || {},
            interests: u.interests || ['Culture', 'Travel'],
            profileVisibility: u.profileVisibility || 'public',
            fieldVisibility: u.fieldVisibility || undefined,
            showOnlineStatus: u.showOnlineStatus !== false,
            isFollowingBack,
            followedAt: followerData.createdAt?.toMillis ? followerData.createdAt.toMillis() : Date.now(),
          };
        } else {
          const name = followerData.followerName || 'Learner';
          const avatar = followerData.followerAvatar || '';
          return {
            uid: followerUid,
            followerUid,
            displayName: name,
            followerDisplayName: name,
            photoURL: avatar,
            followerPhotoURL: avatar,
            countryCode: followerData.countryCode || 'PK',
            followerCountryCode: followerData.countryCode || 'PK',
            countryFlag: followerData.countryFlag || '🇵🇰',
            followerCountryFlag: followerData.countryFlag || '🇵🇰',
            bio: '',
            nativeLanguages: ['English'],
            followerNativeLanguage: 'English',
            learningLanguages: ['Spanish'],
            followerLearningLanguages: ['Spanish'],
            proficiencyLevels: {},
            interests: ['Culture'],
            profileVisibility: 'public',
            isFollowingBack,
            followedAt: followerData.createdAt?.toMillis ? followerData.createdAt.toMillis() : Date.now(),
          };
        }
      })
    );

    return { items: list, lastDoc };
  } catch (err) {
    console.error('Error fetching followers list:', err);
    return { items: [], lastDoc: null };
  }
}

export function subscribeFollowingList(
  currentUid: string,
  callback: (following: any[]) => void,
  limitCount: number = 50
): () => void {
  if (!currentUid || currentUid === 'user_current' || !auth?.currentUser) {
    callback([]);
    return () => {};
  }

  const safeLimit = Math.max(10, Math.min(200, Math.floor(limitCount)));
  const followingQuery = query(collection(db, 'users', currentUid, 'following'), limit(safeLimit));
  return onSnapshot(
    followingQuery,
    async snap => {
      if (snap.empty) {
        callback([]);
        return;
      }
      const { items } = await fetchFollowingList(currentUid, safeLimit);
      callback(items);
    },
    err => {
      console.warn('subscribeFollowingList snapshot notice:', err);
      callback([]);
    }
  );
}

export function subscribeFollowersList(
  currentUid: string,
  callback: (followers: any[]) => void,
  limitCount: number = 50
): () => void {
  if (!currentUid || currentUid === 'user_current' || !auth?.currentUser) {
    callback([]);
    return () => {};
  }

  const safeLimit = Math.max(10, Math.min(200, Math.floor(limitCount)));
  const followersQuery = query(collection(db, 'users', currentUid, 'followers'), limit(safeLimit));
  return onSnapshot(
    followersQuery,
    async snap => {
      if (snap.empty) {
        callback([]);
        return;
      }
      const { items } = await fetchFollowersList(currentUid, safeLimit);
      callback(items);
    },
    err => {
      console.warn('subscribeFollowersList snapshot notice:', err);
      callback([]);
    }
  );
}
