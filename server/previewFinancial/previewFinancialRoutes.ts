import type express from 'express';
import type { CurrencyCode } from '../../src/types/economy';
import {
  PREVIEW_SAAS_PLANS,
  PreviewDiamondPurchaseService,
  verifyPreviewPurchaseWebhookSignature,
  type PreviewPurchaseProvider,
} from './diamondPurchaseService';
import type { PreviewFinancialDomainService } from './domainService';
import type { FinancialLedgerAdapter } from './ledgerAdapter';
import {
  createPaddleSandboxCheckout,
  verifyPaddleWebhookSignature,
  type PaddleSandboxProcessor,
} from './paddleSandboxAdapter';

export interface PreviewFinancialRoutesDeps {
  app: express.Express;
  ledger: FinancialLedgerAdapter;
  domain: PreviewFinancialDomainService;
  paddle: PaddleSandboxProcessor;
  purchases?: PreviewDiamondPurchaseService;
  paddleWebhookSecret?: string;
  previewPurchaseWebhookSecret?: string;
  paddleApiKey?: string;
  isProduction?: boolean;
  env?: Record<string, string | undefined>;
  requireAuthUser: (
    req: express.Request,
    res: express.Response
  ) => Promise<{ uid: string; isAdmin?: boolean } | null>;
  enforceRateLimit?: (
    key: string,
    maxRequests: number,
    windowMs: number,
    res: express.Response,
    message: string
  ) => Promise<boolean> | boolean;
  fetchImpl?: typeof fetch;
}

/**
 * Registers strictly isolated `/api/preview/financial/*` routes.
 *
 * Production safety:
 * - Returns 403 `preview_only` on all routes if `isProduction` is true.
 * - Never exposes API keys, webhook secrets, or internal credentials.
 * - Never accepts client-supplied prices or unsigned payment confirmations.
 * - Strictly keeps Paddle Sandbox limited to approved SaaS subscriptions.
 */
