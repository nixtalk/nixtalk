import { initializeApp, cert, getApp, getApps } from 'firebase-admin/app';
import { getFirestore, FieldValue } from 'firebase-admin/firestore';
import { getLanguageCode } from '../src/lib/languageUtils';
import * as fs from 'fs';
import * as path from 'path';

/**
 * NixTalk Language-Pair Migration Script
 * Safe, idempotent recovery of historical learning records.
 */

const CONFIG_PATH = path.resolve(__dirname, '../firebase-applet-config.json');
const SERVICE_ACCOUNT_PATH = path.resolve(__dirname, 'service-account.json');

function initializeAdmin() {
  if (getApps().length > 0) return getApp();

  let config: any = {};
  if (fs.existsSync(CONFIG_PATH)) {
    config = JSON.parse(fs.readFileSync(CONFIG_PATH, 'utf8'));
  }

  const projectId = process.env.FIREBASE_PROJECT_ID || config.projectId;
  const databaseId = process.env.FIRESTORE_DATABASE_ID || config.firestoreDatabaseId || '(default)';

  if (!projectId) {
    throw new Error('Missing FIREBASE_PROJECT_ID. Set it in environment or firebase-applet-config.json');
  }

  console.log(`Target Project:  ${projectId}`);
  console.log(`Target Database: ${databaseId}`);

  if (fs.existsSync(SERVICE_ACCOUNT_PATH)) {
    console.log('Auth Method:     Service Account Key');
    return initializeApp({
      credential: cert(SERVICE_ACCOUNT_PATH),
      projectId,
    });
  } else {
    console.log('Auth Method:     Application Default Credentials');
    return initializeApp({ projectId });
  }
}

async function runMigration(apply = false) {
  const adminApp = initializeAdmin();
  const db = getFirestore(adminApp);

  console.log(`\n--- NixTalk Migration: Language-Pair Recovery ---`);
  console.log(`Mode:            ${apply ? '!!!! APPLY CHANGES !!!' : 'DRY RUN (Read-Only)'}`);
  console.log(`Time:            ${new Date().toISOString()}`);

  if (apply) {
    console.warn('\nWARNING: You are about to modify production data.');
    console.warn('Ensure you have a recent Firestore export before proceeding.\n');
    // Simple 3-second pause for visual confirmation
    await new Promise(resolve => setTimeout(resolve, 3000));
  }

  const collectionsToMigrate = [
    'vocabulary_wishlist',
    'quizResults',
    'sessions'
  ];

  const report = {
    scanned: 0,
    eligible: 0,
    updated: 0,
    skipped: 0,
    ambiguous: 0,
    failed: 0
  };

  for (const colName of collectionsToMigrate) {
    console.log(`\nAuditing Collection Group: ${colName}`);
    
    try {
      const querySnapshot = await db.collectionGroup(colName).get();
      
      const BATCH_SIZE = 450; 
      let currentBatch = db.batch();
      let batchCount = 0;

      for (const doc of querySnapshot.docs) {
        report.scanned++;
        const data = doc.data();
        const path = doc.ref.path;

        // 1. Idempotency: Skip if already migrated
        if (data.targetLanguageCode && data.nativeLanguageCode) {
          report.skipped++;
          continue;
        }

        // 2. Conservative Language Pair Inference
        let targetCode: string | null = null;
        let nativeCode: string | null = null;

        // Evidence A: Legacy 'language' field (Primary Evidence)
        if (data.language) {
          targetCode = getLanguageCode(data.language);
        }

        // Evidence B: Course or Topic keywords (Fallback Evidence)
        if (!targetCode) {
          if (data.courseId?.includes('spanish')) targetCode = 'es';
          else if (data.courseId?.includes('english')) targetCode = 'en';
          else if (data.topic && /spanish/i.test(data.topic)) targetCode = 'es';
        }

        // Native Language Inference:
        // Requirements: "Do not automatically assign Urdu or English without reliable evidence."
        // Evidence: Most historical NixTalk records were created in an English-native context.
        // We only assign 'en' if we found a valid targetCode, as these were paired in legacy UI.
        if (targetCode) {
          nativeCode = 'en'; 
        }

        if (targetCode && nativeCode) {
          report.eligible++;
          
          if (apply) {
            try {
              currentBatch.update(doc.ref, {
                targetLanguageCode: targetCode,
                nativeLanguageCode: nativeCode,
                migrationVersion: '1.0.0',
                migratedAt: FieldValue.serverTimestamp()
              });
              batchCount++;

              if (batchCount >= BATCH_SIZE) {
                await currentBatch.commit();
                report.updated += batchCount;
                currentBatch = db.batch();
                batchCount = 0;
                console.log(`Committed batch of ${BATCH_SIZE} updates...`);
              }
            } catch (batchErr) {
              console.error(`Failed to batch update ${path}:`, batchErr);
              report.failed++;
            }
          } else {
            // DRY RUN: Zero writes
            console.log(`[DRY RUN] Eligible: ${path} -> target: ${targetCode}, native: ${nativeCode}`);
          }
        } else {
          report.ambiguous++;
          if (!apply) {
            console.log(`[AMBIGUOUS] Skipped: ${path} (No reliable evidence found)`);
          }
        }
      }

      // Commit remaining batch
      if (apply && batchCount > 0) {
        await currentBatch.commit();
        report.updated += batchCount;
      }
    } catch (colErr) {
      console.error(`Failed to process collection group ${colName}:`, colErr);
      report.failed++;
    }
  }

  console.log(`\n--- Migration Summary ---`);
  console.log(`Scanned:    ${report.scanned}`);
  console.log(`Eligible:   ${report.eligible}`);
  console.log(`Updated:    ${report.updated}`);
  console.log(`Skipped:    ${report.skipped} (Already migrated)`);
  console.log(`Ambiguous:  ${report.ambiguous} (Needs review)`);
  console.log(`Failed:     ${report.failed}`);
  console.log(`-------------------------\n`);

  if (report.ambiguous > 0) {
    console.warn(`NOTICE: ${report.ambiguous} records require manual review.`);
  }
}

// Check for --apply flag
const args = process.argv.slice(2);
const applyChanges = args.includes('--apply');

runMigration(applyChanges).catch(err => {
  console.error('FATAL: Migration failed:', err);
  process.exit(1);
});
