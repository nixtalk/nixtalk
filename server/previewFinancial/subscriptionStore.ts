import fs from 'fs/promises';
import path from 'path';
import type { SubscriptionPlanId } from './config';

export interface SubscriptionRecord {
  id: string;
  uid: string;
  planId: SubscriptionPlanId;
  status: string;
  currentPeriodEndsAt: string | null;
  cancelsAt: string | null;
  /** occurred_at of the newest event applied, used to ignore late arrivals. */
  lastEventAt: string;
  renewalCount: number;
  lastPaymentAt: string | null;
  lastPaymentFailedAt: string | null;
  /** Set by refunds and chargebacks until the owner approves an access policy. */
  reviewRequired: boolean;
}

export interface WebhookRecord {
  id: string;
  type: string;
  occurredAt: string;
  state: 'pending' | 'processed' | 'ignored';
  attempts: number;
  note: string;
  /** Dropped once processed, so customer data is not kept longer than needed. */
  data?: any;
}

export interface SubscriptionState {
  subscriptions: Record<string, SubscriptionRecord>;
  events: Record<string, WebhookRecord>;
}

export interface SubscriptionStore {
  read(): Promise<SubscriptionState>;
  /** Runs one change at a time and saves it atomically. */
  update<T>(change: (state: SubscriptionState) => T): Promise<T>;
}

/**
 * Preview storage. It keeps test data out of the production Firestore project.
 * It supports a single server process only.
 */
export class FileSubscriptionStore implements SubscriptionStore {
  private queue: Promise<unknown> = Promise.resolve();
  private readonly file: string;

  constructor(private readonly dir: string) {
    this.file = path.join(dir, 'subscriptions.json');
  }

  async read(): Promise<SubscriptionState> {
    try {
      return JSON.parse(await fs.readFile(this.file, 'utf8'));
    } catch (err: any) {
      if (err?.code === 'ENOENT') return { subscriptions: {}, events: {} };
      throw err;
    }
  }

  update<T>(change: (state: SubscriptionState) => T): Promise<T> {
    const run = this.queue.then(async () => {
      const state = await this.read();
      const result = change(state);
      await fs.mkdir(this.dir, { recursive: true, mode: 0o700 });
      const temp = `${this.file}.tmp`;
      await fs.writeFile(temp, JSON.stringify(state, null, 2), { mode: 0o600 });
      await fs.rename(temp, this.file);
      return result;
    });
    this.queue = run.catch(() => undefined);
    return run;
  }
}
