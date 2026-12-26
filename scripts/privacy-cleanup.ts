/**
 * Dry run (default, writes nothing):
 *   npx tsx scripts/privacy-cleanup.ts --project=<id> --database=<id>
 * Real run, only after a backup and the owner's approval:
 *   npx tsx scripts/privacy-cleanup.ts --project=<id> --database=<id> --apply --confirm=<database id>
 *
 * Uses the signed-in Google account (application default credentials). Never paste a key here.
 * The report holds counts only, never an email or a user ID.
 */
import { applicationDefault, initializeApp } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import { runPrivacyCleanup } from '../server/privacyCleanup';

function readOption(name: string): string {
  const prefix = `--${name}=`;
  return (process.argv.find(arg => arg.startsWith(prefix)) || '').slice(prefix.length).trim();
}

async function main(): Promise<void> {
  const projectId = readOption('project');
  const databaseId = readOption('database');
  const apply = process.argv.includes('--apply');
  if (!projectId || !databaseId) {
    throw new Error('Both --project and --database are required.');
  }
  if (apply && readOption('confirm') !== databaseId) {
    throw new Error('A real run needs --confirm=<database id>, exactly matching --database.');
  }

  const app = initializeApp({ projectId, credential: applicationDefault() });
  console.log(`${apply ? 'REAL RUN' : 'DRY RUN, nothing is written'}: ${projectId} / ${databaseId}`);
  const report = await runPrivacyCleanup({ db: getFirestore(app, databaseId), apply });
  console.log(JSON.stringify(report, null, 2));
}

main().catch(err => {
  console.error('Privacy cleanup stopped:', err?.message || err);
  process.exitCode = 1;
});
