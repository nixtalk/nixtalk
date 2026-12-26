import type express from 'express';
import { AuditTrail, FileAuditStore, wasAudited, type AuditEntry, type AuditFilter } from './auditLog';
import { loadPreviewFinancialConfig, type PreviewFinancialConfig } from './config';
import { FinancialDomainService, isAccountKind, type AccountKind, type OperationContext } from './domainService';
import { FinancialError } from './errors';
import { FileDiamondOrderStore } from './diamondOrderStore';
import { DiamondPurchaseService, verifyPurchaseWebhook } from './diamondPurchaseService';
import { firestoreGiftProfiles, GiftSpendingService, isValidId } from './giftSpendingService';
import { createKeyedLock } from './keyedLock';
import { BlnkHttpLedgerAdapter, type LedgerTransaction, type PostResult } from './ledgerAdapter';
import { PaddleSandboxAdapter, verifyPaddleWebhook } from './paddleSandboxAdapter';
import { isPlanId, SUBSCRIPTION_PLANS, SubscriptionService } from './subscriptionService';
import { FileSubscriptionStore } from './subscriptionStore';

const BASE = '/api/preview-financial';
const WEBHOOK_RETRY_MS = 30_000;

export interface AuthUser {
  uid: string;
  decoded?: any;
}

export interface PreviewFinancialServices {
  audit: AuditTrail;
  gifts: GiftSpendingService;
  domain: FinancialDomainService;
  purchases: DiamondPurchaseService;
  subscriptions: SubscriptionService;
  paddle: PaddleSandboxAdapter;
  purchaseWebhookSecret?: string;
}

export interface PreviewFinancialRoutesDeps {
  app: express.Express;
  services: PreviewFinancialServices;
  getNow: () => number;
  requireAuthUser: (req: express.Request, res: express.Response) => Promise<AuthUser | null>;
  isAdmin: (user: AuthUser) => Promise<boolean>;
  enforceRateLimit: (
    key: string,
    maxRequests: number,
    windowMs: number,
    res: express.Response,
    message: string
  ) => Promise<boolean> | boolean;
}

export interface PreviewFinancialRuntime {
  /** The server's existing Firestore handle, or null. Used for reading only. */
  getDb: () => any;
  getNow: () => number;
}

export function createPreviewFinancialServices(
  runtime: PreviewFinancialRuntime,
  config: PreviewFinancialConfig = loadPreviewFinancialConfig()
): PreviewFinancialServices {
  const { getDb, getNow } = runtime;
  const ledger = new BlnkHttpLedgerAdapter({
    baseUrl: config.blnkBaseUrl,
    apiKey: config.blnkApiKey,
    timeoutMs: config.timeoutMs,
  });
  const getEconomyConfig = async () => (await import('../economyEngine')).getEffectiveEconomyConfig(getDb());
  const audit = new AuditTrail(new FileAuditStore(config.dataDir), config.namespace, getNow);
  const withLock = createKeyedLock();
  const domain = new FinancialDomainService({
    ledger,
    namespace: config.namespace,
    audit,
    getEconomyConfig,
    withLock,
    getNow,
  });
  const gifts = new GiftSpendingService(domain, audit, getEconomyConfig, firestoreGiftProfiles(getDb), getNow);
  const purchases = new DiamondPurchaseService(
    new FileDiamondOrderStore(config.dataDir),
    domain,
    audit,
    getEconomyConfig,
    { allowPkrAccounting: config.allowPkrAccounting, withLock, getNow }
  );
  const paddle = new PaddleSandboxAdapter(config.paddle);
  const subscriptions = new SubscriptionService(new FileSubscriptionStore(config.dataDir), paddle, domain, {
    allowPkrAccounting: config.allowPkrAccounting,
  });
  return {
    audit,
    domain,
    gifts,
    purchases,
    paddle,
    subscriptions,
    purchaseWebhookSecret: config.purchaseWebhookSecret,
  };
}

/** Finishes webhooks left over from a restart or a ledger outage. */
export function startWebhookRetries(subscriptions: SubscriptionService): () => void {
  const run = () => void subscriptions.drain().catch(err => console.error('[preview-financial]', err?.message));
  run();
  const timer = setInterval(run, WEBHOOK_RETRY_MS);
  timer.unref();
  return () => clearInterval(timer);
}

