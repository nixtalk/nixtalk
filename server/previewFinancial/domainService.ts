import crypto from 'crypto';
import { DEFAULT_CREATOR_POLICY } from '../../src/lib/economyConfig';
import type { EconomyConfigDocument } from '../../src/types/economy';
import type { ActorRole, AuditDetails, AuditTrail } from './auditLog';
import { assertPreviewNamespace } from './config';
import { FinancialError } from './errors';
import type { WithLock } from './keyedLock';
import type {
  FinancialLedgerAdapter,
  LedgerAccount,
  LedgerMetadata,
  LedgerTransaction,
  PostResult,
} from './ledgerAdapter';
import { evaluatePrestige, unspentFromDeposit, type PrestigeView } from './prestige';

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
  actorRole: ActorRole;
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

export interface FinancialDomainDeps {
  ledger: FinancialLedgerAdapter;
  namespace: string;
  audit: AuditTrail;
  /** The live economy's own configuration: tiers, gifts and discounts are never defined here. */
  getEconomyConfig: () => Promise<EconomyConfigDocument>;
  withLock: WithLock;
  getNow: () => number;
}

/** What a purchase costs and records, decided once the buyer's current standing is known. */
export interface SpendPlan<T> {
  amount: number;
  description: string;
  metadata: LedgerMetadata;
  toResult: (transaction: LedgerTransaction, after: PrestigeView) => T;
}

interface OwnTransaction {
  transaction: LedgerTransaction;
  source: LedgerAccount;
  destination: LedgerAccount;
}

export class FinancialDomainService {
  private readonly ledger: FinancialLedgerAdapter;
  private readonly namespace: string;

  constructor(private readonly deps: FinancialDomainDeps) {
    this.ledger = deps.ledger;
    this.namespace = assertPreviewNamespace(deps.namespace);
  }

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

  /** VIP tier and Holder level under the existing rules, from this ledger's own history. */
  async getPrestige(uid: string): Promise<PrestigeView> {
    const account = await this.ledger.findAccount(
      this.userIndicator(uid, 'purchased_diamonds'),
      ACCOUNT_KINDS.purchased_diamonds.currency
    );
    return this.prestigeOf(account);
  }

  deposit(uid: string, kind: AccountKind, amount: number, ctx: OperationContext): Promise<PostResult> {
    return this.adminOperation('deposit', ctx, { targetUid: uid, kind, amount }, async () => {
      const { currency, funding } = ACCOUNT_KINDS[kind];
      const source = await this.systemAccount(funding, currency);
      const destination = await this.userAccount(uid, kind);
      // Issuance accounts go negative by design: they mirror everything in circulation.
      return this.post('deposit', source, destination, amount, ctx, { allowOverdraft: true });
    });
  }

  withdraw(uid: string, kind: AccountKind, amount: number, ctx: OperationContext): Promise<PostResult> {
    return this.adminOperation('withdrawal', ctx, { targetUid: uid, kind, amount }, async () => {
      if (kind !== 'creator_earnings') {
        throw new FinancialError(422, 'diamonds_not_cash_convertible', 'Diamonds cannot be withdrawn as money.');
      }
      if (amount < DEFAULT_CREATOR_POLICY.minWithdrawalUsdCents) {
        throw new FinancialError(422, 'below_minimum_withdrawal', 'The amount is below the minimum withdrawal.');
      }
      const source = await this.userAccount(uid, kind);
      const destination = await this.systemAccount('payout_clearing', source.currency);
      return this.post('withdrawal', source, destination, amount, ctx);
    });
  }

  transfer(fromUid: string, toUid: string, kind: AccountKind, amount: number, ctx: OperationContext): Promise<PostResult> {
    const subject = { targetUid: fromUid, counterpartyUid: toUid, kind, amount };
    return this.adminOperation('transfer', ctx, subject, async () => {
      const [source, destination] = await this.userPair(fromUid, toUid, kind);
      return this.post('transfer', source, destination, amount, ctx);
    });
  }

  hold(fromUid: string, toUid: string, kind: AccountKind, amount: number, ctx: OperationContext): Promise<PostResult> {
    const subject = { targetUid: fromUid, counterpartyUid: toUid, kind, amount };
    return this.adminOperation('hold', ctx, subject, async () => {
      const [source, destination] = await this.userPair(fromUid, toUid, kind);
      return this.post('hold', source, destination, amount, ctx, { inflight: true });
    });
  }

  async settleHold(
    transactionId: string,
    action: 'commit' | 'void',
    ctx: OperationContext,
    amount?: number
  ): Promise<LedgerTransaction> {
    // Blnk cannot store who settled a hold or why, so the audit record is the only place for it.
    const { transaction } = await this.adminOperation(`hold_${action}`, ctx, { transactionId, amount }, async () => {
      if (amount !== undefined && (!Number.isSafeInteger(amount) || amount <= 0)) {
        throw new FinancialError(400, 'invalid_amount', 'Amount must be a positive whole number of minor units.');
      }
      const own = await this.ownTransaction(transactionId);
      if (own.transaction.metadata.nt_operation !== 'hold') {
        throw new FinancialError(409, 'not_a_hold', 'This transaction is not a hold.');
      }
      const reference = this.reference(action, ctx.idempotencyKey);
      return { transaction: await this.ledger.settleHold(transactionId, action, reference, amount), replayed: false };
    });
    return transaction;
  }