export function registerPreviewFinancialRoutes(deps: PreviewFinancialRoutesDeps): void {
  const { app, ledger, domain, paddle, requireAuthUser } = deps;
  const purchases = deps.purchases ?? new PreviewDiamondPurchaseService(ledger, domain);
  const env = deps.env ?? process.env;
  const isProd = deps.isProduction === true;

  const ensurePreviewOnly = (_req: express.Request, res: express.Response): boolean => {
    if (isProd) {
      res.status(403).json({
        error: 'Preview financial endpoints are strictly disabled in production.',
        code: 'preview_only',
      });
      return false;
    }
    return true;
  };

  const checkRate = async (
    key: string,
    max: number,
    windowMs: number,
    res: express.Response,
    message: string
  ): Promise<boolean> => {
    if (!deps.enforceRateLimit) return true;
    return deps.enforceRateLimit(key, max, windowMs, res, message);
  };

  // Safe non-secret preview status & compliance snapshot
  app.get('/api/preview/financial/status', async (req, res) => {
    if (!ensurePreviewOnly(req, res)) return;
    const caller = await requireAuthUser(req, res);
    if (!caller) return;
    return res.json(purchases.getStatusSnapshot(env));
  });

  app.get('/api/preview/financial/wallet/:uid', async (req, res) => {
    if (!ensurePreviewOnly(req, res)) return;
    try {
      const caller = await requireAuthUser(req, res);
      if (!caller) return;
      const summary = await domain.getWalletSummary({
        callerUid: caller.uid,
        targetUid: String(req.params.uid || ''),
        isAdmin: Boolean(caller.isAdmin),
      });
      return res.json(summary);
    } catch (err: any) {
      return res.status(err?.statusCode || 500).json({ error: err?.message, code: err?.code });
    }
  });

  app.get('/api/preview/financial/history', async (req, res) => {
    if (!ensurePreviewOnly(req, res)) return;
    try {
      const caller = await requireAuthUser(req, res);
      if (!caller) return;
      const targetUid = String(req.query?.uid || caller.uid);
      const limit = Number(req.query?.limit || 50);
      const history = await purchases.getTransactionHistoryForUser({
        callerUid: caller.uid,
        targetUid,
        isAdmin: Boolean(caller.isAdmin),
        limit,
      });
      return res.json(history);
    } catch (err: any) {
      return res.status(err?.statusCode || 500).json({ error: err?.message, code: err?.code });
    }
  });

  // Explicitly block any client-initiated balance override attempt
  app.post('/api/preview/financial/wallet/:uid/balance', async (req, res) => {
    if (!ensurePreviewOnly(req, res)) return;
    const caller = await requireAuthUser(req, res);
    if (!caller) return;
    await ledger.recordAudit({
      action: 'wallet.direct_mutation.blocked',
      actorUid: caller.uid,
      actorRole: 'user',
      targetUid: String(req.params.uid || ''),
      outcome: 'denied',
      reason: 'Direct client balance mutations are strictly prohibited.',
    });
    return res.status(403).json({
      error: 'Forbidden: clients cannot directly set or modify authoritative balances.',
      code: 'direct_balance_mutation_disallowed',
    });
  });

  app.post('/api/preview/financial/diamonds/convert-cash', async (req, res) => {
    if (!ensurePreviewOnly(req, res)) return;
    try {
      const caller = await requireAuthUser(req, res);
      if (!caller) return;
      await domain.attemptDiamondToCashConversion({
        callerUid: caller.uid,
        amount: Number(req.body?.amount || 0),
      });
      return res.status(403).json({ error: 'Disallowed' });
    } catch (err: any) {
      return res.status(err?.statusCode || 403).json({ error: err?.message, code: err?.code });
    }
  });

  app.post('/api/preview/financial/prestige/override', async (req, res) => {
    if (!ensurePreviewOnly(req, res)) return;
    try {
      const caller = await requireAuthUser(req, res);
      if (!caller) return;
      await domain.attemptUserTierOverride({
        callerUid: caller.uid,
        targetTier: String(req.body?.tier || ''),
      });
      return res.status(403).json({ error: 'Disallowed' });
    } catch (err: any) {
      return res.status(err?.statusCode || 403).json({ error: err?.message, code: err?.code });
    }
  });

  // Preview Diamond purchase checkout initialization (NEVER credits Diamonds here)
  app.post('/api/preview/financial/purchases/checkout', async (req, res) => {
    if (!ensurePreviewOnly(req, res)) return;
    try {
      const caller = await requireAuthUser(req, res);
      if (!caller) return;
      if (
        !(await checkRate(
          `preview_checkout:${caller.uid}`,
          20,
          60_000,
          res,
          'Too many checkout attempts. Please wait a moment.'
        ))
      ) {
        return;
      }

      const body = req.body || {};
      const result = await purchases.createPurchaseOrder({
        uid: caller.uid,
        packageId: String(body.packageId || ''),
        currency: String(body.currency || 'USD').toUpperCase() as CurrencyCode,
        provider: String(body.provider || 'preview_webhook') as PreviewPurchaseProvider,
        idempotencyKey: String(body.idempotencyKey || ''),
        clientExpectedAmountMinor:
          body.expectedAmountMinor !== undefined ? Number(body.expectedAmountMinor) : undefined,
        clientExpectedTotalDiamonds:
          body.expectedTotalDiamonds !== undefined ? Number(body.expectedTotalDiamonds) : undefined,
      });

      return res.status(result.duplicate ? 200 : 201).json({
        success: true,
        ...result,
        note: 'Order created awaiting verified backend payment webhook. Diamonds are never credited from a frontend action or redirect.',
      });
    } catch (err: any) {
      return res.status(err?.statusCode || 500).json({ error: err?.message, code: err?.code });
    }
  });

  app.get('/api/preview/financial/purchases/orders', async (req, res) => {
    if (!ensurePreviewOnly(req, res)) return;
    try {
      const caller = await requireAuthUser(req, res);
      if (!caller) return;
      const targetUid = String(req.query?.uid || caller.uid);
      const orders = await purchases.listOrdersForUser({
        callerUid: caller.uid,
        targetUid,
        isAdmin: Boolean(caller.isAdmin),
      });
      return res.json({ orders });
    } catch (err: any) {
      return res.status(err?.statusCode || 500).json({ error: err?.message, code: err?.code });
    }
  });

  app.get('/api/preview/financial/purchases/orders/:orderId', async (req, res) => {
    if (!ensurePreviewOnly(req, res)) return;
    try {
      const caller = await requireAuthUser(req, res);
      if (!caller) return;
      const order = await purchases.getOrderForUser({
        callerUid: caller.uid,
        orderId: String(req.params.orderId || ''),
        isAdmin: Boolean(caller.isAdmin),
      });
      return res.json({ order });
    } catch (err: any) {
      return res.status(err?.statusCode || 500).json({ error: err?.message, code: err?.code });
    }
  });

  // Verified server-to-server webhook for preview Diamond purchase settlement
  app.post('/api/preview/financial/purchases/webhook', async (req, res) => {
    if (!ensurePreviewOnly(req, res)) return;
    try {
      const rawBody =
        typeof (req as any).rawBody === 'string'
          ? (req as any).rawBody
          : JSON.stringify(req.body || {});
      const sigHeader = req.headers['x-preview-signature'];
      const verification = verifyPreviewPurchaseWebhookSignature({
        rawBody,
        signatureHeader: Array.isArray(sigHeader) ? sigHeader[0] : sigHeader,
        secretKey: deps.previewPurchaseWebhookSecret ?? env.PREVIEW_PURCHASE_WEBHOOK_SECRET,
      });
      if (!verification.ok) {
        return res.status(verification.statusCode).json({
          error: verification.error,
          code: verification.code,
        });
      }
      const parsed = JSON.parse(rawBody);
      const outcome = await purchases.processVerifiedPurchaseWebhook(parsed);
      return res.json({ success: true, ...outcome });
    } catch (err: any) {
      return res.status(err?.statusCode || 500).json({ error: err?.message, code: err?.code });
    }
  });

  // Approved SaaS subscription checkout ONLY in Paddle Sandbox (NEVER virtual Diamonds)
  app.post('/api/preview/financial/paddle/subscriptions/checkout', async (req, res) => {
    if (!ensurePreviewOnly(req, res)) return;
    try {
      const caller = await requireAuthUser(req, res);
      if (!caller) return;
      if (
        !(await checkRate(
          `preview_paddle_sub:${caller.uid}`,
          10,
          60_000,
          res,
          'Too many subscription checkout requests.'
        ))
      ) {
        return;
      }

      const planId = String(req.body?.planId || '').trim();
      const plan = PREVIEW_SAAS_PLANS.find(p => p.id === planId);
      if (!plan) {
        return res.status(400).json({
          error: 'Only approved SaaS subscription plans (nixtalk_pro, ai_coach_plus) may use Paddle Sandbox.',
          code: 'invalid_saas_plan',
        });
      }

      const priceId = String(env[plan.priceEnvKey] || '').trim();
      const apiKey = String(deps.paddleApiKey ?? env.PADDLE_API_KEY ?? '').trim();
      if (!apiKey || !priceId) {
        return res.status(503).json({
          error: `Paddle Sandbox credentials missing (${!apiKey ? 'PADDLE_API_KEY' : plan.priceEnvKey}).`,
          code: 'provider_not_configured',
        });
      }

      const checkout = await createPaddleSandboxCheckout({
        apiKey,
        priceId,
        uid: caller.uid,
        planCode: plan.id,
        environment: env.PADDLE_ENVIRONMENT || 'sandbox',
        fetchImpl: deps.fetchImpl,
      });
      await ledger.recordAudit({
        action: 'paddle.saas_checkout.created',
        actorUid: caller.uid,
        actorRole: 'user',
        targetUid: caller.uid,
        outcome: 'success',
        metadata: { planId: plan.id, transactionId: checkout.transactionId },
      });
      return res.status(201).json({
        success: true,
        planId: plan.id,
        billingDomain: 'saas_subscription',
        includesDiamonds: false,
        ...checkout,
      });
    } catch (err: any) {
      return res.status(err?.statusCode || 500).json({ error: err?.message, code: err?.code });
    }
  });

  app.post('/api/preview/financial/paddle/webhook', async (req, res) => {
    if (!ensurePreviewOnly(req, res)) return;
    try {
      const rawBody =
        typeof (req as any).rawBody === 'string'
          ? (req as any).rawBody
          : JSON.stringify(req.body || {});
      const sigHeader = req.headers['paddle-signature'];
      const verification = verifyPaddleWebhookSignature({
        rawBody,
        signatureHeader: Array.isArray(sigHeader) ? sigHeader[0] : sigHeader,
        secretKey: deps.paddleWebhookSecret ?? env.PADDLE_WEBHOOK_SECRET,
      });
      if (!verification.ok) {
        return res.status(verification.statusCode).json({
          error: verification.error,
          code: verification.code,
        });
      }
      const parsed = JSON.parse(rawBody);
      const outcome = await paddle.processVerifiedWebhookEvent(parsed);
      return res.json({ success: true, ...outcome });
    } catch (err: any) {
      return res.status(err?.statusCode || 500).json({ error: err?.message, code: err?.code });
    }
  });

  app.get('/api/preview/financial/paddle/entitlements', async (req, res) => {
    if (!ensurePreviewOnly(req, res)) return;
    try {
      const caller = await requireAuthUser(req, res);
      if (!caller) return;
      return res.json({
        entitlements: paddle.listEntitlementsForUser(caller.uid),
      });
    } catch (err: any) {
      return res.status(err?.statusCode || 500).json({ error: err?.message, code: err?.code });
    }
  });
}
