import express from 'express';
import http from 'http';
import dotenv from 'dotenv';
import path from 'path';
import crypto from 'crypto';
import fs from 'fs';
import { initializeApp, getApps } from 'firebase-admin/app';
import { getStorage } from 'firebase-admin/storage';
import type { GoogleGenAI } from '@google/genai';
import type { Transaction } from 'firebase-admin/firestore';
import type { StructuredCoachPayload } from './src/lib/aiCoachStreamUtils';
import type { ConversationDocSnapshot } from './src/lib/attachmentSecurity';
import type {
  AttachRealtimeWsOptions,
  RealtimeWsController,
  RoomDisconnectCallbackParams,
} from './src/lib/realtimeWs';
import firebaseConfig from './firebase-applet-config.json';
import { resolveFirebaseAdminConfig } from './server/firebaseAdminConfig';
import { createCorsMiddleware, parseAllowedOrigins } from './server/corsConfig';

dotenv.config();

const GEMINI_MODEL = 'gemini-4-hydrogen';

// Lifecycle & Presence Constants
const EMPTY_ROOM_GRACE_MS = 3 * 60 * 1000; // 3 minutes
const HOST_DISCONNECT_GRACE_MS = 10 * 60 * 1000; // 10 minutes
const PRESENCE_TIMEOUT_MS = 2 * 60 * 1000; // 2 minutes

const resolvedFirebaseAdmin = resolveFirebaseAdminConfig(firebaseConfig);

const adminApp = getApps().length > 0
  ? getApps()[0]
  : initializeApp({
      ...(resolvedFirebaseAdmin.credential ? { credential: resolvedFirebaseAdmin.credential } : {}),
      projectId: resolvedFirebaseAdmin.projectId,
      storageBucket: resolvedFirebaseAdmin.storageBucket,
    });

export function getConfiguredAdminApp() {
  return adminApp;
}

export function getConfiguredStorageBucket() {
  return getStorage(adminApp).bucket();
}

function fetchServerRuntimeDeps() {
  return Promise.all([
    import('livekit-server-sdk'),
    import('@google/genai'),
    import('multer'),
    import('firebase-admin/auth'),
    import('firebase-admin/firestore'),
    import('./src/lib/coachLanguagePolicy'),
    import('./src/lib/aiCoachStreamUtils'),
    import('./src/lib/geminiRetry'),
    import('./src/lib/companionMemory'),
    import('./src/lib/personalTeacherEngine'),
    import('./src/lib/attachmentSecurity'),
    import('./src/lib/translationPolicy'),
    import('./src/lib/realtimeWs'),
    import('./src/lib/dailyServer'),
    import('./server/economyEngine'),
    import('./server/economyRoutes'),
    import('./server/discoverRoutes'),
  ]).then(
    ([
      livekit,
      genai,
      multerMod,
      fbAuth,
      fbFirestore,
      coachPolicy,
      coachStream,
      geminiRetry,
      companionMemory,
      personalTeacher,
      attachmentSecurity,
      translationPolicy,
      realtimeWs,
      dailyServer,
      economyEngine,
      economyRoutes,
      discoverRoutes,
    ]) => ({
      AccessToken: livekit.AccessToken,
      RoomServiceClient: livekit.RoomServiceClient,
      GoogleGenAI: genai.GoogleGenAI,
      Type: genai.Type,
      ThinkingLevel: genai.ThinkingLevel,
      multer: multerMod.default,
      getAuth: fbAuth.getAuth,
      getFirestore: fbFirestore.getFirestore,
      FieldValue: fbFirestore.FieldValue,
      buildCoachSystemInstruction: coachPolicy.buildCoachSystemInstruction,
      buildCoachPrompt: coachPolicy.buildCoachPrompt,
      extractPartialReplyFromJsonStream: coachStream.extractPartialReplyFromJsonStream,
      extractPartialCoachRecovery: coachStream.extractPartialCoachRecovery,
      validateStructuredCoachPayload: coachStream.validateStructuredCoachPayload,
      formatSseEvent: coachStream.formatSseEvent,
      classifyGeminiError: geminiRetry.classifyGeminiError,
      retryWithBackoff: geminiRetry.retryWithBackoff,
      resolveConfiguredFallbackModel: geminiRetry.resolveConfiguredFallbackModel,
      normalizeCoachSessionContext: companionMemory.normalizeCoachSessionContext,
      normalizeCoachPersonality: companionMemory.normalizeCoachPersonality,
      normalizeDefaultTeachingPreference: companionMemory.normalizeDefaultTeachingPreference,
      normalizeCompanionMemory: companionMemory.normalizeCompanionMemory,
      recordMistakeEvidence: companionMemory.recordMistakeEvidence,
      recordSuccessEvidence: companionMemory.recordSuccessEvidence,
      upsertCompanionMemoryItem: companionMemory.upsertCompanionMemoryItem,
      detectPreferenceChangeRequest: personalTeacher.detectPreferenceChangeRequest,
      findMatchingAcademyGrammarTopics: personalTeacher.findMatchingAcademyGrammarTopics,
      formatPersonalLearningContextForPrompt: personalTeacher.formatPersonalLearningContextForPrompt,
      resolveEffectiveTeachingMode: personalTeacher.resolveEffectiveTeachingMode,
      sanitizeGeneratedDailyPlan: personalTeacher.sanitizeGeneratedDailyPlan,
      validateCoachRecommendedActions: personalTeacher.validateCoachRecommendedActions,
      validateConversationId: attachmentSecurity.validateConversationId,
      isAllowedAttachmentFile: attachmentSecurity.isAllowedAttachmentFile,
      verifyAttachmentAuthorization: attachmentSecurity.verifyAttachmentAuthorization,
      validateTranslationRequestPayload: translationPolicy.validateTranslationRequestPayload,
      buildTranslationSystemInstruction: translationPolicy.buildTranslationSystemInstruction,
      buildTranslationUserPrompt: translationPolicy.buildTranslationUserPrompt,
      validateStructuredTranslationPayload: translationPolicy.validateStructuredTranslationPayload,
      computeContentHash: translationPolicy.computeContentHash,
      attachRealtimeWebSocketServer: realtimeWs.attachRealtimeWebSocketServer,
      createDailyApiClient: dailyServer.createDailyApiClient,
      DailyApiError: dailyServer.DailyApiError,
      sanitizeDailyDomain: dailyServer.sanitizeDailyDomain,
      sanitizeDailyRoomName: dailyServer.sanitizeDailyRoomName,
      claimDailyReward: economyEngine.claimDailyReward,
      claimFollowerSingleBonus: economyEngine.claimFollowerSingleBonus,
      recordActivityHeartbeat: economyEngine.recordActivityHeartbeat,
      registerEconomyRoutes: economyRoutes.registerEconomyRoutes,
      registerDiscoverRoutes: discoverRoutes.registerDiscoverRoutes,
    })
  );
}

let cachedRuntimeDepsPromise: ReturnType<typeof fetchServerRuntimeDeps> | null = null;
function loadServerRuntimeDeps() {
  if (!cachedRuntimeDepsPromise) {
    cachedRuntimeDepsPromise = fetchServerRuntimeDeps();
  }
  return cachedRuntimeDepsPromise;
}

const DEFAULT_DEV_EPHEMERAL_SECRET = crypto.randomBytes(32).toString('hex');

const PLACEHOLDER_ATTACHMENT_SECRETS = new Set([
  'replace-with-32-byte-random-hex-secret',
  'changeme',
  'secret',
  'dev-secret',
  'test-secret',
  'attachment-secret',
  'your-secret-here',
]);

export function isValidAttachmentSecret(raw?: string | null): boolean {
  if (typeof raw !== 'string') return false;
  const trimmed = raw.trim();
  if (trimmed.length < 32) return false;
  const lower = trimmed.toLowerCase();
  if (PLACEHOLDER_ATTACHMENT_SECRETS.has(lower)) return false;
  if (lower.includes('replace-with') || lower.includes('placeholder') || lower.includes('changeme')) {
    return false;
  }
  if (new Set(trimmed).size < 6) return false;
  return true;
}

export interface StorageBucketLike {
  name?: string;
  file: (filePath: string) => {
    save: (buffer: Buffer, options?: any) => Promise<any>;
    getSignedUrl: (options: any) => Promise<[string]>;
    delete: () => Promise<any>;
  };
}

export interface ServerAppOptions {
  skipVite?: boolean;
  disableBackgroundWorkers?: boolean;
  now?: () => number;
  allowDevLocalStorageFallback?: boolean;
  attachmentSecret?: string;
  isProduction?: boolean;
  verifyIdToken?: (token: string) => Promise<{ uid: string; email?: string; name?: string; picture?: string; [k: string]: any }>;
  firestore?: FirebaseFirestore.Firestore | null;
  getStorageBucket?: () => StorageBucketLike;
  cloudinaryConfig?: {
    cloudName?: string;
    apiKey?: string;
    apiSecret?: string;
    uploadPreset?: string;
  };
  destroyCloudinaryAsset?: (publicId: string, resourceType?: string) => Promise<any>;
  sendVerificationEmail?: (toEmail: string, otpCode: string) => Promise<{ success: boolean; error?: string }>;
  aiClient?: GoogleGenAI | null;
  livekitConfig?: {
    apiKey?: string;
    apiSecret?: string;
    url?: string;
  };
  dailyConfig?: {
    apiKey?: string;
    domain?: string;
    fetchFn?: typeof fetch;
  };
  createRoomService?: (url: string, apiKey: string, apiSecret: string) => {
    listRooms: () => Promise<any[]>;
    listParticipants: (roomId: string) => Promise<any[]>;
  };
  issueLiveKitJwt?: (params: {
    apiKey: string;
    apiSecret: string;
    identity: string;
    name: string;
    room: string;
    canPublish: boolean;
  }) => Promise<string>;
  aiRetryOptions?: {
    maxRetries?: number;
    baseDelayMs?: number;
    maxDelayMs?: number;
    jitterMs?: number;
  };
  fallbackGeminiModel?: string;
  roomDisconnectGraceMs?: number;
  paymentWebhookSecrets?: Partial<Record<'stripe' | 'payfast' | 'jazzcash' | 'easypaisa', string>>;
}

function parseFirestoreRestValue(val: any): any {
  if (!val || typeof val !== 'object') return undefined;
  if ('stringValue' in val) return val.stringValue;
  if ('booleanValue' in val) return Boolean(val.booleanValue);
  if ('integerValue' in val) return Number(val.integerValue);
  if ('doubleValue' in val) return Number(val.doubleValue);
  if ('nullValue' in val) return null;
  if ('timestampValue' in val) return val.timestampValue;
  if ('arrayValue' in val) {
    const arr = Array.isArray(val.arrayValue?.values) ? val.arrayValue.values : [];
    return arr.map((item: any) => parseFirestoreRestValue(item));
  }
  if ('mapValue' in val) {
    const fields = val.mapValue?.fields || {};
    const out: Record<string, any> = {};
    for (const [k, v] of Object.entries(fields)) {
      out[k] = parseFirestoreRestValue(v);
    }
    return out;
  }
  return undefined;
}

function parseFirestoreRestFields(fields?: Record<string, any>): Record<string, any> {
  if (!fields || typeof fields !== 'object') return {};
  const result: Record<string, any> = {};
  for (const [key, val] of Object.entries(fields)) {
    result[key] = parseFirestoreRestValue(val);
  }
  return result;
}

function toFirestoreRestValue(val: any): any {
  if (val === null) return { nullValue: null };
  if (typeof val === 'string') return { stringValue: val };
  if (typeof val === 'boolean') return { booleanValue: val };
  if (typeof val === 'number') {
    return Number.isInteger(val) ? { integerValue: String(val) } : { doubleValue: val };
  }
  if (val instanceof Date) return { timestampValue: val.toISOString() };
  if (Array.isArray(val)) return { arrayValue: { values: val.map(toFirestoreRestValue) } };
  if (typeof val === 'object') {
    const fields: Record<string, any> = {};
    for (const [k, v] of Object.entries(val)) {
      if (v !== undefined) fields[k] = toFirestoreRestValue(v);
    }
    return { mapValue: { fields } };
  }
  return { stringValue: String(val) };
}

export async function createApp(options: ServerAppOptions = {}) {
  const {
    AccessToken,
    RoomServiceClient,
    GoogleGenAI,
    Type,
    ThinkingLevel,
    multer,
    getAuth,
    getFirestore,
    FieldValue,
    buildCoachSystemInstruction,
    buildCoachPrompt,
    extractPartialReplyFromJsonStream,
    extractPartialCoachRecovery,
    validateStructuredCoachPayload,
    formatSseEvent,
    classifyGeminiError,
    retryWithBackoff,
    resolveConfiguredFallbackModel,
    normalizeCoachSessionContext,
    normalizeCoachPersonality,
    normalizeDefaultTeachingPreference,
    normalizeCompanionMemory,
    recordMistakeEvidence,
    recordSuccessEvidence,
    upsertCompanionMemoryItem,
    detectPreferenceChangeRequest,
    findMatchingAcademyGrammarTopics,
    formatPersonalLearningContextForPrompt,
    resolveEffectiveTeachingMode,
    sanitizeGeneratedDailyPlan,
    validateCoachRecommendedActions,
    validateConversationId,
    isAllowedAttachmentFile,
    verifyAttachmentAuthorization,
    validateTranslationRequestPayload,
    buildTranslationSystemInstruction,
    buildTranslationUserPrompt,
    validateStructuredTranslationPayload,
    computeContentHash,
    attachRealtimeWebSocketServer,
    createDailyApiClient,
    DailyApiError,
    sanitizeDailyDomain,
    sanitizeDailyRoomName,
    claimDailyReward,
    claimFollowerSingleBonus,
    recordActivityHeartbeat,
    registerEconomyRoutes,
    registerDiscoverRoutes,
  } = await loadServerRuntimeDeps();

  const upload = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: 16 * 1024 * 1024 },
  });

  const app = express();
  app.set('trust proxy', 1);
  app.use(createCorsMiddleware(parseAllowedOrigins()));

  app.use(
    express.json({
      limit: '10mb',
      verify: (req: any, _res, buf) => {
        req.rawBody = buf.toString('utf8');
      },
    })
  );
  app.use(
    express.urlencoded({
      extended: true,
      limit: '2mb',
      verify: (req: any, _res, buf) => {
        if (!req.rawBody) {
          req.rawBody = buf.toString('utf8');
        }
      },
    })
  );

  const verifyToken =
    options.verifyIdToken ||
    ((token: string) => getAuth(adminApp).verifyIdToken(token));

  const getDb = () =>
    options.firestore !== undefined
      ? options.firestore
      : getFirestore(adminApp, resolvedFirebaseAdmin.firestoreDatabaseId);

  let adminFirestoreDenied = false;
  let adminFirestoreTimedOutUntil = 0;
  const isAdminPermissionDenied = (err: any) =>
    err?.code === 7 || String(err?.message || '').toUpperCase().includes('PERMISSION_DENIED');
  const canTryAdminFirestore = (hasUserToken: boolean) => {
    const db = getDb();
    if (!db) return null;
    if (options.firestore === undefined && hasUserToken && (adminFirestoreDenied || getNow() < adminFirestoreTimedOutUntil)) {
      return null;
    }
    return db;
  };

  const isValidSafeId = (raw: unknown): raw is string =>
    typeof raw === 'string' && /^[a-zA-Z0-9_-]{3,128}$/.test(raw.trim());

  const latestUserTokens = new Map<string, { token: string; updatedAt: number }>();
  const recordUserToken = (uid: string, token: string) => {
    if (!uid || !token) return;
    const now = getNow();
    latestUserTokens.set(uid, { token, updatedAt: now });
    if (latestUserTokens.size > 1000) {
      for (const [k, v] of latestUserTokens.entries()) {
        if (now - v.updatedAt > 50 * 60 * 1000) {
          latestUserTokens.delete(k);
        }
      }
      if (latestUserTokens.size > 1000) {
        const oldestKey = latestUserTokens.keys().next().value;
        if (oldestKey) latestUserTokens.delete(oldestKey);
      }
    }
  };
  const getCachedUserToken = (uid: string): string | undefined => {
    const entry = latestUserTokens.get(uid);
    if (!entry) return undefined;
    if (getNow() - entry.updatedAt > 55 * 60 * 1000) {
      latestUserTokens.delete(uid);
      return undefined;
    }
    return entry.token;
  };

  async function requireAuthUser(
    req: express.Request,
    res: express.Response
  ): Promise<{ uid: string; token: string; decoded: any } | null> {
    const authHeader = req.headers.authorization;
    if (!authHeader?.startsWith('Bearer ')) {
      res.status(401).json({ error: 'Unauthorized: Missing or invalid authorization token.' });
      return null;
    }
    const token = authHeader.slice('Bearer '.length).trim();
    if (!token) {
      res.status(401).json({ error: 'Unauthorized: Missing bearer token.' });
      return null;
    }
    try {
      const decoded = await verifyToken(token);
      if (!decoded?.uid) {
        res.status(401).json({ error: 'Unauthorized: Invalid authentication token.' });
        return null;
      }
      if (decoded.email_verified !== true) {
        res.status(403).json({
          error: 'Email verification is required before accessing this feature.',
          code: 'email_not_verified',
        });
        return null;
      }
      recordUserToken(decoded.uid, token);
      return { uid: decoded.uid, token, decoded };
    } catch {
      res.status(401).json({ error: 'Unauthorized: Invalid or expired authentication token.' });
      return null;
    }
  }

  const getNow = () => (options.now ? options.now() : Date.now());
  const isProduction =
    options.isProduction !== undefined
      ? options.isProduction
      : process.env.NODE_ENV === 'production';

  const rawAttachmentSecret =
    options.attachmentSecret !== undefined
      ? options.attachmentSecret
      : process.env.ATTACHMENT_SECRET;

  if (isProduction) {
    if (!isValidAttachmentSecret(rawAttachmentSecret)) {
      throw new Error(
        '[Security Fatal]: ATTACHMENT_SECRET must be configured with a strong secret (>= 32 characters, non-placeholder) in production.'
      );
    }
  } else if (
    typeof rawAttachmentSecret === 'string' &&
    rawAttachmentSecret.trim().length > 0 &&
    !isValidAttachmentSecret(rawAttachmentSecret)
  ) {
    throw new Error(
      '[Security Error]: ATTACHMENT_SECRET is invalid or too weak (minimum 32 characters, non-placeholder).'
    );
  } else if (!rawAttachmentSecret && !options.disableBackgroundWorkers) {
    console.warn('[Security Notice]: ATTACHMENT_SECRET is unset; using ephemeral dev process HMAC key.');
  }

  const ATTACHMENT_HMAC_SECRET =
    rawAttachmentSecret && isValidAttachmentSecret(rawAttachmentSecret)
      ? rawAttachmentSecret.trim()
      : DEFAULT_DEV_EPHEMERAL_SECRET;

  const requestedDevLocalFallback =
    options.allowDevLocalStorageFallback !== undefined
      ? options.allowDevLocalStorageFallback === true
      : process.env.ALLOW_DEV_LOCAL_STORAGE_FALLBACK === 'true';

  const allowDevLocalStorageFallback = !isProduction && requestedDevLocalFallback;

  const rateLimitBuckets = new Map<string, { count: number; resetAt: number }>();
  function enforceInMemoryRateLimit(
    key: string,
    maxRequests: number,
    windowMs: number,
    res: express.Response,
    message: string
  ): boolean {
    const now = getNow();
    const bucket = rateLimitBuckets.get(key);
    if (!bucket || now > bucket.resetAt) {
      rateLimitBuckets.set(key, { count: 1, resetAt: now + windowMs });
      return true;
    }
    if (bucket.count >= maxRequests) {
      const retryAfterSec = Math.max(1, Math.ceil((bucket.resetAt - now) / 1000));
      res.setHeader('Retry-After', String(retryAfterSec));
      res.status(429).json({ error: message });
      return false;
    }
    bucket.count += 1;
    return true;
  }

  async function enforceRateLimit(
    key: string,
    maxRequests: number,
    windowMs: number,
    res: express.Response,
    message: string
  ): Promise<boolean> {
    const db = getDb();
    if (!db || typeof db.runTransaction !== 'function') {
      return enforceInMemoryRateLimit(key, maxRequests, windowMs, res, message);
    }

    const bucketId = crypto.createHash('sha256').update(key).digest('hex').slice(0, 48);
    const bucketRef = db.doc(`rateLimits/${bucketId}`);
    const now = getNow();
    let allowed = true;
    let retryAfterSec = 1;

    try {
      await db.runTransaction(async (tx: any) => {
        if (typeof tx.set !== 'function') {
          throw new Error('ERR_FAKE_TX_NO_SET');
        }
        const snap = await tx.get(bucketRef);
        const data = snap.exists ? snap.data() || {} : null;
        if (!data || now > Number(data.resetAt || 0)) {
          tx.set(bucketRef, {
            keyHash: bucketId,
            count: 1,
            resetAt: now + windowMs,
            updatedAtMs: now,
          });
          allowed = true;
          return;
        }
        const count = Number(data.count || 0);
        if (count >= maxRequests) {
          allowed = false;
          retryAfterSec = Math.max(1, Math.ceil((Number(data.resetAt) - now) / 1000));
          return;
        }
        tx.set(
          bucketRef,
          {
            count: count + 1,
            updatedAtMs: now,
          },
          { merge: true }
        );
        allowed = true;
      });
    } catch {
      return enforceInMemoryRateLimit(key, maxRequests, windowMs, res, message);
    }

    if (!allowed) {
      res.setHeader('Retry-After', String(retryAfterSec));
      res.status(429).json({ error: message });
      return false;
    }
    return true;
  }

  async function fetchFirestoreDocWithFallback(
    docPath: string,
    idToken?: string
  ): Promise<{ exists: boolean; data: Record<string, any> | null }> {
    const db = canTryAdminFirestore(Boolean(idToken));
    if (db) {
      try {
        const snapPromise = db.doc(docPath).get();
        const snap =
          options.firestore === undefined && idToken
            ? await Promise.race([
                snapPromise,
                new Promise<never>((_, reject) =>
                  setTimeout(() => reject(new Error('ADMIN_FIRESTORE_TIMEOUT')), 400)
                ),
              ])
            : await snapPromise;
        if (snap.exists) {
          return { exists: true, data: snap.data() || {} };
        }
        return { exists: false, data: null };
      } catch (adminErr: any) {
        if (options.firestore === undefined) {
          if (isAdminPermissionDenied(adminErr)) {
            adminFirestoreDenied = true;
          } else if (adminErr?.message === 'ADMIN_FIRESTORE_TIMEOUT' && idToken) {
            adminFirestoreTimedOutUntil = getNow() + 5 * 60_000;
          }
        }
        if (!idToken) {
          throw adminErr;
        }
      }
    }

    if (idToken) {
      const projectId = firebaseConfig.projectId;
      const encodedDbId = encodeURIComponent(firebaseConfig.firestoreDatabaseId);
      const encodedPath = docPath
        .split('/')
        .map(seg => encodeURIComponent(seg))
        .join('/');
      const url = `https://firestore.googleapis.com/v1/projects/${projectId}/databases/${encodedDbId}/documents/${encodedPath}`;
      const restRes = await fetch(url, {
        headers: {
          Authorization: `Bearer ${idToken}`,
          Accept: 'application/json',
        },
      });
      if (restRes.status === 200) {
        const json: any = await restRes.json();
        return { exists: true, data: parseFirestoreRestFields(json.fields) };
      }
      if (restRes.status === 404) {
        return { exists: false, data: null };
      }
      if (restRes.status === 403) {
        const deniedErr: any = new Error('Forbidden: Permission denied by Firestore security rules.');
        deniedErr.statusCode = 403;
        throw deniedErr;
      }
      const unavailErr: any = new Error(`Firestore REST error (${restRes.status})`);
      unavailErr.statusCode = 503;
      throw unavailErr;
    }

    const unavailErr: any = new Error('Firestore verification unavailable');
    unavailErr.statusCode = 503;
    throw unavailErr;
  }

  async function fetchCollectionDocsWithFallback(
    colPath: string,
    idToken?: string,
    pageSize = 200
  ): Promise<Array<{ id: string; data: Record<string, any> }>> {
    const db = canTryAdminFirestore(Boolean(idToken));
    if (db) {
      try {
        const colRef: any = db.collection(colPath);
        const colPromise =
          typeof colRef.limit === 'function' ? colRef.limit(pageSize).get() : colRef.get();
        const snap =
          options.firestore === undefined && idToken
            ? await Promise.race([
                colPromise,
                new Promise<never>((_, reject) =>
                  setTimeout(() => reject(new Error('ADMIN_FIRESTORE_TIMEOUT')), 700)
                ),
              ])
            : await colPromise;
        const docs = Array.isArray(snap?.docs) ? snap.docs : [];
        return docs.map((d: any) => ({
          id: d.id,
          data: (typeof d.data === 'function' ? d.data() : d.data) || {},
        }));
      } catch (adminErr: any) {
        if (options.firestore === undefined && isAdminPermissionDenied(adminErr)) {
          adminFirestoreDenied = true;
        }
        if (!idToken) {
          throw adminErr;
        }
      }
    }

    if (idToken) {
      const projectId = firebaseConfig.projectId;
      const encodedDbId = encodeURIComponent(firebaseConfig.firestoreDatabaseId);
      const encodedPath = colPath
        .split('/')
        .map(seg => encodeURIComponent(seg))
        .join('/');
      const perPage = Math.min(Math.max(1, pageSize), 50);
      const collected: Array<{ id: string; data: Record<string, any> }> = [];
      let nextPageToken: string | undefined;

      do {
        const params = new URLSearchParams({ pageSize: String(perPage) });
        if (nextPageToken) {
          params.set('pageToken', nextPageToken);
        }
        const url = `https://firestore.googleapis.com/v1/projects/${projectId}/databases/${encodedDbId}/documents/${encodedPath}?${params.toString()}`;
        const restRes = await fetch(url, {
          headers: {
            Authorization: `Bearer ${idToken}`,
            Accept: 'application/json',
          },
        });
        if (restRes.status === 404) return collected;
        if (restRes.status === 403) {
          const errBody: any = await restRes.json().catch(() => null);
          const remoteMsg =
            typeof errBody?.error?.message === 'string' && errBody.error.message.trim()
              ? errBody.error.message.trim()
              : '';
          const detailSuffix = remoteMsg ? ` (${colPath}: ${remoteMsg})` : ` (${colPath})`;
          const deniedErr: any = new Error(
            `Forbidden: Permission denied reading Firestore collection.${detailSuffix}`
          );
          deniedErr.statusCode = 403;
          throw deniedErr;
        }
        if (!restRes.ok) {
          const unavailErr: any = new Error(`Firestore REST collection query error (${restRes.status})`);
          unavailErr.statusCode = 503;
          throw unavailErr;
        }
        const json: any = await restRes.json();
        const documents = Array.isArray(json?.documents) ? json.documents : [];
        for (const docItem of documents) {
          const parts = String(docItem.name || '').split('/');
          collected.push({
            id: parts[parts.length - 1] || '',
            data: parseFirestoreRestFields(docItem.fields),
          });
          if (collected.length >= pageSize) {
            return collected;
          }
        }
        nextPageToken = typeof json?.nextPageToken === 'string' && json.nextPageToken ? json.nextPageToken : undefined;
      } while (nextPageToken);

      return collected;
    }

    const unavailErr: any = new Error('Firestore collection verification unavailable');
    unavailErr.statusCode = 503;
    throw unavailErr;
  }

  async function patchFirestoreDocRest(
    docPath: string,
    updates: Record<string, any>,
    idToken: string
  ): Promise<void> {
    const projectId = firebaseConfig.projectId;
    const encodedDbId = encodeURIComponent(firebaseConfig.firestoreDatabaseId);
    const encodedPath = docPath
      .split('/')
      .map(seg => encodeURIComponent(seg))
      .join('/');
    const keys = Object.keys(updates);
    const maskParams = keys.map(k => `updateMask.fieldPaths=${encodeURIComponent(k)}`).join('&');
    const url = `https://firestore.googleapis.com/v1/projects/${projectId}/databases/${encodedDbId}/documents/${encodedPath}?${maskParams}`;
    const fields: Record<string, any> = {};
    for (const key of keys) {
      fields[key] = toFirestoreRestValue(updates[key]);
    }
    const patchRes = await fetch(url, {
      method: 'PATCH',
      headers: {
        Authorization: `Bearer ${idToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ fields }),
    });
    if (!patchRes.ok) {
      const err: any = new Error(`Firestore REST PATCH failed (${patchRes.status})`);
      err.statusCode = patchRes.status === 403 ? 403 : 503;
      throw err;
    }
  }

  async function deleteFirestoreDocRest(docPath: string, idToken: string): Promise<void> {
    const projectId = firebaseConfig.projectId;
    const encodedDbId = encodeURIComponent(firebaseConfig.firestoreDatabaseId);
    const encodedPath = docPath
      .split('/')
      .map(seg => encodeURIComponent(seg))
      .join('/');
    const url = `https://firestore.googleapis.com/v1/projects/${projectId}/databases/${encodedDbId}/documents/${encodedPath}`;
    const delRes = await fetch(url, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${idToken}` },
    });
    if (!delRes.ok && delRes.status !== 404) {
      const err: any = new Error(`Firestore REST DELETE failed (${delRes.status})`);
      err.statusCode = delRes.status === 403 ? 403 : 503;
      throw err;
    }
  }

  async function queryRoomsByHostWithFallback(
    hostUid: string,
    idToken: string
  ): Promise<Array<{ id: string; data: Record<string, any> }>> {
    const db = canTryAdminFirestore(Boolean(idToken));
    if (db) {
      try {
        const snapshot = await db.collection('rooms').where('hostUserId', '==', hostUid).get();
        return snapshot.docs.map(d => ({ id: d.id, data: d.data() || {} }));
      } catch (adminErr: any) {
        if (options.firestore === undefined && isAdminPermissionDenied(adminErr)) {
          adminFirestoreDenied = true;
        }
        // Fall through to caller-authenticated Firestore REST query
      }
    }

    const projectId = firebaseConfig.projectId;
    const encodedDbId = encodeURIComponent(firebaseConfig.firestoreDatabaseId);
    const url = `https://firestore.googleapis.com/v1/projects/${projectId}/databases/${encodedDbId}/documents:runQuery`;
    const restRes = await fetch(url, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${idToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        structuredQuery: {
          from: [{ collectionId: 'rooms' }],
          where: {
            fieldFilter: {
              field: { fieldPath: 'hostUserId' },
              op: 'EQUAL',
              value: { stringValue: hostUid },
            },
          },
          limit: 100,
        },
      }),
    });

    if (restRes.status === 403) {
      const deniedErr: any = new Error('Forbidden: Permission denied querying host rooms.');
      deniedErr.statusCode = 403;
      throw deniedErr;
    }
    if (!restRes.ok) {
      const unavailErr: any = new Error(`Firestore REST runQuery failed (${restRes.status})`);
      unavailErr.statusCode = 503;
      throw unavailErr;
    }

    const rows: any[] = await restRes.json();
    return rows
      .filter(r => r?.document?.fields)
      .map(r => {
        const parts = String(r.document.name || '').split('/');
        return {
          id: parts[parts.length - 1] || '',
          data: parseFirestoreRestFields(r.document.fields),
        };
      });
  }

  async function queryCallsByRoomIdWithFallback(
    roomId: string,
    callerUid: string,
    idToken?: string
  ): Promise<Array<{ id: string; data: Record<string, any> }>> {
    const db = getDb();
    if (db) {
      try {
        const snap = await db.collection('calls').where('roomId', '==', roomId).limit(3).get();
        return snap.docs.map(d => ({ id: d.id, data: d.data() || {} }));
      } catch (adminErr) {
        if (!idToken) throw adminErr;
      }
    }

    if (idToken) {
      const projectId = firebaseConfig.projectId;
      const encodedDbId = encodeURIComponent(firebaseConfig.firestoreDatabaseId);
      const url = `https://firestore.googleapis.com/v1/projects/${projectId}/databases/${encodedDbId}/documents:runQuery`;
      const runSingleFieldQuery = async (fieldPath: string) => {
        const res = await fetch(url, {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${idToken}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            structuredQuery: {
              from: [{ collectionId: 'calls' }],
              where: {
                fieldFilter: {
                  field: { fieldPath },
                  op: 'EQUAL',
                  value: { stringValue: callerUid },
                },
              },
              limit: 20,
            },
          }),
        });
        if (!res.ok) return [];
        const rows: any[] = await res.json();
        return rows
          .filter(r => r?.document?.fields)
          .map(r => {
            const nameParts = String(r.document.name || '').split('/');
            return {
              id: nameParts[nameParts.length - 1] || '',
              data: parseFirestoreRestFields(r.document.fields),
            };
          })
          .filter(d => d.data.roomId === roomId);
      };

      const [asCaller, asRecipient] = await Promise.all([
        runSingleFieldQuery('callerUid'),
        runSingleFieldQuery('recipientUid'),
      ]);
      const deduped = new Map<string, { id: string; data: Record<string, any> }>();
      for (const item of [...asCaller, ...asRecipient]) {
        if (item.id) deduped.set(item.id, item);
      }
      return Array.from(deduped.values());
    }

    return [];
  }

  async function queryDiscoverablePublicProfilesWithFallback(
    idToken: string,
    limitCount = 60
  ): Promise<Array<{ id: string; data: Record<string, any> }>> {
    const safeLimit = Math.min(Math.max(1, limitCount), 60);
    const db = canTryAdminFirestore(Boolean(idToken));
    if (db) {
      try {
        const snap = await db
          .collection('publicProfiles')
          .where('profileVisibility', 'in', ['public', 'partners'])
          .limit(safeLimit)
          .get();
        return snap.docs.map((d: any) => ({ id: d.id, data: d.data() || {} }));
      } catch (adminErr: any) {
        if (options.firestore === undefined && isAdminPermissionDenied(adminErr)) {
          adminFirestoreDenied = true;
        }
        if (!idToken) throw adminErr;
      }
    }

    const projectId = firebaseConfig.projectId;
    const encodedDbId = encodeURIComponent(firebaseConfig.firestoreDatabaseId);
    const url = `https://firestore.googleapis.com/v1/projects/${projectId}/databases/${encodedDbId}/documents:runQuery`;
    const restRes = await fetch(url, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${idToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        structuredQuery: {
          from: [{ collectionId: 'publicProfiles' }],
          where: {
            fieldFilter: {
              field: { fieldPath: 'profileVisibility' },
              op: 'IN',
              value: {
                arrayValue: {
                  values: [{ stringValue: 'public' }, { stringValue: 'partners' }],
                },
              },
            },
          },
          limit: safeLimit,
        },
      }),
    });

    if (restRes.status === 404) return [];
    if (restRes.status === 403) {
      const deniedErr: any = new Error('Forbidden: Permission denied querying public profiles.');
      deniedErr.statusCode = 403;
      throw deniedErr;
    }
    if (!restRes.ok) {
      const unavailErr: any = new Error(`Firestore REST runQuery failed (${restRes.status})`);
      unavailErr.statusCode = 503;
      throw unavailErr;
    }

    const rows: any[] = await restRes.json();
    return rows
      .filter(r => r?.document?.fields)
      .map(r => {
        const parts = String(r.document.name || '').split('/');
        return {
          id: parts[parts.length - 1] || '',
          data: parseFirestoreRestFields(r.document.fields),
        };
      });
  }

  async function queryDiscoverableRoomsWithFallback(
    idToken: string,
    limitCount = 50
  ): Promise<Array<{ id: string; data: Record<string, any> }>> {
    const safeLimit = Math.min(Math.max(1, limitCount), 50);
    const db = canTryAdminFirestore(Boolean(idToken));
    if (db) {
      try {
        const snap = await db.collection('rooms').limit(safeLimit).get();
        return snap.docs.map((d: any) => ({ id: d.id, data: d.data() || {} }));
      } catch (adminErr: any) {
        if (options.firestore === undefined && isAdminPermissionDenied(adminErr)) {
          adminFirestoreDenied = true;
        }
        if (!idToken) throw adminErr;
      }
    }

    const projectId = firebaseConfig.projectId;
    const encodedDbId = encodeURIComponent(firebaseConfig.firestoreDatabaseId);
    const url = `https://firestore.googleapis.com/v1/projects/${projectId}/databases/${encodedDbId}/documents:runQuery`;
    const restRes = await fetch(url, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${idToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        structuredQuery: {
          from: [{ collectionId: 'rooms' }],
          where: {
            compositeFilter: {
              op: 'AND',
              filters: [
                {
                  fieldFilter: {
                    field: { fieldPath: 'visibility' },
                    op: 'EQUAL',
                    value: { stringValue: 'public' },
                  },
                },
                {
                  fieldFilter: {
                    field: { fieldPath: 'status' },
                    op: 'IN',
                    value: {
                      arrayValue: {
                        values: [
                          { stringValue: 'active' },
                          { stringValue: 'scheduled' },
                          { stringValue: 'empty_grace_period' },
                        ],
                      },
                    },
                  },
                },
              ],
            },
          },
          limit: safeLimit,
        },
      }),
    });

    if (restRes.status === 404) return [];
    if (restRes.status === 403) {
      const deniedErr: any = new Error('Forbidden: Permission denied querying discoverable rooms.');
      deniedErr.statusCode = 403;
      throw deniedErr;
    }
    if (!restRes.ok) {
      const unavailErr: any = new Error(`Firestore REST rooms runQuery failed (${restRes.status})`);
      unavailErr.statusCode = 503;
      throw unavailErr;
    }

    const rows: any[] = await restRes.json();
    return rows
      .filter(r => r?.document?.fields)
      .map(r => {
        const parts = String(r.document.name || '').split('/');
        return {
          id: parts[parts.length - 1] || '',
          data: parseFirestoreRestFields(r.document.fields),
        };
      });
  }

  async function checkDirectPairBlocked(
    uidA: string,
    uidB: string,
    idToken?: string
  ): Promise<{ blocked: boolean; reason?: string }> {
    const [b1, b2] = await Promise.all([
      fetchFirestoreDocWithFallback(`users/${uidB}/blocks/${uidA}`, idToken),
      fetchFirestoreDocWithFallback(`users/${uidA}/blocks/${uidB}`, idToken),
    ]);
    if (b1.exists || b2.exists) {
      return { blocked: true, reason: 'Forbidden: Direct communication is blocked between these users.' };
    }
    return { blocked: false };
  }

  async function fetchConversationSnapshot(
    conversationId: string,
    idToken?: string
  ): Promise<ConversationDocSnapshot | null> {
    const snap = await fetchFirestoreDocWithFallback(`conversations/${conversationId}`, idToken);
    if (!snap.exists) return { exists: false };
    return {
      exists: true,
      participantUids: Array.isArray(snap.data?.participantUids) ? snap.data.participantUids : [],
    };
  }

  async function fetchRoomSnapshot(roomId: string, idToken?: string): Promise<{
    exists: boolean;
    status?: string;
    hostUserId?: string;
    currentHostUid?: string | null;
    coHostUids: string[];
    moderatorUids: string[];
    speakerUids: string[];
    listenerUids: string[];
  }> {
    const snap = await fetchFirestoreDocWithFallback(`rooms/${roomId}`, idToken);
    if (!snap.exists || !snap.data) {
      return {
        exists: false,
        coHostUids: [],
        moderatorUids: [],
        speakerUids: [],
        listenerUids: [],
      };
    }
    return {
      exists: true,
      status: snap.data.status,
      hostUserId: snap.data.hostUserId,
      currentHostUid: snap.data.currentHostUid ?? null,
      coHostUids: Array.isArray(snap.data.coHostUids) ? snap.data.coHostUids : [],
      moderatorUids: Array.isArray(snap.data.moderatorUids) ? snap.data.moderatorUids : [],
      speakerUids: Array.isArray(snap.data.speakerUids) ? snap.data.speakerUids : [],
      listenerUids: Array.isArray(snap.data.listenerUids) ? snap.data.listenerUids : [],
    };
  }

  // Initialize Gemini AI Client on the server
  const geminiApiKey = process.env.GEMINI_API_KEY;
  let ai: GoogleGenAI | null =
    options.aiClient !== undefined ? options.aiClient : null;
  if (options.aiClient === undefined && geminiApiKey) {
    ai = new GoogleGenAI({
      apiKey: geminiApiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
    console.log(`[NixTalk Server]: Gemini AI initialized with model: ${GEMINI_MODEL}`);
  } else if (!ai && !options.disableBackgroundWorkers) {
    console.error('CRITICAL: GEMINI_API_KEY is not defined in the environment.');
    console.error('AI Coach features will fallback to smart interactive guidance.');
  }

  // ----------------------------------------------------
  // 1. LiveKit Audio Gateway Routes
  // ----------------------------------------------------
  function sanitizeLiveKitUrl(rawUrl?: string): string | null {
    if (!rawUrl) return null;
    let url = rawUrl.trim();
    if (!url) return null;
    url = url.replace(/\/+$/, '');
    if (url.startsWith('http://')) {
      url = 'ws://' + url.slice(7);
    } else if (url.startsWith('https://')) {
      url = 'wss://' + url.slice(8);
    } else if (!url.startsWith('wss://') && !url.startsWith('ws://')) {
      url = 'wss://' + url;
    }
    return url;
  }

  function getLiveKitConfig() {
    const apiKey = options.livekitConfig?.apiKey ?? (process.env.LIVEKIT_API_KEY || process.env.VITE_LIVEKIT_API_KEY);
    const apiSecret = options.livekitConfig?.apiSecret ?? (process.env.LIVEKIT_API_SECRET || process.env.VITE_LIVEKIT_API_SECRET);
    const rawUrl = options.livekitConfig?.url ?? (process.env.LIVEKIT_URL || process.env.VITE_LIVEKIT_URL);
    return { apiKey, apiSecret, url: sanitizeLiveKitUrl(rawUrl) };
  }

  async function verifyLiveKitRoomOrCallAccess(params: {
    roomId: string;
    callId?: string;
    callerUid: string;
    idToken: string;
  }): Promise<{ authorized: boolean; statusCode: number; error?: string; canPublish: boolean; isOwner?: boolean }> {
    const { roomId, callId, callerUid, idToken } = params;

    // 1. Check 1:1 call document if callId provided or roomId uses call_ namespace
    if (callId || roomId.startsWith('call_')) {
      let matchedCall: { id: string; data: Record<string, any> } | null = null;

      if (callId) {
        if (!isValidSafeId(callId)) {
          return { authorized: false, statusCode: 400, error: 'Invalid callId format.', canPublish: false };
        }
        const callSnap = await fetchFirestoreDocWithFallback(`calls/${callId}`, idToken);
        if (callSnap.exists && callSnap.data) {
          matchedCall = { id: callId, data: callSnap.data };
        }
      } else {
        const calls = await queryCallsByRoomIdWithFallback(roomId, callerUid, idToken);
        if (calls.length > 0) {
          matchedCall = calls[0];
        }
      }

      if (matchedCall) {
        const callData = matchedCall.data;
        if (callData.roomId && callData.roomId !== roomId) {
          return { authorized: false, statusCode: 403, error: 'Forbidden: Call roomId mismatch.', canPublish: false };
        }
        if (callData.callerUid !== callerUid && callData.recipientUid !== callerUid) {
          return { authorized: false, statusCode: 403, error: 'Forbidden: You are not a participant of this call.', canPublish: false };
        }
        if (callData.status !== 'incoming' && callData.status !== 'accepted') {
          return { authorized: false, statusCode: 403, error: 'Forbidden: Call has ended or was declined.', canPublish: false };
        }
        return { authorized: true, statusCode: 200, canPublish: true, isOwner: false };
      }

      // If a call_ room does not have a matching calls doc, still check rooms/{roomId} (createCallRoom)
      const fallbackRoom = await fetchRoomSnapshot(roomId, idToken);
      if (!fallbackRoom.exists) {
        return { authorized: false, statusCode: 404, error: 'Call or room not found.', canPublish: false };
      }
      if (fallbackRoom.status === 'closed' || fallbackRoom.status === 'ended' || fallbackRoom.status === 'closing') {
        return { authorized: false, statusCode: 403, error: 'Forbidden: Room has ended.', canPublish: false };
      }
      const isMember =
        fallbackRoom.hostUserId === callerUid ||
        fallbackRoom.currentHostUid === callerUid ||
        fallbackRoom.coHostUids.includes(callerUid) ||
        fallbackRoom.moderatorUids.includes(callerUid) ||
        fallbackRoom.speakerUids.includes(callerUid) ||
        fallbackRoom.listenerUids.includes(callerUid);
      if (!isMember) {
        return { authorized: false, statusCode: 403, error: 'Forbidden: Not an active participant of this call room.', canPublish: false };
      }
      const canPublish =
        fallbackRoom.hostUserId === callerUid ||
        fallbackRoom.currentHostUid === callerUid ||
        fallbackRoom.coHostUids.includes(callerUid) ||
        fallbackRoom.speakerUids.includes(callerUid);
      const isOwner =
        fallbackRoom.hostUserId === callerUid ||
        Boolean(fallbackRoom.currentHostUid && fallbackRoom.currentHostUid === callerUid);
      return { authorized: true, statusCode: 200, canPublish, isOwner };
    }

    // 2. Voice Room membership & role verification (never trust client role parameter or prefix)
    const room = await fetchRoomSnapshot(roomId, idToken);
    if (!room.exists) {
      return { authorized: false, statusCode: 404, error: 'Voice room not found.', canPublish: false };
    }
    if (room.status === 'closed' || room.status === 'ended' || room.status === 'closing') {
      return { authorized: false, statusCode: 403, error: 'Forbidden: This voice room has ended.', canPublish: false };
    }

    const isPrimaryHost = room.hostUserId === callerUid;
    const isActingHost = Boolean(room.currentHostUid && room.currentHostUid === callerUid);
    const isCoHost = room.coHostUids.includes(callerUid);
    const isModerator = room.moderatorUids.includes(callerUid);
    const isSpeaker = room.speakerUids.includes(callerUid);
    const isListener = room.listenerUids.includes(callerUid);

    if (!isPrimaryHost && !isActingHost && !isCoHost && !isModerator && !isSpeaker && !isListener) {
      return {
        authorized: false,
        statusCode: 403,
        error: 'Forbidden: You must join this voice room before requesting RTC access.',
        canPublish: false,
      };
    }

    const canPublish = isPrimaryHost || isActingHost || isCoHost || isSpeaker;
    const isOwner = isPrimaryHost || isActingHost;
    return { authorized: true, statusCode: 200, canPublish, isOwner };
  }

  app.get('/api/livekit/status', async (_req, res) => {
    const { apiKey, apiSecret, url } = getLiveKitConfig();
    const configured = Boolean(apiKey && apiSecret && url);

    if (!configured || !url || !apiKey || !apiSecret) {
      return res.json({
        configured: false,
        valid: false,
        url: url || null,
        message: 'LiveKit environment variables (LIVEKIT_API_KEY, LIVEKIT_API_SECRET, LIVEKIT_URL) not set.',
      });
    }

    try {
      const roomService = options.createRoomService
        ? options.createRoomService(url, apiKey, apiSecret)
        : new RoomServiceClient(url, apiKey, apiSecret);
      await roomService.listRooms();
      return res.json({
        configured: true,
        valid: true,
        url,
        message: 'LiveKit Cloud credentials configured and verified successfully.',
      });
    } catch (err: any) {
      const errMsg = err?.message || String(err);
      console.warn('[LiveKit Status Check]: Credential test notice:', errMsg);
      return res.json({
        configured: true,
        valid: false,
        url,
        message: errMsg.includes('invalid token') || errMsg.includes('Unauthorized') || errMsg.includes('401')
          ? `LiveKit credential mismatch: LiveKit Cloud (${url}) rejected the API Key/Secret with 'Unauthorized (invalid token)'. Please verify that LIVEKIT_API_KEY and LIVEKIT_API_SECRET belong to project ${url} in https://cloud.livekit.io.`
          : `LiveKit server check notice: ${errMsg}`,
      });
    }
  });

  app.post('/api/livekit/token', async (req, res) => {
    try {
      const authUser = await requireAuthUser(req, res);
      if (!authUser) return;

      if (!(await enforceRateLimit(`lk_token:${authUser.uid}`, 30, 60_000, res, 'Too many LiveKit token requests. Please try again shortly.'))) {
        return;
      }

      const { roomId, callId, userId, userName } = req.body || {};
      if (!isValidSafeId(roomId)) {
        return res.status(400).json({ error: 'Valid roomId is required (3-128 alphanumeric, underscore, or hyphen chars).' });
      }
      const cleanRoomId = roomId.trim();

      if (userId && userId !== authUser.uid) {
        return res.status(403).json({ error: 'Forbidden: Identity mismatch — token identity must match signed-in user.' });
      }

      const access = await verifyLiveKitRoomOrCallAccess({
        roomId: cleanRoomId,
        callId: typeof callId === 'string' && callId.trim() ? callId.trim() : undefined,
        callerUid: authUser.uid,
        idToken: authUser.token,
      });

      if (!access.authorized) {
        return res.status(access.statusCode).json({ error: access.error });
      }

      const { apiKey, apiSecret, url } = getLiveKitConfig();
      if (!apiKey || !apiSecret || !url) {
        return res.status(200).json({
          configured: false,
          token: null,
          url: null,
          message:
            'LiveKit Cloud is not yet configured. Real-time microphone audio requires LIVEKIT_URL, LIVEKIT_API_KEY, and LIVEKIT_API_SECRET.',
        });
      }

      const identity = authUser.uid;
      const safeName = typeof userName === 'string' && userName.trim()
        ? userName.trim().slice(0, 80)
        : authUser.decoded?.name || 'NixTalk Learner';

      const token = options.issueLiveKitJwt
        ? await options.issueLiveKitJwt({
            apiKey,
            apiSecret,
            identity,
            name: safeName,
            room: cleanRoomId,
            canPublish: access.canPublish,
          })
        : await (() => {
            const at = new AccessToken(apiKey, apiSecret, {
              identity,
              name: safeName,
              ttl: '4h',
            });
            at.addGrant({
              room: cleanRoomId,
              roomJoin: true,
              canPublish: access.canPublish,
              canSubscribe: true,
              canPublishData: true,
            });
            return at.toJwt();
          })();

      return res.json({
        configured: true,
        token,
        url,
        identity,
        canPublish: access.canPublish,
      });
    } catch (err: any) {
      const statusCode = err?.statusCode === 403 ? 403 : err?.statusCode === 503 ? 503 : 500;
      console.error('[LiveKit Token Error]:', err);
      return res.status(statusCode).json({ error: err?.message || 'Failed to issue token' });
    }
  });

  app.get('/api/livekit/room-participants/:roomId', async (req, res) => {
    try {
      const authUser = await requireAuthUser(req, res);
      if (!authUser) return;

      const { roomId } = req.params;
      if (!isValidSafeId(roomId)) {
        return res.status(400).json({ error: 'Invalid roomId format.' });
      }

      const access = await verifyLiveKitRoomOrCallAccess({
        roomId: roomId.trim(),
        callerUid: authUser.uid,
        idToken: authUser.token,
      });
      if (!access.authorized) {
        return res.status(access.statusCode).json({ error: access.error });
      }

      const { apiKey, apiSecret, url } = getLiveKitConfig();
      if (!apiKey || !apiSecret || !url) {
        return res.json({ configured: false, participants: [], count: 0 });
      }

      const roomService = options.createRoomService
        ? options.createRoomService(url, apiKey, apiSecret)
        : new RoomServiceClient(url, apiKey, apiSecret);
      const participants = await roomService.listParticipants(roomId.trim());
      return res.json({
        configured: true,
        roomId: roomId.trim(),
        count: participants.length,
        participants: participants.map((p: any) => ({
          identity: p.identity,
          name: p.name,
          state: p.state,
          joinedAt: p.joinedAt,
        })),
      });
    } catch (err: any) {
      if (err?.statusCode === 403 || err?.statusCode === 503) {
        return res.status(err.statusCode).json({ error: err.message });
      }
      return res.json({ configured: true, roomId: req.params.roomId, count: 0, participants: [] });
    }
  });

  // ----------------------------------------------------
  // 1b. Daily.co Video, Voice & Screen Share Gateway Routes
  // ----------------------------------------------------
  function getDailyConfig() {
    const rawKey = options.dailyConfig?.apiKey ?? process.env.DAILY_API_KEY;
    const apiKey = typeof rawKey === 'string' && rawKey.trim() ? rawKey.trim() : null;
    const rawEnvDomain = options.dailyConfig?.domain ?? process.env.DAILY_DOMAIN;
    const domainFromEnv = Boolean(typeof rawEnvDomain === 'string' && rawEnvDomain.trim());
    const domain = sanitizeDailyDomain(domainFromEnv ? rawEnvDomain : 'nixtalk.daily.co');
    return {
      apiKey,
      domain,
      domainFromEnv,
      apiKeyConfigured: Boolean(apiKey),
      configured: Boolean(apiKey && domain),
    };
  }

  app.get('/api/daily/status', async (_req, res) => {
    const cfg = getDailyConfig();
    if (!cfg.configured || !cfg.apiKey || !cfg.domain) {
      return res.json({
        configured: false,
        valid: false,
        apiKeyConfigured: cfg.apiKeyConfigured,
        domain: cfg.domain,
        domainFromEnv: cfg.domainFromEnv,
        message: !cfg.apiKeyConfigured
          ? 'DAILY_API_KEY is not configured on the server.'
          : 'DAILY_DOMAIN is missing or invalid on the server.',
      });
    }

    try {
      const dailyClient = createDailyApiClient({
        apiKey: cfg.apiKey,
        domain: cfg.domain,
        fetchFn: options.dailyConfig?.fetchFn,
        nowSec: () => Math.floor(getNow() / 1000),
      });
      const check = await dailyClient.verifyCredentials();
      return res.json({
        configured: true,
        valid: check.valid,
        apiKeyConfigured: true,
        domain: cfg.domain,
        domainFromEnv: cfg.domainFromEnv,
        message: check.message,
      });
    } catch (err: any) {
      const errMsg = err instanceof DailyApiError ? err.message : 'Unable to verify Daily.co credentials.';
      console.warn('[Daily Status Check]:', errMsg);
      return res.json({
        configured: true,
        valid: false,
        apiKeyConfigured: true,
        domain: cfg.domain,
        domainFromEnv: cfg.domainFromEnv,
        message: errMsg,
      });
    }
  });

  app.post('/api/daily/room', async (req, res) => {
    try {
      const authUser = await requireAuthUser(req, res);
      if (!authUser) return;

      if (
        !(await enforceRateLimit(
          `daily_room:${authUser.uid}`,
          30,
          60_000,
          res,
          'Too many Daily room creation requests. Please try again shortly.'
        ))
      ) {
        return;
      }

      const { roomId, callId, userId, callType } = req.body || {};
      if (!isValidSafeId(roomId)) {
        return res.status(400).json({ error: 'Valid roomId is required (3-128 alphanumeric, underscore, or hyphen chars).' });
      }
      const cleanRoomName = sanitizeDailyRoomName(roomId);
      if (!cleanRoomName) {
        return res.status(400).json({ error: 'Invalid Daily room name format.' });
      }
      if (userId && userId !== authUser.uid) {
        return res.status(403).json({ error: 'Forbidden: Identity mismatch — room request must match signed-in user.' });
      }

      const access = await verifyLiveKitRoomOrCallAccess({
        roomId: cleanRoomName,
        callId: typeof callId === 'string' && callId.trim() ? callId.trim() : undefined,
        callerUid: authUser.uid,
        idToken: authUser.token,
      });
      if (!access.authorized) {
        return res.status(access.statusCode).json({ error: access.error });
      }
      if (!access.canPublish) {
        return res.status(403).json({ error: 'Forbidden: Listen-only participants cannot provision Daily rooms.' });
      }

      const cfg = getDailyConfig();
      if (!cfg.configured || !cfg.apiKey || !cfg.domain) {
        return res.status(200).json({
          configured: false,
          roomName: null,
          roomUrl: null,
          domain: cfg.domain,
          message: 'Daily.co is not yet configured on the server (DAILY_API_KEY missing). Falling back cleanly.',
        });
      }

      const dailyClient = createDailyApiClient({
        apiKey: cfg.apiKey,
        domain: cfg.domain,
        fetchFn: options.dailyConfig?.fetchFn,
        nowSec: () => Math.floor(getNow() / 1000),
      });
      const room = await dailyClient.ensurePrivateRoom({
        roomName: cleanRoomName,
        expSec: Math.floor(getNow() / 1000) + 4 * 60 * 60,
        startVideoOff: callType !== 'video',
      });

      return res.json({
        configured: true,
        roomName: room.name,
        roomUrl: room.url,
        domain: cfg.domain,
        privacy: room.privacy,
        exp: room.exp,
        canPublish: access.canPublish,
      });
    } catch (err: any) {
      const errMsg = String(err?.message || '').toLowerCase();
      if (errMsg.includes('account-missing-payment-method') || errMsg.includes('payment') || errMsg.includes('billing')) {
        console.warn('[Daily Notice]: Daily account requires payment setup, falling back to LiveKit/WebRTC.');
        return res.json({
          configured: false,
          reason: 'account_missing_payment_method',
          error: 'Daily account requires payment setup. Falling back.',
        });
      }
      const statusCode =
        err instanceof DailyApiError
          ? err.statusCode
          : err?.statusCode === 403 || err?.statusCode === 503
          ? err.statusCode
          : 500;
      console.error('[Daily Room Error]:', err?.message || err);
      return res.status(statusCode).json({ error: err?.message || 'Failed to prepare Daily room.' });
    }
  });

  app.post('/api/daily/token', async (req, res) => {
    try {
      const authUser = await requireAuthUser(req, res);
      if (!authUser) return;

      if (
        !(await enforceRateLimit(
          `daily_token:${authUser.uid}`,
          30,
          60_000,
          res,
          'Too many Daily token requests. Please try again shortly.'
        ))
      ) {
        return;
      }

      const { roomId, callId, userId, userName, callType } = req.body || {};
      if (!isValidSafeId(roomId)) {
        return res.status(400).json({ error: 'Valid roomId is required (3-128 alphanumeric, underscore, or hyphen chars).' });
      }
      const cleanRoomName = sanitizeDailyRoomName(roomId);
      if (!cleanRoomName) {
        return res.status(400).json({ error: 'Invalid Daily room name format.' });
      }
      if (userId && userId !== authUser.uid) {
        return res.status(403).json({ error: 'Forbidden: Identity mismatch — token identity must match signed-in user.' });
      }

      const access = await verifyLiveKitRoomOrCallAccess({
        roomId: cleanRoomName,
        callId: typeof callId === 'string' && callId.trim() ? callId.trim() : undefined,
        callerUid: authUser.uid,
        idToken: authUser.token,
      });
      if (!access.authorized) {
        return res.status(access.statusCode).json({ error: access.error });
      }

      const cfg = getDailyConfig();
      if (!cfg.configured || !cfg.apiKey || !cfg.domain) {
        return res.status(200).json({
          configured: false,
          token: null,
          roomUrl: null,
          roomName: null,
          domain: cfg.domain,
          message: 'Daily.co is not yet configured on the server (DAILY_API_KEY missing). Falling back cleanly.',
        });
      }

      const safeName =
        typeof userName === 'string' && userName.trim()
          ? userName.trim().slice(0, 80)
          : authUser.decoded?.name || 'NixTalk User';

      const expSec = Math.floor(getNow() / 1000) + 4 * 60 * 60;
      const dailyClient = createDailyApiClient({
        apiKey: cfg.apiKey,
        domain: cfg.domain,
        fetchFn: options.dailyConfig?.fetchFn,
        nowSec: () => Math.floor(getNow() / 1000),
      });

      const room = await dailyClient.ensurePrivateRoom({
        roomName: cleanRoomName,
        expSec,
        startVideoOff: callType !== 'video',
      });

      const token = await dailyClient.createMeetingToken({
        roomName: room.name,
        userId: authUser.uid,
        userName: safeName,
        expSec,
        isOwner: Boolean(access.isOwner),
        enableScreenshare: access.canPublish,
        startAudioOff: !access.canPublish,
        startVideoOff: callType !== 'video',
      });

      return res.json({
        configured: true,
        token,
        roomUrl: room.url,
        roomName: room.name,
        domain: cfg.domain,
        identity: authUser.uid,
        canPublish: access.canPublish,
        enableScreenshare: access.canPublish,
      });
    } catch (err: any) {
      const errMsg = String(err?.message || '').toLowerCase();
      if (errMsg.includes('account-missing-payment-method') || errMsg.includes('payment') || errMsg.includes('billing')) {
        console.warn('[Daily Notice]: Daily account requires payment setup, falling back to LiveKit/WebRTC.');
        return res.json({
          configured: false,
          reason: 'account_missing_payment_method',
          error: 'Daily account requires payment setup. Falling back.',
        });
      }
      const statusCode =
        err instanceof DailyApiError
          ? err.statusCode
          : err?.statusCode === 403 || err?.statusCode === 503
          ? err.statusCode
          : 500;
      console.error('[Daily Token Error]:', err?.message || err);
      return res.status(statusCode).json({ error: err?.message || 'Failed to issue Daily meeting token.' });
    }
  });

  app.get('/api/daily/room-participants/:roomId', async (req, res) => {
    try {
      const authUser = await requireAuthUser(req, res);
      if (!authUser) return;

      const { roomId } = req.params;
      if (!isValidSafeId(roomId)) {
        return res.status(400).json({ error: 'Invalid roomId format.' });
      }
      const cleanRoomName = sanitizeDailyRoomName(roomId);
      if (!cleanRoomName) {
        return res.status(400).json({ error: 'Invalid Daily room name format.' });
      }

      const access = await verifyLiveKitRoomOrCallAccess({
        roomId: cleanRoomName,
        callerUid: authUser.uid,
        idToken: authUser.token,
      });
      if (!access.authorized) {
        return res.status(access.statusCode).json({ error: access.error });
      }

      const cfg = getDailyConfig();
      if (!cfg.configured || !cfg.apiKey || !cfg.domain) {
        return res.json({ configured: false, participants: [], count: 0 });
      }

      const dailyClient = createDailyApiClient({
        apiKey: cfg.apiKey,
        domain: cfg.domain,
        fetchFn: options.dailyConfig?.fetchFn,
        nowSec: () => Math.floor(getNow() / 1000),
      });
      const presence = await dailyClient.getRoomPresence(cleanRoomName);
      return res.json({
        configured: true,
        roomId: cleanRoomName,
        count: presence.totalCount,
        participants: presence.participants,
      });
    } catch (err: any) {
      const statusCode = err instanceof DailyApiError ? err.statusCode : err?.statusCode;
      if (statusCode === 403 || statusCode === 503 || statusCode === 401) {
        return res.status(statusCode).json({ error: err.message });
      }
      return res.json({ configured: true, roomId: req.params.roomId, count: 0, participants: [] });
    }
  });

  // ----------------------------------------------------
  // 2. Gemini AI Language Coach & Personal Companion Routes
  // ----------------------------------------------------
  const configuredFallbackModel = resolveConfiguredFallbackModel(
    GEMINI_MODEL,
    options.fallbackGeminiModel ??
      process.env.GEMINI_FALLBACK_MODEL ??
      (options.aiClient === undefined ? 'gemini-3.1-flash-lite' : undefined)
  );

  let primaryModelOverloadedUntil = 0;
  const shouldPreferFallbackModelFirst = () =>
    options.aiClient === undefined &&
    Boolean(configuredFallbackModel) &&
    getNow() < primaryModelOverloadedUntil;
  const markPrimaryModelOverloaded = () => {
    if (options.aiClient === undefined && configuredFallbackModel) {
      primaryModelOverloadedUntil = getNow() + 30_000;
    }
  };

  app.get('/api/ai/status', (_req, res) => {
    res.json({
      configured: Boolean(ai),
      model: GEMINI_MODEL,
      fallbackModel: configuredFallbackModel,
      provider: 'Google Gemini',
      status: ai ? 'ready' : 'unconfigured',
      message: ai
        ? 'Nix Personal AI Companion is active.'
        : 'GEMINI_API_KEY environment variable is missing on the server.',
    });
  });

  function rejectCrossUserCompanionAccess(
    req: express.Request,
    res: express.Response,
    authUid: string
  ): boolean {
    const candidateUids = [
      req.params?.userId,
      req.query?.userId,
      req.query?.uid,
      req.body?.userId,
      req.body?.uid,
    ].filter((v): v is string => typeof v === 'string' && v.trim().length > 0);

    for (const candidate of candidateUids) {
      if (candidate.trim() !== authUid) {
        res.status(403).json({
          error: 'Forbidden: Cross-user access to AI Companion memory or history is denied.',
        });
        return true;
      }
    }
    return false;
  }

  const coachMemoryCache = new Map<string, { memory: any; fetchedAt: number }>();
  const COACH_MEMORY_CACHE_TTL_MS = 120_000;

  async function readUserCompanionMemory(uid: string, idToken: string) {
    if (options.firestore === undefined) {
      const cached = coachMemoryCache.get(uid);
      if (cached && getNow() - cached.fetchedAt < COACH_MEMORY_CACHE_TTL_MS) {
        return cached.memory;
      }
    }
    try {
      const fetchPromise = fetchFirestoreDocWithFallback(`users/${uid}/coachMemory/profile`, idToken);
      const snap =
        options.firestore === undefined
          ? await Promise.race([
              fetchPromise,
              new Promise<null>(resolve => setTimeout(() => resolve(null), 250)),
            ])
          : await fetchPromise;
      const result = !snap || !snap.exists || !snap.data ? null : normalizeCompanionMemory(snap.data, uid);
      if (options.firestore === undefined && snap !== null) {
        coachMemoryCache.set(uid, { memory: result, fetchedAt: getNow() });
        if (coachMemoryCache.size > 500) {
          const oldestKey = coachMemoryCache.keys().next().value;
          if (oldestKey) coachMemoryCache.delete(oldestKey);
        }
      }
      return result;
    } catch {
      return null;
    }
  }

  async function writeUserCompanionMemory(
    uid: string,
    payload: Record<string, any>,
    idToken: string
  ): Promise<void> {
    const cleanPayload: Record<string, any> = {
      ...payload,
      userId: uid,
      updatedAt: new Date().toISOString(),
    };
    Object.keys(cleanPayload).forEach(k => {
      if (cleanPayload[k] === undefined) delete cleanPayload[k];
    });
    if (options.firestore === undefined) {
      coachMemoryCache.set(uid, { memory: normalizeCompanionMemory(cleanPayload, uid), fetchedAt: getNow() });
    }

    const db = canTryAdminFirestore(Boolean(idToken));
    if (db) {
      try {
        await db.doc(`users/${uid}/coachMemory/profile`).set(cleanPayload, { merge: true });
        return;
      } catch (err: any) {
        if (options.firestore === undefined && isAdminPermissionDenied(err)) {
          adminFirestoreDenied = true;
        }
        if (!idToken) throw err;
      }
    }
    if (idToken) {
      await patchFirestoreDocRest(`users/${uid}/coachMemory/profile`, cleanPayload, idToken);
    }
  }

  async function deleteUserCompanionMemory(uid: string, idToken: string): Promise<void> {
    if (options.firestore === undefined) {
      coachMemoryCache.set(uid, { memory: null, fetchedAt: getNow() });
    }
    const db = canTryAdminFirestore(Boolean(idToken));
    if (db) {
      try {
        await db.doc(`users/${uid}/coachMemory/profile`).delete();
        return;
      } catch (err: any) {
        if (options.firestore === undefined && isAdminPermissionDenied(err)) {
          adminFirestoreDenied = true;
        }
        if (!idToken) throw err;
      }
    }
    if (idToken) {
      await deleteFirestoreDocRest(`users/${uid}/coachMemory/profile`, idToken);
    }
  }

  app.get('/api/ai/companion/memory', async (req, res) => {
    const authUser = await requireAuthUser(req, res);
    if (!authUser) return;
    if (rejectCrossUserCompanionAccess(req, res, authUser.uid)) return;

    const memory = await readUserCompanionMemory(authUser.uid, authUser.token);
    return res.json({
      configured: Boolean(ai),
      memory: memory || normalizeCompanionMemory({}, authUser.uid),
    });
  });

  app.put('/api/ai/companion/memory', async (req, res) => {
    const authUser = await requireAuthUser(req, res);
    if (!authUser) return;
    if (rejectCrossUserCompanionAccess(req, res, authUser.uid)) return;

    const incoming = req.body && typeof req.body === 'object' ? req.body : {};
    const normalized = normalizeCompanionMemory(incoming, authUser.uid);
    try {
      await writeUserCompanionMemory(authUser.uid, normalized, authUser.token);
      return res.json({
        success: true,
        memory: normalized,
      });
    } catch (err: any) {
      const status = err?.statusCode === 403 ? 403 : 500;
      return res.status(status).json({ error: err?.message || 'Could not update companion memory.' });
    }
  });

  app.delete('/api/ai/companion/memory', async (req, res) => {
    const authUser = await requireAuthUser(req, res);
    if (!authUser) return;
    if (rejectCrossUserCompanionAccess(req, res, authUser.uid)) return;

    try {
      await deleteUserCompanionMemory(authUser.uid, authUser.token);
      return res.json({ success: true });
    } catch (err: any) {
      const status = err?.statusCode === 403 ? 403 : 500;
      return res.status(status).json({ error: err?.message || 'Could not clear companion memory.' });
    }
  });

  app.get('/api/ai/companion/conversations', async (req, res) => {
    const authUser = await requireAuthUser(req, res);
    if (!authUser) return;
    if (rejectCrossUserCompanionAccess(req, res, authUser.uid)) return;

    try {
      const docs = await fetchCollectionDocsWithFallback(
        `users/${authUser.uid}/coachConversations`,
        authUser.token,
        50
      );
      const conversations = docs
        .filter(d => !d.data?.userId || d.data.userId === authUser.uid)
        .map(d => ({ id: d.id, ...d.data }))
        .sort((a: any, b: any) => {
          const tA = typeof a.updatedAt === 'number' ? a.updatedAt : Date.parse(String(a.updatedAt || 0)) || 0;
          const tB = typeof b.updatedAt === 'number' ? b.updatedAt : Date.parse(String(b.updatedAt || 0)) || 0;
          return tB - tA;
        });
      return res.json({ conversations });
    } catch (err: any) {
      const status = err?.statusCode === 403 ? 403 : 500;
      return res.status(status).json({ error: err?.message || 'Failed to load conversations.' });
    }
  });

  app.get('/api/ai/companion/conversations/:convId/messages', async (req, res) => {
    const authUser = await requireAuthUser(req, res);
    if (!authUser) return;
    if (rejectCrossUserCompanionAccess(req, res, authUser.uid)) return;

    const convId = String(req.params.convId || '').trim();
    if (!isValidSafeId(convId)) {
      return res.status(400).json({ error: 'Invalid conversation ID.' });
    }

    try {
      const parent = await fetchFirestoreDocWithFallback(
        `users/${authUser.uid}/coachConversations/${convId}`,
        authUser.token
      );
      if (!parent.exists) {
        return res.status(404).json({ error: 'Conversation not found.' });
      }
      if (parent.data?.userId && parent.data.userId !== authUser.uid) {
        return res.status(403).json({ error: 'Forbidden: Conversation does not belong to user.' });
      }
      const docs = await fetchCollectionDocsWithFallback(
        `users/${authUser.uid}/coachConversations/${convId}/messages`,
        authUser.token,
        200
      );
      const messages = docs
        .map(d => ({ id: d.id, ...d.data }))
        .sort((a: any, b: any) => {
          const tA = typeof a.timestamp === 'number' ? a.timestamp : Date.parse(String(a.timestamp || 0)) || 0;
          const tB = typeof b.timestamp === 'number' ? b.timestamp : Date.parse(String(b.timestamp || 0)) || 0;
          return tA - tB;
        });
      return res.json({ messages });
    } catch (err: any) {
      const status = err?.statusCode === 403 ? 403 : 500;
      return res.status(status).json({ error: err?.message || 'Failed to load messages.' });
    }
  });

  const activeCoachRequests = new Map<
    string,
    { fingerprint: string; startedAt: number; abortController: AbortController }
  >();

  const COACH_RESPONSE_SCHEMA = {
    type: Type.OBJECT,
    required: ['reply', 'correction', 'grammarTip', 'suggestedNextPhrases', 'keyVocabulary'],
    propertyOrdering: [
      'reply',
      'teachingMode',
      'correction',
      'grammarTip',
      'suggestedNextPhrases',
      'keyVocabulary',
      'practiceExercise',
      'writingReview',
      'recommendedActions',
      'adaptationReason',
      'sessionSummaryNote',
      'memoryNote',
      'detectedMood',
    ],
    properties: {
      reply: {
        type: Type.STRING,
        description: 'Direct teaching or conversational response following the active teaching mode, Language Policy, and Companion tone.',
      },
      teachingMode: {
        type: Type.STRING,
        description: 'Active teaching mode: explain, practice, conversation, grammar, writing, vocabulary, or revision.',
      },
      correction: {
        type: Type.STRING,
        description:
          'Supportive, structured correction (Original|Correct|Explanation) in native language, or empty string.',
      },
      grammarTip: {
        type: Type.STRING,
        description: 'Bite-sized grammar explanation in native language, or empty string.',
      },
      suggestedNextPhrases: {
        type: Type.ARRAY,
        items: { type: Type.STRING },
        description: '2-3 natural sample phrases in target language the learner could reply with next.',
      },
      keyVocabulary: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            word: { type: Type.STRING },
            pronunciation: { type: Type.STRING, description: 'Phonetic pronunciation or IPA guide.' },
            partOfSpeech: { type: Type.STRING, description: 'e.g. noun, verb, adjective, phrase.' },
            meaning: { type: Type.STRING },
            example: { type: Type.STRING },
            exampleTranslation: { type: Type.STRING, description: 'Translation of the example sentence.' },
          },
        },
        description: 'Vocabulary items introduced in this turn.',
      },
      practiceExercise: {
        type: Type.OBJECT,
        nullable: true,
        properties: {
          id: { type: Type.STRING },
          question: { type: Type.STRING },
          exerciseType: {
            type: Type.STRING,
            description: 'multiple_choice, fill_in_blank, sentence_correction, or open_response',
          },
          options: { type: Type.ARRAY, items: { type: Type.STRING } },
          correctAnswer: { type: Type.STRING },
          acceptableAnswers: { type: Type.ARRAY, items: { type: Type.STRING } },
          hint: { type: Type.STRING },
          explanation: { type: Type.STRING },
          grammarTopicId: { type: Type.STRING },
          difficulty: { type: Type.STRING },
        },
        description: 'Optional single interactive practice exercise for the learner to answer.',
      },
      writingReview: {
        type: Type.OBJECT,
        nullable: true,
        properties: {
          original: { type: Type.STRING },
          corrected: { type: Type.STRING },
          explanation: { type: Type.STRING },
          grammarNotes: { type: Type.ARRAY, items: { type: Type.STRING } },
          vocabularyUpgrades: { type: Type.ARRAY, items: { type: Type.STRING } },
          structureTip: { type: Type.STRING },
          improvedVersion: { type: Type.STRING },
          suggestedWritingPrompt: { type: Type.STRING },
        },
        description: 'Optional structured writing review when evaluating learner text.',
      },
      recommendedActions: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            destination: {
              type: Type.STRING,
              description:
                'grammar_topic | skill_topic | exam_prep | vocabulary_builder | thirty_day | practice_drills | writing_evaluator | vocabulary_review | speaking_practice | progress',
            },
            label: { type: Type.STRING },
            reason: { type: Type.STRING },
            topicId: { type: Type.STRING },
            skillTopicId: { type: Type.STRING },
            examTrackId: { type: Type.STRING },
            dayNumber: { type: Type.NUMBER },
            writingPrompt: { type: Type.STRING },
            speakingPhrase: { type: Type.STRING },
          },
        },
        description: 'Optional 1-3 grounded NixTalk next-step links using real matched IDs or Academy/Exam Prep features.',
      },
      adaptationReason: {
        type: Type.STRING,
        description: 'Optional short reason when adapting exercise scaffolding based on real performance.',
      },
      sessionSummaryNote: {
        type: Type.STRING,
        description: 'Optional one-line note of the concept covered in this turn.',
      },
      memoryNote: {
        type: Type.OBJECT,
        nullable: true,
        properties: {
          category: { type: Type.STRING, description: 'goal, preference, fact, or topic' },
          text: { type: Type.STRING, description: 'Concise durable fact/goal to remember for this user.' },
        },
        description: 'Optional concise durable memory item revealed in this turn, or null.',
      },
      detectedMood: {
        type: Type.STRING,
        description: 'Optional mood label: neutral, frustrated, confused, anxious, excited, or proud.',
      },
    },
  };

  function validateAndPrepareCoachMessages(
    rawMessages: unknown,
    scenario: any
  ):
    | { ok: true; messages: Array<{ role: 'user' | 'model'; content: string }>; lastUserMsg: string }
    | { ok: false; status: number; error: string } {
    const arr = Array.isArray(rawMessages) ? rawMessages : [];
    const sanitized = arr
      .filter((m: any) => m && (m.role === 'user' || m.role === 'model') && typeof m.content === 'string')
      .map((m: any) => ({
        role: m.role as 'user' | 'model',
        content: m.content.trim(),
      }))
      .slice(-40);

    if (sanitized.length === 0 && scenario) {
      return {
        ok: true,
        messages: [{ role: 'user', content: '[START_SCENARIO]' }],
        lastUserMsg: '[START_SCENARIO]',
      };
    }

    if (sanitized.length === 0) {
      return { ok: false, status: 400, error: 'Messages array is required and must include a non-empty message.' };
    }

    const lastUser = [...sanitized].reverse().find(m => m.role === 'user');
    const lastUserMsg = lastUser?.content || sanitized[sanitized.length - 1]?.content || '';
    if (!lastUserMsg) {
      return { ok: false, status: 400, error: 'Message cannot be empty.' };
    }

    if (lastUserMsg.length > 2500) {
      return { ok: false, status: 400, error: 'Message exceeds maximum length of 2500 characters.' };
    }

    return { ok: true, messages: sanitized, lastUserMsg };
  }

  function getInstantFallbackCoachReply(
    targetLanguage: string = 'English',
    level: string = 'Intermediate (B1-B2)',
    topic: string = 'Everyday conversation',
    userMessage: string = '',
    nativeLanguage: string = 'English',
    scenario?: any
  ) {
    const cleanMsg = userMessage.trim().toLowerCase();
    const isUrduNative = (nativeLanguage || '').toLowerCase().includes('urdu');

    // Rich scenario fallback dialogues if offline or Gemini is unconfigured
    if (scenario) {
      const scenarioId = scenario.id || '';
      const scenarioRole = scenario.role || 'Partner';
      
      const scenarioReplies: Record<string, Record<string, { reply: string; phrases: string[]; vocab: any[] }>> = {
        cafe: {
          Spanish: {
            reply: "¡Hola! Bienvenido a nuestra cafetería. ¿Qué te gustaría tomar hoy?",
            phrases: ["Un café con leche y un cruasán, por favor.", "¿Tiene leche de avena?", "¿Cuánto cuesta?"],
            vocab: [
              { word: "Café con leche", pronunciation: "[ka-FE kon LE-che]", partOfSpeech: "noun", meaning: isUrduNative ? "دودھ والی کافی" : "Coffee with milk", example: "Quiero un café con leche caliente.", exampleTranslation: "I want a hot coffee with milk." },
              { word: "La cuenta", pronunciation: "[la KWEN-ta]", partOfSpeech: "noun", meaning: isUrduNative ? "بل" : "The bill / check", example: "¿Me trae la cuenta, por favor?", exampleTranslation: "Can you bring me the bill, please?" }
            ]
          },
          French: {
            reply: "Bonjour ! Bienvenue au café. Que désirez-vous commander aujourd'hui ?",
            phrases: ["Un café au lait et un croissant, s'il vous plaît.", "Avez-vous du lait végétal ?", "L'addition, s'il vous plaît."],
            vocab: [
              { word: "L'addition", pronunciation: "[la-dee-SYON]", partOfSpeech: "noun", meaning: isUrduNative ? "بل" : "The bill", example: "L'addition, s'il vous plaît.", exampleTranslation: "The check, please." }
            ]
          },
          German: {
            reply: "Guten Tag! Willkommen in unserem Café. Was darf ich Ihnen bringen?",
            phrases: ["Einen Kaffee mit Milch, bitte.", "Haben Sie Hafermilch?", "Die Rechnung, bitte."],
            vocab: [
              { word: "Die Rechnung", pronunciation: "[dee REKH-noong]", partOfSpeech: "noun", meaning: isUrduNative ? "بل" : "The bill", example: "Die Rechnung, bitte.", exampleTranslation: "The check, please." }
            ]
          },
          Japanese: {
            reply: "いらっしゃいませ！カフェへようこそ。ご注文はお決まりですか？",
            phrases: ["カフェラテとクロワッサンをお願いします。", "おいくらですか？", "テイクアウトでお願いします。"],
            vocab: [
              { word: "注文 (Chuumon)", pronunciation: "[choo-mon]", partOfSpeech: "noun", meaning: isUrduNative ? "آرڈر" : "Order", example: "注文をお願いします。", exampleTranslation: "I would like to order." }
            ]
          },
          English: {
            reply: "Hello! Welcome to the café. What can I get started for you today?",
            phrases: ["I would like a cappuccino and a muffin, please.", "Do you have oat milk?", "Could I have the check?"],
            vocab: [
              { word: "Beverage", pronunciation: "[ˈbev.ər.ɪdʒ]", partOfSpeech: "noun", meaning: isUrduNative ? "مشروب" : "A drink of any type", example: "What beverage would you prefer?", exampleTranslation: "Which drink would you prefer?" }
            ]
          }
        },
        intro: {
          Spanish: {
            reply: "¡Hola! Mucho gusto en saludarte. ¿Cómo te llamas y de dónde eres?",
            phrases: ["Me llamo Alex y soy de Valencia.", "Mucho gusto, ¿y tú?", "Estoy aprendiendo español aquí."],
            vocab: [
              { word: "Mucho gusto", pronunciation: "[MOO-cho GOOS-to]", partOfSpeech: "phrase", meaning: isUrduNative ? "آپ سے مل کر خوشی ہوئی" : "Nice to meet you", example: "Mucho gusto en conocerte.", exampleTranslation: "Nice to meet you." }
            ]
          },
          English: {
            reply: "Hello there! Nice to meet you. What is your name and what brings you here today?",
            phrases: ["Nice to meet you! My name is...", "I'm here to practice my conversation skills.", "Where are you from?"],
            vocab: [
              { word: "Pleasure", pronunciation: "[ˈpleʒ.ər]", partOfSpeech: "noun", meaning: isUrduNative ? "خوشی" : "A feeling of happy satisfaction", example: "It's a pleasure to meet you.", exampleTranslation: "It's a pleasure to meet you." }
            ]
          }
        },
        directions: {
          Spanish: {
            reply: "¡Hola! Veo que estás revisando el mapa. ¿Necesitas ayuda para llegar a algún lugar?",
            phrases: ["¿Dónde está la estación de tren más cercana?", "¿Cómo puedo llegar al museo?", "¿Queda muy lejos de aquí caminando?"],
            vocab: [
              { word: "La estación", pronunciation: "[es-ta-SYON]", partOfSpeech: "noun", meaning: isUrduNative ? "اسٹیشن" : "Station", example: "¿Dónde está la estación de metro?", exampleTranslation: "Where is the subway station?" }
            ]
          },
          English: {
            reply: "Hi! You look like you might be looking for something. Can I help you with directions?",
            phrases: ["How do I get to the train station?", "Is the museum within walking distance?", "Could you point me towards the main square?"],
            vocab: [
              { word: "Intersection", pronunciation: "[ˌɪn.təˈsek.ʃən]", partOfSpeech: "noun", meaning: isUrduNative ? "چوراہا" : "A point where two roads meet", example: "Turn right at the intersection.", exampleTranslation: "Turn right at the crossroads." }
            ]
          }
        },
        shopping: {
          Spanish: {
            reply: "¡Buenas tardes! Bienvenido a la tienda. ¿Buscas alguna prenda o talla en particular?",
            phrases: ["¿Tienen esta camisa en talla mediana?", "¿Dónde están los probadores?", "¿Está esto en oferta?"],
            vocab: [
              { word: "La talla", pronunciation: "[la TA-ya]", partOfSpeech: "noun", meaning: isUrduNative ? "سائز" : "Clothing size", example: "Busco esta camisa en talla mediana.", exampleTranslation: "I'm looking for this shirt in medium." }
            ]
          },
          English: {
            reply: "Hello! Welcome to our store. Are you looking for anything in particular today?",
            phrases: ["Do you have this in medium?", "Where are the fitting rooms?", "Is there a discount on this jacket?"],
            vocab: [
              { word: "Fitting room", pronunciation: "[ˈfɪt.ɪŋ ruːm]", partOfSpeech: "noun", meaning: isUrduNative ? "ٹرائل روم" : "Room where clothes are tried on", example: "The fitting rooms are in the back.", exampleTranslation: "The dressing rooms are in the back." }
            ]
          }
        },
        restaurant: {
          Spanish: {
            reply: "¡Buenas noches! Bienvenido al restaurante. ¿Tiene reservación o busca una mesa para cuántas personas?",
            phrases: ["Una mesa para dos, por favor.", "¿Qué plato nos recomienda el chef?", "¿Podríamos ver la carta de postres?"],
            vocab: [
              { word: "La reserva", pronunciation: "[la re-SER-va]", partOfSpeech: "noun", meaning: isUrduNative ? "بکنگ" : "Reservation", example: "Tengo una reserva a las ocho.", exampleTranslation: "I have a reservation at eight." }
            ]
          },
          English: {
            reply: "Good evening! Welcome to the restaurant. Do you have a reservation with us tonight?",
            phrases: ["A table for two, please.", "What does the chef recommend?", "Could we see the dessert menu?"],
            vocab: [
              { word: "Appetizer", pronunciation: "[ˈæp.ə.taɪ.zər]", partOfSpeech: "noun", meaning: isUrduNative ? "شروعاتی کھانا" : "Starter dish", example: "Would you like an appetizer to begin?", exampleTranslation: "Would you like a starter?" }
            ]
          }
        },
        travel: {
          Spanish: {
            reply: "¡Buenos días! Bienvenido al mostrador de facturación. ¿A dónde viaja y me permite su pasaporte?",
            phrases: ["Viajo a Madrid, aquí tiene mi pasaporte.", "Tengo una maleta para despachar.", "¿A qué hora comienza el embarque?"],
            vocab: [
              { word: "La puerta de embarque", pronunciation: "[PWER-ta de em-BAR-ke]", partOfSpeech: "phrase", meaning: isUrduNative ? "بورڈنگ گیٹ" : "Boarding gate", example: "¿Cuál es mi puerta de embarque?", exampleTranslation: "Which is my boarding gate?" }
            ]
          },
          English: {
            reply: "Good morning! Welcome to airport check-in. Where are you flying to today and may I see your passport?",
            phrases: ["I am flying to London, here is my passport.", "I have one bag to check in.", "What time does boarding start?"],
            vocab: [
              { word: "Boarding pass", pronunciation: "[ˈbɔː.dɪŋ pɑːs]", partOfSpeech: "noun", meaning: isUrduNative ? "بورڈنگ پاس" : "Flight document", example: "Here is your boarding pass and gate number.", exampleTranslation: "Here is your boarding pass." }
            ]
          }
        },
        interview: {
          Spanish: {
            reply: "Buenos días, gracias por venir a la entrevista. Para comenzar, ¿podrías presentarte brevemente?",
            phrases: ["Mucho gusto, tengo tres años de experiencia en el área.", "Me motiva mucho la misión de esta empresa.", "¿Podría explicarme más sobre el equipo de trabajo?"],
            vocab: [
              { word: "Experiencia laboral", pronunciation: "[eks-pe-RYEN-sya la-bo-RAL]", partOfSpeech: "phrase", meaning: isUrduNative ? "کام کا تجربہ" : "Work experience", example: "Tengo experiencia en desarrollo y gestión.", exampleTranslation: "I have experience in development and management." }
            ]
          },
          English: {
            reply: "Good morning and thank you for joining us today. To start off, could you tell me a bit about yourself and your background?",
            phrases: ["It is a pleasure. I have worked in this field for three years.", "I am particularly passionate about problem-solving.", "What are the main goals for this role in the first six months?"],
            vocab: [
              { word: "Qualifications", pronunciation: "[ˌkwɒl.ɪ.fɪˈkeɪ.ʃənz]", partOfSpeech: "noun", meaning: isUrduNative ? "تعلیمی و پیشہ ورانہ اسناد" : "Skills and official qualities", example: "My qualifications match the role requirements.", exampleTranslation: "My skills match the role." }
            ]
          }
        },
        university: {
          Spanish: {
            reply: "¡Hola! ¿Tú también estás en la clase de hoy? ¿Qué carrera estás estudiando?",
            phrases: ["Estoy estudiando economía, ¿y tú?", "¿Sabes dónde queda la biblioteca central?", "¿Te gustaría repasar los apuntes antes del examen?"],
            vocab: [
              { word: "La asignatura", pronunciation: "[a-sig-na-TOO-ra]", partOfSpeech: "noun", meaning: isUrduNative ? "مضمون / کورس" : "Academic subject/course", example: "Esta es mi asignatura favorita este semestre.", exampleTranslation: "This is my favorite course this semester." }
            ]
          },
          English: {
            reply: "Hey there! Are you also attending this seminar? What major are you studying?",
            phrases: ["I am majoring in Economics, how about you?", "Do you know where the main library is located?", "Would you like to form a study group?"],
            vocab: [
              { word: "Curriculum", pronunciation: "[kəˈrɪk.jə.ləm]", partOfSpeech: "noun", meaning: isUrduNative ? "نصابِ تعلیم" : "The subjects comprising a course of study", example: "The university curriculum includes hands-on labs.", exampleTranslation: "The curriculum includes practical labs." }
            ]
          }
        }
      };

      const scenarioData = scenarioReplies[scenarioId]?.[targetLanguage] || scenarioReplies[scenarioId]?.Spanish || scenarioReplies[scenarioId]?.English;
      if (scenarioData) {
        return {
          reply: scenarioData.reply,
          correction: "",
          grammarTip: `Tip: You are interacting with the ${scenarioRole}. Stay in character in ${targetLanguage}!`,
          suggestedNextPhrases: scenarioData.phrases,
          keyVocabulary: scenarioData.vocab
        };
      }
    }

    const greetings: Record<string, string> = {
      Spanish: "¡Hola! Qué gusto saludarte.",
      French: "Bonjour ! C'est un plaisir de discuter avec vous.",
      German: "Hallo! Schön, mit dir zu sprechen.",
      Japanese: "こんにちは！お話しできて嬉しいです。",
      English: "Hello! Great to practice with you today.",
      Urdu: "سلام! آپ سے بات کر کے بہت خوشی ہوئی۔",
      Arabic: "مرحباً! يسعدني التحدث معك اليوم.",
    };

    const greeting = greetings[targetLanguage] || `Hello! Great to practice ${targetLanguage} with you.`;
    let replyText = `${greeting} Let's practice ${targetLanguage} on "${topic}"!`;

    // Target language specific key vocabulary
    const vocabByTarget: Record<string, any[]> = {
      English: [
        {
          word: "Practice",
          pronunciation: "[ˈpræk.tɪs]",
          partOfSpeech: "noun",
          meaning: isUrduNative ? "مشق / باقاعدہ ریاضت" : "Regular exercise in language to gain fluency",
          example: "Daily practice leads to natural fluency.",
          exampleTranslation: isUrduNative ? "روزانہ کی مشق قدرتی روانی پیدا کرتی ہے۔" : "Daily practice leads to natural fluency."
        },
        {
          word: "Fluency",
          pronunciation: "[ˈfluː.ən.si]",
          partOfSpeech: "noun",
          meaning: isUrduNative ? "روانی / سلاست" : "The ability to speak or write smoothly and easily",
          example: "Consistency produces natural fluency.",
          exampleTranslation: isUrduNative ? "مستقل مزاجی سے قدرتی روانی آتی ہے۔" : "Consistency produces natural fluency."
        }
      ],
      Spanish: [
        { word: "Práctica", pronunciation: "[PRAK-tee-ka]", partOfSpeech: "noun", meaning: isUrduNative ? "مشق" : "Regular exercise in Spanish to gain fluency", example: "Hago práctica de español todos los días.", exampleTranslation: isUrduNative ? "میں روزانہ ہسپانوی کی مشق کرتا ہوں۔" : "I practice Spanish every day." },
        { word: "Fluidez", pronunciation: "[floo-ee-DEZ]", partOfSpeech: "noun", meaning: isUrduNative ? "روانی" : "The ability to speak smoothly and easily", example: "La constancia produce fluidez.", exampleTranslation: isUrduNative ? "مستقل مزاجی سے روانی آتی ہے۔" : "Consistency produces fluency." }
      ],
      Japanese: [
        { word: "練習 (Renshuu)", pronunciation: "[ren-shoo]", partOfSpeech: "noun", meaning: isUrduNative ? "مشق" : "Practice / Training", example: "毎日日本語の練習をします。", exampleTranslation: isUrduNative ? "میں روزانہ جاپانی کی مشق کرتا ہوں۔" : "I practice Japanese every day." },
        { word: "流暢 (Ryuuchou)", pronunciation: "[ryoo-choh]", partOfSpeech: "na-adjective", meaning: isUrduNative ? "روانی" : "Fluent", example: "流暢に話せるようになりたいです。", exampleTranslation: isUrduNative ? "میں روانی سے بولنا چاہتا ہوں۔" : "I want to become able to speak fluently." }
      ],
      French: [
        { word: "Pratique", pronunciation: "[pra-TEEK]", partOfSpeech: "noun", meaning: isUrduNative ? "مشق" : "Practice", example: "La pratique quotidienne est essentielle.", exampleTranslation: isUrduNative ? "روزانہ کی مشق لازمی ہے۔" : "Daily practice is essential." },
        { word: "Fluidité", pronunciation: "[floo-ee-dee-TAY]", partOfSpeech: "noun", meaning: isUrduNative ? "روانی" : "Fluency", example: "La régularité mène à la fluidité.", exampleTranslation: isUrduNative ? "مستقل مزاجی روانی لاتی ہے۔" : "Consistency leads to fluency." }
      ],
      German: [
        { word: "Übung", pronunciation: "[OO-boong]", partOfSpeech: "noun", meaning: isUrduNative ? "مشق" : "Practice / Exercise", example: "Übung macht den Meister.", exampleTranslation: isUrduNative ? "مشق انسان کو کامل بناتی ہے۔" : "Practice makes perfect." },
        { word: "Fließend", pronunciation: "[FLEE-send]", partOfSpeech: "adjective", meaning: isUrduNative ? "روانی" : "Fluent", example: "Ich möchte fließend sprechen.", exampleTranslation: isUrduNative ? "میں روانی سے بولنا چاہتا ہوں۔" : "I want to speak fluently." }
      ],
    };

    const targetVocab = vocabByTarget[targetLanguage] || vocabByTarget.English;

    if (cleanMsg.includes('10') || cleanMsg.includes('words') || cleanMsg.includes('vocabulary')) {
      replyText = `Here are essential ${targetLanguage} vocabulary terms for ${topic} (${level}). Practice repeating them aloud and save any term you'd like to your notebook!`;
      return {
        reply: replyText,
        correction: "",
        grammarTip: `Tip: Practice reading each phrase aloud to master proper cadence in ${targetLanguage}.`,
        suggestedNextPhrases: [
          `Can you give me example sentences using these words in ${targetLanguage}?`,
          `Quiz me on these words!`,
          `Let's practice a dialogue using these terms.`
        ],
        keyVocabulary: targetVocab
      };
    }

    if (cleanMsg.includes('hello') || cleanMsg.includes('hi') || cleanMsg.includes('hola') || cleanMsg.includes('bonjour')) {
      replyText = `${greeting} How are you doing today? What would you like to discuss in ${targetLanguage}?`;
    } else if (userMessage && userMessage !== '[START_SCENARIO]') {
      replyText = `That's a fantastic point about "${userMessage.slice(0, 50)}${userMessage.length > 50 ? '...' : ''}"! Expressing your thoughts in ${targetLanguage} helps build fluency. How would you like to continue our chat about ${topic}?`;
    }

    return {
      reply: replyText,
      correction: "",
      grammarTip: `Tip: Keep practicing core vocabulary in ${targetLanguage} suitable for ${level} level.`,
      suggestedNextPhrases: [
        `Could you give me an example sentence in ${targetLanguage}?`,
        `How do I say "I would like to learn more" in ${targetLanguage}?`,
        `Let's try a quick conversation about ${topic}.`
      ],
      keyVocabulary: targetVocab
    };
  }

  // AI Coach Interactive Chat
  app.post('/api/ai/coach/chat', async (req, res) => {
    let authUid: string | null = null;
    let requestAbortController: AbortController | null = null;
    let targetLanguage = 'English';
    let resolvedMode = resolveEffectiveTeachingMode({
      requestedMode: 'auto',
      message: '',
      sessionContext: null,
      hasScenario: false,
    });
    try {
      const authUser = await requireAuthUser(req, res);
      if (!authUser) return;
      if (rejectCrossUserCompanionAccess(req, res, authUser.uid)) return;
      authUid = authUser.uid;

      if (
        !(await enforceRateLimit(
          `ai_coach:${authUser.uid}`,
          30,
          60_000,
          res,
          'Too many requests to AI Coach. Please wait a few seconds and try again.'
        ))
      ) {
        return;
      }

      const {
        messages = [],
        targetLanguage: reqTargetLang = 'English',
        level = 'Intermediate (B1-B2)',
        topic = 'Everyday conversation',
        nativeLanguage = 'English',
        explanationLanguage,
        coachPersonality = 'teacher',
        defaultTeachingPreference = 'smart_auto',
        knownMistakes = [],
        savedVocabulary = [],
        recentGeneratedWords = [],
        learnGoals = [],
        companionMemory,
        conversationSummary,
        userDisplayName,
        teachingMode = 'auto',
        sessionContext,
        personalContext,
        scenario,
        analytics,
        examContext,
      } = req.body || {};
      targetLanguage = reqTargetLang;
      const effectiveExplanationLang =
        typeof explanationLanguage === 'string' && explanationLanguage.trim()
          ? explanationLanguage.trim()
          : nativeLanguage || 'English';
      const normalizedPersonality = normalizeCoachPersonality(coachPersonality);
      const normalizedTeachingPref = normalizeDefaultTeachingPreference(defaultTeachingPreference);

      if (!ai) {
        return res.status(503).json({
          configured: false,
          retryable: false,
          error: 'AI Language Coach is currently unavailable because GEMINI_API_KEY is not configured on the server.',
        });
      }

      const validatedMsgs = validateAndPrepareCoachMessages(messages, scenario);
      if (validatedMsgs.ok === false) {
        return res.status(validatedMsgs.status).json({ error: validatedMsgs.error });
      }
      const recentMessages = validatedMsgs.messages;
      const lastUserMsg = validatedMsgs.lastUserMsg;

      const fingerprint = `${authUser.uid}:${lastUserMsg.slice(0, 120)}`;
      const existingInFlight = activeCoachRequests.get(authUser.uid);
      if (
        existingInFlight &&
        existingInFlight.fingerprint === fingerprint &&
        getNow() - existingInFlight.startedAt < 15_000
      ) {
        return res.status(409).json({
          error: 'Duplicate request ignored while your previous message is still completing.',
          duplicate: true,
          retryable: false,
        });
      }
      if (existingInFlight) {
        existingInFlight.abortController.abort();
      }

      requestAbortController = new AbortController();
      const currentController = requestAbortController;
      activeCoachRequests.set(authUser.uid, {
        fingerprint,
        startedAt: getNow(),
        abortController: currentController,
      });

      req.on('close', () => {
        if (!res.writableEnded) {
          currentController.abort();
        }
      });

      const canSkipMemoryRead =
        options.firestore === undefined &&
        companionMemory &&
        typeof companionMemory === 'object';
      const serverMemory = canSkipMemoryRead
        ? null
        : await readUserCompanionMemory(authUser.uid, authUser.token);
      const effectiveMemory = serverMemory
        ? serverMemory
        : companionMemory
        ? normalizeCompanionMemory(companionMemory, authUser.uid)
        : null;

      const normalizedSessionCtx = sessionContext
        ? normalizeCoachSessionContext(sessionContext)
        : null;
      resolvedMode = resolveEffectiveTeachingMode({
        requestedMode: teachingMode,
        message: lastUserMsg,
        sessionContext: normalizedSessionCtx,
        hasScenario: Boolean(scenario),
        hasExamContext: Boolean(examContext),
        defaultTeachingPreference: normalizedTeachingPref,
      });
      const preferenceSuggestion = detectPreferenceChangeRequest(
        lastUserMsg,
        targetLanguage,
        effectiveExplanationLang
      );
      const matchedTopics = findMatchingAcademyGrammarTopics(
        `${lastUserMsg} ${topic || ''} ${normalizedSessionCtx?.currentTopic || ''}`,
        personalContext?.academyLevel,
        3
      );

      const systemInstruction = buildCoachSystemInstruction({
        targetLanguage,
        level,
        topic,
        nativeLanguage: effectiveExplanationLang,
        explanationLanguage: effectiveExplanationLang,
        messages: recentMessages,
        coachPersonality: normalizedPersonality,
        defaultTeachingPreference: normalizedTeachingPref,
        detectedIntent: resolvedMode.intent,
        knownMistakes,
        savedVocabulary,
        recentGeneratedWords,
        learnGoals,
        companionMemory: effectiveMemory,
        conversationSummary,
        userDisplayName,
        teachingMode: resolvedMode.mode,
        sessionContext: normalizedSessionCtx,
        personalContext: personalContext || null,
        matchedTopics,
        scenario,
        analytics,
        examContext: examContext || null,
      });

      const userPrompt = buildCoachPrompt({
        targetLanguage,
        level,
        topic,
        nativeLanguage: effectiveExplanationLang,
        explanationLanguage: effectiveExplanationLang,
        messages: recentMessages,
        coachPersonality: normalizedPersonality,
        defaultTeachingPreference: normalizedTeachingPref,
        detectedIntent: resolvedMode.intent,
        knownMistakes,
        savedVocabulary,
        recentGeneratedWords,
        learnGoals,
        companionMemory: effectiveMemory,
        conversationSummary,
        userDisplayName,
        teachingMode: resolvedMode.mode,
        sessionContext: normalizedSessionCtx,
        personalContext: personalContext || null,
        matchedTopics,
        scenario,
        analytics,
        examContext: examContext || null,
      });

      const invokeModel = async (modelName: string) => {
        const attemptController = new AbortController();
        const onParentAbort = () => attemptController.abort();
        currentController.signal.addEventListener('abort', onParentAbort, { once: true });
        let timeoutId: ReturnType<typeof setTimeout> | undefined;
        try {
          const config: Record<string, any> = {
            abortSignal: attemptController.signal,
            systemInstruction,
            responseMimeType: 'application/json',
            responseSchema: COACH_RESPONSE_SCHEMA,
            maxOutputTokens: 2048,
          };
          if (modelName === GEMINI_MODEL) {
            config.thinkingConfig = { thinkingLevel: ThinkingLevel.LOW };
          } else if (modelName === 'gemini-3.1-flash-lite' && options.aiClient === undefined) {
            config.thinkingConfig = { thinkingLevel: ThinkingLevel.MINIMAL };
          }
          const aiPromise = ai!.models.generateContent({
            model: modelName,
            contents: [
              {
                role: 'user',
                parts: [{ text: userPrompt }],
              },
            ],
            config,
          });
          const perAttemptTimeoutMs = options.aiClient === undefined ? 22_000 : 35_000;
          const timeoutPromise = new Promise<never>((_, reject) => {
            timeoutId = setTimeout(() => {
              attemptController.abort();
              reject(new Error('AI_TIMEOUT'));
            }, perAttemptTimeoutMs);
          });
          return await Promise.race([aiPromise, timeoutPromise]);
        } finally {
          if (timeoutId) clearTimeout(timeoutId);
          currentController.signal.removeEventListener('abort', onParentAbort);
        }
      };

      const startTime = Date.now();
      const primaryModelToUse =
        shouldPreferFallbackModelFirst() && configuredFallbackModel
          ? configuredFallbackModel
          : GEMINI_MODEL;
      const secondaryModelToUse =
        primaryModelToUse === GEMINI_MODEL
          ? configuredFallbackModel && configuredFallbackModel !== GEMINI_MODEL
            ? configuredFallbackModel
            : null
          : GEMINI_MODEL;

      let response: any;
      try {
        response = await retryWithBackoff(
          () => invokeModel(primaryModelToUse),
          {
            maxRetries:
              options.aiRetryOptions?.maxRetries ??
              (options.aiClient === undefined ? 1 : 2),
            baseDelayMs:
              options.aiRetryOptions?.baseDelayMs ??
              (options.aiClient === undefined ? 250 : 600),
            maxDelayMs:
              options.aiRetryOptions?.maxDelayMs ??
              (options.aiClient === undefined ? 800 : 3500),
            jitterMs:
              options.aiRetryOptions?.jitterMs ??
              (options.aiClient === undefined ? 100 : 350),
            signal: currentController.signal,
            shouldRetry:
              options.aiClient === undefined
                ? (_err, classified) => classified.category !== 'timeout'
                : undefined,
          }
        );
      } catch (primaryErr: any) {
        const classified = classifyGeminiError(primaryErr);
        if (
          classified.category !== 'aborted' &&
          classified.retryable &&
          secondaryModelToUse &&
          secondaryModelToUse !== primaryModelToUse
        ) {
          if (primaryModelToUse === GEMINI_MODEL) {
            markPrimaryModelOverloaded();
          }
          response = await retryWithBackoff(
            () => invokeModel(secondaryModelToUse),
            {
              maxRetries: options.aiClient === undefined ? 1 : 0,
              baseDelayMs:
                options.aiRetryOptions?.baseDelayMs ??
                (options.aiClient === undefined ? 350 : 500),
              maxDelayMs:
                options.aiRetryOptions?.maxDelayMs ??
                (options.aiClient === undefined ? 900 : 2000),
              jitterMs:
                options.aiRetryOptions?.jitterMs ??
                (options.aiClient === undefined ? 150 : 200),
              signal: currentController.signal,
            }
          );
        } else {
          throw primaryErr;
        }
      }

      if (currentController.signal.aborted) {
        return;
      }

      const duration = Date.now() - startTime;
      console.log(`[AI Coach Performance]: Completed (${targetLanguage}) in ${duration}ms`);

      if (!response?.text) {
        return res.status(502).json({
          configured: true,
          retryable: true,
          error: 'AI Coach returned an empty response. Please tap Retry.',
        });
      }

      let parsedValidation = validateStructuredCoachPayload(response.text);
      if (
        parsedValidation.ok === false &&
        parsedValidation.malformed &&
        secondaryModelToUse &&
        secondaryModelToUse !== primaryModelToUse &&
        !currentController.signal.aborted
      ) {
        console.warn(`[AI Coach]: Malformed JSON from ${primaryModelToUse}; attempting single backup call to ${secondaryModelToUse}`);
        try {
          const backupResp = await invokeModel(secondaryModelToUse);
          if (backupResp?.text) {
            parsedValidation = validateStructuredCoachPayload(backupResp.text);
          }
        } catch (backupErr) {
          console.warn('[AI Coach]: Backup call after malformed JSON failed:', (backupErr as any)?.message || backupErr);
        }
      }
      if (parsedValidation.ok === false) {
        return res.status(502).json({
          configured: true,
          retryable: true,
          error: parsedValidation.error,
        });
      }

      const validatedPayload: StructuredCoachPayload = {
        ...parsedValidation.data,
        teachingMode: parsedValidation.data.teachingMode || resolvedMode.mode,
        detectedIntent: resolvedMode.intent,
        preferenceSuggestion: preferenceSuggestion || null,
        recommendedActions: validateCoachRecommendedActions(
          parsedValidation.data.recommendedActions,
          matchedTopics,
          personalContext || null
        ),
        adaptationReason:
          parsedValidation.data.adaptationReason ||
          (personalContext?.difficultyAdvice?.scaffoldingAdjustment !== 'steady'
            ? personalContext?.difficultyAdvice?.reason
            : undefined),
      };

      const persistCoachMemoryChat = async () => {
        if (!authUid) return;
        try {
          let updatedMem = effectiveMemory || normalizeCompanionMemory({}, authUid);
          let memChanged = false;
          if (validatedPayload.memoryNote) {
            updatedMem = upsertCompanionMemoryItem(
              updatedMem,
              validatedPayload.memoryNote.category,
              validatedPayload.memoryNote.text,
              'companion'
            );
            memChanged = true;
          }
          if (validatedPayload.correction && validatedPayload.correction.trim()) {
            const label =
              matchedTopics[0]?.title ||
              normalizedSessionCtx?.currentTopic ||
              topic ||
              'Grammar usage';
            updatedMem = recordMistakeEvidence(updatedMem, label);
            memChanged = true;
          } else if (normalizedSessionCtx?.pendingExercise?.answeredCorrectly === true) {
            const label =
              normalizedSessionCtx.currentTopic ||
              matchedTopics[0]?.title ||
              topic;
            if (label) {
              updatedMem = recordSuccessEvidence(updatedMem, label);
              memChanged = true;
            }
          }
          if (memChanged) {
            await writeUserCompanionMemory(authUid, updatedMem, authUser.token);
          }
        } catch {
          // Non-fatal background memory enrichment
        }
      };

      if (options.firestore !== undefined) {
        await persistCoachMemoryChat();
      } else {
        void persistCoachMemoryChat();
      }

      return res.json({
        configured: true,
        data: validatedPayload,
      });
    } catch (err: any) {
      const classified = classifyGeminiError(err);
      if (classified.category === 'aborted') {
        return;
      }
      console.warn('[AI Coach Error]:', classified.rawMessage);
      return res.status(classified.statusCode).json({
        configured: Boolean(ai),
        retryable: classified.retryable,
        category: classified.category,
        error: classified.userMessage,
      });
    } finally {
      if (authUid && requestAbortController) {
        const cur = activeCoachRequests.get(authUid);
        if (cur?.abortController === requestAbortController) {
          activeCoachRequests.delete(authUid);
        }
      }
    }
  });

  // AI Coach Interactive Chat (Real Server-Sent Events Streaming)
  app.post('/api/ai/coach/chat/stream', async (req, res) => {
    let authUid: string | null = null;
    let requestAbortController: AbortController | null = null;
    try {
      const authUser = await requireAuthUser(req, res);
      if (!authUser) return;
      if (rejectCrossUserCompanionAccess(req, res, authUser.uid)) return;
      authUid = authUser.uid;

      if (
        !(await enforceRateLimit(
          `ai_coach_stream:${authUser.uid}`,
          30,
          60_000,
          res,
          'Too many requests to AI Coach. Please wait a few seconds and try again.'
        ))
      ) {
        return;
      }

      const {
        messages = [],
        targetLanguage = 'English',
        level = 'Intermediate (B1-B2)',
        topic = 'Everyday conversation',
        nativeLanguage = 'English',
        explanationLanguage,
        coachPersonality = 'teacher',
        defaultTeachingPreference = 'smart_auto',
        knownMistakes = [],
        savedVocabulary = [],
        recentGeneratedWords = [],
        learnGoals = [],
        companionMemory,
        conversationSummary,
        userDisplayName,
        teachingMode = 'auto',
        sessionContext,
        personalContext,
        scenario,
        analytics,
        examContext,
      } = req.body || {};
      const effectiveExplanationLang =
        typeof explanationLanguage === 'string' && explanationLanguage.trim()
          ? explanationLanguage.trim()
          : nativeLanguage || 'English';
      const normalizedPersonality = normalizeCoachPersonality(coachPersonality);
      const normalizedTeachingPref = normalizeDefaultTeachingPreference(defaultTeachingPreference);

      if (!ai) {
        return res.status(503).json({
          configured: false,
          retryable: false,
          error:
            'AI Language Coach is currently unavailable because GEMINI_API_KEY is not configured on the server.',
        });
      }

      const validatedMsgs = validateAndPrepareCoachMessages(messages, scenario);
      if (validatedMsgs.ok === false) {
        return res.status(validatedMsgs.status).json({ error: validatedMsgs.error });
      }
      const recentMessages = validatedMsgs.messages;
      const lastUserMsg = validatedMsgs.lastUserMsg;

      const fingerprint = `${authUser.uid}:${lastUserMsg.slice(0, 120)}`;
      const existingInFlight = activeCoachRequests.get(authUser.uid);
      if (
        existingInFlight &&
        existingInFlight.fingerprint === fingerprint &&
        getNow() - existingInFlight.startedAt < 15_000
      ) {
        return res.status(409).json({
          error: 'Duplicate request ignored while your previous message is still streaming.',
          duplicate: true,
          retryable: false,
        });
      }
      if (existingInFlight) {
        existingInFlight.abortController.abort();
      }

      requestAbortController = new AbortController();
      const currentController = requestAbortController;
      activeCoachRequests.set(authUser.uid, {
        fingerprint,
        startedAt: getNow(),
        abortController: currentController,
      });

      res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
      res.setHeader('Cache-Control', 'no-cache, no-transform');
      res.setHeader('Connection', 'keep-alive');
      res.setHeader('X-Accel-Buffering', 'no');
      res.flushHeaders?.();
      res.write(': connected\n\n');

      let clientClosed = false;
      let timedOut = false;

      const keepaliveInterval = setInterval(() => {
        if (!clientClosed && !timedOut && !res.writableEnded) {
          res.write(': keepalive\n\n');
        }
      }, 10_000);

      res.on('close', () => {
        clearInterval(keepaliveInterval);
        if (!res.writableEnded) {
          clientClosed = true;
          currentController.abort();
        }
      });

      const canSkipStreamMemoryRead =
        options.firestore === undefined &&
        companionMemory !== undefined;
      const serverMemory = canSkipStreamMemoryRead
        ? null
        : await readUserCompanionMemory(authUser.uid, authUser.token);
      if (clientClosed || currentController.signal.aborted || res.writableEnded) {
        clearInterval(keepaliveInterval);
        return;
      }

      const effectiveMemory = serverMemory
        ? serverMemory
        : companionMemory
        ? normalizeCompanionMemory(companionMemory, authUser.uid)
        : null;

      const normalizedSessionCtx = sessionContext
        ? normalizeCoachSessionContext(sessionContext)
        : null;
      const resolvedMode = resolveEffectiveTeachingMode({
        requestedMode: teachingMode,
        message: lastUserMsg,
        sessionContext: normalizedSessionCtx,
        hasScenario: Boolean(scenario),
        hasExamContext: Boolean(examContext),
        defaultTeachingPreference: normalizedTeachingPref,
      });
      const preferenceSuggestion = detectPreferenceChangeRequest(
        lastUserMsg,
        targetLanguage,
        effectiveExplanationLang
      );
      const matchedTopics = findMatchingAcademyGrammarTopics(
        `${lastUserMsg} ${topic || ''} ${normalizedSessionCtx?.currentTopic || ''}`,
        personalContext?.academyLevel,
        3
      );

      const systemInstruction = buildCoachSystemInstruction({
        targetLanguage,
        level,
        topic,
        nativeLanguage: effectiveExplanationLang,
        explanationLanguage: effectiveExplanationLang,
        messages: recentMessages,
        coachPersonality: normalizedPersonality,
        defaultTeachingPreference: normalizedTeachingPref,
        detectedIntent: resolvedMode.intent,
        knownMistakes,
        savedVocabulary,
        recentGeneratedWords,
        learnGoals,
        companionMemory: effectiveMemory,
        conversationSummary,
        userDisplayName,
        teachingMode: resolvedMode.mode,
        sessionContext: normalizedSessionCtx,
        personalContext: personalContext || null,
        matchedTopics,
        scenario,
        analytics,
        examContext: examContext || null,
      });

      const userPrompt = buildCoachPrompt({
        targetLanguage,
        level,
        topic,
        nativeLanguage: effectiveExplanationLang,
        explanationLanguage: effectiveExplanationLang,
        messages: recentMessages,
        coachPersonality: normalizedPersonality,
        defaultTeachingPreference: normalizedTeachingPref,
        detectedIntent: resolvedMode.intent,
        knownMistakes,
        savedVocabulary,
        recentGeneratedWords,
        learnGoals,
        companionMemory: effectiveMemory,
        conversationSummary,
        userDisplayName,
        teachingMode: resolvedMode.mode,
        sessionContext: normalizedSessionCtx,
        personalContext: personalContext || null,
        matchedTopics,
        scenario,
        analytics,
        examContext: examContext || null,
      });

      const timeoutHandle = setTimeout(() => {
        timedOut = true;
        clearInterval(keepaliveInterval);
        currentController.abort();
        if (!clientClosed && !res.writableEnded) {
          res.write(
            formatSseEvent('error', {
              configured: true,
              statusCode: 504,
              retryable: true,
              error: 'Nix AI took too long to respond. Please tap Retry.',
            })
          );
          res.end();
        }
      }, 60_000);

      const startTime = Date.now();
      let accumulatedText = '';
      let lastEmittedReply = '';

      const runStreamAttempt = async (modelName: string, emitDeltas = true) => {
        accumulatedText = '';
        if (emitDeltas) {
          lastEmittedReply = '';
        }
        const attemptController = new AbortController();
        let attemptTimedOut = false;
        const onParentAbort = () => attemptController.abort();
        currentController.signal.addEventListener('abort', onParentAbort, { once: true });

        const initialTimeoutMs = options.aiClient === undefined ? 18_000 : 25_000;
        const chunkIdleTimeoutMs = options.aiClient === undefined ? 20_000 : 25_000;
        let attemptTimer: ReturnType<typeof setTimeout> | undefined;
        const armAttemptTimer = (timeoutMs: number) => {
          if (attemptTimer) clearTimeout(attemptTimer);
          attemptTimer = setTimeout(() => {
            attemptTimedOut = true;
            attemptController.abort();
          }, timeoutMs);
        };
        armAttemptTimer(initialTimeoutMs);

        try {
          const config: Record<string, any> = {
            abortSignal: attemptController.signal,
            systemInstruction,
            responseMimeType: 'application/json',
            responseSchema: COACH_RESPONSE_SCHEMA,
            maxOutputTokens: 2048,
          };
          if (modelName === GEMINI_MODEL) {
            config.thinkingConfig = { thinkingLevel: ThinkingLevel.LOW };
          } else if (modelName === 'gemini-3.1-flash-lite' && options.aiClient === undefined) {
            config.thinkingConfig = { thinkingLevel: ThinkingLevel.MINIMAL };
          }
          const stream = await ai!.models.generateContentStream({
            model: modelName,
            contents: [
              {
                role: 'user',
                parts: [{ text: userPrompt }],
              },
            ],
            config,
          });

          for await (const chunk of stream) {
            if (
              clientClosed ||
              timedOut ||
              res.writableEnded ||
              currentController.signal.aborted ||
              attemptController.signal.aborted
            ) {
              break;
            }
            const chunkText = chunk?.text || '';
            if (!chunkText) continue;

            // Active stream progress resets idle watchdog so healthy longer responses never abort mid-stream
            armAttemptTimer(chunkIdleTimeoutMs);

            accumulatedText += chunkText;
            if (accumulatedText.length > 65_536) {
              attemptController.abort();
              throw Object.assign(new Error('AI Coach response exceeded safe size limit.'), {
                statusCode: 502,
                retryable: true,
              });
            }
            if (emitDeltas) {
              const partialReply = extractPartialReplyFromJsonStream(accumulatedText);
              if (partialReply.length > lastEmittedReply.length) {
                const delta = partialReply.slice(lastEmittedReply.length);
                lastEmittedReply = partialReply;
                res.write(
                  formatSseEvent('delta', {
                    delta,
                    reply: partialReply,
                  })
                );
              }
            }
          }

          if (attemptTimedOut && !currentController.signal.aborted) {
            throw new Error('AI_TIMEOUT');
          }
        } catch (err: any) {
          if (attemptTimedOut && !currentController.signal.aborted) {
            throw new Error('AI_TIMEOUT');
          }
          throw err;
        } finally {
          if (attemptTimer) clearTimeout(attemptTimer);
          currentController.signal.removeEventListener('abort', onParentAbort);
        }
      };

      const completeNonReplayFallback = async (modelName: string): Promise<StructuredCoachPayload> => {
        const fallbackController = new AbortController();
        let fallbackTimedOut = false;
        const onParentAbort = () => fallbackController.abort();
        currentController.signal.addEventListener('abort', onParentAbort, { once: true });
        const fallbackTimeoutMs = options.aiClient === undefined ? 20_000 : 25_000;
        const fallbackTimer = setTimeout(() => {
          fallbackTimedOut = true;
          fallbackController.abort();
        }, fallbackTimeoutMs);

        try {
          const config: Record<string, any> = {
            abortSignal: fallbackController.signal,
            systemInstruction,
            responseMimeType: 'application/json',
            responseSchema: COACH_RESPONSE_SCHEMA,
            maxOutputTokens: 2048,
          };
          if (modelName === GEMINI_MODEL) {
            config.thinkingConfig = { thinkingLevel: ThinkingLevel.LOW };
          } else if (modelName === 'gemini-3.1-flash-lite' && options.aiClient === undefined) {
            config.thinkingConfig = { thinkingLevel: ThinkingLevel.MINIMAL };
          }

          let rawText = '';
          if (typeof ai!.models.generateContent === 'function') {
            const resp = await ai!.models.generateContent({
              model: modelName,
              contents: [
                {
                  role: 'user',
                  parts: [{ text: userPrompt }],
                },
              ],
              config,
            });
            rawText = resp?.text || '';
          } else {
            await runStreamAttempt(modelName, false);
            rawText = accumulatedText;
          }

          if (fallbackTimedOut && !currentController.signal.aborted) {
            throw new Error('AI_TIMEOUT');
          }

          const validatedFallback = validateStructuredCoachPayload(rawText);
          if (validatedFallback.ok === false) {
            throw Object.assign(new Error(validatedFallback.error), { statusCode: 502 });
          }
          return validatedFallback.data;
        } catch (err: any) {
          if (fallbackTimedOut && !currentController.signal.aborted) {
            throw new Error('AI_TIMEOUT');
          }
          throw err;
        } finally {
          clearTimeout(fallbackTimer);
          currentController.signal.removeEventListener('abort', onParentAbort);
        }
      };

      try {
        const primaryModelToUse =
          shouldPreferFallbackModelFirst() && configuredFallbackModel
            ? configuredFallbackModel
            : GEMINI_MODEL;
        const secondaryModelToUse =
          primaryModelToUse === GEMINI_MODEL
            ? configuredFallbackModel && configuredFallbackModel !== GEMINI_MODEL
              ? configuredFallbackModel
              : null
            : GEMINI_MODEL;

        let recoveredPayload: StructuredCoachPayload | null = null;
        let midStreamInterruptedErr: any = null;

        try {
          await retryWithBackoff(
            async () => {
              try {
                await runStreamAttempt(primaryModelToUse, true);
              } catch (attemptErr: any) {
                if (lastEmittedReply.length > 0) {
                  // Stop blind delta retries once text already streamed; recover cleanly below
                  midStreamInterruptedErr = attemptErr;
                  throw Object.assign(new Error('MID_STREAM_RECOVERY'), {
                    originalError: attemptErr,
                    nonRetryableForBackoff: true,
                  });
                }
                throw attemptErr;
              }
            },
            {
              maxRetries:
                options.aiRetryOptions?.maxRetries ??
                (options.aiClient === undefined ? 1 : 2),
              baseDelayMs:
                options.aiRetryOptions?.baseDelayMs ??
                (options.aiClient === undefined ? 250 : 600),
              maxDelayMs:
                options.aiRetryOptions?.maxDelayMs ??
                (options.aiClient === undefined ? 800 : 3500),
              jitterMs:
                options.aiRetryOptions?.jitterMs ??
                (options.aiClient === undefined ? 100 : 350),
              signal: currentController.signal,
              shouldRetry:
                options.aiClient === undefined
                  ? (_err, classified) => classified.category !== 'timeout'
                  : undefined,
              onRetry: ({ attempt, maxRetries }) => {
                if (!clientClosed && !timedOut && !res.writableEnded) {
                  res.write(
                    formatSseEvent('status', {
                      message: `Nix AI is busy — retrying automatically (${attempt}/${maxRetries})...`,
                    })
                  );
                }
              },
            }
          );
        } catch (primaryErr: any) {
          const actualErr = midStreamInterruptedErr || primaryErr?.originalError || primaryErr;

          if (lastEmittedReply.length > 0 && !currentController.signal.aborted && !clientClosed && !timedOut) {
            const partialSalvage = extractPartialCoachRecovery(accumulatedText);
            if (partialSalvage) {
              recoveredPayload = partialSalvage;
            } else {
              const recoveryModel = secondaryModelToUse || primaryModelToUse;
              if (!res.writableEnded) {
                res.write(
                  formatSseEvent('status', {
                    message: 'Reconnecting to complete your response...',
                  })
                );
              }
              try {
                recoveredPayload = await completeNonReplayFallback(recoveryModel);
              } catch {
                if (recoveryModel !== GEMINI_MODEL && secondaryModelToUse && recoveryModel === secondaryModelToUse) {
                  recoveredPayload = await completeNonReplayFallback(primaryModelToUse).catch(() => {
                    throw actualErr;
                  });
                } else {
                  throw actualErr;
                }
              }
            }
          } else {
            const classified = classifyGeminiError(actualErr);
            if (
              classified.category !== 'aborted' &&
              classified.retryable &&
              lastEmittedReply.length === 0 &&
              secondaryModelToUse &&
              secondaryModelToUse !== primaryModelToUse
            ) {
              if (primaryModelToUse === GEMINI_MODEL) {
                markPrimaryModelOverloaded();
              }
              if (!clientClosed && !timedOut && !res.writableEnded) {
                res.write(
                  formatSseEvent('status', {
                    message: 'Switching to backup AI capacity...',
                  })
                );
              }
              await retryWithBackoff(
                async () => {
                  try {
                    await runStreamAttempt(secondaryModelToUse, true);
                  } catch (attemptErr: any) {
                    if (lastEmittedReply.length > 0) {
                      midStreamInterruptedErr = attemptErr;
                      throw Object.assign(new Error('MID_STREAM_RECOVERY'), {
                        originalError: attemptErr,
                      });
                    }
                    throw attemptErr;
                  }
                },
                {
                  maxRetries: options.aiClient === undefined ? 1 : 0,
                  baseDelayMs:
                    options.aiRetryOptions?.baseDelayMs ??
                    (options.aiClient === undefined ? 350 : 500),
                  maxDelayMs:
                    options.aiRetryOptions?.maxDelayMs ??
                    (options.aiClient === undefined ? 900 : 2000),
                  jitterMs:
                    options.aiRetryOptions?.jitterMs ??
                    (options.aiClient === undefined ? 150 : 200),
                  signal: currentController.signal,
                }
              ).catch(async secondaryErr => {
                const actualSecondaryErr = midStreamInterruptedErr || secondaryErr?.originalError || secondaryErr;
                if (lastEmittedReply.length > 0 && !currentController.signal.aborted && !clientClosed && !timedOut) {
                  const partialSalvage = extractPartialCoachRecovery(accumulatedText);
                  if (partialSalvage) {
                    recoveredPayload = partialSalvage;
                    return;
                  }
                  if (!res.writableEnded) {
                    res.write(
                      formatSseEvent('status', {
                        message: 'Reconnecting to complete your response...',
                      })
                    );
                  }
                  recoveredPayload = await completeNonReplayFallback(secondaryModelToUse).catch(() => {
                    throw actualSecondaryErr;
                  });
                  return;
                }
                throw actualSecondaryErr;
              });
            } else {
              throw actualErr;
            }
          }
        }

        clearTimeout(timeoutHandle);
        clearInterval(keepaliveInterval);

        if (clientClosed || timedOut || res.writableEnded || currentController.signal.aborted) {
          return;
        }

        const duration = Date.now() - startTime;
        console.log(`[AI Coach Stream]: Completed (${targetLanguage}) in ${duration}ms`);

        const finalData: StructuredCoachPayload | null = recoveredPayload
          ? recoveredPayload
          : (() => {
              const validated = validateStructuredCoachPayload(accumulatedText);
              if (validated.ok) {
                return validated.data;
              }
              const salvaged = extractPartialCoachRecovery(accumulatedText);
              if (salvaged) {
                return salvaged;
              }
              res.write(
                formatSseEvent('error', {
                  configured: true,
                  statusCode: 502,
                  retryable: true,
                  error: validated.error,
                })
              );
              res.end();
              return null;
            })();

        if (!finalData) {
          return;
        }

        const enrichedFinalData: StructuredCoachPayload = {
          ...finalData,
          teachingMode: finalData.teachingMode || resolvedMode.mode,
          detectedIntent: resolvedMode.intent,
          preferenceSuggestion: preferenceSuggestion || null,
          recommendedActions: validateCoachRecommendedActions(
            finalData.recommendedActions,
            matchedTopics,
            personalContext || null
          ),
          adaptationReason:
            finalData.adaptationReason ||
            (personalContext?.difficultyAdvice?.scaffoldingAdjustment !== 'steady'
              ? personalContext?.difficultyAdvice?.reason
              : undefined),
        };

        const persistStreamMemory = async () => {
          if (!authUid) return;
          try {
            let updatedMem = effectiveMemory || normalizeCompanionMemory({}, authUid);
            let memChanged = false;
            if (enrichedFinalData.memoryNote) {
              updatedMem = upsertCompanionMemoryItem(
                updatedMem,
                enrichedFinalData.memoryNote.category,
                enrichedFinalData.memoryNote.text,
                'companion'
              );
              memChanged = true;
            }
            if (enrichedFinalData.correction && enrichedFinalData.correction.trim()) {
              const label =
                matchedTopics[0]?.title ||
                normalizedSessionCtx?.currentTopic ||
                topic ||
                'Grammar usage';
              updatedMem = recordMistakeEvidence(updatedMem, label);
              memChanged = true;
            } else if (normalizedSessionCtx?.pendingExercise?.answeredCorrectly === true) {
              const label =
                normalizedSessionCtx.currentTopic ||
                matchedTopics[0]?.title ||
                topic;
              if (label) {
                updatedMem = recordSuccessEvidence(updatedMem, label);
                memChanged = true;
              }
            }
            if (memChanged) {
              await writeUserCompanionMemory(authUid, updatedMem, authUser.token);
            }
          } catch {
            // Non-fatal background memory enrichment
          }
        };

        if (options.firestore !== undefined) {
          await persistStreamMemory();
          res.write(
            formatSseEvent('done', {
              configured: true,
              data: enrichedFinalData,
            })
          );
          res.end();
        } else {
          res.write(
            formatSseEvent('done', {
              configured: true,
              data: enrichedFinalData,
            })
          );
          res.end();
          void persistStreamMemory();
        }
      } catch (streamErr: any) {
        clearTimeout(timeoutHandle);
        clearInterval(keepaliveInterval);
        if (clientClosed || timedOut || res.writableEnded) {
          return;
        }
        const classified = classifyGeminiError(streamErr);
        if (classified.category === 'aborted') {
          return;
        }
        console.warn('[AI Coach Stream Error]:', classified.rawMessage);
        res.write(
          formatSseEvent('error', {
            configured: Boolean(ai),
            statusCode: classified.statusCode,
            retryable: classified.retryable,
            category: classified.category,
            error: classified.userMessage,
          })
        );
        res.end();
      }
    } catch (err: any) {
      const classified = classifyGeminiError(err);
      if (classified.category === 'aborted') {
        return;
      }
      console.warn('[AI Coach Stream Setup Error]:', classified.rawMessage);
      if (!res.headersSent) {
        return res.status(classified.statusCode).json({
          configured: Boolean(ai),
          retryable: classified.retryable,
          category: classified.category,
          error: classified.userMessage,
        });
      }
      if (!res.writableEnded) {
        res.write(
          formatSseEvent('error', {
            configured: Boolean(ai),
            statusCode: classified.statusCode,
            retryable: classified.retryable,
            error: classified.userMessage,
          })
        );
        res.end();
      }
    } finally {
      if (authUid && requestAbortController) {
        const cur = activeCoachRequests.get(authUid);
        if (cur?.abortController === requestAbortController) {
          activeCoachRequests.delete(authUid);
        }
      }
    }
  });

  // AI Explanation & Conversation Feedback
  app.post('/api/ai/explain', async (req, res) => {
    const authUser = await requireAuthUser(req, res);
    if (!authUser) return;

    if (
      !(await enforceRateLimit(
        `ai_explain:${authUser.uid}`,
        30,
        60_000,
        res,
        'Too many AI explanation requests. Please wait a moment and try again.'
      ))
    ) {
      return;
    }

    const {
      text = 'Selected phrase',
      targetLanguage = 'English',
      nativeLanguage = 'English',
      type = 'explain', // 'explain' | 'grammar' | 'alternatives' | 'exercise'
    } = req.body || {};

    if (!text || typeof text !== 'string') {
      return res.status(400).json({ error: 'Text is required for explanation.' });
    }

    if (text.length > 2500) {
      return res.status(400).json({ error: 'Text exceeds maximum length of 2500 characters.' });
    }

    try {
      if (!ai) {
        return res.status(503).json({
          configured: false,
          retryable: false,
          error: 'AI Explanation service is temporarily unavailable.',
        });
      }

      const systemInstruction = `You are NixTalk Language Specialist. The user selected the following text in ${targetLanguage} and requested an educational breakdown in ${nativeLanguage}.
Type requested: ${type}.

Instructions:
- Provide accurate, practical explanations.
- Explain nuanced cultural meaning and register (formal, casual, colloquial).
- Offer 2-3 natural alternatives (casual, neutral, formal).
- Provide a short 1-question practice quiz/exercise to reinforce this phrase.`;

      const invokeExplain = (modelName: string) =>
        ai!.models.generateContent({
          model: modelName,
          contents: `Analyze and explain this selected phrase: "${text}"`,
          config: {
            systemInstruction,
            responseMimeType: 'application/json',
            ...(modelName === GEMINI_MODEL
              ? { thinkingConfig: { thinkingLevel: ThinkingLevel.LOW } }
              : modelName === 'gemini-3.1-flash-lite' && options.aiClient === undefined
                ? { thinkingConfig: { thinkingLevel: ThinkingLevel.MINIMAL } }
                : {}),
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                explanation: {
                  type: Type.STRING,
                  description: `Clear explanation and definition in ${nativeLanguage}.`,
                },
                grammarBreakdown: {
                  type: Type.STRING,
                  description: 'Breakdown of grammatical parts, verb conjugation, or syntax rules.',
                },
                alternatives: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      expression: { type: Type.STRING },
                      register: { type: Type.STRING },
                      nuance: { type: Type.STRING },
                    },
                  },
                  description: '2-3 natural alternative ways to say this.',
                },
                exercise: {
                  type: Type.OBJECT,
                  properties: {
                    question: { type: Type.STRING },
                    options: {
                      type: Type.ARRAY,
                      items: { type: Type.STRING },
                    },
                    correctIndex: { type: Type.NUMBER },
                    explanation: { type: Type.STRING },
                  },
                  description: 'Quick check exercise reinforcing this vocabulary/expression.',
                },
              },
            },
          },
        });

      const explainPrimaryModel =
        shouldPreferFallbackModelFirst() && configuredFallbackModel
          ? configuredFallbackModel
          : GEMINI_MODEL;
      const explainSecondaryModel =
        explainPrimaryModel === GEMINI_MODEL
          ? configuredFallbackModel && configuredFallbackModel !== GEMINI_MODEL
            ? configuredFallbackModel
            : null
          : GEMINI_MODEL;

      let response: any;
      try {
        response = await retryWithBackoff(
          () => invokeExplain(explainPrimaryModel),
          {
            maxRetries: options.aiRetryOptions?.maxRetries ?? 1,
            baseDelayMs: options.aiRetryOptions?.baseDelayMs ?? 250,
            jitterMs: options.aiRetryOptions?.jitterMs ?? 100,
            shouldRetry:
              options.aiClient === undefined
                ? (_err, classified) => classified.category !== 'timeout'
                : undefined,
          }
        );
      } catch (primaryErr: any) {
        const classified = classifyGeminiError(primaryErr);
        if (explainPrimaryModel === GEMINI_MODEL && classified.statusCode === 503) {
          markPrimaryModelOverloaded();
        }
        if (classified.retryable && explainSecondaryModel && explainSecondaryModel !== explainPrimaryModel) {
          response = await invokeExplain(explainSecondaryModel);
        } else {
          throw primaryErr;
        }
      }

      const parsed = JSON.parse(response.text || '{}');
      return res.json({
        configured: true,
        data: parsed,
      });
    } catch (err: any) {
      const classified = classifyGeminiError(err);
      console.warn('[AI Explain Error]:', classified.rawMessage);
      return res.status(classified.statusCode).json({
        configured: Boolean(ai),
        retryable: classified.retryable,
        error: classified.userMessage,
      });
    }
  });

  // Personal AI Translation Endpoint (Universal: Chats, Voice Rooms, and Future Learn Modules)
  const TRANSLATION_RESPONSE_SCHEMA = {
    type: Type.OBJECT,
    required: [
      'translatedText',
      'detectedSourceLanguage',
      'detectedSourceLanguageCode',
      'alreadyInTargetLanguage',
    ],
    propertyOrdering: [
      'translatedText',
      'detectedSourceLanguage',
      'detectedSourceLanguageCode',
      'alreadyInTargetLanguage',
    ],
    properties: {
      translatedText: {
        type: Type.STRING,
        description:
          'Natural, faithful translation in the requested target language preserving names, numbers, dates, URLs, emojis, and formatting.',
      },
      detectedSourceLanguage: {
        type: Type.STRING,
        description: 'Human-readable detected source language name (e.g. English, Urdu, Spanish, Arabic).',
      },
      detectedSourceLanguageCode: {
        type: Type.STRING,
        description: 'Canonical lowercase ISO 639-1 code of the detected source language (e.g. en, ur, es, ar).',
      },
      alreadyInTargetLanguage: {
        type: Type.BOOLEAN,
        description:
          'True if the original text was already predominantly written in the requested target language.',
      },
    },
  };

  const inFlightTranslationRequests = new Map<string, Promise<any>>();
  const translationAuthzCache = new Map<string, number>();
  const TRANSLATION_AUTHZ_CACHE_TTL_MS = 20_000;
  const serverTranslationCache = new Map<string, { payload: any; originalText: string; cachedAt: number }>();
  const SERVER_TRANSLATION_CACHE_TTL_MS = 15 * 60_000;
  const SERVER_TRANSLATION_CACHE_MAX = 1000;

  app.post('/api/ai/translate', async (req, res) => {
    const authUser = await requireAuthUser(req, res);
    if (!authUser) return;

    if (rejectCrossUserCompanionAccess(req, res, authUser.uid)) {
      return;
    }

    const validation = validateTranslationRequestPayload(req.body);
    if (validation.ok === false) {
      return res.status(validation.status).json({ error: validation.error });
    }
    const input = validation.data;

    if (
      !(await enforceRateLimit(
        `ai_translate:${authUser.uid}`,
        60,
        60_000,
        res,
        'Too many translation requests. Please wait a moment and try again.'
      ))
    ) {
      return;
    }

    // Strict server-side ownership/membership authorization for scoped translations
    try {
      const authzScopeKey =
        input.scopeType === 'conversation' && input.conversationId
          ? `conv:${authUser.uid}:${input.conversationId}`
          : input.scopeType === 'voice_room' && input.roomId
            ? `room:${authUser.uid}:${input.roomId}`
            : null;
      const authzCachedAt =
        options.firestore === undefined && authzScopeKey
          ? translationAuthzCache.get(authzScopeKey)
          : undefined;
      const hasFreshAuthz =
        authzCachedAt !== undefined && getNow() - authzCachedAt < TRANSLATION_AUTHZ_CACHE_TTL_MS;

      if (!hasFreshAuthz) {
        if (input.scopeType === 'conversation' && input.conversationId) {
          const convSnap = await fetchConversationSnapshot(input.conversationId, authUser.token);
          if (!convSnap || !convSnap.exists) {
            return res.status(404).json({ error: 'Conversation not found.' });
          }
          const participantUids = Array.isArray(convSnap.participantUids) ? convSnap.participantUids : [];
          if (!participantUids.includes(authUser.uid)) {
            return res.status(403).json({
              error: 'Forbidden: You are not a member of this conversation.',
            });
          }
          if (participantUids.length === 2) {
            const otherUid = participantUids[0] === authUser.uid ? participantUids[1] : participantUids[0];
            if (otherUid) {
              const blk = await checkDirectPairBlocked(authUser.uid, otherUid, authUser.token);
              if (blk.blocked) {
                return res.status(403).json({
                  error: blk.reason || 'Forbidden: Direct communication is blocked between these users.',
                });
              }
            }
          }
        } else if (input.scopeType === 'voice_room' && input.roomId) {
          const roomSnap = await fetchRoomSnapshot(input.roomId, authUser.token);
          if (!roomSnap.exists) {
            return res.status(404).json({ error: 'Voice room not found.' });
          }
          if (roomSnap.status === 'closed' || roomSnap.status === 'ended' || roomSnap.status === 'closing') {
            return res.status(403).json({
              error: 'Forbidden: This voice room has already ended.',
            });
          }
          const isRoomMember =
            roomSnap.hostUserId === authUser.uid ||
            roomSnap.currentHostUid === authUser.uid ||
            roomSnap.coHostUids.includes(authUser.uid) ||
            roomSnap.moderatorUids.includes(authUser.uid) ||
            roomSnap.speakerUids.includes(authUser.uid) ||
            roomSnap.listenerUids.includes(authUser.uid);
          if (!isRoomMember) {
            return res.status(403).json({
              error: 'Forbidden: You must be an active member of this voice room to translate room messages.',
            });
          }
        }
        if (options.firestore === undefined && authzScopeKey) {
          translationAuthzCache.set(authzScopeKey, getNow());
          if (translationAuthzCache.size > 500) {
            const oldestKey = translationAuthzCache.keys().next().value;
            if (oldestKey) translationAuthzCache.delete(oldestKey);
          }
        }
      }
    } catch (authzErr: any) {
      const status = authzErr?.statusCode === 403 ? 403 : 503;
      return res.status(status).json({
        error:
          status === 403
            ? 'Forbidden: Access to this conversation or room was denied.'
            : 'Unable to verify conversation or room access right now.',
      });
    }

    // Explicit source == target skip unless forceTranslate is set
    if (
      input.sourceLang &&
      input.sourceLang.code === input.targetLang.code &&
      !input.forceTranslate
    ) {
      return res.json({
        configured: true,
        translation: {
          originalText: input.text,
          translatedText: input.text,
          detectedSourceLanguage: input.sourceLang.name,
          detectedSourceLanguageCode: input.sourceLang.code,
          targetLanguage: input.targetLang.name,
          targetLanguageCode: input.targetLang.code,
          alreadyInTargetLanguage: true,
          contentType: input.contentType,
          provider: 'Google Gemini',
          model: 'source-match',
        },
      });
    }

    if (!ai) {
      return res.status(503).json({
        configured: false,
        retryable: true,
        error: 'AI Translation service is temporarily unavailable.',
      });
    }

    const contentHash = computeContentHash(input.text);
    const resultCacheKey = [
      input.scopeType,
      input.contentType,
      contentHash,
      input.sourceLang?.code || 'auto',
      input.targetLang.code,
      input.context ? computeContentHash(input.context) : '',
    ].join(':');

    if (options.aiClient === undefined && !input.forceTranslate) {
      const cached = serverTranslationCache.get(resultCacheKey);
      if (
        cached &&
        cached.originalText === input.text &&
        getNow() - cached.cachedAt < SERVER_TRANSLATION_CACHE_TTL_MS
      ) {
        return res.json(cached.payload);
      }
    }

    const scopeKey = input.conversationId || input.roomId || 'global';
    const dedupeKey = [
      authUser.uid,
      input.scopeType,
      scopeKey,
      contentHash,
      input.sourceLang?.code || 'auto',
      input.targetLang.code,
      input.forceTranslate ? '1' : '0',
    ].join(':');

    const executeTranslation = async () => {
      const systemInstruction = buildTranslationSystemInstruction(input);
      const userPrompt = buildTranslationUserPrompt(input);

      const invokeTranslate = async (modelName: string) => {
        const attemptController = new AbortController();
        const attemptTimeoutMs = options.aiClient === undefined ? 18_000 : 30_000;
        let timeoutId: ReturnType<typeof setTimeout> | undefined;
        try {
          const config: Record<string, any> = {
            abortSignal: attemptController.signal,
            systemInstruction,
            responseMimeType: 'application/json',
            responseSchema: TRANSLATION_RESPONSE_SCHEMA,
          };
          if (modelName === GEMINI_MODEL) {
            config.thinkingConfig = { thinkingLevel: ThinkingLevel.LOW };
          } else if (modelName === 'gemini-3.1-flash-lite' && options.aiClient === undefined) {
            config.thinkingConfig = { thinkingLevel: ThinkingLevel.MINIMAL };
          }
          const aiPromise = ai!.models.generateContent({
            model: modelName,
            contents: userPrompt,
            config,
          });
          const timeoutPromise = new Promise<never>((_, reject) => {
            timeoutId = setTimeout(() => {
              attemptController.abort();
              reject(new Error('AI_TIMEOUT'));
            }, attemptTimeoutMs);
          });
          return await Promise.race([aiPromise, timeoutPromise]);
        } finally {
          if (timeoutId) clearTimeout(timeoutId);
        }
      };

      const primaryModel =
        shouldPreferFallbackModelFirst() && configuredFallbackModel
          ? configuredFallbackModel
          : GEMINI_MODEL;
      const secondaryModel =
        primaryModel === GEMINI_MODEL
          ? configuredFallbackModel && configuredFallbackModel !== GEMINI_MODEL
            ? configuredFallbackModel
            : null
          : GEMINI_MODEL;

      let activeModel = primaryModel;
      let response: any;
      try {
        response = await retryWithBackoff(
          () => invokeTranslate(primaryModel),
          {
            maxRetries: options.aiRetryOptions?.maxRetries ?? 1,
            baseDelayMs: options.aiRetryOptions?.baseDelayMs ?? (options.aiClient === undefined ? 200 : 300),
            jitterMs: options.aiRetryOptions?.jitterMs ?? (options.aiClient === undefined ? 80 : 120),
            shouldRetry:
              options.aiClient === undefined
                ? (_err, classified) => classified.category !== 'timeout'
                : undefined,
          }
        );
      } catch (primaryErr: any) {
        const classified = classifyGeminiError(primaryErr);
        if (primaryModel === GEMINI_MODEL && classified.statusCode === 503) {
          markPrimaryModelOverloaded();
        }
        if (classified.retryable && secondaryModel && secondaryModel !== primaryModel) {
          activeModel = secondaryModel;
          response = await invokeTranslate(secondaryModel);
        } else {
          throw primaryErr;
        }
      }

      const rawText = typeof response?.text === 'string' ? response.text : '';
      let parsedJson: unknown = null;
      try {
        parsedJson = rawText ? JSON.parse(rawText) : null;
      } catch {
        parsedJson = null;
      }

      const validated = validateStructuredTranslationPayload(parsedJson, input);
      if (!validated) {
        const parseErr: any = new Error('AI Translation returned an invalid response. Please try again.');
        parseErr.statusCode = 502;
        parseErr.retryable = true;
        throw parseErr;
      }

      const finalPayload = {
        configured: true,
        translation: {
          ...validated,
          provider: 'Google Gemini',
          model: activeModel,
        },
      };

      if (options.aiClient === undefined && !input.forceTranslate) {
        if (serverTranslationCache.size >= SERVER_TRANSLATION_CACHE_MAX) {
          const oldestKey = serverTranslationCache.keys().next().value;
          if (oldestKey) serverTranslationCache.delete(oldestKey);
        }
        serverTranslationCache.set(resultCacheKey, {
          payload: finalPayload,
          originalText: input.text,
          cachedAt: getNow(),
        });
      }

      return finalPayload;
    };

    try {
      let pending = inFlightTranslationRequests.get(dedupeKey);
      if (!pending) {
        pending = executeTranslation().finally(() => {
          inFlightTranslationRequests.delete(dedupeKey);
        });
        inFlightTranslationRequests.set(dedupeKey, pending);
      }

      const payload = await pending;
      return res.json(payload);
    } catch (err: any) {
      if (err?.statusCode === 502) {
        return res.status(502).json({
          configured: true,
          retryable: true,
          error: err.message || 'AI Translation returned an invalid response. Please try again.',
        });
      }
      const classified = classifyGeminiError(err);
      console.warn('[AI Translate Error]:', {
        statusCode: classified.statusCode,
        scopeType: input.scopeType,
        targetLang: input.targetLang.code,
        reason: classified.rawMessage,
      });
      return res.status(classified.statusCode).json({
        configured: Boolean(ai),
        retryable: classified.retryable,
        error: classified.userMessage,
      });
    }
  });

  // AI Writing Evaluator with Timeout Protection & Auth Integration
  app.post('/api/ai/evaluate-writing', async (req, res) => {
    try {
      const authUser = await requireAuthUser(req, res);
      if (!authUser) return;

      if (
        !(await enforceRateLimit(
          `ai_writing:${authUser.uid}`,
          20,
          60_000,
          res,
          'Too many writing evaluation requests. Please wait a moment and try again.'
        ))
      ) {
        return;
      }

      const userId = authUser.uid;
      const {
        text,
        targetLanguage = 'Spanish',
        nativeLanguage = 'English',
        level = 'Beginner (A1)',
        activityType,
        promptTitle,
        durationSeconds,
      } = req.body || {};

      if (!text || typeof text !== 'string' || !text.trim()) {
        return res.status(400).json({ error: 'Text content is required for writing evaluation.' });
      }

      if (text.trim().length > 4000) {
        return res.status(400).json({ error: 'Text exceeds maximum length limit of 4000 characters.' });
      }

      if (!ai) {
        return res.status(503).json({
          configured: false,
          retryable: false,
          error: 'AI Writing Evaluator is temporarily unavailable.',
        });
      }

      const taskContext = activityType || promptTitle
        ? `\nWriting task type: ${activityType || 'General practice'}${promptTitle ? ` — Prompt/Focus: "${String(promptTitle).slice(0, 160)}"` : ''}.`
        : '';

      const systemInstruction = `You are NixTalk AI Writing Evaluator.
Analyze the user's text written in ${targetLanguage} (Learner Level: ${level}).${taskContext}
Provide constructive, CEFR-aligned practice feedback in the user's native language: ${nativeLanguage}.
Note: This is automated AI practice feedback, not an official IELTS, PTE, or academic score.

CRITICAL REQUIREMENTS:
1. 'correctedText': The full original text with all grammar, spelling, punctuation, accent marks, and verb tense corrections applied in ${targetLanguage}.
2. 'score': An integer score from 0 to 100 based on grammatical accuracy, sentence structure, vocabulary range, clarity, and spelling/punctuation.
3. 'feedback': Detailed constructive feedback in ${nativeLanguage} explicitly covering grammar, sentence structure, vocabulary, clarity, and spelling/punctuation.
4. 'grammaticalErrors': Array of specific error explanations in ${nativeLanguage} (e.g., "Verb Tense: 'voy' should be 'fui' because 'Ayer' indicates past time").
5. 'vocabularySuggestions': Array of alternative higher-level words or natural idiomatic expressions in ${targetLanguage}.`;

      let responseText = '';
      const invokeEval = (modelName: string) => {
        const aiPromise = ai!.models.generateContent({
          model: modelName,
          contents: `Evaluate this writing sample written in ${targetLanguage}:\n\n"${text.trim()}"`,
          config: {
            systemInstruction,
            responseMimeType: 'application/json',
            ...(modelName === GEMINI_MODEL
              ? { thinkingConfig: { thinkingLevel: ThinkingLevel.LOW } }
              : modelName === 'gemini-3.1-flash-lite' && options.aiClient === undefined
                ? { thinkingConfig: { thinkingLevel: ThinkingLevel.MINIMAL } }
                : {}),
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                correctedText: { type: Type.STRING },
                score: { type: Type.NUMBER },
                feedback: { type: Type.STRING },
                grammaticalErrors: { type: Type.ARRAY, items: { type: Type.STRING } },
                vocabularySuggestions: { type: Type.ARRAY, items: { type: Type.STRING } },
              },
              required: ['correctedText', 'score', 'feedback', 'grammaticalErrors', 'vocabularySuggestions'],
            },
          },
        });
        const timeoutPromise = new Promise<never>((_, reject) =>
          setTimeout(() => reject(new Error('AI_EVALUATE_TIMEOUT')), 25000)
        );
        return Promise.race([aiPromise, timeoutPromise]);
      };

      try {
        let response: any;
        try {
          response = await retryWithBackoff(
            () => invokeEval(GEMINI_MODEL),
            {
              maxRetries: options.aiRetryOptions?.maxRetries ?? 1,
              baseDelayMs: options.aiRetryOptions?.baseDelayMs ?? 400,
              jitterMs: options.aiRetryOptions?.jitterMs ?? 200,
            }
          );
        } catch (primaryErr: any) {
          const classified = classifyGeminiError(primaryErr);
          if (classified.retryable && configuredFallbackModel) {
            response = await invokeEval(configuredFallbackModel);
          } else {
            throw primaryErr;
          }
        }
        responseText = response.text || '';
      } catch (raceErr: any) {
        const classified = classifyGeminiError(raceErr);
        console.warn('[AI Evaluate Writing Notice]: AI model call failed or timed out:', classified.rawMessage);
        const isTimeout = raceErr?.message === 'AI_EVALUATE_TIMEOUT' || classified.category === 'timeout';
        return res.status(isTimeout ? 504 : classified.statusCode).json({
          retryable: classified.retryable,
          error: isTimeout
            ? 'The writing evaluation timed out. This may happen with long paragraphs. Please try again.'
            : classified.userMessage,
        });
      }

      let parsed: any = {};
      try {
        parsed = JSON.parse(responseText.trim() || '{}');
      } catch (parseErr) {
        console.warn('[AI Evaluate Writing Notice]: Failed to parse Gemini response JSON:', responseText);
        return res.status(502).json({ error: 'Received a malformed response from the evaluation service. Please try again.' });
      }

      // Guarantee structural integrity
      if (!parsed.correctedText || typeof parsed.score !== 'number') {
         return res.status(502).json({ error: 'Received an incomplete evaluation from the AI server. Please try again.' });
      }

      const evalData = {
        correctedText: parsed.correctedText,
        score: Math.min(100, Math.max(0, Math.round(parsed.score))),
        feedback: parsed.feedback || `Great practice writing in ${targetLanguage}!`,
        grammaticalErrors: Array.isArray(parsed.grammaticalErrors) ? parsed.grammaticalErrors.filter((e: any) => typeof e === 'string') : [],
        vocabularySuggestions: Array.isArray(parsed.vocabularySuggestions) ? parsed.vocabularySuggestions.filter((v: any) => typeof v === 'string') : [],
      };

      // 2. Persist to Firestore if authenticated
      let persisted = false;
      if (userId) {
        try {
          const db = getDb();
          if (db) {
            await db.collection(`users/${userId}/writingEvaluations`).add({
              ...evalData,
              originalText: text.trim(),
              targetLanguage,
              nativeLanguage,
              level,
              ...(typeof activityType === 'string' && activityType.trim() ? { activityType: activityType.trim().slice(0, 64) } : {}),
              ...(typeof promptTitle === 'string' && promptTitle.trim() ? { promptTitle: promptTitle.trim().slice(0, 160) } : {}),
              ...(typeof durationSeconds === 'number' && Number.isFinite(durationSeconds) ? { durationSeconds: Math.max(1, Math.min(3600, Math.round(durationSeconds))) } : {}),
              trackType: 'general_english',
              userId,
              createdAt: FieldValue.serverTimestamp(),
            });
            persisted = true;
          }
        } catch (dbErr) {
          console.warn('[AI Evaluate Writing]: Notice saving evaluation to Firestore:', dbErr);
        }
      }

      return res.json({
        configured: true,
        persisted,
        data: evalData,
      });
    } catch (err: any) {
      console.error('[AI Evaluate Writing Critical Error]:', err);
      return res.status(500).json({ error: err?.message || 'Failed to evaluate writing sample.' });
    }
  });

  // Separate IELTS & PTE Exam Practice Feedback Endpoint (Explicitly Estimated Practice Only)
  app.post('/api/ai/evaluate-exam-practice', async (req, res) => {
    try {
      const authUser = await requireAuthUser(req, res);
      if (!authUser) return;
      const userId = authUser.uid;

      if (
        !(await enforceRateLimit(
          `ai_exam_eval:${userId}`,
          20,
          60_000,
          res,
          'Too many exam practice evaluation requests. Please wait a moment and try again.'
        ))
      ) {
        return;
      }

      const {
        trackId = 'ielts_academic',
        section = 'writing',
        taskTitle = 'Exam Practice Task',
        taskId = '',
        taskTypeLabel = '',
        promptText = '',
        responseText,
        nativeLanguage = 'English',
        minWords,
        maxWords,
      } = req.body || {};

      if (!['ielts_academic', 'ielts_general', 'pte_academic'].includes(String(trackId))) {
        return res.status(400).json({ error: 'Invalid exam track identifier.' });
      }
      if (!responseText || typeof responseText !== 'string' || !responseText.trim()) {
        return res.status(400).json({ error: 'Written response text is required.' });
      }
      if (responseText.trim().length > 5000) {
        return res.status(400).json({ error: 'Response exceeds maximum length limit of 5000 characters.' });
      }
      if (!ai) {
        return res.status(503).json({
          configured: false,
          retryable: false,
          error: 'Exam practice AI feedback is temporarily unavailable.',
        });
      }

      const cleanResponse = responseText.trim();
      const wordCount = cleanResponse.split(/\s+/).filter(Boolean).length;
      const sentenceCount = cleanResponse.split(/[.!?]+(?:\s|$)/).filter(s => s.trim().length > 0).length;
      const isSwtSingleSentenceTask =
        trackId === 'pte_academic' &&
        (String(taskId).includes('swt') || String(taskTypeLabel).toLowerCase().includes('summarize written text'));
      const wordRuleNote =
        minWords && maxWords
          ? `Expected target range: ${minWords}–${maxWords} words (learner wrote ${wordCount} words across ~${sentenceCount} sentence(s)).`
          : minWords
          ? `Expected minimum: ${minWords} words (learner wrote ${wordCount} words).`
          : `Learner wrote ${wordCount} words.`;
      const formatSpecificHint = isSwtSingleSentenceTask
        ? 'STRICT PTE SWT FORM CHECK: Check whether the learner wrote strictly ONE single grammatical sentence (if multiple sentences exist, explicitly flag this in criterionFeedback and lower score accordingly).'
        : trackId === 'ielts_academic' && section === 'writing' && String(taskTitle).toLowerCase().includes('commuter')
        ? 'IELTS ACADEMIC TASK 1 CHECK: Verify presence of an Overall trend summary and strictly factual comparisons without personal speculation.'
        : trackId === 'ielts_general' && section === 'writing'
        ? 'IELTS GT LETTER/ESSAY CHECK: For letters, verify consistent register/salutation/sign-off and whether every bullet point is addressed clearly.'
        : '';

      const systemInstruction = `You are NixTalk's Exam Practice Feedback Coach for ${trackId} (${section}).
CRITICAL HONESTY RULE: You must NEVER claim this is an official IELTS Band or official PTE Academic score. Frame estimatedPracticeRange strictly as a rough study readiness estimate (e.g. "Early practice", "Developing structure", or "Strong practice alignment — unofficial estimate only") and provide diagnostic criteria feedback in ${nativeLanguage}.
${wordRuleNote}
${formatSpecificHint}
Task Title: "${String(taskTitle).slice(0, 140)}"
Prompt Summary: "${String(promptText).slice(0, 500)}"

Return strictly valid JSON:
- scorePercent: integer 0–100 reflecting practice task alignment, cohesion, grammar, and lexical precision
- estimatedPracticeRange: short honest non-official label (never claim official test certification)
- criterionFeedback: array of { criterion, note } covering task response/form, coherence, vocabulary, grammar
- strengths: array of 2–4 concise strengths in ${nativeLanguage}
- improvements: array of 2–4 actionable revision suggestions in ${nativeLanguage}
- correctedExcerpt: improved/edited excerpt of the learner's writing in English`;

      const invokeExamEval = (modelName: string) => {
        const aiPromise = ai!.models.generateContent({
          model: modelName,
          contents: `Evaluate this ${trackId} practice response:\n\n"${cleanResponse}"`,
          config: {
            systemInstruction,
            responseMimeType: 'application/json',
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                scorePercent: { type: Type.NUMBER },
                estimatedPracticeRange: { type: Type.STRING },
                criterionFeedback: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      criterion: { type: Type.STRING },
                      note: { type: Type.STRING },
                    },
                    required: ['criterion', 'note'],
                  },
                },
                strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
                improvements: { type: Type.ARRAY, items: { type: Type.STRING } },
                correctedExcerpt: { type: Type.STRING },
              },
              required: [
                'scorePercent',
                'estimatedPracticeRange',
                'criterionFeedback',
                'strengths',
                'improvements',
                'correctedExcerpt',
              ],
            },
          },
        });
        const timeoutPromise = new Promise<never>((_, reject) =>
          setTimeout(() => reject(new Error('AI_EVALUATE_TIMEOUT')), 25000)
        );
        return Promise.race([aiPromise, timeoutPromise]);
      };

      const examEvalPrimary =
        shouldPreferFallbackModelFirst() && configuredFallbackModel
          ? configuredFallbackModel
          : GEMINI_MODEL;
      const examEvalSecondary =
        examEvalPrimary === GEMINI_MODEL
          ? configuredFallbackModel && configuredFallbackModel !== GEMINI_MODEL
            ? configuredFallbackModel
            : null
          : GEMINI_MODEL;

      let response: any;
      try {
        response = await retryWithBackoff(() => invokeExamEval(examEvalPrimary), {
          maxRetries: options.aiRetryOptions?.maxRetries ?? 1,
          baseDelayMs: options.aiRetryOptions?.baseDelayMs ?? 400,
          jitterMs: options.aiRetryOptions?.jitterMs ?? 200,
        });
      } catch (primaryErr: any) {
        const classified = classifyGeminiError(primaryErr);
        if (examEvalPrimary === GEMINI_MODEL && classified.statusCode === 503) {
          markPrimaryModelOverloaded();
        }
        if (classified.retryable && examEvalSecondary && examEvalSecondary !== examEvalPrimary) {
          response = await invokeExamEval(examEvalSecondary);
        } else {
          throw primaryErr;
        }
      }

      const parsed = JSON.parse((response.text || '{}').trim());
      const scorePercent = Math.min(100, Math.max(0, Math.round(Number(parsed.scorePercent || 0))));
      const disclaimer =
        'Estimated AI practice feedback only — NOT an official IELTS Band or PTE Academic score.';

      const resultPayload = {
        scorePercent,
        estimatedPracticeRange: `${String(parsed.estimatedPracticeRange || 'Practice feedback estimate').replace(/official/gi, 'practice')} (Unofficial estimate)`,
        criterionFeedback: Array.isArray(parsed.criterionFeedback) ? parsed.criterionFeedback.slice(0, 6) : [],
        strengths: Array.isArray(parsed.strengths) ? parsed.strengths.filter((s: any) => typeof s === 'string').slice(0, 5) : [],
        improvements: Array.isArray(parsed.improvements) ? parsed.improvements.filter((s: any) => typeof s === 'string').slice(0, 5) : [],
        correctedExcerpt: String(parsed.correctedExcerpt || cleanResponse),
        isEstimatedPracticeFeedback: true as const,
        disclaimer,
      };

      let persisted = false;
      try {
        const db = getDb();
        if (db) {
          await db.collection(`users/${userId}/writingEvaluations`).add({
            originalText: cleanResponse,
            correctedText: resultPayload.correctedExcerpt,
            score: scorePercent,
            feedback: `${resultPayload.estimatedPracticeRange}. ${resultPayload.improvements[0] || ''}`.trim(),
            grammaticalErrors: resultPayload.improvements,
            vocabularySuggestions: [],
            targetLanguage: 'English',
            nativeLanguage,
            level: String(trackId),
            activityType: `exam_${section}`,
            promptTitle: String(taskTitle).slice(0, 160),
            trackType: 'exam_prep',
            examTrackId: String(trackId),
            isEstimatedExamPractice: true,
            userId,
            createdAt: FieldValue.serverTimestamp(),
          });
          persisted = true;
        }
      } catch (dbErr) {
        console.warn('[AI Exam Practice]: Notice persisting evaluation:', dbErr);
      }

      return res.json({
        configured: true,
        persisted,
        data: resultPayload,
      });
    } catch (err: any) {
      const classified = classifyGeminiError(err);
      return res.status(err?.message === 'AI_EVALUATE_TIMEOUT' ? 504 : classified.statusCode).json({
        retryable: classified.retryable,
        error: classified.userMessage,
      });
    }
  });

  // AI Pronunciation Assessment
  app.post('/api/ai/evaluate-pronunciation', upload.single('audio'), async (req, res) => {
    try {
      const authUser = await requireAuthUser(req, res);
      if (!authUser) return;
      const userId = authUser.uid;

      if (
        !(await enforceRateLimit(
          `ai_pronunciation:${userId}`,
          20,
          60_000,
          res,
          'Too many pronunciation evaluation requests. Please try again shortly.'
        ))
      ) {
        return;
      }

      const expectedText = typeof req.body?.expectedText === 'string' ? req.body.expectedText.trim() : '';
      if (!req.file || !expectedText || !req.file.buffer || req.file.buffer.length === 0) {
        return res.status(400).json({ error: 'Non-empty audio recording and expected text are required.' });
      }

      const mimeType = String(req.file.mimetype || '').toLowerCase();
      if (!mimeType.startsWith('audio/') && !mimeType.startsWith('video/webm')) {
        return res.status(400).json({ error: 'Unsupported audio format. Please record using audio/webm, audio/mp4, audio/ogg, or audio/wav.' });
      }

      if (!ai) {
        return res.status(503).json({
          configured: false,
          retryable: false,
          error: 'Pronunciation analysis service is currently unavailable.',
        });
      }

      const cleanAudioMimeType =
        String(req.file.mimetype || 'audio/webm')
          .split(';')[0]
          .trim() || 'audio/webm';

      const audioPart = {
        inlineData: {
          mimeType: cleanAudioMimeType,
          data: req.file.buffer.toString('base64'),
        },
      };

      // 1. Transcribe with bounded retry on transient upstream issues
      const transcription = await retryWithBackoff(
        () =>
          ai!.models.generateContent({
            model: 'gemini-3.5-transcribe',
            contents: { parts: [audioPart] },
          }),
        {
          maxRetries: options.aiRetryOptions?.maxRetries ?? 1,
          baseDelayMs: options.aiRetryOptions?.baseDelayMs ?? 300,
          jitterMs: options.aiRetryOptions?.jitterMs ?? 150,
        }
      );

      const transcript = transcription.text?.trim() || '';
      if (!transcript) {
        return res.json({
          configured: true,
          data: {
            transcript: '',
            expectedText,
            pronunciationScore: 0,
            clarityScore: 0,
            fluencyScore: 0,
            accuracyScore: 0,
            identifiedIssues: ['No clear speech was detected in the recording.'],
            improvementSuggestions: ['Speak clearly closer to the microphone and record again.'],
            localizedExplanation: 'No clear speech was detected in the recording. Please try recording again.',
            confidence: 0,
            needsRetry: true,
          },
        });
      }

      // 2. Assess against expected phrase with bounded retry & fallback model
      const systemInstruction = `You are NixTalk Pronunciation Coach.
      Analyze the transcript against the expected phrase: "${expectedText}".
      Return strict JSON: { transcript, expectedText, pronunciationScore, clarityScore, fluencyScore, accuracyScore, identifiedIssues, improvementSuggestions, localizedExplanation, confidence, needsRetry }.
      Return localized explanation in ${req.body.nativeLanguage || 'English'}.`;

      const invokeAssess = (modelName: string) =>
        ai!.models.generateContent({
          model: modelName,
          contents: `Transcript: ${transcript}\nExpected: ${expectedText}`,
          config: {
            systemInstruction,
            responseMimeType: 'application/json',
          },
        });

      const assessPrimary =
        shouldPreferFallbackModelFirst() && configuredFallbackModel
          ? configuredFallbackModel
          : GEMINI_MODEL;
      const assessSecondary =
        assessPrimary === GEMINI_MODEL
          ? configuredFallbackModel && configuredFallbackModel !== GEMINI_MODEL
            ? configuredFallbackModel
            : null
          : GEMINI_MODEL;

      let analysis: any;
      try {
        analysis = await retryWithBackoff(() => invokeAssess(assessPrimary), {
          maxRetries: options.aiRetryOptions?.maxRetries ?? 1,
          baseDelayMs: options.aiRetryOptions?.baseDelayMs ?? 300,
          jitterMs: options.aiRetryOptions?.jitterMs ?? 150,
        });
      } catch (primaryErr: any) {
        const classified = classifyGeminiError(primaryErr);
        if (assessPrimary === GEMINI_MODEL && classified.statusCode === 503) {
          markPrimaryModelOverloaded();
        }
        if (classified.retryable && assessSecondary && assessSecondary !== assessPrimary) {
          analysis = await invokeAssess(assessSecondary);
        } else {
          throw primaryErr;
        }
      }

      const rawText = String(analysis.text || '{}')
        .replace(/^```(?:json)?\s*/i, '')
        .replace(/\s*```$/i, '')
        .trim();
      const parsed = JSON.parse(rawText || '{}');
      if (!parsed.transcript) parsed.transcript = transcript;
      if (!parsed.expectedText) parsed.expectedText = expectedText;

      // Save result securely (non-fatal if Starter Tier IAM unavailable)
      try {
        const db = getDb();
        if (db) {
          await db.collection(`users/${userId}/pronunciationAssessments`).add({
            ...parsed,
            userId,
            timestamp: FieldValue.serverTimestamp(),
          });
        }
      } catch (dbErr) {
        console.warn('[Pronunciation]: Firestore save notice:', dbErr);
      }

      return res.json({ configured: true, data: parsed });
    } catch (err: any) {
      console.error('[Pronunciation Error]:', err);
      const classified = classifyGeminiError(err);
      return res.status(classified.statusCode).json({
        retryable: classified.retryable,
        error: classified.userMessage || 'Failed to evaluate pronunciation.',
      });
    }
  });

  // Generate or Modify Grounded Personal Daily Learning Plan
  app.post('/api/ai/generate-daily-plan', async (req, res) => {
    try {
      const authUser = await requireAuthUser(req, res);
      if (!authUser) return;
      if (rejectCrossUserCompanionAccess(req, res, authUser.uid)) return;
      const userId = authUser.uid;

      if (
        !(await enforceRateLimit(
          `ai_plan:${userId}`,
          15,
          60_000,
          res,
          'Too many daily plan generation requests. Please try again shortly.'
        ))
      ) {
        return;
      }

      if (!ai) {
        return res.status(503).json({
          configured: false,
          retryable: false,
          error: 'AI service unavailable',
        });
      }

      const {
        targetLanguage = 'English',
        level = 'Beginner (A1-A2)',
        nativeLanguage = 'English',
        personalContext = null,
        modificationInstruction = '',
        previousPlan = null,
        planId: requestedPlanId = '',
        weakAreas = [],
        dueVocabCount = 0,
      } = req.body || {};

      const groundedText = formatPersonalLearningContextForPrompt(personalContext);
      const modificationLine =
        typeof modificationInstruction === 'string' && modificationInstruction.trim()
          ? `\nLEARNER PLAN ADJUSTMENT REQUEST: "${modificationInstruction.trim().slice(0, 300)}"`
          : '';
      const previousPlanLine = previousPlan
        ? `\nEXISTING PLAN TO ADJUST: ${JSON.stringify(previousPlan).slice(0, 1500)}`
        : '';

      const systemInstruction = `You are NixTalk's Personal AI English Teacher creating a realistic daily study plan.
Target Language: ${targetLanguage}
Learner Chosen Level (NEVER change): ${level}
Explanation Language: ${nativeLanguage || 'English'}
${groundedText ? `\nGENUINE NIXTALK PROGRESS RECORD:\n${groundedText}` : `\nAdditional hints: weakAreas=${JSON.stringify(weakAreas)}, dueVocabCount=${dueVocabCount}`}${modificationLine}${previousPlanLine}

Rules:
- Never fabricate past scores, fake IELTS/PTE bands, or completed lessons not present in the data.
- Explain clearly WHY each activity was selected in 'reason'.
- Use real matched topicId values from the progress record when type is 'grammar', and real dayNumber (1-30) when type is 'lesson'.
- Return JSON structure:
  {
    "dailyGoal": string,
    "summaryReason": string,
    "activities": [
      {
        "type": "grammar" | "lesson" | "vocab" | "writing" | "speaking" | "drills",
        "title": string,
        "description": string,
        "reason": string,
        "estimatedMinutes": number,
        "topicId": string (optional, only real NixTalk topicId),
        "dayNumber": number (optional, 1-30),
        "writingPrompt": string (optional)
      }
    ]
  }`;

      const retryConfig = {
        maxRetries: options.aiRetryOptions?.maxRetries ?? 1,
        baseDelayMs: options.aiRetryOptions?.baseDelayMs ?? 450,
        maxDelayMs: options.aiRetryOptions?.maxDelayMs ?? 3000,
        jitterMs: options.aiRetryOptions?.jitterMs ?? 200,
      };

      const response = await retryWithBackoff(
        async (_attempt) => {
          const activeModel = _attempt > 0 && configuredFallbackModel ? configuredFallbackModel : GEMINI_MODEL;
          return ai.models.generateContent({
            model: activeModel,
            contents: modificationLine
              ? `Adjust the learner's NixTalk daily study plan according to their request.`
              : `Generate a grounded daily NixTalk study plan for today.`,
            config: { systemInstruction, responseMimeType: 'application/json' },
          });
        },
        retryConfig
      );

      let rawParsed: any = {};
      try {
        rawParsed = JSON.parse(response.text || '{}');
      } catch {
        rawParsed = {};
      }

      const sanitizedPlan = sanitizeGeneratedDailyPlan(
        rawParsed,
        personalContext,
        targetLanguage,
        level
      );

      let planId =
        typeof requestedPlanId === 'string' && requestedPlanId.trim()
          ? requestedPlanId.trim()
          : `plan_${Date.now()}`;
      const todayStr = new Date().toISOString().split('T')[0];

      const stripUndefinedDeep = (value: any): any => {
        if (Array.isArray(value)) {
          return value.map(stripUndefinedDeep).filter(v => v !== undefined);
        }
        if (
          value &&
          typeof value === 'object' &&
          Object.getPrototypeOf(value) === Object.prototype
        ) {
          const cleaned: Record<string, any> = {};
          for (const [key, val] of Object.entries(value)) {
            if (val !== undefined) {
              cleaned[key] = stripUndefinedDeep(val);
            }
          }
          return cleaned;
        }
        return value;
      };

      const firestorePlanData = stripUndefinedDeep(sanitizedPlan);
      delete firestorePlanData.id;

      let persisted = false;
      try {
        const db = canTryAdminFirestore(true);
        if (db) {
          if (typeof requestedPlanId === 'string' && requestedPlanId.trim()) {
            const safeRequestedId = requestedPlanId.trim();
            await db.doc(`users/${userId}/dailyPlans/${safeRequestedId}`).set(
              {
                ...firestorePlanData,
                id: safeRequestedId,
                userId,
                date: todayStr,
                updatedAt: FieldValue.serverTimestamp(),
                isCompleted: false,
              },
              { merge: true }
            );
            planId = safeRequestedId;
          } else {
            const docRef = await db.collection(`users/${userId}/dailyPlans`).add({
              ...firestorePlanData,
              userId,
              date: todayStr,
              createdAt: FieldValue.serverTimestamp(),
              isCompleted: false,
            });
            planId = docRef.id;
          }
          persisted = true;
        }
      } catch (dbErr: any) {
        if (options.firestore === undefined && isAdminPermissionDenied(dbErr)) {
          adminFirestoreDenied = true;
        } else {
          console.warn('[Daily Plan]: Firestore save notice:', dbErr);
        }
      }

      return res.json({ configured: true, persisted, data: { ...sanitizedPlan, id: planId } });
    } catch (err: any) {
      const classified = classifyGeminiError(err);
      console.error('[Daily Plan Error]:', classified.rawMessage);
      return res.status(classified.statusCode || 500).json({
        error: classified.userMessage,
        retryable: classified.retryable,
      });
    }
  });

  // AI-Generated Session Summary
  app.post('/api/ai/summarize-session', async (req, res) => {
    try {
      const authUser = await requireAuthUser(req, res);
      if (!authUser) return;
      const userId = authUser.uid;

      if (
        !(await enforceRateLimit(
          `ai_summary:${userId}`,
          20,
          60_000,
          res,
          'Too many session summary requests. Please try again shortly.'
        ))
      ) {
        return;
      }

      if (!ai) return res.status(503).json({ error: 'AI service unavailable', retryable: true });

      const systemInstruction = `Summarize the learning session: ${JSON.stringify(req.body.sessionData)}.
      Return JSON: { lessonsCompleted, vocabularyLearned, grammarPracticed, assessmentResults, strengths, areasForImprovement, recommendedNextActivity }.`;

      const retryConfig = {
        maxRetries: options.aiRetryOptions?.maxRetries ?? 1,
        baseDelayMs: options.aiRetryOptions?.baseDelayMs ?? 450,
        maxDelayMs: options.aiRetryOptions?.maxDelayMs ?? 3000,
        jitterMs: options.aiRetryOptions?.jitterMs ?? 200,
      };

      const response = await retryWithBackoff(
        async (_attempt) => {
          const activeModel = _attempt > 0 && configuredFallbackModel ? configuredFallbackModel : GEMINI_MODEL;
          return ai.models.generateContent({
            model: activeModel,
            contents: 'Generate session summary.',
            config: { systemInstruction, responseMimeType: 'application/json' },
          });
        },
        retryConfig
      );

      const summary = JSON.parse(response.text || '{}');
      
      try {
        const db = getDb();
        if (db) {
          await db.collection(`users/${userId}/sessions`).add({
            ...summary,
            userId,
            timestamp: FieldValue.serverTimestamp(),
          });
        }
      } catch (dbErr) {
        console.warn('[Summary]: Firestore save notice:', dbErr);
      }

      return res.json({ configured: true, data: summary });
    } catch (err: any) {
      const classified = classifyGeminiError(err);
      console.error('[Summary Error]:', classified.rawMessage);
      return res.status(classified.statusCode || 500).json({
        error: classified.userMessage,
        retryable: classified.retryable,
      });
    }
  });

  // ----------------------------------------------------
  // 3. Secure Email OTP Verification Routes & Delivery
  //
  // ARCHITECTURE NOTE (Phase 5C — Persistence & Multi-Instance Reliability):
  // `otpStore`, `otpCooldownStore`, `otpLockoutStore`, and `rateLimitBuckets` are
  // process-local in-memory Maps. They work reliably on single-instance servers
  // while the process stays warm, but OTP challenges, cooldowns, lockouts, and
  // rate-limit counters reset on server restarts and are NOT shared across
  // horizontally scaled instances or serverless workers.
  // Production recommendation: migrate these stores to Redis (with TTL + atomic
  // INCR) or Firestore atomic transactions before multi-instance deployment.
  // ----------------------------------------------------
  interface OtpRecord {
    hash: string;
    expiresAt: number;
    attempts: number;
    email: string;
    sentAt: number;
  }
  const OTP_TTL_MS = 10 * 60 * 1000; // 10 minutes
  const OTP_RESEND_COOLDOWN_MS = 60 * 1000; // 60s between sends per email
  const OTP_RATE_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
  const OTP_MAX_SEND_PER_IP = 10;
  const OTP_MAX_SEND_PER_EMAIL = 5;
  const OTP_MAX_VERIFY_PER_IP = 20;
  const OTP_MAX_ATTEMPTS = 5;
  const OTP_LOCKOUT_MS = 15 * 60 * 1000;
  const STRICT_EMAIL_REGEX = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+$/;

  const otpStore = new Map<string, OtpRecord>();
  const otpCooldownStore = new Map<string, number>();
  const otpLockoutStore = new Map<string, number>();

  function getClientIp(req: express.Request): string {
    const xff = req.headers['x-forwarded-for'];
    const rawFirst = Array.isArray(xff)
      ? xff[0]
      : typeof xff === 'string'
      ? xff.split(',')[0]
      : '';
    return (rawFirst || req.ip || req.socket?.remoteAddress || 'unknown').trim().slice(0, 128);
  }

  function purgeExpiredOtpState(now: number) {
    for (const [key, rec] of otpStore.entries()) {
      if (now > rec.expiresAt) {
        otpStore.delete(key);
      }
    }
    for (const [key, unlockAt] of otpLockoutStore.entries()) {
      if (now > unlockAt) {
        otpLockoutStore.delete(key);
      }
    }
    for (const [key, sentAt] of otpCooldownStore.entries()) {
      if (now - sentAt > OTP_RESEND_COOLDOWN_MS) {
        otpCooldownStore.delete(key);
      }
    }
  }

  app.get('/api/auth/status', (_req, res) => {
    const resendConfigured = Boolean(process.env.RESEND_API_KEY);
    const sendgridConfigured = Boolean(process.env.SENDGRID_API_KEY);
    res.json({
      configured: resendConfigured || sendgridConfigured,
      provider: resendConfigured ? 'Resend' : sendgridConfigured ? 'SendGrid' : 'None',
      sender: process.env.EMAIL_FROM || 'NixTalk Verification <onboarding@resend.dev>',
    });
  });

  async function sendEmailVerification(toEmail: string, otpCode: string): Promise<{ success: boolean; error?: string }> {
    if (options.sendVerificationEmail) {
      return options.sendVerificationEmail(toEmail, otpCode);
    }

    const resendApiKey = process.env.RESEND_API_KEY;
    const sendgridApiKey = process.env.SENDGRID_API_KEY;
    const fromEmail = process.env.EMAIL_FROM || 'NixTalk Verification <onboarding@resend.dev>';

    // 1. Deliver via Resend API if configured
    if (resendApiKey) {
      try {
        const res = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${resendApiKey.trim()}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            from: fromEmail,
            to: [toEmail],
            subject: `${otpCode} is your NixTalk verification code`,
            html: `
              <div style="font-family: Arial, sans-serif; max-width: 480px; margin: 0 auto; padding: 24px; border: 1px solid #e2e8f0; border-radius: 16px; background-color: #ffffff;">
                <h2 style="color: #7958F5; margin-top: 0;">NixTalk Verification</h2>
                <p style="color: #334155; font-size: 14px;">Welcome to NixTalk! Enter the following 6-digit code to verify your email address and complete your registration:</p>
                <div style="font-size: 32px; font-weight: bold; letter-spacing: 6px; color: #100D2B; background-color: #f7f6ff; padding: 16px; text-align: center; border-radius: 12px; margin: 24px 0; border: 1px solid #7958F5;">
                  ${otpCode}
                </div>
                <p style="font-size: 12px; color: #64748b; margin-bottom: 0;">This code expires in 10 minutes. If you did not request this email, please ignore it.</p>
              </div>
            `,
          }),
        });

        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          const errMsg = data.message || data.error || `HTTP ${res.status} from Resend API`;
          console.error('[Resend Delivery Failure]:', errMsg);
          throw new Error(errMsg);
        }

        console.log(`[Resend Delivery Success]: Dispatched verification email (ID: ${data.id || 'ok'})`);
        return { success: true };
      } catch (err: any) {
        console.error('[Resend Email Error]:', err?.message);
        return { success: false, error: `Resend Email Delivery Error: ${err?.message || 'Failed to send'}` };
      }
    }

    // 2. Deliver via SendGrid API if configured
    if (sendgridApiKey) {
      try {
        const res = await fetch('https://api.sendgrid.com/v3/mail/send', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${sendgridApiKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            personalizations: [{ to: [{ email: toEmail }] }],
            from: { email: process.env.EMAIL_FROM || 'verify@nixtalk.app', name: 'NixTalk Security' },
            subject: `${otpCode} is your NixTalk verification code`,
            content: [
              {
                type: 'text/html',
                value: `<p>Your NixTalk verification code is <strong>${otpCode}</strong>. Expires in 10 minutes.</p>`,
              },
            ],
          }),
        });

        if (!res.ok) {
          const text = await res.text();
          throw new Error(`SendGrid API failed with status ${res.status}: ${text}`);
        }
        return { success: true };
      } catch (err: any) {
        console.error('[SendGrid Email Error]:', err?.message);
        return { success: false, error: `SendGrid error: ${err?.message}` };
      }
    }

    // 3. Email provider unconfigured
    return {
      success: false,
      error: 'Email verification service is currently unconfigured. The server requires RESEND_API_KEY or SENDGRID_API_KEY environment variable. Please use Google Sign-In or contact support.',
    };
  }

  app.post('/api/auth/send-otp', async (req, res) => {
    try {
      const now = getNow();
      purgeExpiredOtpState(now);
      const clientIp = getClientIp(req);

      if (
        !(await enforceRateLimit(
          `otp_send_ip:${clientIp}`,
          OTP_MAX_SEND_PER_IP,
          OTP_RATE_WINDOW_MS,
          res,
          'Too many verification requests from this network. Please wait before trying again.'
        ))
      ) {
        return;
      }

      const { email } = req.body || {};
      if (
        !email ||
        typeof email !== 'string' ||
        /[\r\n]/.test(email) ||
        email.trim().length > 254 ||
        !STRICT_EMAIL_REGEX.test(email.trim())
      ) {
        return res.status(400).json({ error: 'Valid email address is required.' });
      }

      const cleanEmail = email.trim().toLowerCase();

      const lockUntil = otpLockoutStore.get(cleanEmail);
      if (lockUntil && now < lockUntil) {
        const retryAfterSec = Math.max(1, Math.ceil((lockUntil - now) / 1000));
        res.setHeader('Retry-After', String(retryAfterSec));
        return res.status(429).json({
          error: 'Too many failed verification attempts. Please try again later.',
        });
      }

      const lastSentAt = otpCooldownStore.get(cleanEmail);
      if (lastSentAt && now - lastSentAt < OTP_RESEND_COOLDOWN_MS) {
        const retryAfterSec = Math.max(1, Math.ceil((OTP_RESEND_COOLDOWN_MS - (now - lastSentAt)) / 1000));
        res.setHeader('Retry-After', String(retryAfterSec));
        return res.status(429).json({
          error: `Please wait ${retryAfterSec} seconds before requesting another verification code.`,
        });
      }

      if (
        !(await enforceRateLimit(
          `otp_send_email:${cleanEmail}`,
          OTP_MAX_SEND_PER_EMAIL,
          OTP_RATE_WINDOW_MS,
          res,
          'Too many verification codes requested for this email address. Please try again later.'
        ))
      ) {
        return;
      }

      // Generate cryptographically secure 6-digit OTP
      const otpCode = crypto.randomInt(100000, 1000000).toString();
      const hash = crypto.createHash('sha256').update(otpCode).digest('hex');
      const expiresAt = now + OTP_TTL_MS;

      // Attempt actual email delivery via provider
      const emailResult = await sendEmailVerification(cleanEmail, otpCode);
      if (!emailResult.success) {
        return res.status(503).json({
          error: emailResult.error || 'Email verification is currently unavailable. Please try again later or use Google Sign-In.',
        });
      }

      // Store hashed OTP record and cooldown only after email delivery is confirmed
      otpCooldownStore.set(cleanEmail, now);
      otpStore.set(cleanEmail, {
        hash,
        expiresAt,
        attempts: 0,
        email: cleanEmail,
        sentAt: now,
      });

      console.log('[NixTalk Security OTP]: Verification code dispatched.');

      return res.json({
        success: true,
        message: 'Verification code processed. Check your inbox for your code.',
      });
    } catch (err: any) {
      console.error('[Send OTP Error]:', err);
      return res.status(500).json({ error: 'Failed to send verification code.' });
    }
  });

  app.post('/api/auth/verify-otp', async (req, res) => {
    try {
      const now = getNow();
      purgeExpiredOtpState(now);
      const clientIp = getClientIp(req);

      if (
        !(await enforceRateLimit(
          `otp_verify_ip:${clientIp}`,
          OTP_MAX_VERIFY_PER_IP,
          OTP_RATE_WINDOW_MS,
          res,
          'Too many verification attempts. Please wait before trying again.'
        ))
      ) {
        return;
      }

      const { email, code } = req.body || {};
      if (
        !email ||
        !code ||
        typeof email !== 'string' ||
        typeof code !== 'string' ||
        !STRICT_EMAIL_REGEX.test(email.trim())
      ) {
        return res.status(400).json({ error: 'Valid email and verification code are required.' });
      }

      const cleanEmail = email.trim().toLowerCase();

      const lockUntil = otpLockoutStore.get(cleanEmail);
      if (lockUntil && now < lockUntil) {
        const retryAfterSec = Math.max(1, Math.ceil((lockUntil - now) / 1000));
        res.setHeader('Retry-After', String(retryAfterSec));
        return res.status(429).json({ error: 'Too many incorrect attempts. Please request a new code later.' });
      }

      const record = otpStore.get(cleanEmail);
      if (!record) {
        return res.status(400).json({ error: 'Invalid or expired verification code.' });
      }

      if (now > record.expiresAt) {
        otpStore.delete(cleanEmail);
        return res.status(400).json({ error: 'Verification code has expired. Please request a new code.' });
      }

      if (record.attempts >= OTP_MAX_ATTEMPTS) {
        otpStore.delete(cleanEmail);
        otpLockoutStore.set(cleanEmail, now + OTP_LOCKOUT_MS);
        return res.status(429).json({ error: 'Too many incorrect attempts. Please request a new code later.' });
      }

      const inputHash = crypto.createHash('sha256').update(code.trim()).digest('hex');
      const inputBuf = Buffer.from(inputHash, 'utf8');
      const expectedBuf = Buffer.from(record.hash, 'utf8');
      const matches =
        inputBuf.length === expectedBuf.length && crypto.timingSafeEqual(inputBuf, expectedBuf);

      if (!matches) {
        record.attempts += 1;
        if (record.attempts >= OTP_MAX_ATTEMPTS) {
          otpStore.delete(cleanEmail);
          otpLockoutStore.set(cleanEmail, now + OTP_LOCKOUT_MS);
          return res.status(429).json({ error: 'Too many incorrect attempts. Please request a new code later.' });
        }
        return res.status(400).json({ error: 'Invalid or expired verification code.' });
      }

      // Success: consume/delete OTP record & any lockout
      otpStore.delete(cleanEmail);
      otpLockoutStore.delete(cleanEmail);

      return res.json({
        success: true,
        message: 'Email successfully verified.',
      });
    } catch (err: any) {
      console.error('[Verify OTP Error]:', err);
      return res.status(500).json({ error: 'Failed to verify code.' });
    }
  });

  // ----------------------------------------------------
  // 4. Server-Side Storage & Photo Upload Gateway
  // ----------------------------------------------------
  const uploadsDir = path.resolve(process.cwd(), 'public/uploads/profile-photos');
  try {
    fs.mkdirSync(uploadsDir, { recursive: true });
  } catch (dirErr) {
    console.error('Failed to ensure uploads directory exists:', dirErr);
  }

  app.post('/api/upload/profile-photo', async (req, res) => {
    try {
      const authUser = await requireAuthUser(req, res);
      if (!authUser) return;
      const uid = authUser.uid;

      const { imageBase64, mimeType = 'image/jpeg' } = req.body || {};
      if (!imageBase64 || typeof imageBase64 !== 'string') {
        return res.status(400).json({ error: 'Image data payload is required.' });
      }

      const lowerMime = String(mimeType).toLowerCase().trim().split(';')[0];
      if (!['image/jpeg', 'image/jpg', 'image/png', 'image/webp'].includes(lowerMime)) {
        return res.status(400).json({ error: 'Unsupported profile photo MIME type. Allowed: JPG, PNG, WebP.' });
      }

      // Strip potential data URL prefix
      const base64Data = imageBase64.replace(/^data:image\/\w+;base64,/, '');
      const buffer = Buffer.from(base64Data, 'base64');

      if (buffer.length <= 0 || buffer.length > 5 * 1024 * 1024) {
        return res.status(400).json({ error: 'File size must be between 1 byte and 5 MB.' });
      }

      const extension = lowerMime.includes('png') ? 'png' : lowerMime.includes('webp') ? 'webp' : 'jpg';
      const imageValidation = isAllowedAttachmentFile(lowerMime, `avatar.${extension}`, buffer.length, buffer);
      if (!imageValidation.valid) {
        return res.status(400).json({ error: imageValidation.error || 'Invalid profile image payload.' });
      }

      const fileName = `profile-${uid}-${Date.now()}_${crypto.randomBytes(4).toString('hex')}.${extension}`;
      const filePath = `profile-photos/${uid}/${fileName}`;

      try {
        const bucket = options.getStorageBucket
          ? options.getStorageBucket()
          : getStorage(adminApp).bucket();
        if (!bucket?.name && !options.getStorageBucket) {
          throw new Error('Firebase Storage bucket is not configured.');
        }
        const file = bucket.file(filePath);
        const downloadToken = crypto.randomUUID();

        await file.save(buffer, {
          metadata: {
            contentType: lowerMime,
            metadata: {
              firebaseStorageDownloadTokens: downloadToken,
            },
          },
        });

        let url = '';
        try {
          const [signedUrl] = await file.getSignedUrl({
            action: 'read',
            expires: '03-09-2491',
          });
          url = signedUrl;
        } catch {
          const bucketName = bucket.name || firebaseConfig.storageBucket;
          url = `https://firebasestorage.googleapis.com/v0/b/${bucketName}/o/${encodeURIComponent(filePath)}?alt=media&token=${downloadToken}`;
        }

        console.log(`[Storage Server]: Saved profile photo for user ${uid} to Firebase Storage bucket ${bucket.name || firebaseConfig.storageBucket}.`);

        return res.json({
          success: true,
          downloadUrl: url,
          provider: 'firebase-storage',
        });
      } catch (storageErr: any) {
        console.error('[Storage Server Error]: Firebase Storage profile photo upload failed:', storageErr?.message || storageErr);
        if (!allowDevLocalStorageFallback) {
          return res.status(503).json({
            error: 'Firebase Storage profile photo upload failed. Storage service is unavailable.',
            provider: 'firebase-storage',
          });
        }

        const userPhotoDir = path.join(uploadsDir, uid.replace(/[^a-zA-Z0-9_-]/g, '_'));
        fs.mkdirSync(userPhotoDir, { recursive: true });
        fs.writeFileSync(path.join(userPhotoDir, fileName), buffer);
        const safeUidDir = uid.replace(/[^a-zA-Z0-9_-]/g, '_');
        return res.json({
          success: true,
          downloadUrl: `/uploads/profile-photos/${safeUidDir}/${fileName}`,
          provider: 'app-server-disk',
        });
      }
    } catch (err: any) {
      console.error('[Server Upload Error]:', err);
      return res.status(500).json({ error: err?.message || 'Failed to save photo on server.' });
    }
  });

  app.get('/api/profile-photo/:uid', async (req, res) => {
    try {
      const uid = String(req.params.uid || '').trim();
      if (!/^[a-zA-Z0-9_-]{1,128}$/.test(uid)) {
        return res.status(400).json({ error: 'Invalid user ID format.' });
      }

      let photoDoc: Record<string, any> | null = null;
      const db = getDb();
      if (db) {
        try {
          const snap = await db.doc(`profilePhotos/${uid}`).get();
          if (snap.exists) {
            photoDoc = snap.data() || null;
          }
        } catch {
          // Fall through to Firestore REST API when Admin SDK IAM is unavailable
        }
      }

      if (!photoDoc && options.firestore === undefined) {
        const projectId = firebaseConfig.projectId;
        const encodedDbId = encodeURIComponent(firebaseConfig.firestoreDatabaseId);
        const encodedUid = encodeURIComponent(uid);
        const restUrl = `https://firestore.googleapis.com/v1/projects/${projectId}/databases/${encodedDbId}/documents/profilePhotos/${encodedUid}?key=${encodeURIComponent(firebaseConfig.apiKey)}`;
        const restRes = await fetch(restUrl, {
          headers: { Accept: 'application/json' },
        });
        if (restRes.status === 200) {
          const json: any = await restRes.json();
          photoDoc = parseFirestoreRestFields(json.fields);
        } else if (restRes.status !== 404) {
          return res.status(503).json({ error: 'Profile photo service temporarily unavailable.' });
        }
      }

      if (!photoDoc || typeof photoDoc.dataBase64 !== 'string' || !photoDoc.dataBase64.trim()) {
        return res.status(404).json({ error: 'Profile photo not found.' });
      }

      const lowerMime = String(photoDoc.mimeType || '').toLowerCase().trim().split(';')[0];
      if (!['image/jpeg', 'image/jpg', 'image/png', 'image/webp'].includes(lowerMime)) {
        return res.status(400).json({ error: 'Unsupported profile photo media type.' });
      }

      const cleanBase64 = photoDoc.dataBase64.replace(/^data:image\/\w+;base64,/, '').trim();
      const buffer = Buffer.from(cleanBase64, 'base64');
      if (buffer.length <= 0 || buffer.length > 1024 * 1024) {
        return res.status(400).json({ error: 'Invalid profile photo payload size.' });
      }

      const headText = buffer.subarray(0, Math.min(256, buffer.length)).toString('utf8').trimStart().toLowerCase();
      if (headText.includes('<svg')) {
        return res.status(400).json({ error: 'SVG profile photos are not permitted.' });
      }

      const extension = lowerMime.includes('png') ? 'png' : lowerMime.includes('webp') ? 'webp' : 'jpg';
      const imageValidation = isAllowedAttachmentFile(lowerMime, `avatar.${extension}`, buffer.length, buffer);
      if (!imageValidation.valid) {
        return res.status(400).json({ error: imageValidation.error || 'Invalid profile photo payload.' });
      }

      res.setHeader('Content-Type', lowerMime === 'image/jpg' ? 'image/jpeg' : lowerMime);
      res.setHeader('X-Content-Type-Options', 'nosniff');
      res.setHeader('Cache-Control', 'public, max-age=86400');
      res.setHeader('Cross-Origin-Resource-Policy', 'cross-origin');
      return res.status(200).send(buffer);
    } catch (err: any) {
      console.error('[Profile Photo Serve Error]:', err);
      return res.status(500).json({ error: 'Failed to load profile photo.' });
    }
  });

  // ----------------------------------------------------
  // 5. Secure Room Closure & Cleanup
  // ----------------------------------------------------
  
  function getCloudinaryConfig() {
    const cleanStr = (val: unknown): string | undefined => {
      if (typeof val !== 'string') return undefined;
      const cleaned = val.trim().replace(/^=/, '').replace(/^["']|["']$/g, '').trim();
      return cleaned || undefined;
    };

    const rawCloudName = options.cloudinaryConfig?.cloudName ?? process.env.CLOUDINARY_CLOUD_NAME;
    let cloudName = cleanStr(rawCloudName);
    const rawApiKey = options.cloudinaryConfig?.apiKey ?? process.env.CLOUDINARY_API_KEY;
    let apiKey = cleanStr(rawApiKey);
    const rawApiSecret = options.cloudinaryConfig?.apiSecret ?? process.env.CLOUDINARY_API_SECRET;
    let apiSecret = cleanStr(rawApiSecret);
    const rawPreset =
      options.cloudinaryConfig?.uploadPreset ??
      process.env.CLOUDINARY_UPLOAD_PRESET ??
      process.env.VITE_CLOUDINARY_UPLOAD_PRESET;
    let uploadPreset = cleanStr(rawPreset);

    if ((!cloudName || !apiKey || !apiSecret) && process.env.CLOUDINARY_URL) {
      try {
        const rawUrl = process.env.CLOUDINARY_URL.trim().replace(/^["']|["']$/g, '').trim();
        const match = rawUrl.match(/^cloudinary:\/\/([^:]+):([^@]+)@(.+)$/);
        if (match) {
          apiKey = cleanStr(match[1]);
          apiSecret = cleanStr(match[2]);
          cloudName = cleanStr(match[3]);
        }
      } catch (e) {
        console.warn('[Cloudinary Config]: Failed to parse CLOUDINARY_URL:', e);
      }
    }
    return { cloudName, apiKey, apiSecret, uploadPreset };
  }

  async function destroyRoomMediaAsset(publicId: string, resourceType: string): Promise<void> {
    if (options.destroyCloudinaryAsset) {
      await options.destroyCloudinaryAsset(publicId, resourceType);
      return;
    }
    const { cloudName, apiKey, apiSecret } = getCloudinaryConfig();
    if (!cloudName || !apiKey || !apiSecret) return;
    const cloudinary = (await import('cloudinary')).v2;
    cloudinary.config({ cloud_name: cloudName, api_key: apiKey, api_secret: apiSecret });
    await cloudinary.uploader.destroy(publicId, { resource_type: resourceType });
  }

  function isPermittedRoomAssetPublicId(publicId: unknown, roomId: string): publicId is string {
    if (typeof publicId !== 'string') return false;
    const trimmed = publicId.trim();
    if (!trimmed || trimmed.includes('..') || trimmed.includes('?') || trimmed.includes('#')) return false;
    const parts = trimmed.split('/');
    // Scoped folder format nixtalk_chats/{roomId}/{asset} must match strictly
    if (parts.length < 3 || parts[0] !== 'nixtalk_chats' || parts[1] !== roomId || !parts[2]) {
      return false;
    }
    return true;
  }

  function isAdminPermissionError(err: any): boolean {
    const msg = String(err?.message || '');
    return (
      err?.code === 7 ||
      msg.includes('PERMISSION_DENIED') ||
      msg.includes('Missing or insufficient permissions')
    );
  }

  interface CleanupRoomResult {
    status:
      | 'completed'
      | 'already_completed'
      | 'failed'
      | 'not_found'
      | 'preserved_scheduled'
      | 'preserved_active'
      | 'unavailable';
    messagesDeleted: number;
    assetsDeleted: number;
    presenceDeleted?: number;
    error?: string;
    statusCode?: number;
  }

  const inFlightRoomCleanups = new Map<string, Promise<CleanupRoomResult>>();

  /**
   * Performs idempotent deletion of room messages, presence subcollections, and Cloudinary assets.
   * Supports both Admin SDK and caller-authenticated Firestore REST fallback.
   * Preserves scheduled rooms and active populated rooms, and keeps failures retryable.
   */
  async function cleanupRoomData(
    roomId: string,
    cleanupOpts?: { idToken?: string }
  ): Promise<CleanupRoomResult> {
    const existingPromise = inFlightRoomCleanups.get(roomId);
    if (existingPromise) {
      return existingPromise;
    }

    const runner = (async (): Promise<CleanupRoomResult> => {
      const idToken = cleanupOpts?.idToken;
      const db = canTryAdminFirestore(Boolean(idToken));
      let useRest = !db;
      let roomData: Record<string, any> | null = null;
      let roomExists = false;

      try {
        if (db && !useRest) {
          try {
            const roomDoc = await db.doc(`rooms/${roomId}`).get();
            if (!roomDoc.exists) {
              return { status: 'not_found', messagesDeleted: 0, assetsDeleted: 0 };
            }
            roomExists = true;
            roomData = roomDoc.data() || {};
          } catch (adminErr: any) {
            if (options.firestore === undefined && isAdminPermissionDenied(adminErr)) {
              adminFirestoreDenied = true;
            }
            if (!isAdminPermissionError(adminErr) || !idToken) {
              throw adminErr;
            }
            useRest = true;
          }
        }

        if (useRest) {
          if (!idToken) {
            return { status: 'unavailable', messagesDeleted: 0, assetsDeleted: 0, statusCode: 503 };
          }
          const snap = await fetchFirestoreDocWithFallback(`rooms/${roomId}`, idToken);
          if (!snap.exists || !snap.data) {
            return { status: 'not_found', messagesDeleted: 0, assetsDeleted: 0 };
          }
          roomExists = true;
          roomData = snap.data;
        }

        if (!roomExists || !roomData) {
          return { status: 'not_found', messagesDeleted: 0, assetsDeleted: 0 };
        }

        // Defense-in-depth: never clean scheduled or active populated rooms
        if (roomData.isScheduled || roomData.status === 'scheduled') {
          return { status: 'preserved_scheduled', messagesDeleted: 0, assetsDeleted: 0 };
        }
        if (roomData.status === 'active' && (roomData.participantsCount || 0) > 0) {
          return { status: 'preserved_active', messagesDeleted: 0, assetsDeleted: 0 };
        }

        const isTerminal = roomData.status === 'closed' || roomData.status === 'ended';
        if (isTerminal && roomData.cleanupStatus === 'completed') {
          return { status: 'already_completed', messagesDeleted: 0, assetsDeleted: 0 };
        }

        console.log(`[NixTalk Cleanup]: Starting cleanup for room ${roomId} (${useRest ? 'REST' : 'Admin'})`);

        let totalDeleted = 0;
        let assetsDeleted = 0;
        let presenceDeleted = 0;
        const assetFailures: string[] = [];

        if (!useRest && db) {
          const roomRef: any = db.doc(`rooms/${roomId}`);
          if (typeof roomRef.collection === 'function' && typeof db.batch === 'function') {
            const messagesCol = roomRef.collection('messages');
            const attemptedMsgIds = new Set<string>();
            const BATCH_SIZE = 100;

            while (true) {
              const snapshot =
                typeof messagesCol.limit === 'function'
                  ? await messagesCol.limit(BATCH_SIZE).get()
                  : await messagesCol.get();
              if (snapshot.empty) break;

              const pendingDocs = snapshot.docs.filter((d: any) => !attemptedMsgIds.has(d.id));
              if (pendingDocs.length === 0) break;

              const batch = db.batch();
              let batchOps = 0;

              for (const docItem of pendingDocs) {
                attemptedMsgIds.add(docItem.id);
                const data = docItem.data();
                let assetFailed = false;

                if (data?.attachment?.publicId && isPermittedRoomAssetPublicId(data.attachment.publicId, roomId)) {
                  const publicId = data.attachment.publicId;
                  const resourceType = ['image', 'video', 'raw'].includes(String(data.attachment.resourceType))
                    ? String(data.attachment.resourceType)
                    : 'image';

                  try {
                    await destroyRoomMediaAsset(publicId, resourceType);
                    assetsDeleted++;
                  } catch (clErr: any) {
                    const errMsg = clErr?.message || 'Cloudinary asset deletion failed';
                    console.warn(`[NixTalk Cleanup]: Failed to destroy Cloudinary asset ${publicId}:`, clErr);
                    assetFailures.push(`${publicId}: ${errMsg}`);
                    assetFailed = true;
                  }
                }

                // Preserve message record if its Cloudinary asset failed to delete so cleanup remains retryable
                if (!assetFailed) {
                  batch.delete(docItem.ref);
                  batchOps++;
                  totalDeleted++;
                }
              }

              if (batchOps > 0) {
                await batch.commit();
              }

              if (snapshot.docs.length < BATCH_SIZE) {
                break;
              }
            }

            // Delete presence subcollection
            const presenceCol = roomRef.collection('presence');
            const presenceSnapshot = await presenceCol.get();
            if (!presenceSnapshot.empty) {
              const pBatch = db.batch();
              presenceSnapshot.forEach((pDoc: any) => {
                pBatch.delete(pDoc.ref);
                presenceDeleted++;
              });
              await pBatch.commit();
            }
          }
        } else if (idToken) {
          const roomMsgs = await fetchCollectionDocsWithFallback(`rooms/${roomId}/messages`, idToken, 500);
          for (const msg of roomMsgs) {
            const pubId = msg.data?.attachment?.publicId;
            let assetFailed = false;
            if (pubId && isPermittedRoomAssetPublicId(pubId, roomId)) {
              const rType = ['image', 'video', 'raw'].includes(String(msg.data?.attachment?.resourceType))
                ? String(msg.data?.attachment?.resourceType)
                : 'image';
              try {
                await destroyRoomMediaAsset(pubId, rType);
                assetsDeleted++;
              } catch (clErr: any) {
                assetFailures.push(`${pubId}: ${clErr?.message || 'Cloudinary delete failed'}`);
                assetFailed = true;
              }
            }
            if (!assetFailed) {
              await deleteFirestoreDocRest(`rooms/${roomId}/messages/${msg.id}`, idToken);
              totalDeleted++;
            }
          }

          const presenceDocs = await fetchCollectionDocsWithFallback(`rooms/${roomId}/presence`, idToken, 500);
          for (const pDoc of presenceDocs) {
            await deleteFirestoreDocRest(`rooms/${roomId}/presence/${pDoc.id}`, idToken);
            presenceDeleted++;
          }
        }

        if (assetFailures.length > 0) {
          throw new Error(`Incomplete media cleanup (${assetFailures.length} failed): ${assetFailures[0]}`);
        }

        const nowDate = new Date(getNow());

        if (!useRest && db) {
          const completePatch: Record<string, any> = {
            cleanupStatus: 'completed',
            cleanedAt: FieldValue.serverTimestamp(),
            updatedAt: FieldValue.serverTimestamp(),
            lastCleanupError: null,
            cleanupError: null,
            cleanupStats: {
              messagesDeleted: totalDeleted,
              assetsDeleted,
              presenceDeleted,
            },
          };
          // Preserve existing terminal status ('closed' / 'ended') rather than overwriting it
          if (!isTerminal) {
            completePatch.status = 'closed';
          }
          await db.doc(`rooms/${roomId}`).update(completePatch);
        } else if (idToken) {
          const restCompletePatch: Record<string, any> = {
            cleanupStatus: 'completed',
            cleanedAt: nowDate,
            updatedAt: nowDate,
            lastCleanupError: null,
            cleanupError: null,
            cleanupStats: {
              messagesDeleted: totalDeleted,
              assetsDeleted,
              presenceDeleted,
            },
          };
          if (!isTerminal) {
            restCompletePatch.status = 'closed';
          }
          await patchFirestoreDocRest(`rooms/${roomId}`, restCompletePatch, idToken);
        }

        return {
          status: 'completed',
          messagesDeleted: totalDeleted,
          assetsDeleted,
          presenceDeleted,
        };
      } catch (err: any) {
        const msg = err?.message || 'Unknown cleanup error';
        console.error(`[NixTalk Cleanup]: Failure during cleanup for room ${roomId}:`, err);

        const nextRetryCount = (typeof roomData?.cleanupRetryCount === 'number' ? roomData.cleanupRetryCount : 0) + 1;
        const nowDate = new Date(getNow());

        if (!useRest && db) {
          await db
            .doc(`rooms/${roomId}`)
            .update({
              cleanupStatus: 'failed',
              cleanupError: msg,
              lastCleanupError: msg,
              cleanupRetryCount: FieldValue.increment(1),
              lastCleanupAttempt: FieldValue.serverTimestamp(),
              updatedAt: FieldValue.serverTimestamp(),
            })
            .catch(() => {});
        } else if (idToken) {
          await patchFirestoreDocRest(
            `rooms/${roomId}`,
            {
              cleanupStatus: 'failed',
              cleanupError: msg,
              lastCleanupError: msg,
              cleanupRetryCount: nextRetryCount,
              lastCleanupAttempt: nowDate,
              updatedAt: nowDate,
            },
            idToken
          ).catch(() => {});
        }

        return {
          status: 'failed',
          messagesDeleted: 0,
          assetsDeleted: 0,
          error: msg,
          statusCode: err?.statusCode,
        };
      }
    })();

    inFlightRoomCleanups.set(roomId, runner);
    try {
      return await runner;
    } finally {
      inFlightRoomCleanups.delete(roomId);
    }
  }

  /**
   * Reconciles participant presence heartbeats and automated room state transitions.
   * Preserves scheduled rooms and active rooms with online participants.
   */
  async function reconcileRoomPresenceAndStatus(roomId: string) {
    const db = getDb();
    if (!db) return;
    const roomRef = db.doc(`rooms/${roomId}`);
    const presenceCol = roomRef.collection('presence');
    const now = getNow();

    try {
      await db.runTransaction(async (transaction) => {
        const roomDoc = await transaction.get(roomRef);
        if (!roomDoc.exists) return;
        const roomData = roomDoc.data();

        // Skip terminal, transitioning, or scheduled rooms
        if (
          roomData?.isScheduled ||
          roomData?.status === 'scheduled' ||
          roomData?.status === 'closed' ||
          roomData?.status === 'closing' ||
          roomData?.status === 'ended'
        ) {
          return;
        }

        const presenceSnap = await transaction.get(presenceCol);
        let onlineCount = 0;

        presenceSnap.forEach(pDoc => {
          const pData = pDoc.data();
          const lastHeartbeat =
            typeof pData.lastHeartbeatAt === 'number'
              ? pData.lastHeartbeatAt
              : pData.lastHeartbeatAt?.toMillis
              ? pData.lastHeartbeatAt.toMillis()
              : 0;
          const isStale = (now - lastHeartbeat) > PRESENCE_TIMEOUT_MS;

          if (isStale && pData.isOnline) {
            transaction.update(pDoc.ref, { isOnline: false, updatedAt: FieldValue.serverTimestamp() });
          } else if (!isStale && pData.isOnline) {
            onlineCount++;
          }
        });

        const updates: any = {
          participantsCount: onlineCount,
          updatedAt: FieldValue.serverTimestamp(),
          lifecycleVersion: FieldValue.increment(1),
        };

        // 1. Room remains active if onlineCount > 0
        if (onlineCount > 0) {
          updates.emptySince = null;
          if (roomData?.status === 'empty_grace_period') {
            updates.status = 'active';
          }

          const currentHost = roomData?.isHostless ? null : (roomData?.currentHostUid || roomData?.hostUserId);
          let isCurrentHostOnline = false;
          const onlineUids: string[] = [];

          presenceSnap.forEach(pDoc => {
            const pData = pDoc.data();
            const hb =
              typeof pData.lastHeartbeatAt === 'number'
                ? pData.lastHeartbeatAt
                : pData.lastHeartbeatAt?.toMillis
                ? pData.lastHeartbeatAt.toMillis()
                : 0;
            if (pData.isOnline && (now - hb) <= PRESENCE_TIMEOUT_MS) {
              onlineUids.push(pData.uid);
              if (currentHost && pData.uid === currentHost) {
                isCurrentHostOnline = true;
              }
            }
          });

          if (!isCurrentHostOnline && onlineUids.length > 0 && !roomData?.isHostless) {
            const coHostUids: string[] = Array.isArray(roomData?.coHostUids) ? roomData.coHostUids : [];
            const modUids: string[] = Array.isArray(roomData?.moderatorUids) ? roomData.moderatorUids : [];
            const electedCoHost = onlineUids.find(id => coHostUids.includes(id));
            const electedMod = onlineUids.find(id => modUids.includes(id));
            if (electedCoHost || electedMod) {
              updates.currentHostUid = electedCoHost || electedMod;
              updates.isHostless = false;
            } else {
              updates.currentHostUid = null;
              updates.isHostless = true;
              if (!roomData?.hostDisconnectedAt) {
                updates.hostDisconnectedAt = FieldValue.serverTimestamp();
              }
            }
          }
        } else {
          // 2. Empty Room Cleanup: Close room if no one is present beyond grace period
          if (!roomData?.emptySince) {
            updates.emptySince = now;
            updates.status = 'empty_grace_period';
          } else {
            const emptySince =
              typeof roomData.emptySince === 'number'
                ? roomData.emptySince
                : roomData.emptySince.toMillis
                ? roomData.emptySince.toMillis()
                : 0;
            if (emptySince > 0 && (now - emptySince) > EMPTY_ROOM_GRACE_MS) {
              updates.status = 'closing';
              updates.closedAt = FieldValue.serverTimestamp();
              updates.cleanupStatus = 'pending';
            }
          }
        }

        transaction.update(roomRef, updates);
      });
    } catch (err: any) {
      if (err?.code === 7 || String(err?.message || '').includes('PERMISSION_DENIED')) {
        return;
      }
      console.warn(`[Lifecycle]: Reconciliation failed for room ${roomId}:`, err);
    }
  }

  let backgroundIamDisabled = false;
  let backgroundIamLogged = false;

  /**
   * Periodic worker to find and process pending cleanups.
   */
  async function processPendingCleanups() {
    if (backgroundIamDisabled || adminFirestoreDenied) return;
    const db = getDb();
    if (!db) return;
    const roomsCol = db.collection('rooms');

    try {
      // Pass 1: Terminal Cleanup (Deleting subcollections and Cloudinary assets)
      const pendingSnapshot = await roomsCol
        .where('cleanupStatus', 'in', ['pending', 'failed'])
        .limit(5)
        .get();

      if (!pendingSnapshot.empty) {
        for (const roomDoc of pendingSnapshot.docs) {
          const roomData = roomDoc.data();
          if (roomData?.isScheduled || roomData?.status === 'scheduled') {
            continue;
          }
          if (roomData?.status === 'active' && (roomData?.participantsCount || 0) > 0) {
            continue;
          }

          if ((roomData.cleanupRetryCount || 0) >= 5) {
            await roomDoc.ref.update({ cleanupStatus: 'abandoned' });
            continue;
          }

          await roomDoc.ref.update({
            cleanupStatus: 'processing',
            lastCleanupAttempt: FieldValue.serverTimestamp(),
            updatedAt: FieldValue.serverTimestamp(),
          });
          // cleanupRoomData sets status='closed' + cleanupStatus='completed' ONLY on verified success,
          // and keeps failed cleanups retryable with cleanupStatus='failed'.
          await cleanupRoomData(roomDoc.id);
        }
      }

      // Pass 2: Reconcile Active/Grace states
      const activeSnapshot = await roomsCol
        .where('status', 'in', ['active', 'empty_grace_period'])
        .limit(10)
        .get();

      if (!activeSnapshot.empty) {
        for (const roomDoc of activeSnapshot.docs) {
          await reconcileRoomPresenceAndStatus(roomDoc.id);
        }
      }
    } catch (err: any) {
      if (
        err?.code === 7 ||
        String(err?.message || '').includes('PERMISSION_DENIED') ||
        String(err?.message || '').includes('Missing or insufficient permissions')
      ) {
        backgroundIamDisabled = true;
        adminFirestoreDenied = true;
        if (!backgroundIamLogged) {
          backgroundIamLogged = true;
          console.warn(
            '[NixTalk Cleanup]: Firebase Admin IAM unavailable in current environment; suspending automated background worker.'
          );
        }
        return;
      }
      console.warn('[NixTalk Cleanup]: Worker notice:', err?.message || err);
    }
  }

  // Run cleanup worker every 2 minutes in active runtime
  let cleanupWorkerTimer: ReturnType<typeof setInterval> | null = null;
  if (!options.disableBackgroundWorkers) {
    cleanupWorkerTimer = setInterval(processPendingCleanups, 2 * 60 * 1000);
    cleanupWorkerTimer.unref?.();
  }

  app.post('/api/rooms/audit-and-cleanup-my-rooms', async (req, res) => {
    const authUser = await requireAuthUser(req, res);
    if (!authUser) return;
    const uid = authUser.uid;
    const idToken = authUser.token;

    try {
      const targetUid = req.body?.hostUserId;
      if (targetUid && targetUid !== uid) {
        return res.status(403).json({
          success: false,
          error: 'Forbidden: You may only audit and clean up rooms that you own.',
        });
      }

      const db = canTryAdminFirestore(Boolean(idToken));
      let ownedRooms: Array<{ id: string; data: Record<string, any> }> = [];
      let usedRestFallback = false;

      if (db) {
        try {
          const snapshot = await db.collection('rooms').where('hostUserId', '==', uid).get();
          ownedRooms = snapshot.docs.map(d => ({ id: d.id, data: d.data() || {} }));
        } catch (adminErr: any) {
          if (options.firestore === undefined && isAdminPermissionDenied(adminErr)) {
            adminFirestoreDenied = true;
          }
          if (!isAdminPermissionError(adminErr)) {
            throw adminErr;
          }
          usedRestFallback = true;
          ownedRooms = await queryRoomsByHostWithFallback(uid, idToken);
        }
      } else {
        usedRestFallback = true;
        ownedRooms = await queryRoomsByHostWithFallback(uid, idToken);
      }

      const auditReport: any[] = [];
      const now = getNow();
      let cleanedCount = 0;
      let preservedCount = 0;

      for (const roomEntry of ownedRooms) {
        const roomData = roomEntry.data;
        const roomId = roomEntry.id;
        if (roomData.hostUserId !== uid) {
          continue;
        }

        const status = roomData.status || 'active';
        const title = roomData.title || 'Untitled Room';
        const createdAt =
          typeof roomData.createdAt === 'number'
            ? roomData.createdAt
            : roomData.createdAt?.toMillis
            ? roomData.createdAt.toMillis()
            : roomData.createdAt
            ? new Date(roomData.createdAt).getTime()
            : now;
        const lastActivityAt =
          typeof roomData.lastActivityAt === 'number'
            ? roomData.lastActivityAt
            : roomData.lastActivityAt?.toMillis
            ? roomData.lastActivityAt.toMillis()
            : roomData.lastActivityAt
            ? new Date(roomData.lastActivityAt).getTime()
            : createdAt;

        const presenceDocs = await fetchCollectionDocsWithFallback(`rooms/${roomId}/presence`, idToken, 200);
        let verifiedOnlineCount = 0;
        for (const pDoc of presenceDocs) {
          const pData = pDoc.data;
          const hb =
            typeof pData.lastHeartbeatAt === 'number'
              ? pData.lastHeartbeatAt
              : pData.lastHeartbeatAt?.toMillis
              ? pData.lastHeartbeatAt.toMillis()
              : pData.lastHeartbeatAt
              ? new Date(pData.lastHeartbeatAt).getTime()
              : 0;
          if (pData.isOnline && now - hb < 3 * 60 * 1000) {
            verifiedOnlineCount++;
          }
        }

        const isScheduled = Boolean(roomData.isScheduled) || status === 'scheduled';
        const isTerminal = status === 'closed' || status === 'ended';
        const isClosing = status === 'closing';
        const hasOnlineParticipants = verifiedOnlineCount > 0 || (roomData.participantsCount || 0) > 1;
        const isEmpty = !hasOnlineParticipants;
        const isStale = now - lastActivityAt > 5 * 60 * 1000;

        let proposedAction = '';
        let shouldClean = false;

        if (isScheduled) {
          proposedAction = 'Preserved (Valid scheduled session)';
          preservedCount++;
        } else if (isTerminal) {
          if (roomData.cleanupStatus !== 'completed') {
            proposedAction = 'Completed pending cleanup for previously closed room';
            shouldClean = true;
          } else {
            proposedAction = 'Already closed / terminal';
          }
        } else if (isClosing && isEmpty) {
          proposedAction = 'Completed interrupted room closure cleanup';
          shouldClean = true;
        } else if (hasOnlineParticipants) {
          proposedAction = 'Preserved (Active participants)';
          preservedCount++;
        } else if (isEmpty && isStale) {
          proposedAction = 'Closed and cleaned up (Verified abandoned & empty)';
          shouldClean = true;
        } else {
          proposedAction = 'Preserved (Recent activity grace period)';
          preservedCount++;
        }

        let resultingStatus = status;

        if (shouldClean) {
          const nowDate = new Date(now);

          if (!usedRestFallback && db) {
            const roomRef = db.doc(`rooms/${roomId}`);
            if (!isTerminal && !isClosing) {
              await roomRef.update({
                status: 'closing',
                closedAt: FieldValue.serverTimestamp(),
                cleanupStatus: 'pending',
                updatedAt: FieldValue.serverTimestamp(),
              });
            } else {
              await roomRef.update({
                cleanupStatus: 'pending',
                updatedAt: FieldValue.serverTimestamp(),
              });
            }
          } else {
            // Caller-authenticated Firestore REST patch obeying Tier 1A / Tier 1A-Cleanup rules
            if (!isTerminal && !isClosing) {
              await patchFirestoreDocRest(
                `rooms/${roomId}`,
                {
                  status: 'closing',
                  closedAt: nowDate,
                  cleanupStatus: 'pending',
                  updatedAt: nowDate,
                },
                idToken
              );
            } else {
              await patchFirestoreDocRest(
                `rooms/${roomId}`,
                {
                  cleanupStatus: 'pending',
                  updatedAt: nowDate,
                },
                idToken
              );
            }
          }

          const cleanupOutcome = await cleanupRoomData(roomId, { idToken });
          if (cleanupOutcome.status === 'completed' || cleanupOutcome.status === 'already_completed') {
            cleanedCount++;
            resultingStatus = isTerminal ? status : 'closed';
          } else {
            if (cleanupOutcome.statusCode === 403 || cleanupOutcome.statusCode === 503) {
              const err: any = new Error(cleanupOutcome.error || 'Cleanup rejected by database security rules.');
              err.statusCode = cleanupOutcome.statusCode;
              throw err;
            }
            proposedAction = `Cleanup incomplete (${cleanupOutcome.error || cleanupOutcome.status})`;
            resultingStatus = isTerminal ? status : 'closing';
          }
        }

        auditReport.push({
          roomId,
          title,
          hostUserId: roomData.hostUserId,
          status: resultingStatus,
          lastActivity: new Date(lastActivityAt).toISOString(),
          verifiedParticipantCount: verifiedOnlineCount,
          proposedAction,
        });
      }

      return res.json({
        success: true,
        userId: uid,
        totalRoomsAudited: ownedRooms.length,
        roomsCleaned: cleanedCount,
        roomsPreserved: preservedCount,
        auditReport,
      });
    } catch (err: any) {
      const statusCode = err?.statusCode === 403 ? 403 : 503;
      console.error('[Audit and Cleanup Error]:', err?.message || err);
      return res.status(statusCode).json({
        success: false,
        error: err?.message || 'Room audit unavailable due to database permissions.',
      });
    }
  });

  // Dedicated endpoint to safely clean up Cloudinary assets associated with a room owned/moderated by caller
  app.post('/api/rooms/cleanup-media', async (req, res) => {
    try {
      const authUser = await requireAuthUser(req, res);
      if (!authUser) return;
      const uid = authUser.uid;

      const { roomId, assetPublicIds } = req.body || {};
      if (!isValidSafeId(roomId)) {
        return res.status(400).json({ error: 'Valid roomId is required.' });
      }
      const cleanRoomId = roomId.trim();

      const roomSnap = await fetchFirestoreDocWithFallback(`rooms/${cleanRoomId}`, authUser.token);
      if (!roomSnap.exists || !roomSnap.data) {
        return res.status(404).json({ error: 'Voice room not found.' });
      }

      const roomData = roomSnap.data;
      const coHostUids: string[] = Array.isArray(roomData.coHostUids) ? roomData.coHostUids : [];
      const moderatorUids: string[] = Array.isArray(roomData.moderatorUids) ? roomData.moderatorUids : [];
      const isAuthorizedCleaner =
        roomData.hostUserId === uid ||
        (!roomData.isHostless && roomData.currentHostUid === uid) ||
        coHostUids.includes(uid) ||
        moderatorUids.includes(uid);

      if (!isAuthorizedCleaner) {
        return res.status(403).json({
          error: 'Forbidden: Only room hosts or authorized moderators can clean up room media.',
        });
      }

      // Query authoritative message records belonging strictly to this room
      const roomMessages = await fetchCollectionDocsWithFallback(
        `rooms/${cleanRoomId}/messages`,
        authUser.token,
        500
      );
      const roomAssetsMap = new Map<string, { resourceType: string }>();
      for (const msg of roomMessages) {
        const pubId = msg.data?.attachment?.publicId;
        if (isPermittedRoomAssetPublicId(pubId, cleanRoomId)) {
          const rawType = String(msg.data?.attachment?.resourceType || 'image');
          const safeType = ['image', 'video', 'raw'].includes(rawType) ? rawType : 'image';
          roomAssetsMap.set(pubId, { resourceType: safeType });
        }
      }

      // Never blindly trust client-supplied assetPublicIds; reject any unknown or cross-room asset ID
      let assetsToDelete: Array<{ publicId: string; resourceType: string }> = [];
      if (assetPublicIds !== undefined) {
        if (!Array.isArray(assetPublicIds) || assetPublicIds.length > 500) {
          return res.status(400).json({ error: 'Invalid assetPublicIds payload.' });
        }

        const deduped = new Set<string>();
        for (const candidate of assetPublicIds) {
          if (!isPermittedRoomAssetPublicId(candidate, cleanRoomId)) {
            return res.status(403).json({
              error: 'Forbidden: Cross-room or unauthorized asset deletion rejected.',
            });
          }
          const verifiedAsset = roomAssetsMap.get(candidate.trim());
          if (!verifiedAsset) {
            return res.status(403).json({
              error: 'Forbidden: Asset does not belong to this room.',
            });
          }
          if (!deduped.has(candidate.trim())) {
            deduped.add(candidate.trim());
            assetsToDelete.push({
              publicId: candidate.trim(),
              resourceType: verifiedAsset.resourceType,
            });
          }
        }
      } else {
        assetsToDelete = Array.from(roomAssetsMap.entries()).map(([publicId, meta]) => ({
          publicId,
          resourceType: meta.resourceType,
        }));
      }

      let assetsDeleted = 0;
      for (const asset of assetsToDelete) {
        try {
          await destroyRoomMediaAsset(asset.publicId, asset.resourceType);
          assetsDeleted++;
        } catch (clErr) {
          console.warn(`[Cleanup Media]: Could not destroy ${asset.publicId}:`, clErr);
        }
      }

      console.log(`[NixTalk Media Cleanup]: Cleaned ${assetsDeleted} verified room assets for room ${cleanRoomId}`);
      return res.json({ success: true, roomId: cleanRoomId, assetsDeleted });
    } catch (err: any) {
      const statusCode = err?.statusCode === 403 ? 403 : err?.statusCode === 503 ? 503 : 500;
      console.error('[Cleanup Media Error]:', err);
      return res.status(statusCode).json({ error: err?.message || 'Failed to cleanup media' });
    }
  });

  app.post('/api/rooms/close', async (req, res) => {
    try {
      const authUser = await requireAuthUser(req, res);
      if (!authUser) return;
      const uid = authUser.uid;

      const { roomId } = req.body || {};
      if (!isValidSafeId(roomId)) {
        return res.status(400).json({ error: 'Valid roomId is required' });
      }
      const cleanRoomId = roomId.trim();

      const roomSnap = await fetchFirestoreDocWithFallback(`rooms/${cleanRoomId}`, authUser.token);
      if (!roomSnap.exists || !roomSnap.data) {
        return res.status(404).json({ error: 'Voice room not found' });
      }

      const roomData = roomSnap.data;
      const isAuthorizedCloser =
        roomData.hostUserId === uid ||
        (!roomData.isHostless && roomData.currentHostUid === uid);

      if (!isAuthorizedCloser) {
        return res.status(403).json({ error: 'Forbidden: Only the room host can close this room' });
      }

      if (roomData.isScheduled || roomData.status === 'scheduled') {
        return res.status(409).json({
          success: false,
          error: 'Scheduled voice rooms cannot be closed via room cleanup.',
        });
      }

      const isTerminal = roomData.status === 'closed' || roomData.status === 'ended';
      if (isTerminal && roomData.cleanupStatus === 'completed') {
        return res.json({
          success: true,
          alreadyCleaned: true,
          status: roomData.status,
          cleanupStatus: 'completed',
          message: 'Room is already closed and cleaned up',
        });
      }

      const db = canTryAdminFirestore(Boolean(authUser.token));
      const nowDate = new Date(getNow());
      let updatedViaAdmin = false;

      if (db) {
        try {
          if (!isTerminal && roomData.status !== 'closing') {
            await db.doc(`rooms/${cleanRoomId}`).update({
              status: 'closing',
              closedAt: FieldValue.serverTimestamp(),
              cleanupStatus: 'pending',
              updatedAt: FieldValue.serverTimestamp(),
            });
          } else {
            await db.doc(`rooms/${cleanRoomId}`).update({
              cleanupStatus: 'pending',
              updatedAt: FieldValue.serverTimestamp(),
            });
          }
          updatedViaAdmin = true;
        } catch (adminErr: any) {
          if (options.firestore === undefined && isAdminPermissionDenied(adminErr)) {
            adminFirestoreDenied = true;
          }
          console.warn('[Room Close]: Admin write fallback to REST:', adminErr?.message);
        }
      }

      if (!updatedViaAdmin) {
        if (!isTerminal && roomData.status !== 'closing') {
          await patchFirestoreDocRest(
            `rooms/${cleanRoomId}`,
            {
              status: 'closing',
              closedAt: nowDate,
              cleanupStatus: 'pending',
              updatedAt: nowDate,
            },
            authUser.token
          );
        } else {
          await patchFirestoreDocRest(
            `rooms/${cleanRoomId}`,
            {
              cleanupStatus: 'pending',
              updatedAt: nowDate,
            },
            authUser.token
          );
        }
      }

      // Execute media + subcollection cleanup immediately & idempotently
      const cleanupResult = await cleanupRoomData(cleanRoomId, { idToken: authUser.token });

      if (cleanupResult.status === 'failed') {
        return res.status(500).json({
          success: false,
          retryable: true,
          cleanupStatus: 'failed',
          error: cleanupResult.error || 'Room cleanup incomplete and queued for retry.',
        });
      }

      if (cleanupResult.status === 'unavailable') {
        return res.status(503).json({
          success: false,
          retryable: true,
          cleanupStatus: 'pending',
          error: 'Room cleanup service temporarily unavailable.',
        });
      }

      console.log(`[NixTalk Cleanup]: Room ${cleanRoomId} closed & cleaned by host ${uid}`);
      return res.json({
        success: true,
        status: isTerminal ? roomData.status : 'closed',
        cleanupStatus: 'completed',
        alreadyCleaned: cleanupResult.status === 'already_completed',
        cleanupStats: {
          messagesDeleted: cleanupResult.messagesDeleted,
          assetsDeleted: cleanupResult.assetsDeleted,
          presenceDeleted: cleanupResult.presenceDeleted || 0,
        },
        message: 'Room closed and media/subcollections cleaned up',
      });
    } catch (err: any) {
      const statusCode = err?.statusCode === 403 ? 403 : err?.statusCode === 503 ? 503 : 500;
      console.error('[Room Close Error]:', err);
      return res.status(statusCode).json({ error: err?.message || 'Failed to close room' });
    }
  });

  let activeWsController: RealtimeWsController | null = null;

  async function handleServerRoomDisconnectCleanup(
    params: RoomDisconnectCallbackParams & { explicitIdToken?: string }
  ): Promise<{ closed: boolean; updated: boolean; reason?: string }> {
    const { roomId, uid, remainingWsPeerUids, explicitIdToken } = params;
    if (!isValidSafeId(roomId)) {
      return { closed: false, updated: false, reason: 'invalid_room_id' };
    }

    const candidateTokens: string[] = [];
    if (explicitIdToken) candidateTokens.push(explicitIdToken);
    const uidTok = getCachedUserToken(uid);
    if (uidTok && !candidateTokens.includes(uidTok)) candidateTokens.push(uidTok);
    for (const peerUid of remainingWsPeerUids) {
      const pTok = getCachedUserToken(peerUid);
      if (pTok && !candidateTokens.includes(pTok)) candidateTokens.push(pTok);
    }

    const db = canTryAdminFirestore(candidateTokens.length > 0);
    const primaryToken = candidateTokens[0];
    let roomSnap: { exists: boolean; data: Record<string, any> | null } = { exists: false, data: null };

    try {
      roomSnap = await fetchFirestoreDocWithFallback(`rooms/${roomId}`, primaryToken);
    } catch {
      for (const altToken of candidateTokens.slice(1)) {
        try {
          roomSnap = await fetchFirestoreDocWithFallback(`rooms/${roomId}`, altToken);
          if (roomSnap.exists) break;
        } catch {
          // try next token
        }
      }
    }

    if (!roomSnap.exists || !roomSnap.data) {
      return { closed: false, updated: false, reason: 'not_found' };
    }

    const roomData = roomSnap.data;
    const status = String(roomData.status || 'active');
    if (
      roomData.isScheduled ||
      status === 'scheduled' ||
      status === 'closed' ||
      status === 'ended' ||
      status === 'closing'
    ) {
      return { closed: false, updated: false, reason: 'already_terminal_or_scheduled' };
    }

    const speakerUids: string[] = Array.isArray(roomData.speakerUids) ? roomData.speakerUids : [];
    const listenerUids: string[] = Array.isArray(roomData.listenerUids) ? roomData.listenerUids : [];
    const handRaisedUids: string[] = Array.isArray(roomData.handRaisedUids) ? roomData.handRaisedUids : [];
    const oldMeta: Record<string, any> =
      roomData.participantsMeta && typeof roomData.participantsMeta === 'object'
        ? { ...roomData.participantsMeta }
        : {};

    const newSpeakers = speakerUids.filter(id => id !== uid);
    const newListeners = listenerUids.filter(id => id !== uid);
    const newHandRaised = handRaisedUids.filter(id => id !== uid);
    delete oldMeta[uid];

    const remainingRosterCount = newSpeakers.length + newListeners.length;
    const isNowEmpty = remainingWsPeerUids.length === 0 || remainingRosterCount === 0;
    const nowDate = new Date(getNow());

    if (isNowEmpty) {
      const closingPatch: Record<string, any> = {
        speakerUids: [],
        listenerUids: [],
        handRaisedUids: [],
        participantsMeta: {},
        participantsCount: 0,
        emptySince: getNow(),
        status: 'closing',
        closedAt: nowDate,
        cleanupStatus: 'pending',
        updatedAt: nowDate,
      };

      let patchedAdmin = false;
      if (db) {
        try {
          await db.doc(`rooms/${roomId}`).update({
            ...closingPatch,
            closedAt: FieldValue.serverTimestamp(),
            updatedAt: FieldValue.serverTimestamp(),
          });
          patchedAdmin = true;
        } catch (adminErr: any) {
          if (options.firestore === undefined && isAdminPermissionError(adminErr)) {
            adminFirestoreDenied = true;
          }
        }
      }

      let tokenUsedForCleanup = primaryToken;
      let patchedRest = false;
      if (!patchedAdmin) {
        for (const tok of candidateTokens) {
          try {
            await patchFirestoreDocRest(`rooms/${roomId}`, closingPatch, tok);
            tokenUsedForCleanup = tok;
            patchedRest = true;
            break;
          } catch {
            // Try next token (e.g. host token if another user left)
          }
        }
      }

      if (patchedAdmin || patchedRest) {
        await cleanupRoomData(roomId, { idToken: tokenUsedForCleanup }).catch(() => {});
        return { closed: true, updated: true };
      }

      // If no host/admin token could close the room, still allow a departing non-host participant
      // to cleanly remove themselves under Tier 2B (empty_grace_period) without triggering 403 cleanup errors.
      const wasListedInRoom =
        speakerUids.includes(uid) ||
        listenerUids.includes(uid) ||
        Object.prototype.hasOwnProperty.call(oldMeta, uid);
      if (wasListedInRoom) {
        const selfLeavePatch: Record<string, any> = {
          speakerUids: newSpeakers,
          listenerUids: newListeners,
          handRaisedUids: newHandRaised,
          participantsMeta: oldMeta,
          participantsCount: remainingRosterCount,
          emptySince: remainingRosterCount === 0 ? nowDate : null,
          status: remainingRosterCount === 0 ? 'empty_grace_period' : 'active',
          updatedAt: nowDate,
        };
        for (const tok of candidateTokens) {
          try {
            await patchFirestoreDocRest(`rooms/${roomId}`, selfLeavePatch, tok);
            return { closed: false, updated: true };
          } catch {
            // Try next token
          }
        }
      }
      return { closed: false, updated: false, reason: 'cleanup_requires_host' };
    }

    // Room still has active WS peers: update participant roster & succession cleanly
    const currentEffectiveHost = roomData.isHostless
      ? null
      : (roomData.currentHostUid || roomData.hostUserId);
    const updates: Record<string, any> = {
      speakerUids: newSpeakers,
      listenerUids: newListeners,
      handRaisedUids: newHandRaised,
      participantsMeta: oldMeta,
      participantsCount: Math.max(remainingWsPeerUids.length, remainingRosterCount),
      status: 'active',
      emptySince: null,
      updatedAt: nowDate,
    };

    if (currentEffectiveHost === uid) {
      const activeCandidateIds = [...newSpeakers, ...newListeners].filter(
        id => remainingWsPeerUids.length === 0 || remainingWsPeerUids.includes(id)
      );
      const coHostUids: string[] = Array.isArray(roomData.coHostUids) ? roomData.coHostUids : [];
      const modUids: string[] = Array.isArray(roomData.moderatorUids) ? roomData.moderatorUids : [];
      const nextCoHost = activeCandidateIds.find(id => coHostUids.includes(id));
      const nextMod = activeCandidateIds.find(id => modUids.includes(id));
      if (nextCoHost || nextMod) {
        const elected = nextCoHost || nextMod!;
        updates.currentHostUid = elected;
        updates.isHostless = false;
        if (oldMeta[elected]) {
          oldMeta[elected] = { ...oldMeta[elected], role: 'host' };
          updates.participantsMeta = oldMeta;
        }
      } else {
        updates.currentHostUid = null;
        updates.isHostless = true;
        if (!roomData.hostDisconnectedAt) {
          updates.hostDisconnectedAt = nowDate;
        }
      }
    }

    let patchedAdmin = false;
    if (db) {
      try {
        await db.doc(`rooms/${roomId}`).update({
          ...updates,
          updatedAt: FieldValue.serverTimestamp(),
        });
        patchedAdmin = true;
      } catch (adminErr: any) {
        if (options.firestore === undefined && isAdminPermissionError(adminErr)) {
          adminFirestoreDenied = true;
        }
      }
    }

    if (!patchedAdmin) {
      for (const tok of candidateTokens) {
        try {
          await patchFirestoreDocRest(`rooms/${roomId}`, updates, tok);
          break;
        } catch {
          // Try next token
        }
      }
    }

    return { closed: false, updated: true };
  }

  app.post(
    '/api/rooms/beacon-leave',
    express.text({ type: 'text/plain', limit: '64kb' }),
    async (req, res) => {
      try {
        let bodyObj: Record<string, any> = {};
        if (typeof req.body === 'string') {
          try {
            const parsed = JSON.parse(req.body);
            if (parsed && typeof parsed === 'object') bodyObj = parsed;
          } catch {
            return res.status(400).json({ error: 'Invalid JSON payload' });
          }
        } else if (req.body && typeof req.body === 'object') {
          bodyObj = req.body;
        }

        const authHeader = req.headers.authorization;
        const headerToken = authHeader?.startsWith('Bearer ')
          ? authHeader.slice('Bearer '.length).trim()
          : '';
        const bodyToken = typeof bodyObj.idToken === 'string' ? bodyObj.idToken.trim() : '';
        const token = headerToken || bodyToken;

        if (!token) {
          return res.status(401).json({ error: 'Unauthorized: Missing token.' });
        }

        let decoded: any;
        try {
          decoded = await verifyToken(token);
        } catch {
          return res.status(401).json({ error: 'Unauthorized: Invalid token.' });
        }
        if (!decoded?.uid) {
          return res.status(401).json({ error: 'Unauthorized: Missing user identity.' });
        }
        if (decoded.email_verified !== true) {
          return res.status(403).json({
            error: 'Email verification is required before accessing this feature.',
            code: 'email_not_verified',
          });
        }

        const uid = decoded.uid;
        recordUserToken(uid, token);

        const roomId = bodyObj.roomId;
        if (!isValidSafeId(roomId)) {
          return res.status(400).json({ error: 'Valid roomId is required.' });
        }
        const cleanRoomId = roomId.trim();

        if (activeWsController) {
          activeWsController.markUserLeftRoom(cleanRoomId, uid);
        }

        const remainingWsPeerUids = activeWsController
          ? activeWsController.getRoomPeerUids(cleanRoomId).filter(id => id !== uid)
          : [];

        const result = await handleServerRoomDisconnectCleanup({
          roomId: cleanRoomId,
          uid,
          remainingWsPeerUids,
          explicitLeave: true,
          explicitIdToken: token,
        });

        return res.json({
          success: true,
          roomId: cleanRoomId,
          ...result,
        });
      } catch (err: any) {
        console.warn('[Beacon Leave Notice]:', err?.message || err);
        return res.status(500).json({ error: err?.message || 'Failed to process room leave' });
      }
    }
  );

  app.post('/api/media/sign', async (req, res) => {
    try {
      const authUser = await requireAuthUser(req, res);
      if (!authUser) return;
      const uid = authUser.uid;

      if (
        !(await enforceRateLimit(
          `media_sign:${uid}`,
          30,
          60_000,
          res,
          'Too many media upload signature requests. Please try again shortly.'
        ))
      ) {
        return;
      }

      const {
        folder,
        conversationId,
        fileName,
        mimeType,
        fileSize,
        resourceType = 'auto',
        params,
        userId: requestedUserId,
      } = req.body || {};

      // Reject path manipulation and folder injection attempts strictly
      if (
        typeof folder !== 'string' ||
        folder.includes('..') ||
        folder.includes('/') ||
        folder.includes('\\')
      ) {
        return res.status(400).json({ error: 'Invalid upload folder parameter.' });
      }

      const allowedFolders = ['nixtalk_chats', 'nixtalk_stories', 'nixtalk_profiles'];
      if (!allowedFolders.includes(folder)) {
        return res.status(400).json({ error: `Invalid folder. Allowed: ${allowedFolders.join(', ')}` });
      }

      // Reject arbitrary client-injected Cloudinary signing parameters
      if (params !== undefined) {
        if (
          params === null ||
          typeof params !== 'object' ||
          Array.isArray(params) ||
          Object.keys(params).length > 0
        ) {
          return res.status(400).json({
            error: 'Arbitrary Cloudinary signature parameters are not permitted.',
          });
        }
      }

      const allowedResourceTypes = ['image', 'video', 'raw', 'auto'];
      let safeResourceType = String(resourceType || 'auto').trim();
      if (!allowedResourceTypes.includes(safeResourceType)) {
        return res.status(400).json({ error: 'Invalid media resourceType.' });
      }

      // Validate file metadata strictly before signing
      const parsedSize = Number(fileSize);
      if (
        typeof fileName !== 'string' ||
        !fileName.trim() ||
        typeof mimeType !== 'string' ||
        !mimeType.trim() ||
        !Number.isFinite(parsedSize) ||
        parsedSize <= 0
      ) {
        return res.status(400).json({
          error: 'Valid fileName, mimeType, and fileSize are required for upload authorization.',
        });
      }

      const fileValidation = isAllowedAttachmentFile(mimeType, fileName, parsedSize);
      if (!fileValidation.valid) {
        return res.status(400).json({ error: fileValidation.error || 'Unsupported file metadata.' });
      }

      let scopedFolder = '';

      if (folder === 'nixtalk_chats') {
        const convValidation = validateConversationId(conversationId);
        if (!convValidation.valid || String(conversationId).trim() === 'room-attachment') {
          return res.status(convValidation.statusCode || 400).json({
            error: convValidation.error || 'Valid conversationId or roomId is required.',
          });
        }
        const cleanConvId = String(conversationId).trim();

        const authResult = await verifyAttachmentAuthorization({
          conversationId: cleanConvId,
          callerUid: uid,
          lookupConversationDoc: (cId: string) => fetchConversationSnapshot(cId, authUser.token),
          lookupRoomDoc: (rId: string) => fetchRoomSnapshot(rId, authUser.token),
          checkDirectAllowed: async (uA: string, uB: string) => {
            const blk = await checkDirectPairBlocked(uA, uB, authUser.token);
            return blk.blocked ? { allowed: false, reason: blk.reason } : { allowed: true };
          },
        });

        if (!authResult.authorized) {
          return res.status(authResult.statusCode).json({ error: authResult.reason });
        }

        scopedFolder = `nixtalk_chats/${cleanConvId}`;
      } else if (folder === 'nixtalk_profiles') {
        if (requestedUserId && requestedUserId !== uid) {
          return res.status(403).json({
            error: 'Forbidden: Profile photos can only be signed for your own account.',
          });
        }
        const lowerMime = mimeType.toLowerCase().trim().split(';')[0];
        if (!['image/jpeg', 'image/jpg', 'image/png', 'image/webp'].includes(lowerMime)) {
          return res.status(400).json({
            error: 'Profile photo uploads only support JPG, PNG, or WebP images.',
          });
        }
        if (parsedSize > 5 * 1024 * 1024) {
          return res.status(400).json({
            error: 'Profile photo exceeds the 5 MB size limit.',
          });
        }
        safeResourceType = 'image';
        scopedFolder = `nixtalk_profiles/${uid}`;
      } else {
        // nixtalk_stories: strictly scoped to caller UID, images/videos only
        if (requestedUserId && requestedUserId !== uid) {
          return res.status(403).json({
            error: 'Forbidden: Stories uploads can only be signed for your own account.',
          });
        }
        const lowerMime = mimeType.toLowerCase().trim();
        if (!lowerMime.startsWith('image/') && !lowerMime.startsWith('video/')) {
          return res.status(400).json({
            error: 'Stories media uploads only support image or video files.',
          });
        }
        scopedFolder = `nixtalk_stories/${uid}`;
      }

      const { cloudName, apiKey, apiSecret } = getCloudinaryConfig();

      if (!cloudName || !apiKey || !apiSecret) {
        return res.status(503).json({
          error: 'Cloudinary server configuration missing.',
        });
      }

      const cloudinary = (await import('cloudinary')).v2;
      const timestamp = Math.round(getNow() / 1000);

      // Strict allowlist — only folder & timestamp bound server-side
      const signatureParams = {
        folder: scopedFolder,
        timestamp,
      };

      const signature = cloudinary.utils.api_sign_request(signatureParams, apiSecret);

      return res.json({
        signature,
        timestamp,
        cloudName,
        apiKey,
        folder: scopedFolder,
        resourceType: safeResourceType,
      });
    } catch (err: any) {
      const statusCode = err?.statusCode === 403 ? 403 : err?.statusCode === 503 ? 503 : 500;
      console.error('[Media Sign Error]:', err);
      return res.status(statusCode).json({ error: err?.message || 'Failed to generate media signature' });
    }
  });

  const rewardLocks = new Map<string, Promise<void>>();

  async function withRewardLock<T>(lockKey: string, fn: () => Promise<T>): Promise<T> {
    const prev = rewardLocks.get(lockKey) || Promise.resolve();
    let releaseLocal!: () => void;
    const next = new Promise<void>(resolve => {
      releaseLocal = resolve;
    });
    const chained = prev.then(() => next, () => next);
    rewardLocks.set(lockKey, chained);
    await prev.catch(() => {});

    const db = getDb();
    let lockRef: any = null;
    let ownerToken = '';
    let acquiredDistributed = false;

    try {
      if (db && typeof db.runTransaction === 'function') {
        const lockDocId = crypto.createHash('sha256').update(lockKey).digest('hex').slice(0, 48);
        lockRef = db.doc(`distributedLocks/${lockDocId}`);
        ownerToken = crypto.randomBytes(12).toString('hex');
        const leaseTtlMs = 15_000;
        const maxWaitMs = 10_000;
        const startWallMs = Date.now();

        while (!acquiredDistributed) {
          let txSupported = true;
          let gotLease = false;
          try {
            await db.runTransaction(async (tx: any) => {
              if (typeof tx.set !== 'function') {
                txSupported = false;
                return;
              }
              const now = getNow();
              const snap = await tx.get(lockRef);
              const existing = snap.exists ? snap.data() || {} : null;
              if (!existing || Number(existing.expiresAtMs || 0) <= now || existing.ownerToken === ownerToken) {
                tx.set(lockRef, {
                  lockKey,
                  ownerToken,
                  expiresAtMs: now + leaseTtlMs,
                  acquiredAtMs: now,
                });
                gotLease = true;
              }
            });
          } catch {
            txSupported = false;
          }

          if (!txSupported) {
            break;
          }
          if (gotLease) {
            acquiredDistributed = true;
            break;
          }
          if (Date.now() - startWallMs >= maxWaitMs) {
            const err: any = new Error('Resource is currently busy. Please retry.');
            err.statusCode = 409;
            err.code = 'lock_timeout';
            throw err;
          }
          await new Promise(resolve => setTimeout(resolve, 15 + Math.floor(Math.random() * 15)));
        }
      }

      return await fn();
    } finally {
      if (acquiredDistributed && lockRef && db && typeof db.runTransaction === 'function') {
        try {
          await db.runTransaction(async (tx: any) => {
            if (typeof tx.delete !== 'function') return;
            const snap = await tx.get(lockRef);
            if (snap.exists && snap.data()?.ownerToken === ownerToken) {
              tx.delete(lockRef);
            }
          });
        } catch {
          // Best-effort lease release; expires via TTL otherwise
        }
      }
      releaseLocal();
      if (rewardLocks.get(lockKey) === chained) {
        rewardLocks.delete(lockKey);
      }
    }
  }

  app.post('/api/rewards/activity-heartbeat', async (req, res) => {
    try {
      const authUser = await requireAuthUser(req, res);
      if (!authUser) return;
      const userId = authUser.uid;

      const body = req.body || {};
      if (body.userId !== undefined && body.userId !== userId) {
        return res.status(403).json({ error: 'Forbidden: Cannot record active time for another user.' });
      }

      const rawAction = typeof body.action === 'string' ? body.action.trim() : 'heartbeat';
      if (!['start', 'heartbeat', 'stop'].includes(rawAction)) {
        return res.status(400).json({ error: 'Invalid activity action.' });
      }

      const rawSessionType = typeof body.sessionType === 'string' ? body.sessionType.trim() : 'app';
      const rawSessionId = typeof body.sessionId === 'string' ? body.sessionId.trim() : '';

      if (
        !(await enforceRateLimit(
          `reward_hb:${userId}`,
          60,
          60_000,
          res,
          'Too many activity heartbeats. Please wait a moment.'
        ))
      ) {
        return;
      }

      const db = getDb();
      if (!db) {
        return res.status(503).json({ error: 'Rewards database unavailable.' });
      }

      if (adminFirestoreDenied) {
        return res.status(503).json({
          error: 'Rewards service temporarily unavailable due to Firestore permissions.',
          code: 'firestore_permission_denied',
        });
      }

      const result = await recordActivityHeartbeat({
        db,
        userId,
        action: rawAction as 'start' | 'heartbeat' | 'stop',
        sessionId: rawSessionId,
        sessionType: rawSessionType,
        nowMs: getNow(),
        withLock: withRewardLock,
      });

      return res.json({ success: true, ...result });
    } catch (err: any) {
      if (isAdminPermissionDenied(err)) {
        if (!adminFirestoreDenied) {
          adminFirestoreDenied = true;
          console.warn(
            '[Activity Heartbeat]: Firestore Admin permission denied; pausing server-side heartbeat tracking for this runtime.'
          );
        }
        return res.status(503).json({
          error: 'Rewards service temporarily unavailable due to Firestore permissions.',
          code: 'firestore_permission_denied',
        });
      }
      if (typeof err?.statusCode === 'number') {
        return res.status(err.statusCode).json({ error: err.message, ...(err.code ? { code: err.code } : {}) });
      }
      console.error('[Activity Heartbeat Error]:', err?.message || err);
      return res.status(500).json({ error: 'Failed to record activity heartbeat.' });
    }
  });

  app.post('/api/rewards/claim', async (req, res) => {
    try {
      const authUser = await requireAuthUser(req, res);
      if (!authUser) return;
      const userId = authUser.uid;
      const body = req.body || {};

      if (
        (body.userId !== undefined && body.userId !== userId) ||
        (body.targetUserId !== undefined && body.targetUserId !== userId)
      ) {
        return res.status(403).json({ error: 'Forbidden: You can only claim daily rewards for your own account.' });
      }

      if (
        !(await enforceRateLimit(
          `reward_claim:${userId}`,
          10,
          60_000,
          res,
          'Too many daily reward claim attempts. Please try again shortly.'
        ))
      ) {
        return;
      }

      const db = getDb();
      if (!db) {
        return res.status(503).json({ error: 'Rewards database unavailable.' });
      }

      const result = await claimDailyReward({
        db,
        userId,
        nowMs: getNow(),
        withLock: withRewardLock,
      });

      return res.json({
        success: true,
        message: 'Reward claimed successfully',
        diamondsEarned: result.diamondsEarned,
      });
    } catch (err: any) {
      if (isAdminPermissionDenied(err)) {
        console.error('[Reward Claim Error]: Firestore Admin permission denied.');
        return res.status(503).json({ error: 'Rewards service is temporarily unavailable.' });
      }
      if (typeof err?.statusCode === 'number') {
        return res.status(err.statusCode).json({ error: err.message, ...(err.code ? { code: err.code } : {}) });
      }
      console.error('[Reward Claim Error]:', err?.message || err);
      return res.status(500).json({ error: 'Failed to claim reward' });
    }
  });

  app.post('/api/rewards/follower', async (req, res) => {
    try {
      const authUser = await requireAuthUser(req, res);
      if (!authUser) return;
      const followerUid = authUser.uid;

      const body = req.body || {};
      if (body.followerUid !== undefined && body.followerUid !== followerUid) {
        return res.status(403).json({ error: 'Forbidden: Cannot claim follower bonus on behalf of another user.' });
      }

      const rawTargetUserId = body.targetUserId;
      if (!isValidSafeId(rawTargetUserId)) {
        return res.status(400).json({ error: 'Invalid targetUserId.' });
      }
      const targetUserId = rawTargetUserId.trim();
      if (targetUserId === followerUid) {
        return res.status(400).json({ error: 'Invalid targetUserId: Cannot reward self-follow.' });
      }

      if (
        !(await enforceRateLimit(
          `reward_follower:${followerUid}`,
          20,
          60_000,
          res,
          'Too many follower reward requests. Please try again shortly.'
        ))
      ) {
        return;
      }

      const db = getDb();
      if (!db) {
        return res.status(503).json({ error: 'Rewards database unavailable.' });
      }

      const result = await claimFollowerSingleBonus({
        db,
        followerUid,
        targetUserId,
        withLock: withRewardLock,
      });

      return res.json({
        success: true,
        message: 'Follower reward processed',
        diamondsEarned: result.diamondsEarned,
      });
    } catch (err: any) {
      if (isAdminPermissionDenied(err)) {
        console.error('[Follower Reward Error]: Firestore Admin permission denied.');
        return res.status(503).json({ error: 'Rewards service is temporarily unavailable.' });
      }
      if (typeof err?.statusCode === 'number') {
        return res.status(err.statusCode).json({ error: err.message, ...(err.code ? { code: err.code } : {}) });
      }
      console.error('[Follower Reward Error]:', err?.message || err);
      return res.status(500).json({ error: 'Failed to process follower reward' });
    }
  });

  registerEconomyRoutes({
    app,
    getDb,
    getNow,
    requireAuthUser,
    withLock: withRewardLock,
    enforceRateLimit,
    isAdminPermissionDenied,
    paymentWebhookSecrets: options.paymentWebhookSecrets,
    isProduction,
  });

  if (!isProduction) {
    try {
      const [ledgerMod, domainMod, paddleMod, purchaseMod, routesMod] = await Promise.all([
        import('./server/previewFinancial/ledgerAdapter'),
        import('./server/previewFinancial/domainService'),
        import('./server/previewFinancial/paddleSandboxAdapter'),
        import('./server/previewFinancial/diamondPurchaseService'),
        import('./server/previewFinancial/previewFinancialRoutes'),
      ]);
      const previewNs = process.env.PREVIEW_FINANCIAL_NAMESPACE || 'preview_nixtalk_v1';
      const blnkUrl = (process.env.BLNK_API_URL || '').trim();
      const blnkKey = (process.env.BLNK_API_KEY || '').trim();
      const previewLedger =
        blnkUrl && blnkKey
          ? new ledgerMod.BlnkHttpLedgerAdapter({
              baseUrl: blnkUrl,
              apiKey: blnkKey,
              ledgerId: (process.env.BLNK_LEDGER_ID || '').trim() || undefined,
              namespace: previewNs,
            })
          : new ledgerMod.IsolatedPreviewDoubleEntryLedger({
              namespace: previewNs,
              getNow,
            });
      const previewDomain = new domainMod.PreviewFinancialDomainService(previewLedger);
      const previewPaddle = new paddleMod.PaddleSandboxProcessor(previewLedger);
      const previewPurchases = new purchaseMod.PreviewDiamondPurchaseService(
        previewLedger,
        previewDomain,
        {
          paddleVirtualCurrencyWrittenApproval: false,
          getNow,
        }
      );

      routesMod.registerPreviewFinancialRoutes({
        app,
        ledger: previewLedger,
        domain: previewDomain,
        paddle: previewPaddle,
        purchases: previewPurchases,
        isProduction: false,
        requireAuthUser: async (req, res) => {
          const authUser = await requireAuthUser(req, res);
          if (!authUser) return null;
          return { uid: authUser.uid, isAdmin: Boolean(authUser.decoded?.admin) };
        },
        enforceRateLimit,
      });
    } catch (err: any) {
      console.warn('[NixTalk Preview Financial] Failed to mount preview routes:', err?.message || err);
    }
  }

  registerDiscoverRoutes({
    app,
    getNow,
    requireAuthUser,
    enforceRateLimit,
    fetchFirestoreDocWithFallback,
    fetchCollectionDocsWithFallback,
    queryDiscoverablePublicProfilesWithFallback,
    queryDiscoverableRoomsWithFallback,
    isAdminPermissionDenied,
  });

  // ----------------------------------------------------
  // 6. Secure Direct Messaging & Delivery Receipts
  // ----------------------------------------------------
  interface MessagingPermissionResult {
    allowed: boolean;
    status?:
      | 'allowed'
      | 'invitation_required'
      | 'follow_required'
      | 'blocked'
      | 'permission_revoked'
      | 'recipient_restricted';
    reason?: string;
    policy: 'mutual_followers' | 'following' | 'followers' | 'everyone' | 'nobody';
    permissionSource?: 'policy' | 'invitation_permission' | 'blocked' | 'self' | 'restricted';
    canSendInvitation?: boolean;
    requiresFollow?: boolean;
    isBlocked?: boolean;
  }

  function normalizePolicyServer(raw?: string | null): 'mutual_followers' | 'following' | 'followers' | 'everyone' | 'nobody' {
    if (!raw) return 'mutual_followers';
    if (raw === 'followers_only' || raw === 'followers') return 'followers';
    if (raw === 'everyone' || raw === 'nobody' || raw === 'mutual_followers' || raw === 'following') {
      return raw;
    }
    return 'mutual_followers';
  }

  async function evaluateMessagingPermission(
    db: FirebaseFirestore.Firestore,
    senderUid: string,
    targetUid: string
  ): Promise<MessagingPermissionResult> {
    if (senderUid === targetUid) {
      return { allowed: false, status: 'recipient_restricted', reason: 'You cannot message or call yourself.', policy: 'nobody', permissionSource: 'self', canSendInvitation: false };
    }

    // 1. Check if sender is blocked by target OR target blocked by sender (blocks ALWAYS override invitations)
    const [senderBlockedDoc, targetBlockedDoc] = await Promise.all([
      db.doc(`users/${targetUid}/blocks/${senderUid}`).get(),
      db.doc(`users/${senderUid}/blocks/${targetUid}`).get(),
    ]);

    if (senderBlockedDoc.exists) {
      return { allowed: false, status: 'blocked', reason: 'You cannot view chats, message, or call this user.', policy: 'nobody', permissionSource: 'blocked', canSendInvitation: false, isBlocked: true };
    }
    if (targetBlockedDoc.exists) {
      return { allowed: false, status: 'blocked', reason: 'You have blocked this user. Unblock them to message or call.', policy: 'nobody', permissionSource: 'blocked', canSendInvitation: false, isBlocked: true };
    }

    const sortedPair = [senderUid, targetUid].sort();
    const pairId = `${sortedPair[0]}_${sortedPair[1]}`;

    // 2. Fetch target user's policy, optional subcollection privacy doc, and pair-scoped conversationPermission
    const [targetDoc, targetPrivacyDoc, pairPermDoc] = await Promise.all([
      db.doc(`users/${targetUid}`).get(),
      db.doc(`users/${targetUid}/privacy/settings`).get().catch(() => null),
      db.doc(`conversationPermissions/${pairId}`).get().catch(() => null),
    ]);

    const targetData = targetDoc.exists ? targetDoc.data() : null;
    const subPrivacyData = targetPrivacyDoc && targetPrivacyDoc.exists ? targetPrivacyDoc.data() : null;
    const rawPolicy = targetData?.messagePrivacy || subPrivacyData?.messagePrivacy || 'mutual_followers';
    const policy = normalizePolicyServer(rawPolicy);

    if (pairPermDoc && pairPermDoc.exists && pairPermDoc.data()?.status === 'active') {
      return {
        allowed: true,
        status: 'allowed',
        policy,
        permissionSource: 'invitation_permission',
        canSendInvitation: false,
        requiresFollow: false,
        isBlocked: false,
      };
    }

    const isRevoked = Boolean(pairPermDoc && pairPermDoc.exists && pairPermDoc.data()?.status === 'revoked');

    if (policy === 'nobody') {
      return {
        allowed: false,
        status: isRevoked ? 'permission_revoked' : 'invitation_required',
        reason: isRevoked
          ? 'Private conversation permission was revoked. Send a new conversation invitation to reconnect.'
          : 'You cannot text or call this user directly because they only accept private conversations through an invitation.',
        policy: 'nobody',
        permissionSource: 'restricted',
        canSendInvitation: true,
      };
    }

    if (policy === 'everyone') {
      return { allowed: true, status: 'allowed', policy: 'everyone', permissionSource: 'policy' };
    }

    // 3. For 'mutual_followers': verify both follow each other
    if (policy === 'mutual_followers') {
      const [targetFollowsSender, senderFollowsTarget] = await Promise.all([
        db.doc(`users/${senderUid}/followers/${targetUid}`).get(),
        db.doc(`users/${targetUid}/followers/${senderUid}`).get(),
      ]);

      const isMutual = targetFollowsSender.exists && senderFollowsTarget.exists;
      if (!isMutual) {
        const requiresFollow = !senderFollowsTarget.exists;
        return {
          allowed: false,
          status: isRevoked ? 'permission_revoked' : requiresFollow ? 'follow_required' : 'invitation_required',
          reason: 'Direct messages, voice calls, and video calls to this user require mutual following or an accepted conversation invitation.',
          policy: 'mutual_followers',
          permissionSource: 'restricted',
          canSendInvitation: true,
          requiresFollow,
        };
      }
      return { allowed: true, status: 'allowed', policy: 'mutual_followers', permissionSource: 'policy' };
    }

    // 4. For 'following': verify target follows sender
    if (policy === 'following') {
      const targetFollowsSender = await db.doc(`users/${senderUid}/followers/${targetUid}`).get();
      if (!targetFollowsSender.exists) {
        return {
          allowed: false,
          status: isRevoked ? 'permission_revoked' : 'invitation_required',
          reason: 'This user only allows direct communication from people they follow. You can send them a conversation invitation.',
          policy: 'following',
          permissionSource: 'restricted',
          canSendInvitation: true,
        };
      }
      return { allowed: true, status: 'allowed', policy: 'following', permissionSource: 'policy' };
    }

    // 5. For 'followers': verify sender follows target
    if (policy === 'followers') {
      const senderFollowsTarget = await db.doc(`users/${targetUid}/followers/${senderUid}`).get();
      if (!senderFollowsTarget.exists) {
        return {
          allowed: false,
          status: isRevoked ? 'permission_revoked' : 'follow_required',
          reason: 'This user only allows messages and calls from their followers. Follow them first or send a conversation invitation.',
          policy: 'followers',
          permissionSource: 'restricted',
          canSendInvitation: true,
          requiresFollow: true,
        };
      }
      return { allowed: true, status: 'allowed', policy: 'followers', permissionSource: 'policy' };
    }

    return {
      allowed: false,
      status: 'recipient_restricted',
      reason: 'Direct communication is restricted by this user\'s privacy settings.',
      policy: 'nobody',
      permissionSource: 'restricted',
      canSendInvitation: true,
    };
  }

  async function evaluateMessagingPermissionWithRest(
    senderUid: string,
    targetUid: string,
    idToken: string
  ): Promise<MessagingPermissionResult> {
    if (senderUid === targetUid) {
      return {
        allowed: false,
        status: 'recipient_restricted',
        reason: 'You cannot message or call yourself.',
        policy: 'nobody',
        permissionSource: 'self',
        canSendInvitation: false,
      };
    }

    const [senderBlockedDoc, targetBlockedDoc] = await Promise.all([
      fetchFirestoreDocWithFallback(`users/${targetUid}/blocks/${senderUid}`, idToken),
      fetchFirestoreDocWithFallback(`users/${senderUid}/blocks/${targetUid}`, idToken),
    ]);

    if (senderBlockedDoc.exists) {
      return {
        allowed: false,
        status: 'blocked',
        reason: 'You cannot view chats, message, or call this user.',
        policy: 'nobody',
        permissionSource: 'blocked',
        canSendInvitation: false,
        isBlocked: true,
      };
    }
    if (targetBlockedDoc.exists) {
      return {
        allowed: false,
        status: 'blocked',
        reason: 'You have blocked this user. Unblock them to message or call.',
        policy: 'nobody',
        permissionSource: 'blocked',
        canSendInvitation: false,
        isBlocked: true,
      };
    }

    const sortedPair = [senderUid, targetUid].sort();
    const pairId = `${sortedPair[0]}_${sortedPair[1]}`;

    const [targetDoc, targetPrivacyDoc, pairPermDoc] = await Promise.all([
      fetchFirestoreDocWithFallback(`users/${targetUid}`, idToken),
      fetchFirestoreDocWithFallback(`users/${targetUid}/privacy/settings`, idToken).catch(() => ({
        exists: false,
        data: null,
      })),
      fetchFirestoreDocWithFallback(`conversationPermissions/${pairId}`, idToken).catch(() => ({
        exists: false,
        data: null,
      })),
    ]);

    const rawPolicy = targetDoc.data?.messagePrivacy || targetPrivacyDoc.data?.messagePrivacy || 'mutual_followers';
    const policy = normalizePolicyServer(rawPolicy);

    if (pairPermDoc.exists && pairPermDoc.data?.status === 'active') {
      return {
        allowed: true,
        status: 'allowed',
        policy,
        permissionSource: 'invitation_permission',
        canSendInvitation: false,
        requiresFollow: false,
        isBlocked: false,
      };
    }

    const isRevoked = Boolean(pairPermDoc.exists && pairPermDoc.data?.status === 'revoked');

    if (policy === 'nobody') {
      return {
        allowed: false,
        status: isRevoked ? 'permission_revoked' : 'invitation_required',
        reason: isRevoked
          ? 'Private conversation permission was revoked. Send a new conversation invitation to reconnect.'
          : 'You cannot text or call this user directly because they only accept private conversations through an invitation.',
        policy: 'nobody',
        permissionSource: 'restricted',
        canSendInvitation: true,
      };
    }

    if (policy === 'everyone') {
      return { allowed: true, status: 'allowed', policy: 'everyone', permissionSource: 'policy' };
    }

    if (policy === 'mutual_followers') {
      const [targetFollowsSender, senderFollowsTarget] = await Promise.all([
        fetchFirestoreDocWithFallback(`users/${senderUid}/followers/${targetUid}`, idToken),
        fetchFirestoreDocWithFallback(`users/${targetUid}/followers/${senderUid}`, idToken),
      ]);

      const isMutual = targetFollowsSender.exists && senderFollowsTarget.exists;
      if (!isMutual) {
        const requiresFollow = !senderFollowsTarget.exists;
        return {
          allowed: false,
          status: isRevoked ? 'permission_revoked' : requiresFollow ? 'follow_required' : 'invitation_required',
          reason: 'Direct messages, voice calls, and video calls to this user require mutual following or an accepted conversation invitation.',
          policy: 'mutual_followers',
          permissionSource: 'restricted',
          canSendInvitation: true,
          requiresFollow,
        };
      }
      return { allowed: true, status: 'allowed', policy: 'mutual_followers', permissionSource: 'policy' };
    }

    if (policy === 'following') {
      const targetFollowsSender = await fetchFirestoreDocWithFallback(
        `users/${senderUid}/followers/${targetUid}`,
        idToken
      );
      if (!targetFollowsSender.exists) {
        return {
          allowed: false,
          status: isRevoked ? 'permission_revoked' : 'invitation_required',
          reason: 'This user only allows direct communication from people they follow. You can send them a conversation invitation.',
          policy: 'following',
          permissionSource: 'restricted',
          canSendInvitation: true,
        };
      }
      return { allowed: true, status: 'allowed', policy: 'following', permissionSource: 'policy' };
    }

    if (policy === 'followers') {
      const senderFollowsTarget = await fetchFirestoreDocWithFallback(
        `users/${targetUid}/followers/${senderUid}`,
        idToken
      );
      if (!senderFollowsTarget.exists) {
        return {
          allowed: false,
          status: isRevoked ? 'permission_revoked' : 'follow_required',
          reason: 'This user only allows messages and calls from their followers. Follow them first or send a conversation invitation.',
          policy: 'followers',
          permissionSource: 'restricted',
          canSendInvitation: true,
          requiresFollow: true,
        };
      }
      return { allowed: true, status: 'allowed', policy: 'followers', permissionSource: 'policy' };
    }

    return {
      allowed: false,
      status: 'recipient_restricted',
      reason: 'Direct communication is restricted by this user\'s privacy settings.',
      policy: 'nobody',
      permissionSource: 'restricted',
      canSendInvitation: true,
    };
  }

  // Check messaging permission before composing or sending (Fail-Closed)
  app.post('/api/messages/check-permission', async (req, res) => {
    try {
      const authUser = await requireAuthUser(req, res);
      if (!authUser) return;
      const senderUid = authUser.uid;

      const { targetUid } = req.body || {};
      if (
        !targetUid ||
        typeof targetUid !== 'string' ||
        !targetUid.trim() ||
        targetUid.includes('/') ||
        targetUid.includes('..')
      ) {
        return res.status(400).json({ error: 'Valid targetUid is required' });
      }
      const cleanTargetUid = targetUid.trim();

      const db = getDb();
      if (db) {
        try {
          const result = await evaluateMessagingPermission(db, senderUid, cleanTargetUid);
          return res.json(result);
        } catch (adminErr: any) {
          const isPerm =
            adminErr?.code === 7 ||
            String(adminErr?.message || '').includes('PERMISSION_DENIED') ||
            String(adminErr?.message || '').includes('Missing or insufficient permissions');
          if (!isPerm) {
            throw adminErr;
          }
        }
      }

      const restResult = await evaluateMessagingPermissionWithRest(senderUid, cleanTargetUid, authUser.token);
      return res.json(restResult);
    } catch (err: any) {
      const statusCode = err?.statusCode === 403 ? 403 : 503;
      console.error('[Check Permission Fail-Closed]:', err?.message || err);
      return res.status(statusCode).json({
        allowed: false,
        unavailable: statusCode === 503,
        status: 'recipient_restricted',
        policy: 'nobody',
        permissionSource: 'restricted',
        canSendInvitation: false,
        error:
          statusCode === 403
            ? 'Direct communication permission check was denied by security rules.'
            : 'Messaging permission verification is temporarily unavailable.',
      });
    }
  });

  const isValidDocSegment = (raw: unknown): raw is string =>
    typeof raw === 'string' && raw.trim().length > 0 && raw.trim().length <= 128 && !raw.includes('/') && !raw.includes('..');

  // Secure direct message send endpoint
  app.post('/api/messages/send-direct', async (req, res) => {
    try {
      const authUser = await requireAuthUser(req, res);
      if (!authUser) return;
      const senderUid = authUser.uid;

      if (
        !(await enforceRateLimit(
          `msg_send:${senderUid}`,
          60,
          60_000,
          res,
          'Too many messages sent. Please slow down and try again.'
        ))
      ) {
        return;
      }

      const { recipientUid, content, attachment, senderProfile, replyTo, clientMessageId } = req.body || {};
      const validClientMsgId =
        typeof clientMessageId === 'string' && /^[a-zA-Z0-9_-]{8,128}$/.test(clientMessageId)
          ? clientMessageId
          : null;
      if (!isValidDocSegment(recipientUid) || recipientUid.trim() === senderUid) {
        return res.status(400).json({ error: 'Valid recipientUid is required' });
      }
      const cleanRecipientUid = recipientUid.trim();

      let cleanContent = (typeof content === 'string' ? content : '').trim();
      if (!cleanContent && !attachment) {
        return res.status(400).json({ error: 'Message content or attachment is required' });
      }
      if (!cleanContent && attachment) {
        cleanContent =
          attachment.type === 'audio'
            ? '🎵 Voice Message'
            : attachment.type === 'video'
            ? '🎥 Video'
            : attachment.type === 'image'
            ? '📷 Photo'
            : '📄 Document';
      }
      if (cleanContent.length > 5000) {
        return res.status(400).json({ error: 'Message content exceeds maximum 5000 characters' });
      }

      const db = getDb();
      let adminUnavailable = !db;
      let permission: MessagingPermissionResult | null = null;

      if (db) {
        try {
          permission = await evaluateMessagingPermission(db, senderUid, cleanRecipientUid);
        } catch (adminErr: any) {
          if (!isAdminPermissionError(adminErr)) {
            throw adminErr;
          }
          adminUnavailable = true;
        }
      }

      if (adminUnavailable) {
        permission = await evaluateMessagingPermissionWithRest(senderUid, cleanRecipientUid, authUser.token);
      }

      if (!permission || !permission.allowed) {
        return res.status(403).json({
          error: permission?.reason || 'You do not have permission to message this user.',
          policy: permission?.policy || 'nobody',
        });
      }

      if (adminUnavailable || !db) {
        return res.status(503).json({
          success: false,
          delegatedToClient: true,
          error: 'Server admin Firestore unavailable; authenticated client Firestore write required.',
        });
      }

      const sorted = [senderUid, cleanRecipientUid].sort();
      const conversationId = `direct_${sorted[0]}_${sorted[1]}`;
      const convRef = db.doc(`conversations/${conversationId}`);
      const messagesCol = convRef.collection('messages');
      const messageDocRef = validClientMsgId ? messagesCol.doc(validClientMsgId) : messagesCol.doc();

      const senderName = senderProfile?.displayName || authUser.decoded?.name || 'Learner';
      const senderPhotoURL = senderProfile?.photoURL || authUser.decoded?.picture || '';
      const now = FieldValue.serverTimestamp();

      const messagePayload: Record<string, any> = {
        id: messageDocRef.id,
        ...(validClientMsgId ? { clientMessageId: validClientMsgId } : {}),
        conversationId,
        senderId: senderUid,
        senderName,
        senderPhotoURL,
        content: cleanContent,
        timestamp: now,
        status: 'sent',
        deliveredTo: [],
        deliveredAtMap: {},
        readBy: [senderUid],
        readAtMap: { [senderUid]: now },
        attachment: attachment || null,
      };

      if (replyTo) {
        messagePayload.replyTo = replyTo;
      }

      let idempotentExistingExpiresAt: number | null = null;
      await db.runTransaction(async (transaction) => {
        if (validClientMsgId) {
          const existingMsgDoc = await transaction.get(messageDocRef);
          if (existingMsgDoc.exists) {
            const existingData = existingMsgDoc.data();
            if (existingData?.senderId === senderUid) {
              idempotentExistingExpiresAt = typeof existingData.expiresAt === 'number' ? existingData.expiresAt : null;
              return;
            }
          }
        }

        const convDoc = await transaction.get(convRef);
        if (!convDoc.exists) {
          const recipientDoc = await transaction.get(db.doc(`users/${cleanRecipientUid}`));
          const recipientData = recipientDoc.exists ? recipientDoc.data() : null;

          transaction.set(convRef, {
            id: conversationId,
            isGroup: false,
            name: recipientData?.displayName || 'Language Partner',
            photoURL: recipientData?.photoURL || '',
            participantUids: [senderUid, cleanRecipientUid],
            participants: {
              [senderUid]: {
                displayName: senderName,
                photoURL: senderPhotoURL,
                email: authUser.decoded?.email || '',
              },
              [cleanRecipientUid]: {
                displayName: recipientData?.displayName || 'Partner',
                photoURL: recipientData?.photoURL || '',
                email: recipientData?.email || '',
              },
            },
            adminUids: [],
            lastMessage: cleanContent || (attachment ? '[Attachment]' : 'Message'),
            lastMessageSenderId: senderUid,
            lastMessageSenderName: senderName,
            lastMessageTime: now,
            unreadCounts: {
              [senderUid]: 0,
              [cleanRecipientUid]: 1,
            },
            retentionMode: 'saved',
            createdAt: now,
            updatedAt: now,
          });
        } else {
          const existingConv = convDoc.data() || {};
          const sess = existingConv.temporarySession;
          const isTempRetentionMode =
            existingConv.retentionMode === 'temporary_messages' ||
            existingConv.retentionMode === 'temporary';
          if (
            isTempRetentionMode &&
            sess &&
            sess.status &&
            (sess.status === 'ended' || (sess.status === 'active' && typeof sess.endsAt === 'number' && sess.endsAt <= getNow()))
          ) {
            throw new Error('SESSION_LOCKED: This temporary session has ended. Start a new session to send messages.');
          }
          const ttlMins =
            existingConv.retentionMode === 'saved'
              ? 0
              : existingConv.retentionMode === 'temporary_messages' || existingConv.retentionMode === 'temporary'
              ? typeof existingConv.retentionMinutes === 'number' && existingConv.retentionMinutes > 0
                ? existingConv.retentionMinutes
                : typeof existingConv.retentionPolicy?.global === 'number' && existingConv.retentionPolicy.global > 0
                ? existingConv.retentionPolicy.global
                : 1440
              : typeof existingConv.retentionMinutes === 'number' && existingConv.retentionMinutes > 0
              ? existingConv.retentionMinutes
              : typeof existingConv.retentionPolicy?.global === 'number' && existingConv.retentionPolicy.global > 0
              ? existingConv.retentionPolicy.global
              : 0;
          if (ttlMins > 0) {
            messagePayload.expiresAt = getNow() + ttlMins * 60_000;
          }
          if (sess?.status === 'active' && sess.id) {
            messagePayload.sessionId = sess.id;
          }

          transaction.update(convRef, {
            lastMessage: cleanContent || (attachment ? '[Attachment]' : 'Message'),
            lastMessageSenderId: senderUid,
            lastMessageSenderName: senderName,
            lastMessageTime: now,
            updatedAt: now,
            [`unreadCounts.${cleanRecipientUid}`]: FieldValue.increment(1),
          });
        }

        transaction.set(messageDocRef, messagePayload);
      });

      console.log(`[Messaging]: Direct message sent from ${senderUid} to ${cleanRecipientUid} in ${conversationId}`);

      return res.json({
        success: true,
        messageId: messageDocRef.id,
        ...(validClientMsgId ? { clientMessageId: validClientMsgId } : {}),
        conversationId,
        status: 'sent',
        expiresAt: idempotentExistingExpiresAt ?? (messagePayload.expiresAt || null),
      });
    } catch (err: any) {
      if (err?.message?.includes('SESSION_LOCKED:')) {
        return res.status(403).json({
          error: err.message.replace('SESSION_LOCKED:', '').trim(),
          sessionLocked: true,
        });
      }
      if (isAdminPermissionError(err)) {
        return res.status(503).json({
          success: false,
          delegatedToClient: true,
          error: 'Server admin Firestore unavailable; authenticated client Firestore write required.',
        });
      }
      const statusCode = err?.statusCode === 403 ? 403 : err?.statusCode === 503 ? 503 : 500;
      console.error('[Send Direct Message Error]:', err);
      return res.status(statusCode).json({ error: err?.message || 'Failed to send message' });
    }
  });

  // Acknowledge delivery of messages (recipient received them in client)
  app.post('/api/messages/acknowledge-delivery', async (req, res) => {
    try {
      const authUser = await requireAuthUser(req, res);
      if (!authUser) return;
      const recipientUid = authUser.uid;

      if (!(await enforceRateLimit(`msg_ack:${recipientUid}`, 120, 60_000, res, 'Too many delivery acknowledgements.'))) {
        return;
      }

      const { conversationId, messageIds } = req.body || {};
      if (!isValidDocSegment(conversationId) || !Array.isArray(messageIds) || messageIds.length === 0) {
        return res.status(400).json({ error: 'Valid conversationId and non-empty messageIds array are required' });
      }
      const cleanConvId = conversationId.trim();

      const db = getDb();
      if (!db) {
        return res.status(503).json({ success: false, delegatedToClient: true, error: 'Server admin Firestore unavailable.' });
      }

      const convRef = db.doc(`conversations/${cleanConvId}`);
      const convDoc = await convRef.get();

      if (!convDoc.exists) {
        return res.status(404).json({ error: 'Conversation not found' });
      }

      const convData = convDoc.data();
      if (!convData?.participantUids?.includes(recipientUid)) {
        return res.status(403).json({ error: 'User is not a participant of this conversation' });
      }

      const batch = db.batch();
      let updatedCount = 0;
      const now = FieldValue.serverTimestamp();

      for (const msgId of messageIds.slice(0, 100)) {
        if (!isValidDocSegment(msgId)) continue;
        const msgRef = convRef.collection('messages').doc(msgId.trim());
        const msgDoc = await msgRef.get();
        if (msgDoc.exists) {
          const msgData = msgDoc.data();
          if (typeof msgData?.expiresAt === 'number' && msgData.expiresAt <= getNow()) {
            continue;
          }
          if (msgData?.senderId !== recipientUid && !msgData?.deliveredTo?.includes(recipientUid)) {
            const updates: any = {
              deliveredTo: FieldValue.arrayUnion(recipientUid),
              [`deliveredAtMap.${recipientUid}`]: now,
            };
            if (msgData?.status === 'sent') {
              updates.status = 'delivered';
            }
            batch.update(msgRef, updates);
            updatedCount++;
          }
        }
      }

      if (updatedCount > 0) {
        await batch.commit();
        console.log(`[Messaging Delivery]: Acknowledged delivery for ${updatedCount} messages by ${recipientUid}`);
      }

      return res.json({ success: true, updatedCount });
    } catch (err: any) {
      if (isAdminPermissionError(err)) {
        return res.status(503).json({ success: false, delegatedToClient: true, updatedCount: 0, error: 'Server admin Firestore unavailable.' });
      }
      console.error('[Acknowledge Delivery Error]:', err);
      return res.status(500).json({ error: err?.message || 'Failed to acknowledge delivery' });
    }
  });

  // Mark messages as read by recipient
  app.post('/api/messages/mark-read', async (req, res) => {
    try {
      const authUser = await requireAuthUser(req, res);
      if (!authUser) return;
      const readerUid = authUser.uid;

      if (!(await enforceRateLimit(`msg_read:${readerUid}`, 120, 60_000, res, 'Too many read-receipt updates.'))) {
        return;
      }

      const { conversationId, messageIds } = req.body || {};
      if (!isValidDocSegment(conversationId)) {
        return res.status(400).json({ error: 'Valid conversationId is required' });
      }
      const cleanConvId = conversationId.trim();

      const db = getDb();
      if (!db) {
        return res.status(503).json({ success: false, delegatedToClient: true, error: 'Server admin Firestore unavailable.' });
      }

      const convRef = db.doc(`conversations/${cleanConvId}`);
      const convDoc = await convRef.get();

      if (!convDoc.exists) {
        return res.status(404).json({ error: 'Conversation not found' });
      }

      const convData = convDoc.data();
      if (!convData?.participantUids?.includes(readerUid)) {
        return res.status(403).json({ error: 'User is not a participant of this conversation' });
      }

      const readerDoc = await db.doc(`users/${readerUid}`).get();
      const sendReadReceipts = readerDoc.exists ? readerDoc.data()?.sendReadReceipts !== false : true;

      const batch = db.batch();
      let readCount = 0;
      const now = FieldValue.serverTimestamp();

      if (Array.isArray(messageIds) && messageIds.length > 0) {
        for (const msgId of messageIds.slice(0, 100)) {
          if (!isValidDocSegment(msgId)) continue;
          const msgRef = convRef.collection('messages').doc(msgId.trim());
          const msgDoc = await msgRef.get();
          if (msgDoc.exists) {
            const msgData = msgDoc.data();
            if (typeof msgData?.expiresAt === 'number' && msgData.expiresAt <= getNow()) {
              continue;
            }
            if (msgData?.senderId !== readerUid && !msgData?.readBy?.includes(readerUid)) {
              if (sendReadReceipts) {
                batch.update(msgRef, {
                  readBy: FieldValue.arrayUnion(readerUid),
                  deliveredTo: FieldValue.arrayUnion(readerUid),
                  status: 'read',
                  [`readAtMap.${readerUid}`]: now,
                  [`deliveredAtMap.${readerUid}`]: msgData?.deliveredAtMap?.[readerUid] || now,
                });
                readCount++;
              }
            }
          }
        }
      }

      batch.update(convRef, {
        [`unreadCounts.${readerUid}`]: 0,
        [`unreadBy.${readerUid}`]: false,
      });

      await batch.commit();

      return res.json({ success: true, readCount, readReceiptsEnabled: sendReadReceipts });
    } catch (err: any) {
      if (isAdminPermissionError(err)) {
        return res.status(503).json({ success: false, delegatedToClient: true, readCount: 0, error: 'Server admin Firestore unavailable.' });
      }
      console.error('[Mark Read Error]:', err);
      return res.status(500).json({ error: err?.message || 'Failed to mark messages as read' });
    }
  });

  // Secure Message Deletion (Delete for Me & Delete for Everyone)
  app.post('/api/messages/delete', async (req, res) => {
    try {
      const authUser = await requireAuthUser(req, res);
      if (!authUser) return;
      const callerUid = authUser.uid;

      if (!(await enforceRateLimit(`msg_del:${callerUid}`, 60, 60_000, res, 'Too many message deletion requests.'))) {
        return;
      }

      const { conversationId, messageId, mode } = req.body || {};
      if (!isValidDocSegment(conversationId) || !isValidDocSegment(messageId) || !['for_me', 'for_everyone'].includes(mode)) {
        return res.status(400).json({ error: 'Valid conversationId, messageId, and mode (for_me | for_everyone) are required' });
      }

      const db = getDb();
      if (!db) {
        return res.status(503).json({ success: false, delegatedToClient: true, error: 'Server admin Firestore unavailable.' });
      }

      const convRef = db.doc(`conversations/${conversationId.trim()}`);
      const convDoc = await convRef.get();

      if (!convDoc.exists) {
        return res.status(404).json({ error: 'Conversation not found' });
      }

      const convData = convDoc.data();
      if (!convData?.participantUids?.includes(callerUid)) {
        return res.status(403).json({ error: 'You are not a participant of this conversation' });
      }

      const msgRef = convRef.collection('messages').doc(messageId.trim());
      const msgDoc = await msgRef.get();

      if (!msgDoc.exists) {
        return res.status(404).json({ error: 'Message not found' });
      }

      const msgData = msgDoc.data();
      if (typeof msgData?.expiresAt === 'number' && msgData.expiresAt <= getNow()) {
        return res.status(410).json({ error: 'This disappearing message has already expired.' });
      }

      if (mode === 'for_me') {
        await msgRef.update({
          deletedFor: FieldValue.arrayUnion(callerUid),
          updatedAt: FieldValue.serverTimestamp(),
        });
        return res.json({ success: true, mode: 'for_me', messageId: messageId.trim() });
      }

      if (mode === 'for_everyone') {
        const isSender = msgData?.senderId === callerUid;
        const isAdmin = convData?.adminUids?.includes(callerUid);
        if (!isSender && !isAdmin) {
          return res.status(403).json({ error: 'Only the original sender can delete this message for everyone' });
        }

        await msgRef.update({
          content: '[Message deleted]',
          attachment: null,
          isDeleted: true,
          deletedBy: callerUid,
          updatedAt: FieldValue.serverTimestamp(),
        });
        return res.json({ success: true, mode: 'for_everyone', messageId: messageId.trim() });
      }

      return res.status(400).json({ error: 'Unsupported deletion mode' });
    } catch (err: any) {
      if (isAdminPermissionError(err)) {
        return res.status(503).json({ success: false, delegatedToClient: true, error: 'Server admin Firestore unavailable.' });
      }
      console.error('[Delete Message Error]:', err);
      return res.status(500).json({ error: err?.message || 'Failed to delete message' });
    }
  });

  // ----------------------------------------------------
  // 6b. Private Conversation Invitations & Pair Permissions
  // ----------------------------------------------------
  app.post('/api/invitations/send', async (req, res) => {
    try {
      const authUser = await requireAuthUser(req, res);
      if (!authUser) return;
      const senderUid = authUser.uid;

      if (!(await enforceRateLimit(`inv_send:${senderUid}`, 30, 60_000, res, 'Too many invitation requests.'))) {
        return;
      }

      const { recipientUid, message } = req.body || {};
      if (!isValidDocSegment(recipientUid) || recipientUid.trim() === senderUid) {
        return res.status(400).json({ error: 'Valid recipientUid different from caller is required.' });
      }
      const cleanRecipientUid = recipientUid.trim();

      const cleanMessage = typeof message === 'string' && message.trim()
        ? message.trim().replace(/\s+/g, ' ')
        : "Hi! I'd love to start a private conversation with you on NixTalk to practice languages together.";
      if (cleanMessage.length > 300) {
        return res.status(400).json({ error: 'Invitation message cannot exceed 300 characters.' });
      }

      const db = getDb();
      if (!db) {
        return res.status(503).json({ success: false, delegatedToClient: true, error: 'Server admin Firestore unavailable.' });
      }

      const [blockA, blockB, senderDoc, recipientDoc] = await Promise.all([
        db.doc(`users/${cleanRecipientUid}/blocks/${senderUid}`).get(),
        db.doc(`users/${senderUid}/blocks/${cleanRecipientUid}`).get(),
        db.doc(`users/${senderUid}`).get(),
        db.doc(`users/${cleanRecipientUid}`).get(),
      ]);

      if (blockA.exists || blockB.exists) {
        return res.status(403).json({ error: 'You cannot send a conversation invitation to this user.' });
      }

      const sorted = [senderUid, cleanRecipientUid].sort();
      const pairId = `${sorted[0]}_${sorted[1]}`;
      const permDoc = await db.doc(`conversationPermissions/${pairId}`).get();
      if (permDoc.exists && permDoc.data()?.status === 'active') {
        return res.status(409).json({ error: 'Private conversation permission is already active.' });
      }

      const pendingSnap = await db.collection('conversationInvitations')
        .where('pairId', '==', pairId)
        .where('status', '==', 'pending')
        .limit(3)
        .get();

      if (!pendingSnap.empty) {
        const existing = pendingSnap.docs[0].data();
        return res.json({ success: true, alreadyExists: true, invitation: { id: pendingSnap.docs[0].id, ...existing } });
      }

      const invRef = db.collection('conversationInvitations').doc();
      const senderName = senderDoc.data()?.displayName || authUser.decoded?.name || 'NixTalk Learner';
      const senderAvatar = senderDoc.data()?.photoURL || authUser.decoded?.picture || '';
      const recipientName = recipientDoc.data()?.displayName || 'Language Partner';
      const recipientAvatar = recipientDoc.data()?.photoURL || '';
      const now = FieldValue.serverTimestamp();

      const payload = {
        id: invRef.id,
        pairId,
        participantUids: sorted,
        senderId: senderUid,
        senderName,
        senderAvatar,
        recipientId: cleanRecipientUid,
        recipientName,
        recipientAvatar,
        message: cleanMessage,
        status: 'pending',
        expiresAt: getNow() + 14 * 24 * 60 * 60 * 1000,
        createdAt: now,
        updatedAt: now,
      };
      await invRef.set(payload);

      return res.json({ success: true, invitationId: invRef.id, pairId });
    } catch (err: any) {
      if (isAdminPermissionError(err)) {
        return res.status(503).json({ success: false, delegatedToClient: true, error: 'Server admin Firestore unavailable.' });
      }
      console.error('[Send Invitation Error]:', err);
      return res.status(500).json({ error: err?.message || 'Failed to send conversation invitation.' });
    }
  });

  app.post('/api/invitations/respond', async (req, res) => {
    try {
      const authUser = await requireAuthUser(req, res);
      if (!authUser) return;
      const callerUid = authUser.uid;

      if (!(await enforceRateLimit(`inv_resp:${callerUid}`, 60, 60_000, res, 'Too many invitation responses.'))) {
        return;
      }

      const { invitationId, action } = req.body || {};
      if (!isValidDocSegment(invitationId) || !['accept', 'decline', 'cancel'].includes(action)) {
        return res.status(400).json({ error: 'Valid invitationId and action (accept | decline | cancel) required.' });
      }

      const db = getDb();
      if (!db) {
        return res.status(503).json({ success: false, delegatedToClient: true, error: 'Server admin Firestore unavailable.' });
      }

      const invRef = db.doc(`conversationInvitations/${invitationId.trim()}`);
      let resolvedPairId = '';
      let resolvedConvId = '';
      await db.runTransaction(async tx => {
        const snap = await tx.get(invRef);
        if (!snap.exists) {
          const e: any = new Error('Invitation not found');
          e.statusCode = 404;
          throw e;
        }
        const inv = snap.data()!;
        if (inv.status !== 'pending') {
          const e: any = new Error(`Invitation already ${inv.status}`);
          e.statusCode = 409;
          throw e;
        }

        if (action === 'cancel') {
          if (inv.senderId !== callerUid) {
            const e: any = new Error('Forbidden');
            e.statusCode = 403;
            throw e;
          }
          tx.update(invRef, { status: 'cancelled', respondedAt: FieldValue.serverTimestamp(), updatedAt: FieldValue.serverTimestamp() });
          return;
        }

        if (inv.recipientId !== callerUid) {
          const e: any = new Error('Forbidden');
          e.statusCode = 403;
          throw e;
        }
        if (action === 'decline') {
          tx.update(invRef, { status: 'declined', respondedAt: FieldValue.serverTimestamp(), updatedAt: FieldValue.serverTimestamp() });
          return;
        }

        const sorted = [inv.senderId, inv.recipientId].sort();
        const pairId = `${sorted[0]}_${sorted[1]}`;
        const convId = `direct_${pairId}`;
        resolvedPairId = pairId;
        resolvedConvId = convId;
        const permRef = db.doc(`conversationPermissions/${pairId}`);
        tx.update(invRef, { status: 'accepted', conversationId: convId, respondedAt: FieldValue.serverTimestamp(), updatedAt: FieldValue.serverTimestamp() });
        tx.set(permRef, {
          id: pairId,
          userA: sorted[0],
          userB: sorted[1],
          participantUids: sorted,
          grantedBy: inv.recipientId,
          grantedTo: inv.senderId,
          invitationId: invitationId.trim(),
          status: 'active',
          createdAt: FieldValue.serverTimestamp(),
          updatedAt: FieldValue.serverTimestamp(),
          revokedAt: null,
          revokedBy: null,
        }, { merge: true });
      });

      if (action === 'accept' && resolvedPairId) {
        try {
          const siblingSnap = await db.collection('conversationInvitations')
            .where('pairId', '==', resolvedPairId)
            .where('status', '==', 'pending')
            .limit(10)
            .get();
          const batch = db.batch();
          let count = 0;
          siblingSnap.docs.forEach(d => {
            if (d.id !== invitationId.trim()) {
              batch.update(d.ref, {
                status: 'accepted',
                conversationId: resolvedConvId,
                respondedAt: FieldValue.serverTimestamp(),
                updatedAt: FieldValue.serverTimestamp(),
              });
              count++;
            }
          });
          if (count > 0) await batch.commit();
        } catch {
          // Non-fatal sibling cleanup
        }
      }

      return res.json({ success: true });
    } catch (err: any) {
      if (isAdminPermissionError(err)) {
        return res.status(503).json({ success: false, delegatedToClient: true, error: 'Server admin Firestore unavailable.' });
      }
      const statusCode = err?.statusCode || 500;
      return res.status(statusCode).json({ error: err?.message || 'Failed to respond to invitation.' });
    }
  });

  app.post('/api/invitations/revoke', async (req, res) => {
    try {
      const authUser = await requireAuthUser(req, res);
      if (!authUser) return;
      const callerUid = authUser.uid;

      if (!(await enforceRateLimit(`inv_rev:${callerUid}`, 30, 60_000, res, 'Too many permission revocation requests.'))) {
        return;
      }

      const { partnerUid } = req.body || {};
      if (!isValidDocSegment(partnerUid) || partnerUid.trim() === callerUid) {
        return res.status(400).json({ error: 'Valid partnerUid different from caller is required.' });
      }
      const cleanPartnerUid = partnerUid.trim();

      const db = getDb();
      if (!db) {
        return res.status(503).json({ success: false, delegatedToClient: true, error: 'Server admin Firestore unavailable.' });
      }

      const sorted = [callerUid, cleanPartnerUid].sort();
      const pairId = `${sorted[0]}_${sorted[1]}`;
      const permRef = db.doc(`conversationPermissions/${pairId}`);
      await db.runTransaction(async tx => {
        const permDoc = await tx.get(permRef);
        if (!permDoc.exists) {
          const e: any = new Error('Permission record not found');
          e.statusCode = 404;
          throw e;
        }
        const permData = permDoc.data() || {};
        if (!permData.participantUids?.includes(callerUid)) {
          const e: any = new Error('Forbidden');
          e.statusCode = 403;
          throw e;
        }
        tx.update(permRef, {
          status: 'revoked',
          revokedAt: FieldValue.serverTimestamp(),
          revokedBy: callerUid,
          updatedAt: FieldValue.serverTimestamp(),
        });
      });

      return res.json({ success: true, pairId });
    } catch (err: any) {
      if (isAdminPermissionError(err)) {
        return res.status(503).json({ success: false, delegatedToClient: true, error: 'Server admin Firestore unavailable.' });
      }
      const statusCode = err?.statusCode || 500;
      return res.status(statusCode).json({ error: err?.message || 'Failed to revoke conversation permission.' });
    }
  });

  // Delete Chat for current user without blocking
  app.post('/api/messages/delete-chat', async (req, res) => {
    try {
      const authUser = await requireAuthUser(req, res);
      if (!authUser) return;
      const callerUid = authUser.uid;

      if (!(await enforceRateLimit(`msg_del_chat:${callerUid}`, 30, 60_000, res, 'Too many conversation deletion requests.'))) {
        return;
      }

      const { conversationId } = req.body || {};
      if (!isValidDocSegment(conversationId)) {
        return res.status(400).json({ error: 'Valid conversationId is required' });
      }
      const cleanConvId = conversationId.trim();

      const db = getDb();
      if (!db) {
        return res.status(503).json({ success: false, delegatedToClient: true, error: 'Server admin Firestore unavailable.' });
      }

      const convRef = db.doc(`conversations/${cleanConvId}`);
      const convDoc = await convRef.get();

      if (!convDoc.exists) {
        return res.status(404).json({ error: 'Conversation not found' });
      }

      const convData = convDoc.data();
      if (!convData?.participantUids?.includes(callerUid)) {
        return res.status(403).json({ error: 'You are not a participant of this conversation' });
      }

      const now = FieldValue.serverTimestamp();
      await convRef.update({
        [`deletedBy.${callerUid}`]: now,
        [`clearedAt.${callerUid}`]: now,
        [`unreadCounts.${callerUid}`]: 0,
        updatedAt: now,
      });

      return res.json({ success: true, conversationId: cleanConvId });
    } catch (err: any) {
      if (isAdminPermissionError(err)) {
        return res.status(503).json({ success: false, delegatedToClient: true, error: 'Server admin Firestore unavailable.' });
      }
      console.error('[Delete Chat Error]:', err);
      return res.status(500).json({ error: err?.message || 'Failed to delete chat' });
    }
  });

  // ----------------------------------------------------
  // Push Notification Server Trigger Route
  // ----------------------------------------------------
  app.post('/api/notifications/push', async (req, res) => {
    try {
      const authUser = await requireAuthUser(req, res);
      if (!authUser) return;
      const senderUid = authUser.uid;

      if (
        !(await enforceRateLimit(
          `push:${senderUid}`,
          30,
          60_000,
          res,
          'Too many push notification requests. Please wait a moment.'
        ))
      ) {
        return;
      }

      const { recipientUid, title, body, data } = req.body || {};
      if (!isValidSafeId(recipientUid) || typeof title !== 'string' || !title.trim()) {
        return res.status(400).json({ error: 'Valid recipientUid and non-empty title are required' });
      }
      if (recipientUid === senderUid) {
        return res.status(400).json({ error: 'Cannot trigger push notifications to yourself' });
      }

      const cleanTitle = title.trim().slice(0, 140);
      const cleanBody = typeof body === 'string' ? body.trim().slice(0, 500) : '';

      // 1. Fail-closed block check (both directions)
      const blockCheck = await checkDirectPairBlocked(senderUid, recipientUid, authUser.token);
      if (blockCheck.blocked) {
        return res.status(403).json({ error: blockCheck.reason });
      }

      // 2. Verify authentic sender-recipient relationship context (callId, roomId, conversationId, or invitationId)
      const ctxData = (data && typeof data === 'object' ? data : {}) as Record<string, any>;
      let contextVerified = false;

      if (typeof ctxData.callId === 'string' && ctxData.callId.trim()) {
        if (!isValidSafeId(ctxData.callId)) {
          return res.status(400).json({ error: 'Invalid callId in notification context.' });
        }
        const callSnap = await fetchFirestoreDocWithFallback(`calls/${ctxData.callId.trim()}`, authUser.token);
        if (!callSnap.exists || !callSnap.data) {
          return res.status(404).json({ error: 'Referenced call not found.' });
        }
        const cd = callSnap.data;
        const involvesPair =
          (cd.callerUid === senderUid && cd.recipientUid === recipientUid) ||
          (cd.callerUid === recipientUid && cd.recipientUid === senderUid);
        if (!involvesPair) {
          return res.status(403).json({ error: 'Forbidden: Caller is not authorized for this call notification.' });
        }
        contextVerified = true;
      } else if (typeof ctxData.conversationId === 'string' && ctxData.conversationId.trim()) {
        if (!isValidSafeId(ctxData.conversationId)) {
          return res.status(400).json({ error: 'Invalid conversationId in notification context.' });
        }
        const conv = await fetchConversationSnapshot(ctxData.conversationId.trim(), authUser.token);
        if (!conv || !conv.exists) {
          return res.status(404).json({ error: 'Referenced conversation not found.' });
        }
        const participants = conv.participantUids || [];
        if (!participants.includes(senderUid) || !participants.includes(recipientUid)) {
          return res.status(403).json({ error: 'Forbidden: Both sender and recipient must be conversation participants.' });
        }
        contextVerified = true;
      } else if (typeof ctxData.roomId === 'string' && ctxData.roomId.trim()) {
        if (!isValidSafeId(ctxData.roomId)) {
          return res.status(400).json({ error: 'Invalid roomId in notification context.' });
        }
        const room = await fetchRoomSnapshot(ctxData.roomId.trim(), authUser.token);
        if (!room || !room.exists) {
          return res.status(404).json({ error: 'Referenced voice room not found.' });
        }
        if (room.status === 'closed' || room.status === 'ended' || room.status === 'closing') {
          return res.status(403).json({ error: 'Forbidden: Cannot send invitations for an ended room.' });
        }
        const isSenderMember =
          room.hostUserId === senderUid ||
          room.currentHostUid === senderUid ||
          room.coHostUids.includes(senderUid) ||
          room.moderatorUids.includes(senderUid) ||
          room.speakerUids.includes(senderUid) ||
          room.listenerUids.includes(senderUid);
        if (!isSenderMember) {
          return res.status(403).json({ error: 'Forbidden: Caller must be an active member of the room to invite others.' });
        }
        contextVerified = true;
      } else if (typeof ctxData.invitationId === 'string' && ctxData.invitationId.trim()) {
        if (!isValidSafeId(ctxData.invitationId)) {
          return res.status(400).json({ error: 'Invalid invitationId in notification context.' });
        }
        const invSnap = await fetchFirestoreDocWithFallback(`conversationInvitations/${ctxData.invitationId.trim()}`, authUser.token);
        if (!invSnap.exists || !invSnap.data) {
          return res.status(404).json({ error: 'Referenced invitation not found.' });
        }
        const inv = invSnap.data;
        const involvesPair =
          (inv.senderId === senderUid && inv.recipientId === recipientUid) ||
          (inv.senderId === recipientUid && inv.recipientId === senderUid);
        if (!involvesPair) {
          return res.status(403).json({ error: 'Forbidden: Caller is not part of this invitation.' });
        }
        contextVerified = true;
      }

      if (!contextVerified) {
        return res.status(403).json({ error: 'Forbidden: Verified call, conversation, room, or invitation context is required.' });
      }

      console.log(`[Push Notification Trigger]: Sender ${senderUid} -> user ${recipientUid}: "${cleanTitle}"`);

      let tokenCount = 0;
      try {
        const userSnap = await fetchFirestoreDocWithFallback(`users/${recipientUid}`, authUser.token);
        if (userSnap.exists && userSnap.data?.pushNotificationsEnabled === false) {
          return res.json({ success: true, delivered: false, reason: 'Notifications disabled by user preference' });
        }
        const db = getDb();
        if (db) {
          const tokensSnap = await db.collection(`users/${recipientUid}/pushTokens`).where('enabled', '==', true).get();
          tokenCount = tokensSnap.size;
        }
      } catch (fsErr: any) {
        console.warn('[Push Notification]: Token count lookup notice:', fsErr?.message || fsErr);
      }

      return res.json({
        success: true,
        delivered: true,
        recipientUid,
        deviceCount: tokenCount,
        title: cleanTitle,
        body: cleanBody,
        data,
      });
    } catch (err: any) {
      const statusCode = err?.statusCode === 403 ? 403 : err?.statusCode === 503 ? 503 : 500;
      console.error('[Push Notification Error]:', err);
      return res.status(statusCode).json({ error: err?.message || 'Failed to process notification trigger' });
    }
  });

  // Secure attachment download & preview authorization guard
  app.get('/uploads/attachments/:conversationId/:fileName', async (req, res, next) => {
    try {
      const { conversationId, fileName } = req.params;
      const sig = String(req.query.sig || '');

      // Check 1: If explicit auth credentials are provided, strictly verify participant status
      const authHeader = req.headers.authorization;
      const idToken = authHeader?.startsWith('Bearer ')
        ? authHeader.split('Bearer ')[1]
        : String(req.query.auth || req.query.token || '');

      if (idToken) {
        let callerUid: string;
        try {
          const decoded = await verifyToken(idToken);
          if (!decoded?.uid) {
            return res.status(401).json({ error: 'Unauthorized: Invalid authentication token.' });
          }
          if (decoded.email_verified !== true) {
            return res.status(403).json({
              error: 'Email verification is required before accessing this feature.',
              code: 'email_not_verified',
            });
          }
          callerUid = decoded.uid;
        } catch {
          return res.status(401).json({ error: 'Unauthorized: Invalid authentication token.' });
        }

        const authResult = await verifyAttachmentAuthorization({
          conversationId,
          callerUid,
          lookupConversationDoc: (cId: string) => fetchConversationSnapshot(cId, idToken),
          lookupRoomDoc: (rId: string) => fetchRoomSnapshot(rId, idToken),
          checkDirectAllowed: async (uA: string, uB: string) => {
            const blk = await checkDirectPairBlocked(uA, uB, idToken);
            return blk.blocked ? { allowed: false, reason: blk.reason } : { allowed: true };
          },
        });

        if (!authResult.authorized) {
          return res.status(authResult.statusCode).json({ error: authResult.reason });
        }

        res.setHeader('X-Content-Type-Options', 'nosniff');
        return next();
      }

      // Check 2: Valid HMAC capability signature for inline browser <img>/<video>/<audio> rendering
      const expectedSig = crypto
        .createHmac('sha256', ATTACHMENT_HMAC_SECRET)
        .update(`${conversationId}/${fileName}`)
        .digest('hex');

      const sigBuf = Buffer.from(sig, 'utf8');
      const expectedBuf = Buffer.from(expectedSig, 'utf8');
      if (sig && sigBuf.length === expectedBuf.length && crypto.timingSafeEqual(sigBuf, expectedBuf)) {
        res.setHeader('X-Content-Type-Options', 'nosniff');
        return next();
      }

      return res.status(403).json({
        error: 'Forbidden: Unauthorized access to conversation attachment. Valid participant credentials or signed access token required.',
      });
    } catch {
      return res.status(403).json({ error: 'Forbidden: Access to attachment denied.' });
    }
  });

  // Serve static assets (profile photos remain public; chat attachments are guarded above)
  app.use('/uploads', express.static(path.resolve('public/uploads')));

  const handleAttachmentUploadMiddleware = (req: express.Request, res: express.Response, next: express.NextFunction) => {
    upload.single('file')(req, res, (err: any) => {
      if (err) {
        if (err.code === 'LIMIT_FILE_SIZE') {
          return res.status(413).json({ error: 'File size exceeds 15 MB limit.' });
        }
        return res.status(400).json({ error: err.message || 'Invalid multipart upload.' });
      }
      next();
    });
  };

  app.post('/api/upload/chat-attachment', handleAttachmentUploadMiddleware, async (req, res) => {
    try {
      const authUser = await requireAuthUser(req, res);
      if (!authUser) return;
      const callerUid = authUser.uid;
      const idToken = authUser.token;

      const rawConvId = req.body?.conversationId;
      const convValidation = validateConversationId(rawConvId);
      if (!convValidation.valid) {
        return res.status(convValidation.statusCode || 400).json({ error: convValidation.error });
      }
      const conversationId = String(rawConvId).trim();

      // Authorization verification with temporary replication retry handling
      const authResult = await verifyAttachmentAuthorization({
        conversationId,
        callerUid,
        lookupConversationDoc: async (cId: string) => {
          let snapshot = await fetchConversationSnapshot(cId, idToken);
          if (convValidation.type === 'group' && (!snapshot || !snapshot.exists)) {
            await new Promise(r => setTimeout(r, 350));
            snapshot = await fetchConversationSnapshot(cId, idToken);
          }
          return snapshot;
        },
        lookupRoomDoc: (rId: string) => fetchRoomSnapshot(rId, idToken),
        checkDirectAllowed: async (uA: string, uB: string) => {
          const blk = await checkDirectPairBlocked(uA, uB, idToken);
          return blk.blocked ? { allowed: false, reason: blk.reason } : { allowed: true };
        },
      });

      if (!authResult.authorized) {
        return res.status(authResult.statusCode).json({ error: authResult.reason });
      }

      let buffer: Buffer;
      let actualMime: string;
      let originalName: string;

      if (req.file) {
        buffer = req.file.buffer;
        actualMime = req.body?.mimeType || req.file.mimetype || 'application/octet-stream';
        originalName = req.body?.fileName || req.file.originalname || `attachment_${Date.now()}`;
      } else if (req.body?.fileBase64 && typeof req.body.fileBase64 === 'string') {
        const fileBase64 = req.body.fileBase64;
        const matches = fileBase64.match(/^data:([^;]+);base64,(.+)$/);
        actualMime = req.body?.mimeType || 'application/octet-stream';
        if (matches && matches.length === 3) {
          actualMime = matches[1];
          buffer = Buffer.from(matches[2], 'base64');
        } else {
          buffer = Buffer.from(fileBase64.replace(/^data:[^;]+;base64,/, ''), 'base64');
        }
        originalName = req.body?.fileName || `attachment_${Date.now()}`;
      } else {
        return res.status(400).json({ error: 'Attachment file or fileBase64 payload is required.' });
      }

      // File validation: Size limit, MIME-extension consistency, and magic-byte inspection
      const fileValidation = isAllowedAttachmentFile(actualMime, originalName, buffer.length, buffer);
      if (!fileValidation.valid) {
        return res.status(400).json({ error: fileValidation.error });
      }

      const sanitizeFileName = originalName.replace(/[^a-zA-Z0-9._-]/g, '_');
      const safeConvId = conversationId.replace(/[^a-zA-Z0-9_-]/g, '_');
      const safeFileName = `${callerUid}_${Date.now()}_${crypto.randomBytes(3).toString('hex')}_${sanitizeFileName}`;

      // Primary server target: Firebase Admin Storage (explicitly required unless dev fallback is enabled)
      try {
        const bucket = options.getStorageBucket
          ? options.getStorageBucket()
          : getStorage(adminApp).bucket();
        if (!bucket?.name && !options.getStorageBucket) {
          throw new Error('Firebase Storage bucket is not configured.');
        }
        const storagePath = `chat-attachments/${safeConvId}/${safeFileName}`;
        const file = bucket.file(storagePath);
        const downloadToken = crypto.randomUUID();

        await file.save(buffer, {
          metadata: {
            contentType: actualMime,
            metadata: {
              uploaderUid: callerUid,
              conversationId: safeConvId,
              originalName,
              firebaseStorageDownloadTokens: downloadToken,
            },
          },
        });

        let resolvedUrl = '';
        try {
          const [signedUrl] = await file.getSignedUrl({
            action: 'read',
            expires: '03-09-2491',
          });
          resolvedUrl = signedUrl;
        } catch {
          const bucketName = bucket.name || firebaseConfig.storageBucket;
          resolvedUrl = `https://firebasestorage.googleapis.com/v0/b/${bucketName}/o/${encodeURIComponent(storagePath)}?alt=media&token=${downloadToken}`;
        }

        return res.json({
          success: true,
          downloadUrl: resolvedUrl,
          fileName: originalName,
          mimeType: actualMime,
          size: buffer.length,
          provider: 'firebase-storage',
        });
      } catch (storageErr: any) {
        console.error('[Storage Server Error]: Firebase Admin Storage attachment upload failed:', storageErr?.message || storageErr);
        if (!allowDevLocalStorageFallback) {
          return res.status(503).json({
            error: 'Firebase Storage attachment upload failed. Storage service is unavailable.',
            provider: 'firebase-storage',
          });
        }
      }

      // Explicit Development-Only Disk Fallback (gated behind ALLOW_DEV_LOCAL_STORAGE_FALLBACK=true)
      const attachmentsDir = path.resolve('public/uploads/attachments', safeConvId);
      fs.mkdirSync(attachmentsDir, { recursive: true });
      const filePath = path.join(attachmentsDir, safeFileName);
      fs.writeFileSync(filePath, buffer);

      const signature = crypto
        .createHmac('sha256', ATTACHMENT_HMAC_SECRET)
        .update(`${safeConvId}/${safeFileName}`)
        .digest('hex');

      const downloadUrl = `/uploads/attachments/${safeConvId}/${safeFileName}?sig=${signature}`;
      console.log(`[Media Storage Dev Fallback]: Attachment stored locally (${buffer.length} bytes) for user ${callerUid} in ${safeConvId}`);

      return res.json({
        success: true,
        downloadUrl,
        fileName: originalName,
        mimeType: actualMime,
        size: buffer.length,
        provider: 'app-server-disk',
      });
    } catch (err: any) {
      console.error('[Upload Attachment Endpoint Error]:', err);
      return res.status(500).json({ error: err?.message || 'Failed to process attachment upload.' });
    }
  });

  app.post('/api/upload/delete-attachment', async (req, res) => {
    try {
      const authUser = await requireAuthUser(req, res);
      if (!authUser) return;
      const callerUid = authUser.uid;
      const idToken = authUser.token;

      const { conversationId, fileName, publicId, resourceType, downloadUrl } = req.body || {};
      const convValidation = validateConversationId(conversationId);
      if (!convValidation.valid) {
        return res.status(convValidation.statusCode || 400).json({ error: convValidation.error });
      }
      const cleanConvId = String(conversationId).trim();

      // Handle Cloudinary orphan deletion first when publicId or Cloudinary URL is provided
      const hasCloudinaryTarget =
        typeof publicId === 'string' && publicId.trim().length > 0;

      if (hasCloudinaryTarget || (typeof downloadUrl === 'string' && downloadUrl.includes('res.cloudinary.com'))) {
        let targetPublicId = typeof publicId === 'string' ? publicId.trim() : '';
        let targetResourceType = ['image', 'video', 'raw'].includes(String(resourceType))
          ? String(resourceType)
          : 'image';

        if (!targetPublicId && typeof downloadUrl === 'string') {
          try {
            const parsed = new URL(downloadUrl);
            if (parsed.hostname === 'res.cloudinary.com' || parsed.hostname.endsWith('.cloudinary.com')) {
              const parts = parsed.pathname.split('/').filter(Boolean);
              const uploadIdx = parts.indexOf('upload');
              if (uploadIdx >= 2 && uploadIdx + 1 < parts.length) {
                const rawRt = parts[uploadIdx - 1];
                targetResourceType = rawRt === 'video' ? 'video' : rawRt === 'raw' ? 'raw' : 'image';
                let tail = parts.slice(uploadIdx + 1);
                if (tail[0] && /^v\d+$/.test(tail[0])) tail = tail.slice(1);
                if (tail.length > 0) {
                  targetPublicId = decodeURIComponent(tail.join('/'));
                  if (targetResourceType !== 'raw') {
                    targetPublicId = targetPublicId.replace(/\.[^./]+$/, '');
                  }
                }
              }
            }
          } catch {
            // ignore URL parse failures
          }
        }

        if (!isPermittedRoomAssetPublicId(targetPublicId, cleanConvId)) {
          return res.status(403).json({
            error: 'Forbidden: Cross-conversation or invalid Cloudinary asset identifier.',
          });
        }

        // Verify caller is an authorized participant of the conversation/room
        const authResult = await verifyAttachmentAuthorization({
          conversationId: cleanConvId,
          callerUid,
          lookupConversationDoc: (cId: string) => fetchConversationSnapshot(cId, idToken),
          lookupRoomDoc: (rId: string) => fetchRoomSnapshot(rId, idToken),
          checkDirectAllowed: async (uA: string, uB: string) => {
            const blk = await checkDirectPairBlocked(uA, uB, idToken);
            return blk.blocked ? { allowed: false, reason: blk.reason } : { allowed: true };
          },
        });

        if (!authResult.authorized) {
          return res.status(authResult.statusCode).json({ error: authResult.reason });
        }

        // Reject deletion if a committed message in this conversation/room attributes this asset to another sender
        const db = getDb();
        const checkCommittedOwner = async (collectionPath: string): Promise<boolean> => {
          try {
            if (db) {
              const snap = await db
                .collection(collectionPath)
                .where('attachment.publicId', '==', targetPublicId)
                .limit(5)
                .get();
              for (const docSnap of snap.docs) {
                const msgData = docSnap.data();
                if (msgData?.senderId && msgData.senderId !== callerUid) {
                  return false;
                }
              }
              return true;
            }
            const docs = await fetchCollectionDocsWithFallback(collectionPath, idToken, 200);
            for (const d of docs) {
              if (d.data?.attachment?.publicId === targetPublicId && d.data?.senderId && d.data.senderId !== callerUid) {
                return false;
              }
            }
          } catch {
            // Non-blocking when collection does not exist yet
          }
          return true;
        };

        const allowedConvOwner = await checkCommittedOwner(`conversations/${cleanConvId}/messages`);
        const allowedRoomOwner = allowedConvOwner
          ? await checkCommittedOwner(`rooms/${cleanConvId}/messages`)
          : false;

        if (!allowedConvOwner || !allowedRoomOwner) {
          return res.status(403).json({
            error: 'Forbidden: You can only delete your own uploaded attachments.',
          });
        }

        await destroyRoomMediaAsset(targetPublicId, targetResourceType);
        return res.json({ success: true, deleted: true, provider: 'cloudinary' });
      }

      if (!fileName) {
        return res.status(400).json({ error: 'conversationId and fileName (or Cloudinary publicId) are required.' });
      }

      const safeConvId = cleanConvId.replace(/[^a-zA-Z0-9_-]/g, '_');
      const safeFileName = path.basename(String(fileName));

      // Security check: Only the uploader can delete their uploaded attachment
      if (!safeFileName.startsWith(`${callerUid}_`)) {
        return res.status(403).json({ error: 'Forbidden: You can only delete your own uploaded attachments.' });
      }

      // 1. Delete from local disk fallback if present
      const localFilePath = path.resolve('public/uploads/attachments', safeConvId, safeFileName);
      if (fs.existsSync(localFilePath)) {
        fs.unlinkSync(localFilePath);
      }

      // 2. Delete from Firebase Storage if configured
      try {
        const { getStorage } = await import('firebase-admin/storage');
        const bucket = getStorage(adminApp).bucket();
        await bucket.file(`chat-attachments/${safeConvId}/${safeFileName}`).delete();
      } catch (e) {
        // storage bucket delete notice ignored
      }

      return res.json({ success: true, deleted: true });
    } catch (err: any) {
      return res.status(500).json({ error: err?.message || 'Failed to delete attachment' });
    }
  });

  // WebRTC ICE server configuration endpoint (reads optional TURN env credentials cleanly server-side)
  app.get('/api/rtc/ice-servers', async (req, res) => {
    const authUser = await requireAuthUser(req, res);
    if (!authUser) return;

    const servers: Array<Record<string, any>> = [
      { urls: ['stun:stun.cloudflare.com:3478'] },
      { urls: ['stun:global.stun.twilio.com:3478'] },
      { urls: ['stun:stun.l.google.com:19302', 'stun:stun1.l.google.com:19302'] },
      { urls: ['stun:stun2.l.google.com:19302', 'stun:stun3.l.google.com:19302'] },
      { urls: ['stun:stun.services.mozilla.com'] },
    ];

    const customTurnUrl = process.env.TURN_URL?.trim();
    const customTurnUser = process.env.TURN_USERNAME?.trim();
    const customTurnCred = process.env.TURN_CREDENTIAL?.trim();
    if (customTurnUrl) {
      servers.push({
        urls: customTurnUrl.split(',').map(u => u.trim()).filter(Boolean),
        ...(customTurnUser ? { username: customTurnUser } : {}),
        ...(customTurnCred ? { credential: customTurnCred } : {}),
      });
    }

    const meteredApiKey = process.env.METERED_API_KEY?.trim();
    const meteredAppDomain = process.env.METERED_APP_DOMAIN?.trim();
    if (meteredApiKey && meteredAppDomain) {
      try {
        const resp = await fetch(
          `https://${meteredAppDomain}/api/v1/turn/credentials?apiKey=${encodeURIComponent(meteredApiKey)}`
        );
        if (resp.ok) {
          const turnServers = await resp.json();
          if (Array.isArray(turnServers)) {
            servers.push(...turnServers);
          }
        }
      } catch {
        // fallback cleanly
      }
    }

    return res.json({ iceServers: servers });
  });

  app.get('/api/health', (_req, res) => {
    const dailyCfg = getDailyConfig();
    const cloudinaryCfg = getCloudinaryConfig();
    return res.status(200).json({
      ok: true,
      status: 'ok',
      timestamp: getNow(),
      uptimeSec: Math.round(process.uptime()),
      environment: process.env.NODE_ENV || 'development',
      voiceProviderDefault: (process.env.VOICE_PROVIDER_DEFAULT || 'daily').trim().toLowerCase(),
      services: {
        dailyConfigured: Boolean(dailyCfg.configured),
        cloudinaryConfigured: Boolean(
          cloudinaryCfg.cloudName && cloudinaryCfg.apiKey && cloudinaryCfg.apiSecret
        ),
        firebaseAdminMode: resolvedFirebaseAdmin.mode,
      },
    });
  });

  // ----------------------------------------------------
  // Vite development middleware or static production serving
  // ----------------------------------------------------
  if (!options.skipVite) {
    if (process.env.NODE_ENV === 'production') {
      app.use(express.static('dist'));
      app.get('*', (_req, res) => {
        res.sendFile(path.resolve('dist/index.html'));
      });
    } else {
      const { createServer: createViteServer } = await import('vite');
      const disableHmr = process.env.DISABLE_HMR === 'true';
      const vite = await createViteServer({
        server: {
          middlewareMode: true,
          host: '0.0.0.0',
          ...(disableHmr ? { hmr: false, ws: false } : {}),
        },
        appType: 'spa',
      });
      app.use(vite.middlewares);
    }
  }

  app.locals.attachRealtimeWs = (
    httpServer: import('http').Server,
    wsOverrides: Partial<AttachRealtimeWsOptions> = {}
  ) => {
    const controller = attachRealtimeWebSocketServer(httpServer, {
      verifyToken,
      disconnectGraceMs: options.roomDisconnectGraceMs ?? 10_000,
      onUserToken: (uid, token) => recordUserToken(uid, token),
      onRoomEmptyOrUserDisconnected: async (disconnectParams) => {
        try {
          await handleServerRoomDisconnectCleanup(disconnectParams);
        } catch (err) {
          console.warn('[WS Disconnect Cleanup Notice]:', err);
        }
      },
      ...wsOverrides,
    });
    activeWsController = controller;
    return controller;
  };

  app.locals.lifecycle = {
    cleanupRoomData,
    reconcileRoomPresenceAndStatus,
    processPendingCleanups,
    handleServerRoomDisconnectCleanup,
  };

  app.locals.shutdown = async () => {
    if (cleanupWorkerTimer) {
      clearInterval(cleanupWorkerTimer);
      cleanupWorkerTimer = null;
    }
    if (activeWsController) {
      try {
        await activeWsController.close();
      } catch (err) {
        console.warn('[WS Shutdown Notice]:', err);
      }
      activeWsController = null;
    }
  };

  return app;
}

function resolveListenConfig(): { port: number; host: string } {
  const argv = process.argv.slice(2);
  let cliPort: number | undefined;
  let cliHost: string | undefined;
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--port' && argv[i + 1]) {
      const parsed = Number(argv[i + 1]);
      if (Number.isFinite(parsed) && parsed > 0) cliPort = parsed;
      i += 1;
    } else if (arg.startsWith('--port=')) {
      const parsed = Number(arg.slice('--port='.length));
      if (Number.isFinite(parsed) && parsed > 0) cliPort = parsed;
    } else if (arg === '--host' && argv[i + 1]) {
      cliHost = argv[i + 1];
      i += 1;
    } else if (arg.startsWith('--host=')) {
      cliHost = arg.slice('--host='.length);
    }
  }
  const envPort = Number(process.env.PORT);
  const nginxPort = Number(process.env.NGINX_PORT);
  const defaultAppPort = Number(process.env.DEFAULT_APP_PORT);
  const fallbackPort =
    Number.isFinite(envPort) && envPort > 0 && !(Number.isFinite(nginxPort) && envPort === nginxPort)
      ? envPort
      : Number.isFinite(defaultAppPort) && defaultAppPort > 0
      ? defaultAppPort
      : 3000;
  return {
    port: cliPort ?? fallbackPort,
    host: cliHost || process.env.HOST || '0.0.0.0',
  };
}

export async function startServer() {
  const { port: PORT, host: HOST } = resolveListenConfig();
  let appInstance: express.Express | null = null;
  let initError: unknown = null;

  const appPromise = createApp()
    .then(app => {
      appInstance = app;
      return app;
    })
    .catch(err => {
      initError = err;
      throw err;
    });

  // Bind the HTTP port immediately so container / dev-server health probes succeed
  // while Vite middleware finishes attaching in the background.
  const httpServer = http.createServer((req, res) => {
    if (appInstance) {
      appInstance(req, res);
      return;
    }
    const urlPath = (req.url || '').split('?')[0];
    if (urlPath === '/api/health' && !initError) {
      res.statusCode = 200;
      res.setHeader('Content-Type', 'application/json; charset=utf-8');
      res.end(JSON.stringify({ ok: true, status: 'starting', timestamp: Date.now() }));
      return;
    }
    appPromise
      .then(app => app(req, res))
      .catch(() => {
        if (!res.headersSent) {
          res.statusCode = 500;
          res.setHeader('Content-Type', 'application/json; charset=utf-8');
          res.end(JSON.stringify({ error: 'Server failed to initialize.' }));
        }
      });
  });

  await new Promise<void>((resolve, reject) => {
    const onError = (err: unknown) => reject(err);
    httpServer.once('error', onError);
    httpServer.listen(PORT, HOST, () => {
      httpServer.off('error', onError);
      console.log(`NixTalk server listening on http://${HOST}:${PORT}`);
      resolve();
    });
  });

  try {
    const app = await appPromise;
    app.locals.attachRealtimeWs?.(httpServer);

    let shuttingDown = false;
    const handleGracefulShutdown = (signal: string) => {
      if (shuttingDown) return;
      shuttingDown = true;
      console.log(`Received ${signal}; shutting down NixTalk server gracefully...`);

      const forceTimer = setTimeout(() => {
        console.warn('Graceful shutdown timed out after 10s; forcing exit.');
        process.exit(1);
      }, 10_000);
      forceTimer.unref?.();

      Promise.resolve(app.locals.shutdown?.())
        .catch(() => {})
        .finally(() => {
          httpServer.close(() => {
            clearTimeout(forceTimer);
            process.exit(0);
          });
        });
    };

    process.once('SIGTERM', () => handleGracefulShutdown('SIGTERM'));
    process.once('SIGINT', () => handleGracefulShutdown('SIGINT'));
  } catch (err) {
    httpServer.close();
    throw err;
  }

  return httpServer;
}

const isTestEnv =
  process.env.VITEST === 'true' ||
  process.env.NODE_ENV === 'test' ||
  process.env.NIXTALK_NO_AUTOSTART === '1';

if (!isTestEnv) {
  startServer().catch(err => {
    console.error('Fatal server startup error:', err);
    process.exit(1);
  });
}

