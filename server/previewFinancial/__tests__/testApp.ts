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

export const GOOD_PROFILES: GiftProfiles = {
  senderExists: true,
  recipientExists: true,
  blocked: false,
  senderStanding: 'good',
  recipientIsCreator: false,
};

export interface TestAppOptions {
  namespace?: string;
  paddle?: PaddleSandboxConfig;
  paddleFetch?: typeof fetch;
  economyConfig?: EconomyConfigDocument;
  /** Changed by tests while the app runs. */
  profiles?: Partial<GiftProfiles>;
  getNow?: () => number;
}

/** Tokens are the user ID itself. "admin_user" is the only administrator. */
export async function startTestApp(ledger: FinancialLedgerAdapter, options: TestAppOptions = {}) {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'nt-financial-'));
  const app = express();
  app.use(express.json({ verify: (req: any, _res, buf) => void (req.rawBody = buf.toString('utf8')) }));
  const namespace = options.namespace ?? 'test_unit';
  const getNow = options.getNow ?? Date.now;
  const getEconomyConfig = async () => options.economyConfig ?? DEFAULT_ECONOMY_CONFIG;
  const audit = new AuditTrail(new FileAuditStore(dir), namespace, getNow);
  const domain = new FinancialDomainService({ ledger, namespace, audit, getEconomyConfig, withLock: createKeyedLock(), getNow });
  const readProfiles = async () => ({ ...GOOD_PROFILES, ...options.profiles });
  const gifts = new GiftSpendingService(domain, audit, getEconomyConfig, readProfiles, getNow);
  const paddle = new PaddleSandboxAdapter(options.paddle ?? TEST_PADDLE, options.paddleFetch);
  const store = new FileSubscriptionStore(dir);
  const subscriptions = new SubscriptionService(store, paddle, domain);
  registerPreviewFinancialRoutes({
    app,
    services: { audit, domain, gifts, paddle, subscriptions },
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

  async function sendWebhook(event: object, override: { secret?: string; ts?: number; tamper?: boolean } = {}) {
    const raw = JSON.stringify(event);
    const ts = override.ts ?? Math.floor(Date.now() / 1000);
    const h1 = crypto.createHmac('sha256', override.secret ?? TEST_PADDLE.webhookSecret).update(`${ts}:${raw}`).digest('hex');
    const res = await fetch(`${base}/webhooks/paddle`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Paddle-Signature': `ts=${ts};h1=${h1}` },
      body: override.tamper ? raw.replace('active', 'canceled') : raw,
    });
    const body: any = await res.json();
    await subscriptions.drain();
    return { status: res.status, body };
  }

  return {
    call,
    sendWebhook,
    audit,
    dir,
    domain,
    subscriptions,
    store,
    async stop() {
      await new Promise(resolve => server.close(resolve));
      await fs.rm(dir, { recursive: true, force: true });
    },
  };
}
