import { FieldPath, FieldValue } from 'firebase-admin/firestore';
import { FIELDS_BY_SETTING, getFieldAudience } from '../src/lib/profileAudience';
import { BADGE_CHECK_VERSION, buildPublicProfileSyncPayload, PUBLIC_BADGE_KEYS, PUBLIC_COUNTER_KEYS } from '../src/lib/publicProfilePayload';

/**
 * One-time cleanup. It removes stored emails, hidden profile fields and the payment order IDs in received
 * gifts, corrects public badges, creates missing public profiles, and fills blockedByIndex and missing privacy
 * settings. It reports counts only and writes nothing unless `apply` is true.
 */
export interface PrivacyCleanupReport {
  apply: boolean;
  scanned: Record<string, number>;
  userEmails: number;
  conversationsWithEmails: number;
  configEmails: number;
  publicProfilesCorrected: number;
  publicProfilesCreated: number;
  /** Left over from accounts that are now private or deleted. */
  publicProfilesRemoved: number;
  blockIndexEntries: number;
  privacySettingsFilled: number;
  giftRecordsWithOrderIds: number;
  /** Never changed here, for the owner to check: older rules let people write these fields on their own document. */
  usersWithBadges: number;
  usersWithBalanceInUserDocument: number;
  /** The document changed while the cleanup ran. Running it again picks these up. */
  skippedBecauseChanged: number;
}

const PRESTIGE_KEYS = [...PUBLIC_BADGE_KEYS, ...PUBLIC_COUNTER_KEYS];

const PRIVACY_KEYS = ['messagePrivacy', 'profileVisibility', 'groupDiscovery', 'fieldVisibility', 'sendReadReceipts', 'showOnlineStatus'];
const GIFT_ORDER_KEYS = ['sourceOrderIds', 'sourceOrderAllocations'];

const BALANCE_KEYS = [
  'diamondsBalance', 'purchasedDiamondsBalance', 'rewardDiamondsBalance', 'legacyDiamondsBalance', 'spendableDiamondBalance',
  'lifetimeEligibleSpent',
];

const FAILED_PRECONDITION = 9;
const NOT_FOUND = 5;

async function forEachDoc(
  baseQuery: any,
  pageSize: number,
  visit: (doc: any) => Promise<void>
): Promise<number> {
  let scanned = 0;
  let last: any = null;
  for (;;) {
    const ordered = baseQuery.orderBy(FieldPath.documentId()).limit(pageSize);
    const snap = await (last ? ordered.startAfter(last) : ordered).get();
    for (const doc of snap.docs) await visit(doc);
    scanned += snap.docs.length;
    if (snap.docs.length < pageSize) return scanned;
    last = snap.docs[snap.docs.length - 1];
  }
}

type Copies = { everyone: Record<string, any>; followers: Record<string, any>; mutual_followers: Record<string, any> };
const TEXT_KEYS = ['username', 'photoURL', 'avatar', 'bio'];
const LIST_KEYS = ['nativeLanguages', 'learningLanguages', 'interests'];

function hidesPublicProfile(user: Record<string, any>): boolean {
  return user.profileVisibility === 'private' || user.accountDeleted === true || Boolean(user.deletedAt);
}

/** What the app itself would publish for this person, or null when nothing may be public. */
export function buildMissingPublicProfile(uid: string, user: Record<string, any>): Copies | null {
  if (hidesPublicProfile(user)) return null;
  const payload: Record<string, any> = buildPublicProfileSyncPayload(uid, user);
  for (const key of PRESTIGE_KEYS) payload[key] = user[key];
  // A one-time copy cannot know who is online or live now. The app sets both when the person returns.
  payload.isOnline = false;
  payload.isLiveStreaming = false;
  delete payload.currentStreamRoomId;
  for (const [key, value] of Object.entries(payload)) {
    // The rules refuse every later change to a copy that holds a value of the wrong type.
    const isWrongType =
      (TEXT_KEYS.includes(key) && typeof value !== 'string') ||
      (key === 'username' && String(value).length > 60) ||
      (LIST_KEYS.includes(key) && !Array.isArray(value));
    if (value === undefined || value === null || isWrongType) delete payload[key];
  }

  const copies: Copies = { everyone: payload, followers: {}, mutual_followers: {} };
  for (const [setting, fields] of Object.entries(FIELDS_BY_SETTING)) {
    const audience = getFieldAudience(user, setting as keyof typeof FIELDS_BY_SETTING);
    if (audience === 'everyone') continue;
    for (const field of fields || []) {
      if (audience !== 'only_me' && field in payload) copies[audience][field] = payload[field];
      delete payload[field];
    }
  }
  return copies;
}