  /**
   * Full refund, posted as a normal reversing transaction. Blnk's own refund endpoint
   * ignores the available balance and can push a user negative; this path cannot.
   */
  refund(transactionId: string, ctx: OperationContext): Promise<PostResult> {
    return this.adminOperation('refund', ctx, { transactionId }, async () => {
      const { transaction: original, source, destination } = await this.ownTransaction(transactionId);
      if (original.status !== 'APPLIED' || !['deposit', 'withdrawal', 'transfer'].includes(String(original.metadata.nt_operation))) {
        throw new FinancialError(409, 'not_refundable', 'Only completed deposits, withdrawals and transfers can be refunded.');
      }
      // Keyed by the original transaction, so it can be refunded only once.
      const reference = this.reference('refund', original.id);
      const post = () =>
        this.ledger.post({
          source: destination,
          destination: source,
          amount: original.amount,
          reference,
          description: ctx.reason,
          metadata: { ...this.metadata('refund', ctx), nt_refund_of: original.id },
          allowOverdraft: destination.indicator.startsWith(`${this.prefix()}system:`),
        });
      const isPurchase =
        original.metadata.nt_operation === 'deposit' && original.currency === ACCOUNT_KINDS.purchased_diamonds.currency;
      if (!isPurchase) return post();
      return this.deps.withLock(this.spendLock(destination.indicator), async () => {
        if (!(await this.ledger.findByReference(reference))) {
          const rows = await this.ledger.listTransactions(destination.id);
          // Refunding Diamonds that were already spent would leave VIP progress without a purchase
          // behind it. The live engine marks such accounts for review; here the refund is refused.
          if (unspentFromDeposit(destination.id, rows, original.id) < original.amount) {
            throw new FinancialError(409, 'refund_requires_review', 'Some of these Diamonds were already used. Review is required.');
          }
        }
        return post();
      });
    });
  }

  /**
   * System-only settlement for verified Diamond purchase webhooks.
   * Uses the exact same NTPD asset, system issuance account, deterministic reference,
   * and `nt_operation: 'deposit'` metadata so prestige & FIFO refunds stay 100% consistent.
   */
  creditPurchasedDiamondOrder(uid: string, amount: number, ctx: OperationContext): Promise<PostResult> {
    return this.audited('purchase_deposit', ctx, { targetUid: uid, kind: 'purchased_diamonds', amount }, async () => {
      if (ctx.actorRole !== 'system') {
        throw new FinancialError(403, 'system_required', 'Verified system webhook actor is required.');
      }
      const { currency, funding } = ACCOUNT_KINDS.purchased_diamonds;
      const source = await this.systemAccount(funding, currency);
      const destination = await this.userAccount(uid, 'purchased_diamonds');
      return this.post('deposit', source, destination, amount, ctx, { allowOverdraft: true });
    });
  }

  /**
   * System-only full refund for verified Diamond purchase refund/chargeback webhooks.
   * Reuses namespace ownership checks, spend locking, and FIFO unspent-deposit protection
   * so already-spent Diamonds trigger `refund_requires_review` rather than negative balances.
   */
  refundPurchasedDiamondOrder(transactionId: string, ctx: OperationContext): Promise<PostResult> {
    return this.audited('purchase_refund', ctx, { transactionId }, async () => {
      if (ctx.actorRole !== 'system') {
        throw new FinancialError(403, 'system_required', 'Verified system webhook actor is required.');
      }
      const { transaction: original, source, destination } = await this.ownTransaction(transactionId);
      if (
        original.status !== 'APPLIED' ||
        original.metadata.nt_operation !== 'deposit' ||
        original.currency !== ACCOUNT_KINDS.purchased_diamonds.currency
      ) {
        throw new FinancialError(409, 'not_refundable', 'Only completed Purchased Diamond deposits can be refunded here.');
      }
      const reference = this.reference('refund', original.id);
      return this.deps.withLock(this.spendLock(destination.indicator), async () => {
        if (!(await this.ledger.findByReference(reference))) {
          const rows = await this.ledger.listTransactions(destination.id);
          if (unspentFromDeposit(destination.id, rows, original.id) < original.amount) {
            throw new FinancialError(409, 'refund_requires_review', 'Some of these Diamonds were already used. Review is required.');
          }
        }
        return this.ledger.post({
          source: destination,
          destination: source,
          amount: original.amount,
          reference,
          description: ctx.reason,
          metadata: { ...this.metadata('refund', ctx), nt_refund_of: original.id },
          allowOverdraft: false,
        });
      });
    });
  }

