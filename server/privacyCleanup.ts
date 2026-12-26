import { FieldPath, FieldValue } from 'firebase-admin/firestore';

/**
 * One-time cleanup for Release 1. It removes stored emails, corrects public badges and fills
 * blockedByIndex. It reports counts only and writes nothing unless `apply` is true.
 */
export interface PrivacyCleanupReport {
  apply: boolean;
  scanned: Record<string, number>;
  userEmails: number;
  conversationsWithEmails: number;
  configEmails: number;
  publicProfilesCorrected: number;
  blockIndexEntries: number;
  /** The document changed while the cleanup ran. Running it again picks these up. */
  skippedBecauseChanged: number;
}

const PRESTIGE_KEYS = [
  'creatorStatus',
  'creatorVerified',
  'vipTier',
  'vipTierName',
  'holderLevel',
  'holderLevelName',
  'followersCount',
  'followingCount',
  'streakDays',
  'hoursSpoken',
  'totalActiveTimeMillis',
] as const;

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
    blockIndexEntries: 0,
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
    const protectedData = (await db.doc(`users/${doc.id}`).get()).data() || {};
    const corrections = PRESTIGE_KEYS.filter(
      key => key in publicData && publicData[key] !== protectedData[key]
    ).map(
      key =>
        [
          new FieldPath(key),
          protectedData[key] === undefined ? FieldValue.delete() : protectedData[key],
        ] as [FieldPath, unknown]
    );
    if (corrections.length > 0 && (await updateFields(doc, corrections))) report.publicProfilesCorrected += 1;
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
  });

  return report;
}