function requireId(value: unknown, field = 'id'): string {
  if (!isValidId(value)) {
    throw new FinancialError(400, 'invalid_id', `${field} is not valid.`);
  }
  return value;
}

function requireKind(value: unknown): AccountKind {
  if (!isAccountKind(value)) throw new FinancialError(400, 'invalid_account_kind', 'Unknown account kind.');
  return value;
}

function requireAmount(value: unknown): number {
  if (typeof value !== 'number' || !Number.isSafeInteger(value) || value <= 0) {
    throw new FinancialError(400, 'invalid_amount', 'Amount must be a positive whole number of minor units.');
  }
  return value;
}

/** Called by administrator routes only, after the administrator check. */
function operationContext(req: express.Request, user: AuthUser): OperationContext {
  const idempotencyKey = String(req.headers['idempotency-key'] || '');
  if (!/^[\x21-\x7e]{8,200}$/.test(idempotencyKey)) {
    throw new FinancialError(400, 'idempotency_key_required', 'Send an Idempotency-Key header of 8 to 200 characters.');
  }
  const reason = typeof req.body?.reason === 'string' ? req.body.reason.trim() : '';
  if (reason.length < 3 || reason.length > 200) {
    throw new FinancialError(400, 'reason_required', 'Give a reason of 3 to 200 characters.');
  }
  return { actorUid: user.uid, actorRole: 'admin', idempotencyKey, reason };
}

const AUDIT_FILTERS = [
  'actorUid', 'targetUid', 'action', 'outcome', 'transactionId', 'reference', 'operationId', 'from', 'to',
] as const;

function auditFilter(query: express.Request['query']): AuditFilter {
  const filter: AuditFilter = {};
  for (const name of AUDIT_FILTERS) {
    const value = query[name];
    if (value === undefined) continue;
    if (typeof value !== 'string' || value.length === 0 || value.length > 200) {
      throw new FinancialError(400, 'invalid_filter', `${name} is not valid.`);
    }
    if (name !== 'from' && name !== 'to') {
      filter[name] = value;
    } else if (Number.isNaN(Date.parse(value))) {
      throw new FinancialError(400, 'invalid_filter', `${name} must be a date.`);
    } else {
      filter[name] = new Date(value).toISOString();
    }
  }
  return filter;
}

function limitOf(value: unknown): number {
  return Math.min(100, Math.max(1, Math.floor(Number(value)) || 25));
}

function transactionBody(transaction: LedgerTransaction, replayed = false) {
  const { id, reference, amount, currency, status, createdAt } = transaction;
  return { transaction: { id, reference, amount, currency, status, createdAt }, replayed };
}

