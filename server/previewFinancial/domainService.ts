import crypto from 'crypto';
import { DEFAULT_CREATOR_POLICY } from '../../src/lib/economyConfig';
import { FinancialError } from './errors';
import type {
  FinancialLedgerAdapter,
  LedgerAccount,
  LedgerMetadata,
  LedgerTransaction,
  PostResult,
} from './ledgerAdapter';

/**
 * Each kind has its own asset code, so purchased Diamonds, reward Diamonds and
 * creator earnings can never be mixed by a ledger transaction.
 */
export const ACCOUNT_KINDS = {
  purchased_diamonds: { currency: 'NTPD', funding: 'purchased_diamond_issuance' },
  reward_diamonds: { currency: 'NTRD', funding: 'reward_diamond_issuance' },
  creator_earnings: { currency: 'USD', funding: 'creator_earnings_accrual' },
} as const;

export type AccountKind = keyof typeof ACCOUNT_KINDS;

export interface OperationContext {
  actorUid: string;
  idempotencyKey: string;
  reason: string;
}

export interface AccountView {
  kind: AccountKind;
  currency: string;
  balance: number;
  available: number;
}

export interface TransactionView {
  id: string;
  kind: AccountKind;
  direction: 'in' | 'out';
  amount: number;
  currency: string;
  status: string;
  operation: string;
  createdAt: string;
}

export interface ReconciliationReport {
  balanced: boolean;
  accountsChecked: number;
  transactionsChecked: number;
  /** Double-entry requires every currency to sum to zero. */
  currencyTotals: Record<string, number>;
  issues: string[];
}

export function isAccountKind(value: unknown): value is AccountKind {
  return typeof value === 'string' && Object.hasOwn(ACCOUNT_KINDS, value);
}

export class FinancialDomainService {
  constructor(
    private readonly ledger: FinancialLedgerAdapter,
    private readonly namespace: string
  ) {}

  isHealthy(): Promise<boolean> {
    return this.ledger.isHealthy();
  }

  async getAccounts(uid: string): Promise<AccountView[]> {
    return Promise.all(
      (Object.keys(ACCOUNT_KINDS) as AccountKind[]).map(async kind => {
        const { currency } = ACCOUNT_KINDS[kind];
        const account = await this.ledger.findAccount(this.userIndicator(uid, kind), currency);
        return { kind, currency, balance: account?.balance ?? 0, available: account?.available ?? 0 };
      })
    );
  }

  async getHistory(uid: string, kind: AccountKind, limit: number): Promise<TransactionView[]> {
    const account = await this.ledger.findAccount(this.userIndicator(uid, kind), ACCOUNT_KINDS[kind].currency);
    if (!account) return [];
    const rows = await this.ledger.listTransactions(account.id, limit);
    return rows.map(row => ({
      id: row.id,
      kind,
      direction: row.destinationId === account.id ? 'in' : 'out',
      amount: row.amount,
      currency: row.currency,
      status: row.status,
      operation: String(row.metadata.nt_operation || 'unknown'),
      createdAt: row.createdAt,
    }));
  }

  async deposit(uid: string, kind: AccountKind, amount: number, ctx: OperationContext): Promise<PostResult> {
    const { currency, funding } = ACCOUNT_KINDS[kind];
    const source = await this.systemAccount(funding, currency);
    const destination = await this.userAccount(uid, kind);
    // Issuance accounts go negative by design: they mirror everything in circulation.
    return this.post('deposit', source, destination, amount, ctx, { allowOverdraft: true });
  }

  async withdraw(uid: string, kind: AccountKind, amount: number, ctx: OperationContext): Promise<PostResult> {
    if (kind !== 'creator_earnings') {
      throw new FinancialError(422, 'diamonds_not_cash_convertible', 'Diamonds cannot be withdrawn as money.');
    }
    if (amount < DEFAULT_CREATOR_POLICY.minWithdrawalUsdCents) {
      throw new FinancialError(422, 'below_minimum_withdrawal', 'The amount is below the minimum withdrawal.');
    }
    const source = await this.userAccount(uid, kind);
    const destination = await this.systemAccount('payout_clearing', source.currency);
    return this.post('withdrawal', source, destination, amount, ctx);
  }

  async transfer(fromUid: string, toUid: string, kind: AccountKind, amount: number, ctx: OperationContext): Promise<PostResult> {
    const [source, destination] = await this.userPair(fromUid, toUid, kind);
    return this.post('transfer', source, destination, amount, ctx);
  }

  async hold(fromUid: string, toUid: string, kind: AccountKind, amount: number, ctx: OperationContext): Promise<PostResult> {
    const [source, destination] = await this.userPair(fromUid, toUid, kind);
    return this.post('hold', source, destination, amount, ctx, { inflight: true });
  }

  async settleHold(
    transactionId: string,
    action: 'commit' | 'void',
    ctx: OperationContext,
    amount?: number
  ): Promise<LedgerTransaction> {
    if (amount !== undefined && (!Number.isSafeInteger(amount) || amount <= 0)) {
      throw new FinancialError(400, 'invalid_amount', 'Amount must be a positive whole number of minor units.');
    }
    const hold = await this.ownTransaction(transactionId);
    if (hold.metadata.nt_operation !== 'hold') {
      throw new FinancialError(409, 'not_a_hold', 'This transaction is not a hold.');
    }
    return this.ledger.settleHold(transactionId, action, this.reference(action, ctx.idempotencyKey), amount);
  }

