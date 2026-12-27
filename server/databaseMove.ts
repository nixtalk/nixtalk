import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import { compareBackup, decodeValue, readBackup } from './firestoreBackup';

/**
 * Moves a finished backup into another, empty Firebase project.
 * It keeps every user ID and document path, never overwrites and reports counts only.
 */

/** Short-lived data that devices and the server create again. Everything else is copied. */
const LEFT_BEHIND = [
  /^calls\/[^/]+\/(callerCandidates|calleeCandidates)\/[^/]+$/,
  /^users\/[^/]+\/(activeSessions|pushTokens)\/[^/]+$/,
  /^rooms\/[^/]+\/presence\/[^/]+$/,
  /^(rateLimits|distributedLocks)\//,
];

export interface MoveReport {
  apply: boolean;
  toCopy: number;
  alreadyThere: number;
  written: number;
  leftBehind: number;
  collections: Record<string, number>;
}

const collectionOf = (docPath: string) => docPath.split('/').filter((_, i) => i % 2 === 0).join('/*/');
const same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);
const isLeftBehind = (docPath: string) => LEFT_BEHIND.some(rule => rule.test(docPath));

/** Compares the whole target with the backup. Any other or different document means a wrong or used database. */
async function missingInTarget(db: any, directory: string): Promise<Set<string>> {
  const { changed, added, missing } = await compareBackup({ db, directory });
  if (added.length || changed.length) {
    throw new Error(`The target database holds ${added.length} other and ${changed.length} different documents.`);
  }
  return new Set(missing.filter(docPath => !isLeftBehind(docPath)));
}

/** Without `apply` it only reads. A run that stopped half way can be started again. */
export async function moveDocuments(params: {
  db: any;
  directory: string;
  apply?: boolean;
  maxWrites?: number;
}): Promise<MoveReport> {
  const { db, directory, apply = false, maxWrites = 18_000 } = params;
  const all = await readBackup(directory);
  const docs = all.filter(doc => !isLeftBehind(doc.path));
  const missing = await missingInTarget(db, directory);
  if (missing.size > maxWrites) throw new Error(`The move needs ${missing.size} writes, more than the free daily limit allows.`);

  const report: MoveReport = {
    apply,
    toCopy: docs.length,
    alreadyThere: docs.length - missing.size,
    written: 0,
    leftBehind: all.length - docs.length,
    collections: {},
  };
  for (const doc of docs) {
    const name = collectionOf(doc.path);
    report.collections[name] = (report.collections[name] || 0) + 1;
  }
  if (!apply) return report;

  let batch = db.batch();
  let count = 0;
  let bytes = 0;
  const flush = async () => {
    if (count) await batch.commit();
    report.written += count;
    batch = db.batch();
    count = 0;
    bytes = 0;
  };
  for (const doc of docs) {
    if (!missing.has(doc.path)) continue;
    const size = Buffer.byteLength(JSON.stringify(doc.data));
    if (count && (count >= 200 || bytes + size > 4_000_000)) await flush();
    // create() fails if the document appeared meanwhile, so nothing is ever overwritten.
    batch.create(db.doc(doc.path), decodeValue(doc.data, db));
    count += 1;
    bytes += size;
  }
  await flush();
  if ((await missingInTarget(db, directory)).size) throw new Error('Some documents were not copied. Do not switch the app.');
  return report;
}

/** One account without its password hash. Only the owner of a project may read hashes. */
export interface StoredAccount {
  uid: string;
  email?: string;
  emailVerified: boolean;
  displayName?: string;
  photoURL?: string;
  phoneNumber?: string;
  disabled: boolean;
  customClaims?: Record<string, unknown>;
  metadata: { creationTime?: string; lastSignInTime?: string };
  google?: { uid: string; email?: string; displayName?: string; photoURL?: string };
  hadPassword: boolean;
}

function toStored(user: any): StoredAccount {
  const other = user.providerData.find((p: any) => !['google.com', 'password', 'phone'].includes(p.providerId));
  if (other) throw new Error(`An account uses the sign-in method ${other.providerId}, which this tool does not move.`);
  const google = user.providerData.find((p: any) => p.providerId === 'google.com');
  // JSON drops the fields that are undefined.
  return JSON.parse(JSON.stringify({
    uid: user.uid,
    email: user.email,
    emailVerified: Boolean(user.emailVerified),
    displayName: user.displayName,
    photoURL: user.photoURL,
    phoneNumber: user.phoneNumber,
    disabled: Boolean(user.disabled),
    customClaims: user.customClaims && Object.keys(user.customClaims).length ? user.customClaims : undefined,
    metadata: { creationTime: user.metadata?.creationTime, lastSignInTime: user.metadata?.lastSignInTime },
    google: google && { uid: google.uid, email: google.email, displayName: google.displayName, photoURL: google.photoURL },
    hadPassword: user.providerData.some((p: any) => p.providerId === 'password'),
  }));
}

