import { cert, type Credential } from 'firebase-admin/app';

export interface FirebaseAppletDefaults {
  projectId?: string;
  storageBucket?: string;
  firestoreDatabaseId?: string;
}

export interface ResolvedFirebaseAdminConfig {
  credential?: Credential;
  projectId?: string;
  storageBucket?: string;
  firestoreDatabaseId: string;
  mode: 'service_account_json' | 'adc_default';
}

interface ParsedServiceAccount {
  project_id: string;
  client_email: string;
  private_key: string;
  [key: string]: unknown;
}

function normalizePrivateKey(rawKey: string): string {
  // Hosting dashboards (including Render) often store PEM newlines escaped as "\\n".
  return rawKey.includes('\\n') ? rawKey.replace(/\\n/g, '\n') : rawKey;
}

/**
 * Parses and validates a Firebase service account JSON string from server-only env vars.
 * Never logs or echoes credential contents in error messages.
 */
export function parseServiceAccountJson(rawJson: string): ParsedServiceAccount {
  let parsed: unknown;
  try {
    parsed = JSON.parse(rawJson);
  } catch {
    throw new Error('FIREBASE_SERVICE_ACCOUNT_JSON is not valid JSON.');
  }

  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    throw new Error('FIREBASE_SERVICE_ACCOUNT_JSON must be a JSON object.');
  }

  const record = parsed as Record<string, unknown>;
  const projectId = typeof record.project_id === 'string' ? record.project_id.trim() : '';
  const clientEmail = typeof record.client_email === 'string' ? record.client_email.trim() : '';
  const rawPrivateKey = typeof record.private_key === 'string' ? record.private_key.trim() : '';

  if (!projectId || !clientEmail || !rawPrivateKey) {
    throw new Error(
      'FIREBASE_SERVICE_ACCOUNT_JSON is missing required fields (project_id, client_email, private_key).'
    );
  }

  return {
    ...record,
    project_id: projectId,
    client_email: clientEmail,
    private_key: normalizePrivateKey(rawPrivateKey),
  };
}

/**
 * Resolves Firebase Admin SDK initialization settings for both Render (explicit
 * FIREBASE_SERVICE_ACCOUNT_JSON or GOOGLE_APPLICATION_CREDENTIALS) and GCP/AI Studio
 * environments (Application Default Credentials + firebase-applet-config.json).
 */
export function resolveFirebaseAdminConfig(
  defaults: FirebaseAppletDefaults,
  env: NodeJS.ProcessEnv = process.env
): ResolvedFirebaseAdminConfig {
  const envProjectId = (env.FIREBASE_PROJECT_ID || '').trim();
  const envStorageBucket = (env.FIREBASE_STORAGE_BUCKET || '').trim();
  const envDatabaseId = (env.FIREBASE_FIRESTORE_DATABASE_ID || '').trim();
  const rawServiceAccount = (env.FIREBASE_SERVICE_ACCOUNT_JSON || '').trim();

  if (rawServiceAccount) {
    const serviceAccount = parseServiceAccountJson(rawServiceAccount);
    return {
      credential: cert({
        projectId: serviceAccount.project_id,
        clientEmail: serviceAccount.client_email,
        privateKey: serviceAccount.private_key,
      }),
      projectId: envProjectId || serviceAccount.project_id || defaults.projectId,
      storageBucket: envStorageBucket || defaults.storageBucket,
      firestoreDatabaseId: envDatabaseId || defaults.firestoreDatabaseId || '(default)',
      mode: 'service_account_json',
    };
  }

  return {
    projectId: envProjectId || defaults.projectId,
    storageBucket: envStorageBucket || defaults.storageBucket,
    firestoreDatabaseId: envDatabaseId || defaults.firestoreDatabaseId || '(default)',
    mode: 'adc_default',
  };
}
