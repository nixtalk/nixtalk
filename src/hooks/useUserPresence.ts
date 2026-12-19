import { useState, useEffect, useMemo } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import {
  doc,
  onSnapshot,
} from 'firebase/firestore';
import { auth, db } from '../lib/firebase';

import {
  PRESENCE_HEARTBEAT_MS,
  PRESENCE_FRESHNESS_MS,
  parsePresenceTimestampMs,
  evaluateUserOnline,
} from '../lib/presenceUtils';

export {
  PRESENCE_HEARTBEAT_MS,
  PRESENCE_FRESHNESS_MS,
  parsePresenceTimestampMs,
  evaluateUserOnline,
};

export function useUserPresence(uid: string | undefined): { isOnline: boolean; lastActiveAt?: string } {
  const [presence, setPresence] = useState<{ isOnline: boolean; lastActiveAt?: string }>({ isOnline: false });
  const [authUid, setAuthUid] = useState<string | null>(() => {
    try {
      return auth?.currentUser?.uid || null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    try {
      if (typeof onAuthStateChanged === 'function' && auth) {
        return onAuthStateChanged(auth, u => {
          setAuthUid(u?.uid || null);
        });
      }
    } catch {}
    return undefined;
  }, []);

  useEffect(() => {
    if (!uid) {
      setPresence({ isOnline: false });
      return;
    }

    if (uid === 'user_current') {
      setPresence({ isOnline: true });
      return;
    }

    if (!authUid) {
      setPresence({ isOnline: false });
      return;
    }

    let latestData: any = null;

    const recompute = () => {
      if (!latestData) {
        setPresence({ isOnline: false });
        return;
      }
      const lastMs = parsePresenceTimestampMs(latestData.lastActiveAt);
      const lastActiveIso = lastMs ? new Date(lastMs).toISOString() : undefined;
      const isOnline = evaluateUserOnline(latestData, Date.now());
      setPresence(prev => {
        if (prev.isOnline === isOnline && prev.lastActiveAt === lastActiveIso) {
          return prev;
        }
        return { isOnline, lastActiveAt: lastActiveIso };
      });
    };

    const userRef = doc(db, 'users', uid);
    const unsubFirestore = onSnapshot(
      userRef,
      (snapshot) => {
        if (!snapshot.exists()) {
          latestData = null;
          setPresence({ isOnline: false });
          return;
        }
        latestData = snapshot.data();
        recompute();
      },
      (err) => {
        console.warn('[Presence]: Firestore listener notice:', err);
      }
    );

    // Automatically expire stale green dot if user drops network without writing offline doc
    const decayTimer = setInterval(recompute, 15_000);

    return () => {
      unsubFirestore();
      clearInterval(decayTimer);
    };
  }, [uid, authUid]);

  return presence;
}

export interface UserLiveProfile {
  uid: string;
  displayName?: string;
  photoURL?: string;
  avatar?: string;
  countryCode?: string;
  countryFlag?: string;
  isOnline: boolean;
}

export function extractLiveProfile(uid: string, data: any, nowMs: number = Date.now()): UserLiveProfile {
  const photo =
    typeof data?.photoURL === 'string'
      ? data.photoURL
      : typeof data?.avatar === 'string'
      ? data.avatar
      : undefined;
  return {
    uid,
    displayName: typeof data?.displayName === 'string' ? data.displayName : undefined,
    photoURL: photo,
    avatar: photo,
    countryCode: typeof data?.countryCode === 'string' ? data.countryCode : undefined,
    countryFlag: typeof data?.countryFlag === 'string' ? data.countryFlag : undefined,
    isOnline: evaluateUserOnline(data, nowMs),
  };
}

/**
 * Resolves the freshest available avatar URL:
 * 1) If a live Firestore `users/{uid}` profile record is loaded, its `photoURL` is authoritative
 *    (including `''` if the user explicitly removed their photo).
 * 2) Otherwise falls back to the provided snapshot URL.
 */
export function resolveLiveAvatarUrl(
  liveProfilesMap: Record<string, UserLiveProfile | undefined> | undefined,
  uid: string | undefined | null,
  fallbackUrl?: string | null
): string {
  if (uid && liveProfilesMap && Object.prototype.hasOwnProperty.call(liveProfilesMap, uid)) {
    const live = liveProfilesMap[uid];
    if (live && typeof live.photoURL === 'string') {
      return live.photoURL;
    }
  }
  return typeof fallbackUrl === 'string' ? fallbackUrl : '';
}

export function resolveLiveDisplayName(
  liveProfilesMap: Record<string, UserLiveProfile | undefined> | undefined,
  uid: string | undefined | null,
  fallbackName?: string | null
): string {
  if (uid && liveProfilesMap && Object.prototype.hasOwnProperty.call(liveProfilesMap, uid)) {
    const live = liveProfilesMap[uid];
    if (live?.displayName && live.displayName.trim()) {
      return live.displayName;
    }
  }
  return fallbackName || 'Learner';
}

/**
 * Scalable batch real-time profile + presence hook for lists and subviews.
 * Batches UIDs into chunks of <= 30 (Firestore `in` limit) and automatically decays stale presence every 15s.
 */
export function useUsersLiveMap(rawUids: (string | undefined | null)[]): Record<string, UserLiveProfile> {
  const normalizedKey = useMemo(() => {
    const clean = Array.from(
      new Set(
        rawUids
          .filter((id): id is string => typeof id === 'string' && id.trim().length > 0 && id !== 'user_current')
      )
    ).sort();
    return clean.join(',');
  }, [rawUids]);

  const [profilesMap, setProfilesMap] = useState<Record<string, UserLiveProfile>>({});
  const [authUid, setAuthUid] = useState<string | null>(() => {
    try {
      return auth?.currentUser?.uid || null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    try {
      if (typeof onAuthStateChanged === 'function' && auth) {
        return onAuthStateChanged(auth, u => {
          setAuthUid(u?.uid || null);
        });
      }
    } catch {}
    return undefined;
  }, []);

  useEffect(() => {
    const uids = normalizedKey ? normalizedKey.split(',') : [];
    if (uids.length === 0 || !authUid) {
      setProfilesMap({});
      return;
    }

    const rawRecords: Record<string, any> = {};

    const recomputeAll = () => {
      const now = Date.now();
      const next: Record<string, UserLiveProfile> = {};
      for (const id of uids) {
        if (rawRecords[id]) {
          next[id] = extractLiveProfile(id, rawRecords[id], now);
        }
      }
      setProfilesMap(prev => {
        const nextKeys = Object.keys(next);
        const prevKeys = Object.keys(prev);
        if (
          prevKeys.length === nextKeys.length &&
          nextKeys.every(id => {
            const p = prev[id];
            const n = next[id];
            return (
              p &&
              p.isOnline === n.isOnline &&
              p.photoURL === n.photoURL &&
              p.displayName === n.displayName &&
              p.countryFlag === n.countryFlag
            );
          })
        ) {
          return prev;
        }
        return next;
      });
    };

    // Subscribe to individual user documents (`allow get`) up to 50 visible UIDs
    // so `/users` collection `list` queries remain restricted on Firestore Security Rules.
    const watchedUids = uids.slice(0, 50);
    const unsubs = watchedUids.map(uid => {
      const userRef = doc(db, 'users', uid);
      return onSnapshot(
        userRef,
        (snapshot) => {
          if (snapshot.exists()) {
            rawRecords[uid] = snapshot.data();
          } else {
            delete rawRecords[uid];
          }
          recomputeAll();
        },
        (err) => {
          console.warn(`[LiveUser:${uid}]: Snapshot notice:`, err);
        }
      );
    });

    const decayTimer = setInterval(recomputeAll, 15_000);

    return () => {
      unsubs.forEach(u => {
        try { u(); } catch {}
      });
      clearInterval(decayTimer);
    };
  }, [normalizedKey, authUid]);

  return profilesMap;
}

/**
 * Backwards-compatible real-time presence map built on top of `useUsersLiveMap` so components
 * get live online status without duplicate Firestore queries.
 */
export function useUsersPresenceMap(rawUids: (string | undefined | null)[]): Record<string, boolean> {
  const liveMap = useUsersLiveMap(rawUids);
  return useMemo(() => {
    const out: Record<string, boolean> = {};
    for (const [uid, entry] of Object.entries(liveMap)) {
      out[uid] = entry.isOnline;
    }
    return out;
  }, [liveMap]);
}