function hasBadge(user: Record<string, any>): boolean {
  return user.creatorVerified === true || Number(user.holderLevel) > 0 ||
    Boolean(user.vipTier && user.vipTier !== 'none') || Boolean(user.creatorStatus && user.creatorStatus !== 'none');
}

export async function runPrivacyCleanup(params: {
  db: any;
  apply?: boolean;
  pageSize?: number;
}): Promise<PrivacyCleanupReport> {
  const { db, apply = false, pageSize = 200 } = params;
  const report: PrivacyCleanupReport = {
    apply,
    scanned: {},
    userEmails: 0,
    conversationsWithEmails: 0,
    configEmails: 0,
    publicProfilesCorrected: 0,
    publicProfilesCreated: 0,
    publicProfilesRemoved: 0,
    blockIndexEntries: 0,
    privacySettingsFilled: 0,
    giftRecordsWithOrderIds: 0,
    usersWithBadges: 0,
    usersWithBalanceInUserDocument: 0,
    skippedBecauseChanged: 0,
  };

  // Deletes or corrects named fields only, and only if nobody changed the document since it was read.
  const updateFields = async (doc: any, changes: Array<[FieldPath, unknown]>): Promise<boolean> => {
    if (!apply) return true;
    const [[firstPath, firstValue], ...others] = changes;
    try {
      await doc.ref.update(firstPath, firstValue, ...others.flat(), { lastUpdateTime: doc.updateTime });
      return true;
    } catch (err: any) {
      if (err?.code !== FAILED_PRECONDITION && err?.code !== NOT_FOUND) throw err;
      report.skippedBecauseChanged += 1;
      return false;
    }
  };

  report.scanned.users = await forEachDoc(db.collection('users'), pageSize, async doc => {
    if ('email' in doc.data() && (await updateFields(doc, [[new FieldPath('email'), FieldValue.delete()]]))) {
      report.userEmails += 1;
    }
  });

  report.scanned.conversations = await forEachDoc(db.collection('conversations'), pageSize, async doc => {
    const participants: Record<string, any> = doc.data().participants || {};
    const owners = Object.keys(participants).filter(uid => participants[uid] && 'email' in participants[uid]);
    if (owners.length === 0) return;
    const removals = owners.map(
      uid => [new FieldPath('participants', uid, 'email'), FieldValue.delete()] as [FieldPath, unknown]
    );
    if (await updateFields(doc, removals)) report.conversationsWithEmails += 1;
  });

  const config = await db.doc('economyConfigs/current').get();
  if (config.exists && 'updatedByEmail' in config.data()) {
    if (await updateFields(config, [[new FieldPath('updatedByEmail'), FieldValue.delete()]])) report.configEmails += 1;
  }

  report.scanned.publicProfiles = await forEachDoc(db.collection('publicProfiles'), pageSize, async doc => {
    const publicData = doc.data();
    const userRef = db.doc(`users/${doc.id}`);
    const protectedData = (await userRef.get()).data() || {};
    if (hidesPublicProfile(protectedData)) {
      if (apply) {
        const removed = await db.runTransaction(async (tx: any) => {
          // The person may have made the profile public again in the meantime.
          if (!hidesPublicProfile((await tx.get(userRef)).data() || {})) return false;
          for (const audience of ['followers', 'mutual_followers']) tx.delete(doc.ref.collection('restricted').doc(audience));
          tx.delete(doc.ref);
          return true;
        });
        if (!removed) {
          report.skippedBecauseChanged += 1;
          return;
        }
      }
      report.publicProfilesRemoved += 1;
      return;
    }
    const corrections = PRESTIGE_KEYS.filter(
      key => key in publicData && publicData[key] !== protectedData[key]
    ).map(
      key =>
        [
          new FieldPath(key),
          protectedData[key] === undefined ? FieldValue.delete() : protectedData[key],
        ] as [FieldPath, unknown]
    );
    const audienceOf = { fieldVisibility: protectedData.fieldVisibility, profileVisibility: protectedData.profileVisibility, showOnlineStatus: protectedData.showOnlineStatus };
    for (const [setting, fields] of Object.entries(FIELDS_BY_SETTING)) {
      if (getFieldAudience(audienceOf, setting as keyof typeof FIELDS_BY_SETTING) === 'everyone') continue;
      for (const field of fields || []) {
        if (!(field in publicData)) continue;
        const known = corrections.find(([path]) => path.isEqual(new FieldPath(field)));
        if (known) known[1] = FieldValue.delete();
        else corrections.push([new FieldPath(field), FieldValue.delete()]);
      }
    }
    if (corrections.length > 0 && (await updateFields(doc, corrections))) report.publicProfilesCorrected += 1;
  });

  await forEachDoc(db.collection('users'), pageSize, async user => {
    if (hasBadge(user.data())) report.usersWithBadges += 1;
    if (BALANCE_KEYS.some(key => Number(user.data()[key]) > 0)) report.usersWithBalanceInUserDocument += 1;

    const publicRef = db.doc(`publicProfiles/${user.id}`);
    if (!buildMissingPublicProfile(user.id, user.data()) || (await publicRef.get()).exists) return;
    if (apply) {
      const saved = await db.runTransaction(async (tx: any) => {
        // Settings may have changed, or the app may have written the copy, since the page was read.
        const [current, existing] = await tx.getAll(user.ref, publicRef);
        const copies = current.exists && !existing.exists ? buildMissingPublicProfile(user.id, current.data()) : null;
        if (!copies) return false;
        const updatedAt = FieldValue.serverTimestamp();
        tx.create(publicRef, { ...copies.everyone, badgeCheck: BADGE_CHECK_VERSION, updatedAt });
        for (const audience of ['followers', 'mutual_followers'] as const) {
          tx.set(publicRef.collection('restricted').doc(audience), { ...copies[audience], updatedAt });
        }
        return true;
      });
      if (!saved) {
        report.skippedBecauseChanged += 1;
        return;
      }
    }
    report.publicProfilesCreated += 1;
  });

  // Every block is users/{blocker}/blocks/{blocked}.
  await forEachDoc(db.collection('users'), pageSize, async user => {
    const blocks = await user.ref.collection('blocks').get();
    for (const block of blocks.docs) {
      const indexRef = db.doc(`blockedByIndex/${block.id}`);
      const index = await indexRef.get();
      if (index.data()?.uids?.[user.id] === true) continue;
      if (apply) {
        const saved = await db.runTransaction(async (tx: any) => {
          // The user may have unblocked in the meantime.
          if (!(await tx.get(block.ref)).exists) return false;
          tx.set(indexRef, { uids: { [user.id]: true } }, { merge: true });
          return true;
        });
        if (!saved) {
          report.skippedBecauseChanged += 1;
          continue;
        }
      }
      report.blockIndexEntries += 1;
    }

    // Others read the contact settings from here, because the user document is closed to them.
    const settingsRef = user.ref.collection('privacy').doc('settings');
    const missingIn = (userData: any, settings: any) => Object.fromEntries(
      PRIVACY_KEYS.filter(key => userData[key] != null && settings[key] === undefined).map(key => [key, userData[key]])
    );
    if (Object.keys(missingIn(user.data(), (await settingsRef.get()).data() || {})).length > 0) {
      const saved = !apply || await db.runTransaction(async (tx: any) => {
        // Read again, so a setting that the person changes during the run always wins.
        const [currentUser, current] = await tx.getAll(user.ref, settingsRef);
        const missing = currentUser.exists ? missingIn(currentUser.data(), current.data() || {}) : {};
        if (Object.keys(missing).length === 0) return false;
        tx.set(settingsRef, { uid: user.id, ...missing }, { merge: true });
        return true;
      });
      if (saved) report.privacySettingsFilled += 1;
      else report.skippedBecauseChanged += 1;
    }

    // Refunds read the order IDs from giftTransactions, never from these copies.
    for (const [name, isReceived] of [
      ['giftHistory', (data: any) => data.direction === 'received'],
      ['creatorEarningsLedger', () => true],
    ] as Array<[string, (data: any) => boolean]>) {
      await forEachDoc(user.ref.collection(name), pageSize, async doc => {
        const fields = GIFT_ORDER_KEYS.filter(key => key in doc.data());
        if (fields.length === 0 || !isReceived(doc.data())) return;
        const removals = fields.map(key => [new FieldPath(key), FieldValue.delete()] as [FieldPath, unknown]);
        if (await updateFields(doc, removals)) report.giftRecordsWithOrderIds += 1;
      });
    }
  });

  return report;
}