async function listAccounts(auth: any): Promise<StoredAccount[]> {
  const accounts: StoredAccount[] = [];
  let pageToken: string | undefined;
  do {
    const page = await auth.listUsers(1000, pageToken);
    accounts.push(...page.users.map(toStored));
    pageToken = page.pageToken;
  } while (pageToken);
  return accounts.sort((a, b) => (a.uid < b.uid ? -1 : 1));
}

const accountsFile = (directory: string) => path.join(directory, 'accounts.json');

/** Saves the account list next to the Firestore backup. The file holds private data. */
export async function backupAccounts(params: { auth: any; directory: string }) {
  const accounts = await listAccounts(params.auth);
  const sha256 = crypto.createHash('sha256').update(JSON.stringify(accounts)).digest('hex');
  fs.writeFileSync(accountsFile(params.directory), JSON.stringify({ sha256, accounts }), { mode: 0o600, flag: 'wx' });
  return { accounts: accounts.length, sha256 };
}

export function readAccounts(directory: string): StoredAccount[] {
  const { sha256, accounts } = JSON.parse(fs.readFileSync(accountsFile(directory), 'utf8'));
  if (crypto.createHash('sha256').update(JSON.stringify(accounts)).digest('hex') !== sha256) {
    throw new Error('The account file was changed or is damaged. Do not use it.');
  }
  return accounts;
}

/** What must be equal after the move. Passwords and sign-in times are not part of it. */
const identity = (a: StoredAccount) => [
  a.uid, a.email?.toLowerCase(), a.emailVerified, a.displayName, a.photoURL, a.phoneNumber, a.disabled, a.customClaims, a.google?.uid,
];

export async function moveAccounts(params: { auth: any; directory: string; apply?: boolean }) {
  const { auth, directory, apply = false } = params;
  const wanted = readAccounts(directory);
  const profiles = new Set(
    (await readBackup(directory)).filter(doc => /^users\/[^/]+$/.test(doc.path)).map(doc => doc.path.slice('users/'.length)),
  );
  const existing = new Map((await listAccounts(auth)).map(account => [account.uid, account]));
  const wantedIds = new Set(wanted.map(account => account.uid));
  if ([...existing.keys()].some(uid => !wantedIds.has(uid))) {
    throw new Error('The target project holds accounts that are not in this backup. Nothing was written.');
  }
  if (wanted.some(account => existing.has(account.uid) && !same(identity(existing.get(account.uid)!), identity(account)))) {
    throw new Error('An account already exists with other details. Nothing was written.');
  }
  const missing = wanted.filter(account => !existing.has(account.uid));
  const report = {
    apply,
    accounts: wanted.length,
    alreadyThere: existing.size,
    written: 0,
    needNewPassword: wanted.filter(account => account.hadPassword).length,
    onlyPassword: wanted.filter(account => account.hadPassword && !account.google).length,
    accountsWithoutProfile: wanted.filter(account => !profiles.has(account.uid)).length,
    profilesWithoutAccount: [...profiles].filter(uid => !wantedIds.has(uid)).length,
  };
  if (!apply) return report;

  for (let i = 0; i < missing.length; i += 500) {
    const result = await auth.importUsers(missing.slice(i, i + 500).map(account => ({
      uid: account.uid,
      email: account.email,
      emailVerified: account.emailVerified,
      displayName: account.displayName,
      photoURL: account.photoURL,
      phoneNumber: account.phoneNumber,
      disabled: account.disabled,
      customClaims: account.customClaims,
      metadata: account.metadata,
      providerData: account.google ? [{ providerId: 'google.com', ...account.google }] : [],
    })));
    report.written += result.successCount;
    if (result.failureCount) throw new Error(`${result.failureCount} accounts were refused. Do not switch the app.`);
  }
  const after = new Map((await listAccounts(auth)).map(account => [account.uid, account]));
  if (after.size !== wanted.length || wanted.some(account => !after.has(account.uid) || !same(identity(after.get(account.uid)!), identity(account)))) {
    throw new Error('The copied accounts do not match the backup. Do not switch the app.');
  }
  return report;
}
