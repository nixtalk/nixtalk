import fs from 'fs/promises';
import path from 'path';

export type DiamondOrderStatus =
  | 'pending_payment'
  | 'paid'
  | 'failed'
  | 'refunded'
  | 'chargeback'
  | 'refund_requires_review';

export type DiamondPurchaseProvider = 'stripe' | 'payfast' | 'jazzcash' | 'easypaisa' | 'mock_preview';

export interface RefundNotice {
  eventId: string;
  type: string;
  amountMinor: number;
  reason?: string;
  at: string;
}

export interface DiamondOrderRecord {
  id: string;
  uid: string;
  packageId: string;
  packageName: string;
  provider: DiamondPurchaseProvider;
  currency: 'USD' | 'PKR';
  /** Minor currency units: USD cents for USD, paisas (pricePkr * 100) for PKR. */
  amountMinor: number;
  diamonds: number;
  bonusDiamonds: number;
  totalDiamonds: number;
  status: DiamondOrderStatus;
  idempotencyKey: string;
  providerPaymentId?: string;
  ledgerTransactionId?: string;
  ledgerReference?: string;
  refundTransactionId?: string;
  refundReference?: string;
  /** Set only when the ledger reversal has actually succeeded. */
  refundedAmountMinor?: number;
  refundNotices?: RefundNotice[];
  reviewReason?: string;
  lastEventId?: string;
  createdAt: string;
  updatedAt: string;
  paidAt?: string;
  refundedAt?: string;
}

export interface DiamondOrderState {
  orders: Record<string, DiamondOrderRecord>;
  /** Keyed by `${uid}:${idempotencyKey}` so users cannot collide across accounts. */
  orderByIdemKey: Record<string, string>;
  processedEventIds: string[];
}

export interface DiamondOrderStore {
  read(): Promise<DiamondOrderState>;
  /** Runs one change at a time and saves it atomically. */
  update<T>(change: (state: DiamondOrderState) => T): Promise<T>;
}

/**
 * Preview storage for Diamond purchase orders. Keeps preview data out of production
 * Firestore and supports a single server process only.
 */
export class FileDiamondOrderStore implements DiamondOrderStore {
  private queue: Promise<unknown> = Promise.resolve();
  private readonly file: string;

  constructor(private readonly dir: string) {
    this.file = path.join(dir, 'diamond-orders.json');
  }

  async read(): Promise<DiamondOrderState> {
    try {
      const parsed = JSON.parse(await fs.readFile(this.file, 'utf8'));
      return {
        orders: parsed?.orders && typeof parsed.orders === 'object' ? parsed.orders : {},
        orderByIdemKey:
          parsed?.orderByIdemKey && typeof parsed.orderByIdemKey === 'object' ? parsed.orderByIdemKey : {},
        processedEventIds: Array.isArray(parsed?.processedEventIds) ? parsed.processedEventIds : [],
      };
    } catch (err: any) {
      if (err?.code === 'ENOENT') return { orders: {}, orderByIdemKey: {}, processedEventIds: [] };
      throw err;
    }
  }

  update<T>(change: (state: DiamondOrderState) => T): Promise<T> {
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
