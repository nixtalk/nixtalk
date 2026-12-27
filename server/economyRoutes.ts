import type express from 'express';
import { hidePayoutDetails } from './withdrawalLock';
import {
  buildEconomySummaryForUser,
  claimGrowthCampaignReward,
  claimMonthlyEngagementReward,
  claimWeeklyStreakReward,
  computeEconomyAnalytics,
  createCheckoutOrder,
  createEconomyError,
  createEconomyPlan,
  createWithdrawalRequest,
  getEffectiveEconomyConfig,
  isAuthorizedAdmin,
  isValidId,
  listAdminDiamondOrders,
  listEconomyPlans,
  processVerifiedPaymentWebhook,
  recordVerifiedLessonCompletion,
  recordVerifiedShareEvent,
  resolvePrestigeSettings,
  revealWithdrawalPayoutDestination,
  reviewCreatorApplication,
  sendVirtualGift,
  setEconomyPlanStatus,
  submitCreatorApplication,
  syncUserFollowCounts,
  transitionWithdrawalStatus,
  updateEconomyConfiguration,
  updateEconomyPlan,
  verifyAndParseProviderWebhook,
  type EconomyPlanType,
} from './economyEngine';
import { getAllPaymentAdaptersStatus } from './paymentAdapters';
import {
  ALLOWED_SANDBOX_SCENARIOS,
  createSandboxOrder,
  isSandboxEnabled,
  listSandboxOrdersForUser,
  simulateSandboxWebhook,
} from './economySandbox';
import { UNRESOLVED_BUSINESS_DECISIONS } from '../src/lib/economyConfig';
import {
  redactPayoutForAdmin,
  toCreatorVisibleApplication,
  toCreatorVisibleWithdrawal,
} from '../src/lib/payoutPrivacy';
import type {
  CurrencyCode,
  PaymentAdapterId,
  PaymentProviderId,
  PrestigeDisplaySettings,
  SandboxSimulationScenario,
  WithdrawalStatus,
} from '../src/types/economy';
import { FieldValue } from 'firebase-admin/firestore';

export const ALLOWED_PRESTIGE_SETTING_KEYS = [
  'showHolderBadge',
  'showVipBadge',
  'showCreatorBadge',
  'showVerifiedBadge',
  'showPrivateBalanceOnProfile',
] as const;

const ALLOWED_PRESTIGE_SETTING_SET = new Set<string>(ALLOWED_PRESTIGE_SETTING_KEYS);

export function validateAndParsePrestigePatch(rawBody: unknown): Partial<PrestigeDisplaySettings> {
  if (!rawBody || typeof rawBody !== 'object' || Array.isArray(rawBody)) {
    throw createEconomyError(
      400,
      'Prestige settings payload must be a JSON object.',
      'invalid_prestige_settings'
    );
  }
  const entries = Object.entries(rawBody as Record<string, unknown>);
  if (entries.length === 0) {
    throw createEconomyError(
      400,
      'At least one prestige display boolean field is required.',
      'invalid_prestige_settings'
    );
  }

  const patch: Partial<PrestigeDisplaySettings> = {};
  for (const [key, value] of entries) {
    if (!ALLOWED_PRESTIGE_SETTING_SET.has(key)) {
      throw createEconomyError(
        400,
        `Unexpected prestige settings field "${key}". Only display preferences are allowed.`,
        'invalid_prestige_settings'
      );
    }
    if (typeof value !== 'boolean') {
      throw createEconomyError(
        400,
        `Prestige setting "${key}" must be a boolean.`,
        'invalid_prestige_settings'
      );
    }
    patch[key as keyof PrestigeDisplaySettings] = value;
  }
  return patch;
}

export interface EconomyRoutesDeps {
  app: express.Express;
  getDb: () => any;
  getNow: () => number;
  requireAuthUser: (
    req: express.Request,
    res: express.Response
  ) => Promise<{ uid: string; token: string; decoded: any } | null>;
  withLock: <T>(lockKey: string, fn: () => Promise<T>) => Promise<T>;
  enforceRateLimit: (
    key: string,
    maxRequests: number,
    windowMs: number,
    res: express.Response,
    message: string
  ) => Promise<boolean> | boolean;
  isAdminPermissionDenied: (err: any) => boolean;
  fetchUserPrestigeDocRest?: (uid: string, idToken: string) => Promise<Record<string, any> | null>;
  patchUserPrestigeSettingsRest?: (
    uid: string,
    idToken: string,
    prestigeSettings: PrestigeDisplaySettings
  ) => Promise<void>;
  paymentWebhookSecrets?: Partial<Record<PaymentProviderId, string>>;
  isProduction?: boolean;
}

async function queryDocsDescending(
  col: any,
  opts: { whereField?: string; whereVal?: any; orderField?: string; limitCount?: number }
): Promise<any[]> {
  let q = col;
  const hasWhere = typeof q.where === 'function';
  const hasOrderBy = typeof q.orderBy === 'function';
  const hasLimit = typeof q.limit === 'function';

  if (opts.whereField && opts.whereVal !== undefined && hasWhere) {
    q = q.where(opts.whereField, '==', opts.whereVal);
  }
  if (opts.orderField && hasOrderBy) {
    q = q.orderBy(opts.orderField, 'desc');
  }
  if (opts.limitCount && hasLimit) {
    q = q.limit(opts.limitCount);
  }
  const snap = await q.get();
  let items = (snap.docs || []).map((d: any) => ({ id: d.id, ...(d.data() || {}) }));
  if (opts.whereField && opts.whereVal !== undefined && !hasWhere) {
    items = items.filter((item: any) => item[opts.whereField!] === opts.whereVal);
  }
  if (!hasOrderBy && !hasLimit) {
    items = items.reverse();
  }
  if (opts.limitCount) {
    items = items.slice(0, opts.limitCount);
  }
  return items;
}