  /**
   * Spends a user's own Purchased Diamonds once. The callback sees the user's standing and sets the
   * price while the user is locked, so two requests cannot both rely on the same balance.
   */
  spendPurchasedDiamonds<T>(uid: string, idempotencyKey: string, plan: (standing: PrestigeView) => SpendPlan<T>): Promise<T> {
    const indicator = this.userIndicator(uid, 'purchased_diamonds');
    const { currency } = ACCOUNT_KINDS.purchased_diamonds;
    return this.deps.withLock(this.spendLock(indicator), async () => {
      const reference = this.reference('gift_spend', `${uid}:${idempotencyKey}`);
      if (await this.ledger.findByReference(reference)) {
        throw new FinancialError(409, 'duplicate_gift', 'Duplicate gift submission blocked.');
      }
      const source = await this.ledger.findAccount(indicator, currency);
      const { amount, description, metadata, toResult } = plan(await this.prestigeOf(source));
      const available = source?.available ?? 0;
      const insufficient = new FinancialError(
        400,
        'insufficient_purchased_balance',
        `Insufficient Purchased Diamonds (${available}/${amount}).`
      );
      if (!source || available < amount) throw insufficient;
      const after = await this.prestigeOf(source, amount);
      const ctx: OperationContext = { actorUid: uid, actorRole: 'user', idempotencyKey, reason: description };
      const { transaction } = await this.ledger
        .post({
          source,
          destination: await this.systemAccount('purchased_diamond_spent', currency),
          amount,
          reference,
          description,
          // The tier reached is stored with the spend because VIP is permanent once earned.
          metadata: { ...this.metadata('gift_spend', ctx), ...metadata, nt_vip_tier: after.vipTier },
        })
        .catch(err => {
          throw err instanceof FinancialError && err.code === 'insufficient_balance' ? insufficient : err;
        });
      return toResult(transaction, after);
    });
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
    const ctx: OperationContext = { actorUid: 'paddle_webhook', actorRole: 'system', idempotencyKey: externalId, reason: type };
    return this.audited(`subscription_${type}`, ctx, { targetUid: uid, amount, currency }, async () => {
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
          ...this.metadata(`subscription_${type}`, ctx),
          nt_subject_uid: uid,
          nt_external_id: externalId,
        },
        allowOverdraft: source === clearing,
      });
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

  /** Administrators only, whatever route or caller led here. */
  private adminOperation(
    action: string,
    ctx: OperationContext,
    subject: AuditDetails,
    operation: () => Promise<PostResult>
  ): Promise<PostResult> {
    return this.audited(action, ctx, subject, async () => {
      if (ctx.actorRole !== 'admin') {
        throw new FinancialError(403, 'admin_required', 'Administrator access is required.');
      }
      return operation();
    });
  }

  private audited(
    action: string,
    ctx: OperationContext,
    subject: AuditDetails,
    operation: () => Promise<PostResult>
  ): Promise<PostResult> {
    const { actorUid, actorRole, reason } = ctx;
    return this.deps.audit.run({ actorUid, actorRole, action, reason, ...subject }, operation, ({ transaction, replayed }) => ({
      transactionId: transaction.id,
      reference: transaction.reference,
      amount: transaction.amount,
      currency: transaction.currency,
      ...(replayed ? { code: 'replayed' } : {}),
    }));
  }

  private async prestigeOf(account: LedgerAccount | null, pendingSpend = 0): Promise<PrestigeView> {
    return evaluatePrestige({
      accountId: account?.id ?? '',
      rows: account ? await this.ledger.listTransactions(account.id) : [],
      config: await this.deps.getEconomyConfig(),
      nowMs: this.deps.getNow(),
      pendingSpend,
    });
  }

  private spendLock(indicator: string): string {
    return `preview_purchased:${indicator}`;
  }

  /** The label on a transaction is not enough: both of its accounts must belong to this namespace too. */
  private async ownTransaction(id: string): Promise<OwnTransaction> {
    const transaction = await this.ledger.getTransaction(id);
    if (transaction?.metadata.nt_namespace === this.namespace) {
      const [source, destination] = await Promise.all([
        this.ledger.getAccount(transaction.sourceId),
        this.ledger.getAccount(transaction.destinationId),
      ]);
      const isOwn = (account: LedgerAccount | null): account is LedgerAccount =>
        account !== null && account.indicator.startsWith(this.prefix()) && account.currency === transaction.currency;
      if (isOwn(source) && isOwn(destination)) return { transaction, source, destination };
    }
    throw new FinancialError(404, 'transaction_not_found', 'Transaction not found.');
  }

  private reference(operation: string, key: string): string {
    const digest = crypto.createHash('sha256').update(key).digest('hex').slice(0, 40);
    return `nt_${this.namespace}_${operation}_${digest}`;
  }

  private prefix(): string {
    return `@nt:${this.namespace}:`;
  }

  private userIndicator(uid: string, kind: AccountKind): string {
    // Indicators are colon-separated, so an unchecked ID could point at another account.
    if (!/^[a-zA-Z0-9_-]{3,128}$/.test(uid)) throw new FinancialError(400, 'invalid_id', 'The user ID is not valid.');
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
