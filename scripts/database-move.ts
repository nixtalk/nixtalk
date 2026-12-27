/**
 * Copies accounts and Firestore data into a new, empty Firebase project. The old project is never changed.
 *
 * 1. Save the account list into a finished Firestore backup folder (reads only):
 *   npx tsx scripts/database-move.ts --save-accounts --project=<old id> --backup=<folder>
 * 2. Dry run (reads only):
 *   npx tsx scripts/database-move.ts --project=<new id> --database=<id> --backup=<folder>
 * 3. Real run, only after the owner's approval:
 *   npx tsx scripts/database-move.ts --project=<new id> --database=<id> --backup=<folder> --apply --confirm=<new id>
 *
 * It uses the signed-in Google account (application default credentials). Never paste a key here.
 * The report holds counts only, never an email or a user ID.
 */
import path from 'path';
import { applicationDefault, initializeApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { getFirestore } from 'firebase-admin/firestore';
import { backupAccounts, moveAccounts, moveDocuments } from '../server/databaseMove';

/** NixTalk's current project. It is only ever a source. */
const OLD_PROJECT_ID = 'concentrated-cacao-gzp2g';

function readOption(name: string): string {
  const prefix = `--${name}=`;
  return (process.argv.find(arg => arg.startsWith(prefix)) || '').slice(prefix.length).trim();
}

async function main(): Promise<void> {
  const projectId = readOption('project');
  const databaseId = readOption('database');
  const backup = readOption('backup');
  const apply = process.argv.includes('--apply');
  const saveAccounts = process.argv.includes('--save-accounts');
  if (!projectId || !backup || (saveAccounts ? apply : !databaseId)) {
    throw new Error('Give --project and --backup, and either --save-accounts or --database.');
  }
  if (!saveAccounts && projectId === OLD_PROJECT_ID) throw new Error('This is the old project. It can never be the target.');
  if (apply && readOption('confirm') !== projectId) {
    throw new Error('A real run needs --confirm=<new project id>, exactly matching --project.');
  }
  const directory = path.resolve(backup);
  const app = initializeApp({ projectId, credential: applicationDefault() });
  if (saveAccounts) {
    const { accounts } = await backupAccounts({ auth: getAuth(app), directory });
    console.log(JSON.stringify({ accountsSaved: accounts }));
    return;
  }
  console.log(`${apply ? 'REAL RUN' : 'DRY RUN, nothing is written'}: ${projectId} / ${databaseId}`);
  const target = { auth: getAuth(app), db: getFirestore(app, databaseId), directory };
  // Both checks run before the first write.
  const plan = { accounts: await moveAccounts(target), documents: await moveDocuments(target) };
  const report = apply
    ? { accounts: await moveAccounts({ ...target, apply }), documents: await moveDocuments({ ...target, apply }) }
    : plan;
  console.log(JSON.stringify(report, null, 2));
}

main().catch(err => {
  console.error('Move stopped:', err?.message || err);
  process.exitCode = 1;
});