export function registerPreviewFinancialRoutes(deps: PreviewFinancialRoutesDeps) {
  const { app, getNow, requireAuthUser, isAdmin, enforceRateLimit } = deps;
  const { audit, domain, gifts, purchases, paddle, subscriptions, purchaseWebhookSecret } = deps.services;

  function sendError(res: express.Response, err: unknown) {
    if (err instanceof FinancialError) {
      return res.status(err.statusCode).json({ error: err.message, code: err.code });
    }
    console.error('[preview-financial] Unexpected error:', (err as Error)?.message);
    return res.status(500).json({ error: 'The request could not be completed.', code: 'internal_error' });
  }

  type Handler = (req: express.Request, user: AuthUser) => Promise<object>;

  function userRoute(method: 'get' | 'post', path: string, handler: Handler, limit = { name: 'all', perMinute: 60 }) {
    app[method](`${BASE}${path}`, async (req, res) => {
      try {
        const user = await requireAuthUser(req, res);
        if (!user) return;
        if (!(await enforceRateLimit(`preview_financial:${limit.name}:${user.uid}`, limit.perMinute, 60_000, res, 'Too many requests.'))) return;
        res.json(await handler(req, user));
      } catch (err) {
        sendError(res, err);
      }
    });
  }

  /**
   * Every administrator attempt is audited, whether it succeeds, fails or is refused. Operations
   * that move value write their own, more detailed records.
   */
  function adminRoute(method: 'get' | 'post', path: string, handler: Handler) {
    userRoute(method, `/admin${path}`, async (req, user) => {
      const entry: AuditEntry = {
        actorUid: user.uid,
        actorRole: 'user',
        action: `${method} ${path}`,
        targetUid: isValidId(req.params.uid) ? req.params.uid : undefined,
      };
      if (!(await isAdmin(user))) {
        await audit.note({ ...entry, code: 'admin_required' }, 'denied');
        throw new FinancialError(403, 'admin_required', 'Administrator access is required.');
      }
      entry.actorRole = 'admin';
      try {
        const result = await handler(req, user);
        if (method === 'get') await audit.note(entry, 'succeeded');
        return result;
      } catch (err) {
        if (!wasAudited(err)) {
          await audit.note({ ...entry, code: err instanceof FinancialError ? err.code : 'internal_error' }, 'failed');
        }
        throw err;
      }
    });
  }

  // --- Signed-in users: read-only access to their own records ---

  userRoute('get', '/accounts', async (_req, user) => ({ accounts: await domain.getAccounts(user.uid) }));

  userRoute('get', '/transactions', async (req, user) => {
    return { transactions: await domain.getHistory(user.uid, requireKind(req.query.kind), limitOf(req.query.limit)) };
  });

  userRoute('get', '/prestige', (_req, user) => domain.getPrestige(user.uid));

  // --- Signed-in users: spending their own Purchased Diamonds ---

  const giftHandler: Handler = async (req, user) => {
    const { recipientUid, giftId, quantity = 1, contextType = 'user_profile' } = req.body || {};
    const key = String(req.headers['idempotency-key'] || '');
    return { gift: await gifts.send(user.uid, { recipientUid, giftId, quantity, contextType }, key) };
  };
  // The live gift route has the same limit.
  userRoute('post', '/gifts', giftHandler, { name: 'gifts', perMinute: 30 });

  // --- Administrators: every other movement of value ---

  const posted = ({ transaction, replayed }: PostResult) => transactionBody(transaction, replayed);

  adminRoute('get', '/health', async () => ({
    ledger: (await domain.isHealthy()) ? 'up' : 'down',
    paddleSandbox: paddle.isConfigured ? 'configured' : 'not_configured',
    paddleWebhook: paddle.webhookSecret ? 'configured' : 'not_configured',
    purchaseWebhook: purchaseWebhookSecret ? 'configured' : 'not_configured',
  }));

  adminRoute('get', '/users/:uid/accounts', async req => ({
    accounts: await domain.getAccounts(requireId(req.params.uid, 'uid')),
  }));

  adminRoute('get', '/users/:uid/prestige', req => domain.getPrestige(requireId(req.params.uid, 'uid')));

  adminRoute('get', '/audit', async req => ({
    records: await audit.search(auditFilter(req.query), limitOf(req.query.limit)),
  }));

  adminRoute('post', '/deposits', async (req, user) => {
    const { userId, kind, amount } = req.body || {};
    return posted(
      await domain.deposit(requireId(userId, 'userId'), requireKind(kind), requireAmount(amount), operationContext(req, user))
    );
  });

  adminRoute('post', '/withdrawals', async (req, user) => {
    const { userId, kind, amount } = req.body || {};
    return posted(
      await domain.withdraw(requireId(userId, 'userId'), requireKind(kind), requireAmount(amount), operationContext(req, user))
    );
  });

  for (const operation of ['transfer', 'hold'] as const) {
    adminRoute('post', `/${operation}s`, async (req, user) => {
      const { fromUserId, toUserId, kind, amount } = req.body || {};
      return posted(
        await domain[operation](
          requireId(fromUserId, 'fromUserId'),
          requireId(toUserId, 'toUserId'),
          requireKind(kind),
          requireAmount(amount),
          operationContext(req, user)
        )
      );
    });
  }

  for (const action of ['commit', 'void'] as const) {
    adminRoute('post', `/holds/:id/${action}`, async (req, user) => {
      const amount = action === 'commit' && req.body?.amount !== undefined ? requireAmount(req.body.amount) : undefined;
      return transactionBody(
        await domain.settleHold(requireId(req.params.id), action, operationContext(req, user), amount)
      );
    });
  }

  adminRoute('post', '/refunds', async (req, user) =>
    posted(await domain.refund(requireId(req.body?.transactionId), operationContext(req, user)))
  );

  adminRoute('get', '/reconciliation', () => domain.reconcile());

  // --- Subscriptions (Paddle Sandbox) ---

  userRoute('get', '/subscriptions', async (_req, user) => ({
    sandbox: true,
    clientToken: paddle.clientToken,
    plans: Object.entries(SUBSCRIPTION_PLANS).map(([id, name]) => ({
      id,
      name,
      available: isPlanId(id) && paddle.isPlanAvailable(id),
    })),
    subscriptions: await subscriptions.listForUser(user.uid),
  }));

  userRoute('post', '/subscriptions/checkout', async (req, user) => {
    const planId = req.body?.planId;
    if (!isPlanId(planId)) throw new FinancialError(400, 'invalid_plan', 'Unknown subscription plan.');
    return subscriptions.startCheckout(user.uid, planId);
  });

  userRoute('get', '/subscriptions/checkout/:id', (req, user) =>
    subscriptions.checkoutStatus(user.uid, requireId(req.params.id))
  );

  userRoute('post', '/subscriptions/:id/cancel', async (req, user) => {
    await subscriptions.cancel(user.uid, requireId(req.params.id));
    return { requested: true };
  });

  app.post(`${BASE}/webhooks/paddle`, async (req, res) => {
    try {
      const ip = req.ip || req.socket?.remoteAddress || 'unknown';
      if (!(await enforceRateLimit(`preview_paddle_webhook:${ip}`, 120, 60_000, res, 'Too many requests.'))) return;
      if (!paddle.webhookSecret) {
        throw new FinancialError(503, 'paddle_not_configured', 'Paddle Sandbox webhooks are not configured.');
      }
      const event = verifyPaddleWebhook({
        rawBody: String((req as any).rawBody || ''),
        signatureHeader: req.headers['paddle-signature'],
        secret: paddle.webhookSecret,
        nowMs: getNow(),
      });
      const isNew = await subscriptions.accept(event);
      // Paddle allows five seconds, so reply once the event is saved and process it afterwards.
      res.json({ received: true, duplicate: !isNew });
      subscriptions.drain().catch(err => console.error('[preview-financial]', err?.message));
    } catch (err) {
      sendError(res, err);
    }
  });

  // --- Diamond Purchases (Preview-only; Paddle strictly prohibited for virtual currency) ---

  userRoute(
    'post',
    '/purchases/checkout',
    async (req, user) => {
      const key = String(req.headers['idempotency-key'] || '');
      return purchases.createCheckout(user.uid, req.body || {}, key);
    },
    { name: 'purchases', perMinute: 30 }
  );

  userRoute('get', '/purchases/orders', async (_req, user) => ({
    orders: await purchases.listOrdersForUser(user.uid),
  }));

  userRoute('get', '/purchases/orders/:orderId', async (req, user) => ({
    order: await purchases.getOrderForUser(user.uid, req.params.orderId, await isAdmin(user)),
  }));

  app.post(`${BASE}/webhooks/purchases`, async (req, res) => {
    try {
      const ip = req.ip || req.socket?.remoteAddress || 'unknown';
      if (!(await enforceRateLimit(`preview_purchase_webhook:${ip}`, 120, 60_000, res, 'Too many requests.'))) return;
      if (!purchaseWebhookSecret) {
        throw new FinancialError(503, 'purchase_webhook_not_configured', 'Purchase webhooks are not configured.');
      }
      const event = verifyPurchaseWebhook({
        rawBody: String((req as any).rawBody || ''),
        signatureHeader: req.headers['x-preview-signature'],
        secret: purchaseWebhookSecret,
        nowMs: getNow(),
      });
      const result = await purchases.handleWebhook(event);
      res.json({ received: true, duplicate: result.duplicate, order: result.order });
    } catch (err) {
      sendError(res, err);
    }
  });
}