function handleEconomyRouteError(
  err: any,
  res: express.Response,
  isAdminPermissionDenied: (err: any) => boolean,
  fallbackMessage: string
) {
  if (isAdminPermissionDenied(err)) {
    return res.status(503).json({
      error: 'Economy service temporarily unavailable due to Firestore permissions.',
      code: 'firestore_permission_denied',
    });
  }
  if (typeof err?.statusCode === 'number') {
    return res.status(err.statusCode).json({
      error: err.message,
      ...(err.code ? { code: err.code } : {}),
    });
  }
  console.error('[Economy Route Error]:', err?.message || err);
  return res.status(500).json({ error: fallbackMessage });
}

export function registerEconomyRoutes(deps: EconomyRoutesDeps) {
  const {
    app,
    getDb,
    getNow,
    requireAuthUser,
    withLock,
    enforceRateLimit,
    isAdminPermissionDenied,
    fetchUserPrestigeDocRest,
    patchUserPrestigeSettingsRest,
    paymentWebhookSecrets,
    isProduction,
  } = deps;

  async function requireAdmin(req: express.Request, res: express.Response) {
    const authUser = await requireAuthUser(req, res);
    if (!authUser) return null;
    const db = getDb();
    const ok = await isAuthorizedAdmin(db, authUser);
    if (!ok) {
      res.status(403).json({ error: 'Forbidden: Administrator authorization required.', code: 'admin_required' });
      return null;
    }
    return authUser;
  }

  // 1. Complete Economy Summary (Wallet, Rewards, Packages, Gifts, Prestige, Creator)
  app.get('/api/economy/summary', async (req, res) => {
    try {
      const authUser = await requireAuthUser(req, res);
      if (!authUser) return;
      const db = getDb();
      if (!db) return res.status(503).json({ error: 'Economy database unavailable.' });

      const summary = await buildEconomySummaryForUser({
        db,
        uid: authUser.uid,
        decoded: authUser.decoded,
        env: process.env,
        nowMs: getNow(),
      });
      return res.json(summary);
    } catch (err) {
      return handleEconomyRouteError(err, res, isAdminPermissionDenied, 'Failed to load economy summary.');
    }
  });

  // 2. Separate Financial Ledger & History (Owner-only, bounded queries)
  app.get('/api/economy/ledger', async (req, res) => {
    try {
      const authUser = await requireAuthUser(req, res);
      if (!authUser) return;
      const db = getDb();
      if (!db) return res.status(503).json({ error: 'Economy database unavailable.' });

      const rawLimit = Number(req.query?.limit || 40);
      const limitCount = Number.isFinite(rawLimit) ? Math.min(100, Math.max(5, Math.floor(rawLimit))) : 40;
      const uid = authUser.uid;
      const [purchasedLedger, rewardLedger, creatorLedger, giftHistory, orders, withdrawals] = await Promise.all([
        queryDocsDescending(db.collection(`users/${uid}/purchasedDiamondLedger`), { orderField: 'createdAt', limitCount }),
        queryDocsDescending(db.collection(`users/${uid}/rewardDiamondLedger`), { orderField: 'createdAt', limitCount }),
        queryDocsDescending(db.collection(`users/${uid}/creatorEarningsLedger`), { orderField: 'createdAt', limitCount }),
        queryDocsDescending(db.collection(`users/${uid}/giftHistory`), { orderField: 'createdAt', limitCount }),
        queryDocsDescending(db.collection('diamondOrders'), { whereField: 'uid', whereVal: uid, orderField: 'createdAt', limitCount: Math.min(30, limitCount) }),
        queryDocsDescending(db.collection('withdrawalRequests'), { whereField: 'creatorUid', whereVal: uid, orderField: 'createdAt', limitCount: Math.min(30, limitCount) }),
      ]);

      return res.json({
        purchasedLedger,
        rewardLedger,
        creatorLedger,
        giftHistory,
        orders,
        withdrawals: withdrawals.map(hidePayoutDetails).map(toCreatorVisibleWithdrawal),
      });
    } catch (err) {
      return handleEconomyRouteError(err, res, isAdminPermissionDenied, 'Failed to fetch ledger history.');
    }
  });

  // 3. Profile Prestige Badge Display Settings (Non-financial preferences only)
  app.patch('/api/economy/prestige-settings', async (req, res) => {
    try {
      const authUser = await requireAuthUser(req, res);
      if (!authUser) return;

      if (!(await enforceRateLimit(`prestige_settings:${authUser.uid}`, 30, 60_000, res, 'Too many badge setting changes.'))) return;

      const patch = validateAndParsePrestigePatch(req.body);
      const db = getDb();
      const ownerDocPath = `users/${authUser.uid}`;

      const saveViaOwnerRest = async () => {
        if (!patchUserPrestigeSettingsRest || !authUser.token) {
          return null;
        }
        const existingData = fetchUserPrestigeDocRest
          ? await fetchUserPrestigeDocRest(authUser.uid, authUser.token)
          : null;
        const nextSettings: PrestigeDisplaySettings = {
          ...resolvePrestigeSettings(existingData || {}),
          ...patch,
        };
        await patchUserPrestigeSettingsRest(authUser.uid, authUser.token, nextSettings);
        return nextSettings;
      };

      if (!db) {
        const restSaved = await saveViaOwnerRest();
        if (restSaved) {
          return res.json({ success: true, prestigeSettings: restSaved, fallbackMode: 'owner_rest' });
        }
        return res.status(503).json({ error: 'Economy database unavailable.' });
      }

      try {
        // Read and write together, so two quick changes cannot overwrite each other.
        const nextSettings = await db.runTransaction(async (tx: any): Promise<PrestigeDisplaySettings> => {
          const userRef = db.doc(ownerDocPath);
          const existingSnap = await tx.get(userRef);
          const merged = {
            ...resolvePrestigeSettings(existingSnap?.exists ? existingSnap.data() || {} : {}),
            ...patch,
          };
          tx.update(userRef, { prestigeSettings: merged, updatedAt: FieldValue.serverTimestamp() });
          return merged;
        });
        return res.json({ success: true, prestigeSettings: nextSettings });
      } catch (adminErr) {
        if (isAdminPermissionDenied(adminErr)) {
          const restSaved = await saveViaOwnerRest();
          if (restSaved) {
            return res.json({ success: true, prestigeSettings: restSaved, fallbackMode: 'owner_rest' });
          }
        }
        throw adminErr;
      }
    } catch (err) {
      return handleEconomyRouteError(err, res, isAdminPermissionDenied, 'Failed to update prestige display settings.');
    }
  });

  // 4. Weekly Streak & Monthly Engagement Rewards + Growth Campaigns + Verified Lessons & Social Sync
  app.post('/api/rewards/claim-weekly', async (req, res) => {
    try {
      const authUser = await requireAuthUser(req, res);
      if (!authUser) return;
      if (!(await enforceRateLimit(`reward_weekly:${authUser.uid}`, 10, 60_000, res, 'Too many requests.'))) return;
      const db = getDb();
      if (!db) return res.status(503).json({ error: 'Rewards database unavailable.' });

      const result = await claimWeeklyStreakReward({
        db,
        userId: authUser.uid,
        nowMs: getNow(),
        withLock,
      });
      return res.json({ success: true, message: 'Weekly streak reward claimed', ...result });
    } catch (err) {
      return handleEconomyRouteError(err, res, isAdminPermissionDenied, 'Failed to claim weekly streak reward.');
    }
  });

  app.post('/api/rewards/claim-monthly', async (req, res) => {
    try {
      const authUser = await requireAuthUser(req, res);
      if (!authUser) return;
      if (!(await enforceRateLimit(`reward_monthly:${authUser.uid}`, 10, 60_000, res, 'Too many requests.'))) return;
      const db = getDb();
      if (!db) return res.status(503).json({ error: 'Rewards database unavailable.' });

      const result = await claimMonthlyEngagementReward({
        db,
        userId: authUser.uid,
        nowMs: getNow(),
        withLock,
      });
      return res.json({ success: true, message: 'Monthly engagement reward claimed', ...result });
    } catch (err) {
      return handleEconomyRouteError(err, res, isAdminPermissionDenied, 'Failed to claim monthly reward.');
    }
  });

  app.post('/api/rewards/campaigns/record-share', async (req, res) => {
    try {
      const authUser = await requireAuthUser(req, res);
      if (!authUser) return;
      if (!(await enforceRateLimit(`share_record:${authUser.uid}`, 30, 60_000, res, 'Too many share requests.'))) return;
      const db = getDb();
      if (!db) return res.status(503).json({ error: 'Database unavailable.' });

      const { shareType, targetId, conversationId, roomId } = req.body || {};
      if (shareType !== 'person' && shareType !== 'group') {
        return res.status(400).json({ error: 'shareType must be person or group.' });
      }
      const result = await recordVerifiedShareEvent({
        db,
        userId: authUser.uid,
        shareType,
        targetId: String(targetId || ''),
        conversationId: typeof conversationId === 'string' && conversationId.trim() ? conversationId.trim() : undefined,
        roomId: typeof roomId === 'string' && roomId.trim() ? roomId.trim() : undefined,
        nowMs: getNow(),
      });
      return res.json({ success: true, ...result });
    } catch (err) {
      return handleEconomyRouteError(err, res, isAdminPermissionDenied, 'Failed to record verified share.');
    }
  });

  app.post('/api/rewards/campaigns/claim', async (req, res) => {
    try {
      const authUser = await requireAuthUser(req, res);
      if (!authUser) return;
      if (!(await enforceRateLimit(`campaign_claim:${authUser.uid}`, 15, 60_000, res, 'Too many campaign claim attempts.'))) return;
      const db = getDb();
      if (!db) return res.status(503).json({ error: 'Database unavailable.' });

      const campaignId = String(req.body?.campaignId || '').trim();
      if (!isValidId(campaignId)) {
        return res.status(400).json({ error: 'Invalid campaignId.' });
      }
      const result = await claimGrowthCampaignReward({
        db,
        userId: authUser.uid,
        campaignId,
        nowMs: getNow(),
        withLock,
      });
      return res.json({ success: true, message: 'Campaign reward claimed', ...result });
    } catch (err) {
      return handleEconomyRouteError(err, res, isAdminPermissionDenied, 'Failed to claim campaign reward.');
    }
  });

  app.post('/api/learning/complete-lesson', async (req, res) => {
    try {
      const authUser = await requireAuthUser(req, res);
      if (!authUser) return;
      if (!(await enforceRateLimit(`lesson_complete:${authUser.uid}`, 30, 60_000, res, 'Too many lesson completion requests.'))) return;
      const db = getDb();
      if (!db) return res.status(503).json({ error: 'Database unavailable.' });

      const { courseId, lessonId, totalQuestions, correctCount, durationSeconds } = req.body || {};
      const result = await recordVerifiedLessonCompletion({
        db,
        userId: authUser.uid,
        courseId: String(courseId || '').trim(),
        lessonId: String(lessonId || '').trim(),
        totalQuestions: Number(totalQuestions),
        correctCount: Number(correctCount),
        durationSeconds: durationSeconds !== undefined ? Number(durationSeconds) : undefined,
        nowMs: getNow(),
      });
      return res.json({ success: true, ...result });
    } catch (err) {
      return handleEconomyRouteError(err, res, isAdminPermissionDenied, 'Failed to verify lesson completion.');
    }
  });

  app.post('/api/social/sync-follow-counts', async (req, res) => {
    try {
      const authUser = await requireAuthUser(req, res);
      if (!authUser) return;
      if (!(await enforceRateLimit(`follow_sync:${authUser.uid}`, 30, 60_000, res, 'Too many follow sync requests.'))) return;
      const db = getDb();
      if (!db) return res.status(503).json({ error: 'Database unavailable.' });

      const targetUserId = req.body?.targetUserId ? String(req.body.targetUserId).trim() : undefined;
      if (targetUserId && !isValidId(targetUserId)) {
        return res.status(400).json({ error: 'Invalid targetUserId.' });
      }
      const counts = await syncUserFollowCounts({
        db,
        userId: authUser.uid,
        targetUserId,
      });
      return res.json({ success: true, counts });
    } catch (err) {
      return handleEconomyRouteError(err, res, isAdminPermissionDenied, 'Failed to synchronize follow counts.');
    }
  });

  // 5. Diamond Packages Checkout & Verified Payment Callbacks
  app.post('/api/economy/packages/checkout', async (req, res) => {
    try {
      const authUser = await requireAuthUser(req, res);
      if (!authUser) return;
      if (!(await enforceRateLimit(`checkout:${authUser.uid}`, 15, 60_000, res, 'Too many checkout requests.'))) return;
      const db = getDb();
      if (!db) return res.status(503).json({ error: 'Database unavailable.' });

      const { packageId, provider = 'stripe', currency = 'USD', idempotencyKey = '' } = req.body || {};
      if (!['stripe', 'payfast', 'jazzcash', 'easypaisa'].includes(String(provider))) {
        return res.status(400).json({ error: 'Invalid payment provider.' });
      }
      if (!['USD', 'PKR'].includes(String(currency))) {
        return res.status(400).json({ error: 'Unsupported currency.' });
      }

      const result = await createCheckoutOrder({
        db,
        userId: authUser.uid,
        packageId: String(packageId || ''),
        provider: provider as PaymentProviderId,
        currency: currency as CurrencyCode,
        idempotencyKey: String(idempotencyKey || ''),
        env: process.env,
        nowMs: getNow(),
        withLock,
      });
      return res.json(result);
    } catch (err) {
      return handleEconomyRouteError(err, res, isAdminPermissionDenied, 'Failed to initialize Diamond purchase.');
    }
  });

  app.post('/api/economy/payments/webhook/:provider', async (req, res) => {
    try {
      const provider = String(req.params.provider || '') as PaymentProviderId;
      if (!['stripe', 'payfast', 'jazzcash', 'easypaisa'].includes(provider)) {
        return res.status(400).json({ error: 'Unsupported provider.' });
      }
      const clientIp = String(req.ip || req.socket?.remoteAddress || 'unknown');
      if (
        !(await enforceRateLimit(
          `webhook:${provider}:${clientIp}`,
          120,
          60_000,
          res,
          'Too many webhook requests.'
        ))
      ) {
        return;
      }

      const envSecretMap: Record<PaymentProviderId, string | undefined> = {
        stripe: process.env.STRIPE_WEBHOOK_SECRET,
        payfast: process.env.PAYFAST_SECURED_KEY,
        jazzcash: process.env.JAZZCASH_INTEGRITY_SALT,
        easypaisa: process.env.EASYPAISA_HASH_KEY,
      };
      const secret = paymentWebhookSecrets?.[provider] || envSecretMap[provider];
      if (!secret) {
        return res.status(503).json({
          error: `Webhook verification unavailable: ${provider} credentials not configured.`,
          code: 'provider_not_configured',
        });
      }

      const rawBody = typeof (req as any).rawBody === 'string' ? (req as any).rawBody : JSON.stringify(req.body || {});
      const parsed = verifyAndParseProviderWebhook({
        provider,
        rawBody,
        body: (req.body || {}) as Record<string, any>,
        headers: req.headers,
        secret,
        env: process.env,
        nowMs: getNow(),
      });
      if (!parsed.ok) {
        return res.status(parsed.statusCode).json({ error: parsed.error, code: parsed.code });
      }

      const db = getDb();
      if (!db) return res.status(503).json({ error: 'Database unavailable.' });

      const result = await processVerifiedPaymentWebhook({
        db,
        provider,
        eventId: parsed.event.eventId,
        eventType: parsed.event.eventType,
        orderId: parsed.event.orderId,
        amountCents: parsed.event.amountCents,
        cumulativeRefundedAmountCents: parsed.event.cumulativeRefundedAmountCents,
        currency: parsed.event.currency,
        nowMs: getNow(),
        withLock,
      });
      return res.json({ success: true, ...result });
    } catch (err) {
      return handleEconomyRouteError(err, res, isAdminPermissionDenied, 'Webhook processing failed.');
    }
  });

  // 6. Atomic Virtual Gifts (Chat, Voice Rooms, Profiles, Creators)
  app.post('/api/economy/gifts/send', async (req, res) => {
    try {
      const authUser = await requireAuthUser(req, res);
      if (!authUser) return;
      if (!(await enforceRateLimit(`gift:${authUser.uid}`, 30, 60_000, res, 'Too many gifts sent in a short window.'))) return;
      const db = getDb();
      if (!db) return res.status(503).json({ error: 'Economy database unavailable.' });

      const {
        recipientUid,
        giftId,
        quantity = 1,
        contextType = 'user_profile',
        contextId,
        fundingSource = 'purchased_first',
        idempotencyKey,
      } = req.body || {};

      if (!['private_chat', 'voice_room', 'user_profile', 'creator_profile'].includes(String(contextType))) {
        return res.status(400).json({ error: 'Invalid gift contextType.' });
      }
      if (!['purchased_first', 'reward_first', 'purchased_only'].includes(String(fundingSource))) {
        return res.status(400).json({ error: 'Invalid fundingSource.' });
      }

      const giftRecord = await sendVirtualGift({
        db,
        senderUid: authUser.uid,
        recipientUid: String(recipientUid || ''),
        giftId: String(giftId || ''),
        quantity: Number(quantity),
        contextType,
        contextId: contextId ? String(contextId) : undefined,
        fundingSource,
        idempotencyKey: String(idempotencyKey || ''),
        nowMs: getNow(),
        withLock,
      });
      return res.json({ success: true, gift: giftRecord });
    } catch (err) {
      return handleEconomyRouteError(err, res, isAdminPermissionDenied, 'Failed to send gift.');
    }
  });

  // 7. Creator Monetization & Withdrawals
  app.post('/api/economy/creator/apply', async (req, res) => {
    try {
      const authUser = await requireAuthUser(req, res);
      if (!authUser) return;
      const db = getDb();
      if (!db) return res.status(503).json({ error: 'Economy database unavailable.' });

      const { declaredAge, payoutCountry, payoutAccountSummary, termsAccepted } = req.body || {};
      const appDoc = await submitCreatorApplication({
        db,
        uid: authUser.uid,
        declaredAge: Number(declaredAge),
        payoutCountry: String(payoutCountry || ''),
        payoutAccountSummary: String(payoutAccountSummary || ''),
        termsAccepted: termsAccepted === true,
        nowMs: getNow(),
        isProduction,
      });
      return res.json({ success: true, application: appDoc });
    } catch (err) {
      return handleEconomyRouteError(err, res, isAdminPermissionDenied, 'Failed to submit creator application.');
    }
  });

  app.get('/api/economy/creator/summary', async (req, res) => {
    try {
      const authUser = await requireAuthUser(req, res);
      if (!authUser) return;
      const db = getDb();
      if (!db) return res.status(503).json({ error: 'Economy database unavailable.' });

      const [appDoc, summary, withdrawals, earningsHistory] = await Promise.all([
        db.doc(`creatorApplications/${authUser.uid}`).get(),
        buildEconomySummaryForUser({
          db,
          uid: authUser.uid,
          decoded: authUser.decoded,
          env: process.env,
          nowMs: getNow(),
        }),
        queryDocsDescending(db.collection('withdrawalRequests'), {
          whereField: 'creatorUid',
          whereVal: authUser.uid,
          orderField: 'createdAt',
          limitCount: 30,
        }),
        queryDocsDescending(db.collection(`users/${authUser.uid}/creatorEarningsLedger`), {
          orderField: 'createdAt',
          limitCount: 30,
        }),
      ]);

      return res.json({
        creatorStatus: summary.wallet.creatorStatus,
        creatorVerified: summary.wallet.creatorVerified,
        creatorEarnings: summary.wallet.creatorEarnings,
        creatorPolicy: summary.creatorPolicy,
        application: appDoc.exists ? toCreatorVisibleApplication(authUser.uid, appDoc.data() || {}) : null,
        earningsHistory,
        withdrawals: withdrawals.map(hidePayoutDetails).map(toCreatorVisibleWithdrawal),
      });
    } catch (err) {
      return handleEconomyRouteError(err, res, isAdminPermissionDenied, 'Failed to load creator studio.');
    }
  });

  app.post('/api/economy/creator/withdrawals', async (req, res) => {
    try {
      const authUser = await requireAuthUser(req, res);
      if (!authUser) return;
      if (!(await enforceRateLimit(`wd_req:${authUser.uid}`, 5, 60_000, res, 'Too many withdrawal requests.'))) return;
      const db = getDb();
      if (!db) return res.status(503).json({ error: 'Economy database unavailable.' });

      const { currency = 'USD', amountUsdCents, payoutMethod, payoutDestination, idempotencyKey } = req.body || {};
      if (!['USD', 'PKR'].includes(String(currency))) {
        return res.status(400).json({ error: 'Unsupported withdrawal currency.' });
      }
      const record = await createWithdrawalRequest({
        db,
        uid: authUser.uid,
        currency: currency as CurrencyCode,
        amountUsdCents: Number(amountUsdCents),
        payoutMethod: String(payoutMethod || 'bank_transfer'),
        payoutDestination: String(payoutDestination || ''),
        idempotencyKey: String(idempotencyKey || ''),
        nowMs: getNow(),
        isProduction,
        withLock,
      });
      return res.json({ success: true, withdrawal: record });
    } catch (err) {
      return handleEconomyRouteError(err, res, isAdminPermissionDenied, 'Failed to request withdrawal.');
    }
  });

  app.post('/api/economy/creator/withdrawals/:withdrawalId/cancel', async (req, res) => {
    try {
      const authUser = await requireAuthUser(req, res);
      if (!authUser) return;
      const db = getDb();
      if (!db) return res.status(503).json({ error: 'Economy database unavailable.' });

      const result = await transitionWithdrawalStatus({
        db,
        withdrawalId: String(req.params.withdrawalId || ''),
        actorUid: authUser.uid,
        actorEmail: authUser.decoded?.email,
        isAdmin: false,
        nextStatus: 'cancelled',
        reviewNote: 'Cancelled by creator',
        withLock,
      });
      return res.json({ success: true, ...result });
    } catch (err) {
      return handleEconomyRouteError(err, res, isAdminPermissionDenied, 'Failed to cancel withdrawal.');
    }
  });

  // 8. Admin Economy Configuration, Creator Reviews, Withdrawals & Analytics
  app.get('/api/economy/admin/config', async (req, res) => {
    try {
      const adminUser = await requireAdmin(req, res);
      if (!adminUser) return;
      const db = getDb();
      if (!db) return res.status(503).json({ error: 'Database unavailable.' });

      const historyCol = db.collection('economyConfigHistory');
      const [config, auditLogs, historySnap] = await Promise.all([
        getEffectiveEconomyConfig(db),
        queryDocsDescending(db.collection('economyAuditLogs'), { orderField: 'createdAt', limitCount: 40 }),
        typeof historyCol.limit === 'function' ? historyCol.limit(50).get() : historyCol.get(),
      ]);

      return res.json({
        config,
        businessDecisions: UNRESOLVED_BUSINESS_DECISIONS,
        auditLogs,
        configVersionsCount: historySnap.size + 1,
      });
    } catch (err) {
      return handleEconomyRouteError(err, res, isAdminPermissionDenied, 'Failed to load admin configuration.');
    }
  });

  app.put('/api/economy/admin/config', async (req, res) => {
    try {
      const adminUser = await requireAdmin(req, res);
      if (!adminUser) return;
      const db = getDb();
      if (!db) return res.status(503).json({ error: 'Database unavailable.' });

      const { configPatch, reason } = req.body || {};
      if (!configPatch || typeof configPatch !== 'object') {
        return res.status(400).json({ error: 'configPatch object is required.' });
      }
      const nextConfig = await updateEconomyConfiguration({
        db,
        actorUid: adminUser.uid,
        actorEmail: adminUser.decoded?.email,
        patch: configPatch,
        reason: typeof reason === 'string' ? reason : undefined,
        withLock,
      });
      return res.json({ success: true, config: nextConfig });
    } catch (err) {
      return handleEconomyRouteError(err, res, isAdminPermissionDenied, 'Failed to update economy configuration.');
    }
  });

  app.get('/api/economy/admin/analytics', async (req, res) => {
    try {
      const adminUser = await requireAdmin(req, res);
      if (!adminUser) return;
      const db = getDb();
      if (!db) return res.status(503).json({ error: 'Database unavailable.' });

      const analytics = await computeEconomyAnalytics(db, getNow());
      return res.json(analytics);
    } catch (err) {
      return handleEconomyRouteError(err, res, isAdminPermissionDenied, 'Failed to compute economy analytics.');
    }
  });

  app.get('/api/economy/admin/creator-applications', async (req, res) => {
    try {
      const adminUser = await requireAdmin(req, res);
      if (!adminUser) return;
      const db = getDb();
      if (!db) return res.status(503).json({ error: 'Database unavailable.' });

      const rawLimit = Number(req.query?.limit || 50);
      const limitCount = Number.isFinite(rawLimit) ? Math.min(100, Math.max(5, Math.floor(rawLimit))) : 50;
      const rows = await queryDocsDescending(db.collection('creatorApplications'), {
        orderField: 'updatedAt',
        limitCount,
      });
      return res.json({
        applications: rows.map((r: any) => redactPayoutForAdmin({ uid: r.uid || r.id, ...r })),
      });
    } catch (err) {
      return handleEconomyRouteError(err, res, isAdminPermissionDenied, 'Failed to load creator applications.');
    }
  });

  app.post('/api/economy/admin/creator-applications/:uid/review', async (req, res) => {
    try {
      const adminUser = await requireAdmin(req, res);
      if (!adminUser) return;
      const db = getDb();
      if (!db) return res.status(503).json({ error: 'Database unavailable.' });

      const targetUid = String(req.params.uid || '');
      const { decision, reviewNote, allowException, exceptionReason } = req.body || {};
      if (!isValidId(targetUid)) {
        return res.status(400).json({ error: 'Invalid target uid.' });
      }
      if (!['approve', 'reject', 'suspend'].includes(String(decision))) {
        return res.status(400).json({ error: 'decision must be approve, reject, or suspend.' });
      }

      await reviewCreatorApplication({
        db,
        targetUid,
        actorUid: adminUser.uid,
        actorEmail: adminUser.decoded?.email,
        decision,
        reviewNote,
        allowException: allowException === true,
        exceptionReason: typeof exceptionReason === 'string' ? exceptionReason : undefined,
        nowMs: getNow(),
      });
      return res.json({ success: true, targetUid, decision });
    } catch (err) {
      return handleEconomyRouteError(err, res, isAdminPermissionDenied, 'Failed to review creator application.');
    }
  });

  app.get('/api/economy/admin/withdrawals', async (req, res) => {
    try {
      const adminUser = await requireAdmin(req, res);
      if (!adminUser) return;
      const db = getDb();
      if (!db) return res.status(503).json({ error: 'Database unavailable.' });

      const rawLimit = Number(req.query?.limit || 50);
      const limitCount = Number.isFinite(rawLimit) ? Math.min(100, Math.max(5, Math.floor(rawLimit))) : 50;
      const statusFilter = typeof req.query?.status === 'string' && req.query.status.trim() ? req.query.status.trim() : undefined;
      const withdrawals = await queryDocsDescending(db.collection('withdrawalRequests'), {
        ...(statusFilter ? { whereField: 'status', whereVal: statusFilter } : {}),
        orderField: 'createdAt',
        limitCount,
      });
      return res.json({
        withdrawals: withdrawals.map(hidePayoutDetails).map(redactPayoutForAdmin),
      });
    } catch (err) {
      return handleEconomyRouteError(err, res, isAdminPermissionDenied, 'Failed to load withdrawals.');
    }
  });

  app.get('/api/economy/admin/withdrawals/:withdrawalId/payout-details', async (req, res) => {
    try {
      const adminUser = await requireAdmin(req, res);
      if (!adminUser) return;
      if (!(await enforceRateLimit(`admin_reveal_payout:${adminUser.uid}`, 20, 60_000, res, 'Too many payout reveal requests.'))) {
        return;
      }
      const db = getDb();
      if (!db) return res.status(503).json({ error: 'Database unavailable.' });

      const details = await revealWithdrawalPayoutDestination({
        db,
        withdrawalId: String(req.params.withdrawalId || ''),
        actorUid: adminUser.uid,
        actorEmail: adminUser.decoded?.email,
        isProduction,
      });
      return res.json({ success: true, ...details });
    } catch (err) {
      return handleEconomyRouteError(err, res, isAdminPermissionDenied, 'Failed to reveal payout details.');
    }
  });

  app.post('/api/economy/admin/withdrawals/:withdrawalId/action', async (req, res) => {
    try {
      const adminUser = await requireAdmin(req, res);
      if (!adminUser) return;
      const db = getDb();
      if (!db) return res.status(503).json({ error: 'Database unavailable.' });

      const { nextStatus, reviewNote, externalPayoutRef } = req.body || {};
      if (!['approved', 'processing', 'paid', 'rejected', 'failed', 'cancelled'].includes(String(nextStatus))) {
        return res.status(400).json({ error: 'Invalid nextStatus.' });
      }
      const result = await transitionWithdrawalStatus({
        db,
        withdrawalId: String(req.params.withdrawalId || ''),
        actorUid: adminUser.uid,
        actorEmail: adminUser.decoded?.email,
        isAdmin: true,
        nextStatus: nextStatus as WithdrawalStatus,
        reviewNote,
        externalPayoutRef,
        withLock,
      });
      return res.json({ success: true, ...result });
    } catch (err) {
      return handleEconomyRouteError(err, res, isAdminPermissionDenied, 'Failed to process withdrawal action.');
    }
  });

  app.get('/api/economy/admin/orders', async (req, res) => {
    try {
      const adminUser = await requireAdmin(req, res);
      if (!adminUser) return;
      const db = getDb();
      if (!db) return res.status(503).json({ error: 'Database unavailable.' });

      const rawLimit = Number(req.query?.limit || 50);
      const limitCount = Number.isFinite(rawLimit) ? Math.min(100, Math.max(5, Math.floor(rawLimit))) : 50;
      const statusFilter =
        typeof req.query?.status === 'string' && req.query.status.trim() ? req.query.status.trim() : undefined;
      const orders = await listAdminDiamondOrders(db, { limitCount, statusFilter });
      return res.json({ orders });
    } catch (err) {
      return handleEconomyRouteError(err, res, isAdminPermissionDenied, 'Failed to load Diamond orders.');
    }
  });

  // Payment Adapter Registry Status (honest configuration & onboarding requirements)
  app.get('/api/economy/payments/adapters', async (req, res) => {
    try {
      const authUser = await requireAuthUser(req, res);
      if (!authUser) return;
      return res.json({
        adapters: getAllPaymentAdaptersStatus(process.env),
        sandboxAvailable: isSandboxEnabled(isProduction, process.env),
        allowedSandboxScenarios: ALLOWED_SANDBOX_SCENARIOS,
      });
    } catch (err) {
      return handleEconomyRouteError(err, res, isAdminPermissionDenied, 'Failed to load payment adapters.');
    }
  });

  // Isolated Development/Sandbox Payment Test Mode (STRICTLY disabled in production)
  app.get('/api/economy/sandbox/orders', async (req, res) => {
    try {
      const authUser = await requireAuthUser(req, res);
      if (!authUser) return;
      const db = getDb();
      if (!db) return res.status(503).json({ error: 'Database unavailable.' });
      const orders = await listSandboxOrdersForUser({
        db,
        uid: authUser.uid,
        isProduction,
      });
      return res.json({ isSandbox: true, orders });
    } catch (err) {
      return handleEconomyRouteError(err, res, isAdminPermissionDenied, 'Failed to load sandbox orders.');
    }
  });

  app.post('/api/economy/sandbox/orders', async (req, res) => {
    try {
      const authUser = await requireAuthUser(req, res);
      if (!authUser) return;
      const db = getDb();
      if (!db) return res.status(503).json({ error: 'Database unavailable.' });
      const { packageId, provider = 'stripe', currency = 'USD' } = req.body || {};
      const order = await createSandboxOrder({
        db,
        uid: authUser.uid,
        packageId: String(packageId || ''),
        provider: String(provider) as PaymentAdapterId,
        currency: String(currency).toUpperCase() as CurrencyCode,
        nowMs: getNow(),
        isProduction,
      });
      return res.json({ success: true, isSandbox: true, order });
    } catch (err) {
      return handleEconomyRouteError(err, res, isAdminPermissionDenied, 'Failed to create sandbox order.');
    }
  });

  app.post('/api/economy/sandbox/simulate-webhook', async (req, res) => {
    try {
      const authUser = await requireAuthUser(req, res);
      if (!authUser) return;
      const db = getDb();
      if (!db) return res.status(503).json({ error: 'Database unavailable.' });
      const { orderId, scenario, eventId, partialRefundAmountCents } = req.body || {};
      const result = await simulateSandboxWebhook({
        db,
        uid: authUser.uid,
        orderId: String(orderId || ''),
        scenario: String(scenario || '') as SandboxSimulationScenario,
        eventId: typeof eventId === 'string' ? eventId : undefined,
        partialRefundAmountCents:
          partialRefundAmountCents !== undefined ? Number(partialRefundAmountCents) : undefined,
        nowMs: getNow(),
        isProduction,
        withLock,
      });
      return res.status(result.statusCode).json(result);
    } catch (err) {
      return handleEconomyRouteError(err, res, isAdminPermissionDenied, 'Failed to simulate sandbox webhook.');
    }
  });

  // Admin VIP & Holder Plan Management CRUD (transactional + immutable history & audit logs)
  app.get('/api/economy/admin/plans', async (req, res) => {
    try {
      const adminUser = await requireAdmin(req, res);
      if (!adminUser) return;
      const db = getDb();
      if (!db) return res.status(503).json({ error: 'Database unavailable.' });
      const plans = await listEconomyPlans(db);
      return res.json(plans);
    } catch (err) {
      return handleEconomyRouteError(err, res, isAdminPermissionDenied, 'Failed to load VIP & Holder plans.');
    }
  });

  app.post('/api/economy/admin/plans', async (req, res) => {
    try {
      const adminUser = await requireAdmin(req, res);
      if (!adminUser) return;
      const db = getDb();
      if (!db) return res.status(503).json({ error: 'Database unavailable.' });
      const { planType, plan, reason } = req.body || {};
      if (planType !== 'holder' && planType !== 'vip') {
        return res.status(400).json({ error: 'planType must be holder or vip.', code: 'invalid_plan_type' });
      }
      const result = await createEconomyPlan({
        db,
        planType: planType as EconomyPlanType,
        plan: plan || {},
        actorUid: adminUser.uid,
        actorEmail: adminUser.decoded?.email,
        reason: typeof reason === 'string' ? reason : undefined,
        withLock,
      });
      return res.status(201).json({ success: true, ...result });
    } catch (err) {
      return handleEconomyRouteError(err, res, isAdminPermissionDenied, 'Failed to create plan.');
    }
  });

  app.put('/api/economy/admin/plans/:planType/:planId', async (req, res) => {
    try {
      const adminUser = await requireAdmin(req, res);
      if (!adminUser) return;
      const db = getDb();
      if (!db) return res.status(503).json({ error: 'Database unavailable.' });
      const planType = String(req.params.planType || '');
      const planId = String(req.params.planId || '');
      if (planType !== 'holder' && planType !== 'vip') {
        return res.status(400).json({ error: 'planType must be holder or vip.', code: 'invalid_plan_type' });
      }
      const { patch, reason } = req.body || {};
      const result = await updateEconomyPlan({
        db,
        planType: planType as EconomyPlanType,
        planId,
        patch: patch || req.body || {},
        actorUid: adminUser.uid,
        actorEmail: adminUser.decoded?.email,
        reason: typeof reason === 'string' ? reason : undefined,
        withLock,
      });
      return res.json({ success: true, ...result });
    } catch (err) {
      return handleEconomyRouteError(err, res, isAdminPermissionDenied, 'Failed to update plan.');
    }
  });

  app.patch('/api/economy/admin/plans/:planType/:planId/status', async (req, res) => {
    try {
      const adminUser = await requireAdmin(req, res);
      if (!adminUser) return;
      const db = getDb();
      if (!db) return res.status(503).json({ error: 'Database unavailable.' });
      const planType = String(req.params.planType || '');
      const planId = String(req.params.planId || '');
      if (planType !== 'holder' && planType !== 'vip') {
        return res.status(400).json({ error: 'planType must be holder or vip.', code: 'invalid_plan_type' });
      }
      const { active, reason } = req.body || {};
      if (typeof active !== 'boolean') {
        return res.status(400).json({ error: 'active boolean is required.', code: 'invalid_plan' });
      }
      const result = await setEconomyPlanStatus({
        db,
        planType: planType as EconomyPlanType,
        planId,
        active,
        actorUid: adminUser.uid,
        actorEmail: adminUser.decoded?.email,
        reason: typeof reason === 'string' ? reason : undefined,
        withLock,
      });
      return res.json({ success: true, ...result });
    } catch (err) {
      return handleEconomyRouteError(err, res, isAdminPermissionDenied, 'Failed to update plan status.');
    }
  });

  // Explicit helper re-export usage guard
  void createEconomyError;
}
