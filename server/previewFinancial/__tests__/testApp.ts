import express from 'express';
import crypto from 'crypto';
import fs from 'fs/promises';
import os from 'os';
import path from 'path';
import type { AddressInfo } from 'net';
import { DEFAULT_ECONOMY_CONFIG } from '../../../src/lib/economyConfig';
import type { EconomyConfigDocument } from '../../../src/types/economy';
import { AuditTrail, FileAuditStore } from '../auditLog';
import type { PaddleSandboxConfig } from '../config';
import { FileDiamondOrderStore } from '../diamondOrderStore';
import { DiamondPurchaseService } from '../diamondPurchaseService';
import { FinancialDomainService } from '../domainService';
import { GiftSpendingService, type GiftProfiles } from '../giftSpendingService';
import { createKeyedLock } from '../keyedLock';
import type { FinancialLedgerAdapter } from '../ledgerAdapter';
import { PaddleSandboxAdapter } from '../paddleSandboxAdapter';
import { registerPreviewFinancialRoutes } from '../previewFinancialRoutes';
import { SubscriptionService } from '../subscriptionService';
import { FileSubscriptionStore } from '../subscriptionStore';

export const TEST_PADDLE: PaddleSandboxConfig = {
  apiKey: 'pdl_sdbx_apikey_unit_test',
  webhookSecret: 'unit-test-webhook-secret',
  clientToken: 'test_unit',
  prices: { nixtalk_pro: 'pri_pro', ai_coach_plus: 'pri_coach' },
};

export const TEST_PURCHASE_WEBHOOK_SECRET = 'unit-test-purchase-webhook-secret';

export const GOOD_PROFILES: GiftProfiles = {
  senderExists: true,
  recipientExists: true,
  blocked: false,
  senderStanding: 'good',
  recipientIsCreator: false,
};

export interface TestAppOptions {
  namespace?: string;
  dataDir?: string;
  paddle?: PaddleSandboxConfig;
  paddleFetch?: typeof fetch;
  purchaseWebhookSecret?: string;
  allowPkrAccounting?: boolean;
  economyConfig?: EconomyConfigDocument;
  /** Changed by tests while the app runs. */
  profiles?: Partial<GiftProfiles>;
  getNow?: () => number;
  keepDir?: boolean;
}

/** Tokens are the user ID itself. "admin_user" is the only administrator. */
export async function startTestApp(ledger: FinancialLedgerAdapter, options: TestAppOptions = {}) {
  const dir = options.dataDir ?? (await fs.mkdtemp(path.join(os.tmpdir(), 'nt-financial-')));
  const app = express();
  app.use(express.json({ verify: (req: any, _res, buf) => void (req.rawBody = buf.toString('utf8')) }));
  const namespace = options.namespace ?? 'test_unit';
  const getNow = options.getNow ?? Date.now;
  const getEconomyConfig = async () => options.economyConfig ?? DEFAULT_ECONOMY_CONFIG;
  const withLock = createKeyedLock();
  const audit = new AuditTrail(new FileAuditStore(dir), namespace, getNow);
  const domain = new FinancialDomainService({ ledger, namespace, audit, getEconomyConfig, withLock, getNow });
  const readProfiles = async () => ({ ...GOOD_PROFILES, ...options.profiles });
  const gifts = new GiftSpendingService(domain, audit, getEconomyConfig, readProfiles, getNow);
  const orderStore = new FileDiamondOrderStore(dir);
  const purchases = new DiamondPurchaseService(orderStore, domain, audit, getEconomyConfig, {
    allowPkrAccounting: options.allowPkrAccounting,
    withLock,
    getNow,
  });
  const purchaseWebhookSecret =
    options.purchaseWebhookSecret !== undefined ? options.purchaseWebhookSecret : TEST_PURCHASE_WEBHOOK_SECRET;
  const paddle = new PaddleSandboxAdapter(options.paddle ?? TEST_PADDLE, options.paddleFetch);
  const store = new FileSubscriptionStore(dir);
  const subscriptions = new SubscriptionService(store, paddle, domain, {
    allowPkrAccounting: options.allowPkrAccounting,
  });
  registerPreviewFinancialRoutes({
    app,
    services: { audit, domain, gifts, purchases, paddle, subscriptions, purchaseWebhookSecret },
    getNow,
    requireAuthUser: async (req, res) => {
      const uid = req.headers.authorization?.replace('Bearer ', '');
      if (uid) return { uid };
      res.status(401).json({ error: 'Unauthorized' });
      return null;
    },
    isAdmin: async user => user.uid === 'admin_user',
    enforceRateLimit: () => true,
  });
  const server = app.listen(0, '127.0.0.1');
  await new Promise(resolve => server.once('listening', resolve));
  const base = `http://127.0.0.1:${(server.address() as AddressInfo).port}/api/preview-financial`;

  async function call(method: string, url: string, uid: string | null, body?: object, key?: string) {
    const res = await fetch(base + url, {
      method,
      headers: {
        'Content-Type': 'application/json',
        ...(uid ? { Authorization: `Bearer ${uid}` } : {}),
        ...(key ? { 'Idempotency-Key': key } : {}),
      },
      body: body && JSON.stringify(body),
    });
    return { status: res.status, body: (await res.json()) as any };
  }

  let lastDrain: Promise<void> | null = null;
  const originalDrain = subscriptions.drain.bind(subscriptions);
  subscriptions.drain = () => {
    const p = originalDrain();
    lastDrain = p;
    return p;
  };

  async function sendWebhook(event: object, override: { secret?: string; ts?: number; tamper?: boolean } = {}) {
    lastDrain = null;
    const raw = JSON.stringify(event);
    const ts = override.ts ?? Math.floor(Date.now() / 1000);
    const h1 = crypto.createHmac('sha256', override.secret ?? TEST_PADDLE.webhookSecret).update(`${ts}:${raw}`).digest('hex');
    const res = await fetch(`${base}/webhooks/paddle`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Paddle-Signature': `ts=${ts};h1=${h1}` },
      body: override.tamper ? raw.replace('active', 'canceled') : raw,
    });
    const body: any = await res.json();
    if (lastDrain) {
      await lastDrain;
    } else if (res.ok) {
      await subscriptions.drain();
    }
    return { status: res.status, body };
  }

  async function sendPurchaseWebhook(
    event: object,
    override: { secret?: string; ts?: number; tamper?: boolean; signature?: string } = {}
  ) {
    const raw = JSON.stringify(event);
    const ts = override.ts ?? Math.floor(getNow() / 1000);
    const secret = override.secret ?? TEST_PURCHASE_WEBHOOK_SECRET;
    const h1 = crypto.createHmac('sha256', secret).update(`${ts}:${raw}`).digest('hex');
    const res = await fetch(`${base}/webhooks/purchases`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Preview-Signature': override.signature ?? `ts=${ts};h1=${h1}`,
      },
      body: override.tamper ? raw.replace(/"amountMinor":\d+/, '"amountMinor":1') : raw,
    });
    return { status: res.status, body: (await res.json()) as any };
  }

  return {
    call,
    sendWebhook,
    sendPurchaseWebhook,
    audit,
    dir,
    domain,
    purchases,
    orderStore,
    subscriptions,
    store,
    async stop() {
      await new Promise(resolve => server.close(resolve));
      if (!options.keepDir) {
        await fs.rm(dir, { recursive: true, force: true });
      }
    },
  };
}
