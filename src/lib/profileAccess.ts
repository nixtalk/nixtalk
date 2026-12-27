import { deleteField, doc, getDoc, onSnapshot, serverTimestamp, setDoc, updateDoc } from 'firebase/firestore';
import { auth, db } from './firebase';
import { FIELDS_BY_SETTING, getFieldAudience } from './profileAudience';
import type { ProfileFieldVisibilitySettings } from '../types';

/**
 * Another person's profile is read from publicProfiles/{uid}. users/{uid} belongs to its owner.
 *
 * A field that its owner shows to a smaller audience is not in the public copy. It is kept in
 * publicProfiles/{uid}/restricted/{audience}, which Firestore rules open to that audience only.
 */
export const RESTRICTED_AUDIENCES = ['followers', 'mutual_followers'] as const;
export type RestrictedAudience = (typeof RESTRICTED_AUDIENCES)[number];

type Data = Record<string, any>;

export function splitProfileByAudience(payload: Data, profile: Data): { everyone: Data } & Record<RestrictedAudience, Data> {
  const split: Record<string, Data> = { everyone: { ...payload }, followers: {}, mutual_followers: {}, only_me: {} };
  for (const [setting, fields] of Object.entries(FIELDS_BY_SETTING)) {
    const audience = getFieldAudience(profile, setting as keyof ProfileFieldVisibilitySettings);
    if (audience === 'everyone') continue;
    for (const field of fields || []) {
      if (field in payload) split[audience][field] = payload[field];
      split.everyone[field] = deleteField();
    }
  }
  return { everyone: split.everyone, followers: split.followers, mutual_followers: split.mutual_followers };
}

export function hasRestrictedFields(profile: Data | null | undefined): boolean {
  return Boolean(profile) && Object.keys(FIELDS_BY_SETTING).some(setting =>
    ['followers', 'mutual_followers'].includes(getFieldAudience(profile as Data, setting as keyof ProfileFieldVisibilitySettings))
  );
}

/** Rewrites both restricted copies, so a field that moved to another audience never stays behind. */
export async function saveRestrictedProfileFields(uid: string, split: Record<RestrictedAudience, Data>): Promise<void> {
  await Promise.all(
    RESTRICTED_AUDIENCES.map(audience => {
      const fields = Object.fromEntries(
        Object.entries(split[audience]).filter(([, value]) => value !== undefined && !isDeleteField(value))
      );
      return setDoc(doc(db, 'publicProfiles', uid, 'restricted', audience), { ...fields, updatedAt: serverTimestamp() })
        .catch(() => {}); // Refused until the matching Firestore rules are live. The fields then simply stay hidden.
    })
  );
}

function isDeleteField(value: any): boolean {
  return Boolean(value) && value._methodName === 'deleteField';
}

/** Shares online status with exactly the people its owner chose. */
export async function savePresence(uid: string, profile: Data, isOnline: boolean): Promise<void> {
  if (profile.profileVisibility === 'private' || profile.accountDeleted === true) return;
  const audience = getFieldAudience(profile, 'onlineStatus');
  if (audience === 'only_me') return;
  const ref = audience === 'everyone'
    ? doc(db, 'publicProfiles', uid)
    : doc(db, 'publicProfiles', uid, 'restricted', audience);
  await updateDoc(ref, { isOnline, lastActiveAt: serverTimestamp() }).catch(() => {});
}

// Older Firestore rules let everyone read users/{uid}, newer ones only its owner. The first refusal
// shows which rules are live, and the app then stops asking.
let otherUserDocsClosed = false;

function mayReadUserDoc(uid: string): boolean {
  return !otherUserDocsClosed || uid === auth?.currentUser?.uid;
}

function withoutEmail(data: Data): Data {
  const { email: _email, ...visible } = data;
  return visible;
}

async function readRestricted(uid: string, base: Data): Promise<Data> {
  if (!hasRestrictedFields(base)) return {};
  const copies = await Promise.all(
    RESTRICTED_AUDIENCES.map(audience =>
      getDoc(doc(db, 'publicProfiles', uid, 'restricted', audience)).then(snap => (snap.exists() ? snap.data() : {})).catch(() => ({}))
    )
  );
  const { updatedAt: _updatedAt, ...fields } = Object.assign({}, ...copies) as Data;
  return fields;
}

/** Everything about `uid` that the signed-in person may see, or null when nothing is visible. */
export async function readVisibleProfile(uid: string): Promise<Data | null> {
  if (!uid) return null;
  if (mayReadUserDoc(uid)) {
    try {
      const snap = await getDoc(doc(db, 'users', uid));
      return snap.exists() ? withoutEmail(snap.data()) : null;
    } catch (err: any) {
      if (err?.code !== 'permission-denied') throw err;
      if (uid !== auth?.currentUser?.uid) otherUserDocsClosed = true;
    }
  }
  const snap = await getDoc(doc(db, 'publicProfiles', uid)).catch((err: any) => {
    if (err?.code === 'permission-denied') return null;
    throw err;
  });
  if (!snap?.exists()) return null;
  return { ...snap.data(), ...(await readRestricted(uid, snap.data())) };
}

/** Live version of readVisibleProfile. */
export function subscribeVisibleProfile(
  uid: string,
  onData: (data: Data | null) => void,
  onError: (err: any) => void = () => {}
): () => void {
  let stopped = false;
  let unsubscribe = () => {};

  const listenPublic = () => {
    if (stopped) return;
    let restricted: Data = {};
    let restrictedKey = '';
    unsubscribe = onSnapshot(
      doc(db, 'publicProfiles', uid),
      snap => {
        if (!snap.exists()) return onData(null);
        const base = snap.data();
        onData({ ...base, ...restricted });
        const key = JSON.stringify([base.fieldVisibility ?? null, base.profileVisibility, base.updatedAt ?? null]);
        if (key === restrictedKey || !hasRestrictedFields(base)) return;
        restrictedKey = key;
        void readRestricted(uid, base).then(fields => {
          if (stopped || key !== restrictedKey) return;
          restricted = fields;
          onData({ ...base, ...restricted });
        });
      },
      err => (err?.code === 'permission-denied' ? onData(null) : onError(err))
    );
  };

  if (mayReadUserDoc(uid)) {
    unsubscribe = onSnapshot(
      doc(db, 'users', uid),
      snap => onData(snap.exists() ? withoutEmail(snap.data()) : null),
      err => {
        if (err?.code !== 'permission-denied' || uid === auth?.currentUser?.uid) return onError(err);
        otherUserDocsClosed = true;
        listenPublic();
      }
    );
  } else {
    listenPublic();
  }
  return () => {
    stopped = true;
    unsubscribe();
  };
}
