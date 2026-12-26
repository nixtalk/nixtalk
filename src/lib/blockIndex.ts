import { collection, deleteField, doc, getDocs, limit, query, setDoc, startAfter } from 'firebase/firestore';
import { db } from './firebase';

const BACKFILL_PAGE_SIZE = 100;
const BACKFILL_MAX_PAGES = 10;

/**
 * Mirrors one block into blockedByIndex/{blockedUid}. Firestore rules read that single document to stop
 * a blocked user from adding the blocker to a group. The block itself lives in users/{uid}/blocks.
 */
export async function setBlockIndexEntry(
  blockerUid: string,
  blockedUid: string,
  isBlocked: boolean
): Promise<boolean> {
  try {
    await setDoc(
      doc(db, 'blockedByIndex', blockedUid),
      { uids: { [blockerUid]: isBlocked ? true : deleteField() } },
      { merge: true }
    );
    return true;
  } catch (err) {
    // The block still applies to direct messages and calls. backfillBlockIndex retries at the next sign-in.
    console.warn('[BlockIndex]: Could not update block index:', err);
    return false;
  }
}

function readFlag(key: string): boolean {
  try {
    return window.localStorage.getItem(key) === 'done';
  } catch {
    return false;
  }
}

/** Adds blocks made before the index existed. Runs until it succeeds once in this browser. */
export async function backfillBlockIndex(uid: string): Promise<void> {
  const flagKey = `nixtalk_block_index_v1_${uid}`;
  if (!uid || readFlag(flagKey)) return;
  try {
    const blocks = collection(db, 'users', uid, 'blocks');
    let lastDoc: any = null;
    let allSaved = true;
    for (let page = 0; page < BACKFILL_MAX_PAGES; page++) {
      const snap = await getDocs(
        lastDoc
          ? query(blocks, startAfter(lastDoc), limit(BACKFILL_PAGE_SIZE))
          : query(blocks, limit(BACKFILL_PAGE_SIZE))
      );
      const saved = await Promise.all(snap.docs.map(d => setBlockIndexEntry(uid, d.id, true)));
      if (saved.includes(false) || snap.metadata?.fromCache) allSaved = false;
      if (!allSaved || snap.docs.length < BACKFILL_PAGE_SIZE) break;
      lastDoc = snap.docs[snap.docs.length - 1];
    }
    if (allSaved) window.localStorage.setItem(flagKey, 'done');
  } catch {
    // Offline or storage unavailable: try again at the next sign-in.
  }
}
