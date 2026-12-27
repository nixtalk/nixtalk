/**
 * Free Firestore backup. It uses the owner's own Google login (application default credentials),
 * needs no billing account and never writes to the database.
 *
 *   npx tsx scripts/firestore-backup.ts --project=<id> --database=<id> --out=<new folder outside this project>
 *   npx tsx scripts/firestore-backup.ts --project=<id> --database=<id> --compare=<backup folder>
 *
 * --max-reads=<n> stops the run before the free daily quota of 50,000 reads is used up (default 40000).
 */
import path from 'path';
import { applicationDefault, initializeApp } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import { backupFirestore, compareBackup } from '../server/firestoreBackup';

function readOption(name: string): string {
  const prefix = `--${name}=`;
  return (process.argv.find(arg => arg.startsWith(prefix)) || '').slice(prefix.length).trim();
}

async function main(): Promise<void> {
  const projectId = readOption('project');
  const databaseId = readOption('database');
  const out = readOption('out');
  const compare = readOption('compare');
  const maxReads = Number(readOption('max-reads') || 40_000);
  if (!projectId || !databaseId || Boolean(out) === Boolean(compare) || !(maxReads > 0)) {
    throw new Error('Give --project, --database and either --out or --compare.');
  }
  if (out && !path.relative(process.cwd(), path.resolve(out)).startsWith('..')) {
    throw new Error('Choose a folder outside this project. The backup holds private data and must never be committed.');
  }
  const db = getFirestore(initializeApp({ projectId, credential: applicationDefault() }), databaseId);
  if (out) {
    console.log(JSON.stringify(await backupFirestore({ db, directory: path.resolve(out), maxReads }), null, 2));
  } else {
    const { changed, added, missing } = await compareBackup({ db, directory: path.resolve(compare), maxReads });
    console.log(JSON.stringify({ changed: changed.length, added: added.length, missing: missing.length }));
  }
}

main().catch(err => {
  console.error('Backup stopped:', err?.message || err);
  process.exitCode = 1;
});