  /**
   * Full refund, posted as a normal reversing transaction. Blnk's own refund endpoint
   * ignores the available balance and can push a user negative; this path cannot.
   */
  async refund(transactionId: string, ctx: OperationContext): Promise<PostResult> {
    const original = await this.ownTransaction(transactionId);
    if (original.status !== 'APPLIED' || !['deposit', 'withdrawal', 'transfer'].includes(String(original.metadata.nt_operation))) {
      throw new FinancialError(409, 'not_refundable', 'Only completed deposits, withdrawals and transfers can be refunded.');
    }
    const accounts = await this.ledger.listAccounts(this.prefix());
    const from = accounts.find(account => account.id === original.destinationId);
    const to = accounts.find(account => account.id === original.sourceId);
    if (!from || !to) throw new FinancialError(502, 'ledger_account_missing', 'The original accounts could not be found.');
    const result = await this.ledger.post({
      source: from,
      destination: to,
      amount: original.amount,
      // Keyed by the original transaction, so it can be refunded only once.
      reference: this.reference('refund', original.id),
      description: ctx.reason,
      metadata: { ...this.metadata('refund', ctx), nt_refund_of: original.id },
      allowOverdraft: from.indicator.startsWith(`${this.prefix()}system:`),
    });
    return result;
  }

  /** Records money movements reported by Paddle. Currency amounts are in minor units. */
  async recordSubscriptionMoney(params: {
    type: 'payment' | 'refund' | 'refund_reversal';
    externalId: string;
    amount: number;
    currency: string;
    uid: string;
  }): Promise<PostResult> {
    const { type, externalId, amount, currency, uid } = params;
    const clearing = await this.systemAccount('paddle_clearing', currency);
    const revenue = await this.systemAccount('subscription_revenue', currency);
    const [source, destination] = type === 'refund' ? [revenue, clearing] : [clearing, revenue];
    return this.ledger.post({
      source,
      destination,
      amount,
      reference: this.reference(`paddle_${type}`, externalId),
      description: `Paddle sandbox subscription ${type}`,
      metadata: {
        ...this.metadata(`subscription_${type}`, { actorUid: 'paddle_webhook', idempotencyKey: externalId, reason: type }),
        nt_subject_uid: uid,
        nt_external_id: externalId,
      },
      allowOverdraft: source === clearing,
    });
  }

  /** Recomputes every balance from its transactions and checks double-entry totals. */
  async reconcile(): Promise<ReconciliationReport> {
    const accounts = await this.ledger.listAccounts(this.prefix());
    const issues: string[] = [];
    const currencyTotals: Record<string, number> = {};
    const seen = new Set<string>();
    for (const account of accounts) {
      currencyTotals[account.currency] = (currencyTotals[account.currency] ?? 0) + account.balance;
      let computed = 0;
      for (const row of await this.ledger.listTransactions(account.id)) {
        seen.add(row.id);
        if (row.currency !== account.currency) issues.push(`${row.id}: currency differs from ${account.indicator}`);
        if (row.status !== 'APPLIED') continue;
        computed += row.destinationId === account.id ? row.amount : -row.amount;
      }
      if (computed !== account.balance) {
        issues.push(`${account.indicator}: balance ${account.balance}, transactions total ${computed}`);
      }
      if (account.balance < 0 && account.indicator.startsWith(`${this.prefix()}user:`)) {
        issues.push(`${account.indicator}: user balance is negative`);
      }
    }
    for (const [currency, total] of Object.entries(currencyTotals)) {
      if (total !== 0) issues.push(`${currency}: accounts sum to ${total}, expected 0`);
    }
    return {
      balanced: issues.length === 0,
      accountsChecked: accounts.length,
      transactionsChecked: seen.size,
      currencyTotals,
      issues,
    };
  }

  private post(
    operation: string,
    source: LedgerAccount,
    destination: LedgerAccount,
    amount: number,
    ctx: OperationContext,
    flags: { allowOverdraft?: boolean; inflight?: boolean } = {}
  ): Promise<PostResult> {
    return this.ledger.post({
      source,
      destination,
      amount,
      reference: this.reference(operation, ctx.idempotencyKey),
      description: ctx.reason,
      metadata: this.metadata(operation, ctx),
      ...flags,
    });
  }

  /** Stored on every ledger transaction, so the audit trail lives beside the money. */
  private metadata(operation: string, ctx: OperationContext): LedgerMetadata {
    return {
      nt_namespace: this.namespace,
      nt_operation: operation,
      nt_actor_uid: ctx.actorUid,
      nt_reason: ctx.reason,
    };
  }

  private async ownTransaction(id: string): Promise<LedgerTransaction> {
    const transaction = await this.ledger.getTransaction(id);
    if (!transaction || transaction.metadata.nt_namespace !== this.namespace) {
      throw new FinancialError(404, 'transaction_not_found', 'Transaction not found.');
    }
    return transaction;
  }

  private reference(operation: string, key: string): string {
    const digest = crypto.createHash('sha256').update(key).digest('hex').slice(0, 40);
    return `nt_${this.namespace}_${operation}_${digest}`;
  }

  private prefix(): string {
    return `@nt:${this.namespace}:`;
  }

  private userIndicator(uid: string, kind: AccountKind): string {
    return `${this.prefix()}user:${uid}:${kind}`;
  }

  private userAccount(uid: string, kind: AccountKind): Promise<LedgerAccount> {
    return this.ledger.ensureAccount(this.userIndicator(uid, kind), ACCOUNT_KINDS[kind].currency);
  }

  private async userPair(fromUid: string, toUid: string, kind: AccountKind): Promise<[LedgerAccount, LedgerAccount]> {
    if (fromUid === toUid) throw new FinancialError(400, 'same_account', 'Choose two different users.');
    return [await this.userAccount(fromUid, kind), await this.userAccount(toUid, kind)];
  }

  private systemAccount(name: string, currency: string): Promise<LedgerAccount> {
    return this.ledger.ensureAccount(`${this.prefix()}system:${name}`, currency);
  }
}
