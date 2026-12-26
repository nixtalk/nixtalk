import { FinancialError } from '../errors';
import type { FinancialLedgerAdapter, LedgerAccount, LedgerTransaction, PostTransactionInput } from '../ledgerAdapter';

/** In-memory ledger for MOCKED tests only. It proves nothing about Blnk itself. */
export class FakeLedger implements FinancialLedgerAdapter {
  accounts = new Map<string, LedgerAccount>();
  transactions: LedgerTransaction[] = [];
  failNext = 0;

  constructor(private readonly getNow: () => number = Date.now) {}

  async isHealthy() {
    return true;
  }

  async findAccount(indicator: string, currency: string) {
    return this.accounts.get(`${indicator}|${currency}`) ?? null;
  }

  async ensureAccount(indicator: string, currency: string) {
    const key = `${indicator}|${currency}`;
    if (!this.accounts.has(key)) {
      const id = `bln_${this.accounts.size + 1}`;
      this.accounts.set(key, { id, indicator, currency, balance: 0, available: 0, credits: 0, debits: 0 });
    }
    return this.accounts.get(key)!;
  }

  async getAccount(id: string) {
    return [...this.accounts.values()].find(account => account.id === id) ?? null;
  }

  async listAccounts(prefix: string) {
    return [...this.accounts.values()].filter(account => account.indicator.startsWith(prefix));
  }

  async post(input: PostTransactionInput) {
    if (this.failNext > 0) {
      this.failNext -= 1;
      throw new FinancialError(503, 'ledger_unavailable', 'The financial ledger is temporarily unavailable.');
    }
    const existing = await this.findByReference(input.reference);
    if (existing) return { transaction: existing, replayed: true };
    if (!input.allowOverdraft && input.source.available < input.amount) {
      throw new FinancialError(422, 'insufficient_balance', 'The account does not have enough available balance.');
    }
    input.source.available -= input.amount;
    if (!input.inflight) {
      input.source.balance -= input.amount;
      input.destination.balance += input.amount;
      input.destination.available += input.amount;
    }
    const transaction: LedgerTransaction = {
      id: `txn_${this.transactions.length + 1}`,
      parentId: '',
      reference: input.reference,
      sourceId: input.source.id,
      destinationId: input.destination.id,
      amount: input.amount,
      currency: input.source.currency,
      status: input.inflight ? 'INFLIGHT' : 'APPLIED',
      description: input.description,
      createdAt: new Date(this.getNow()).toISOString(),
      metadata: input.metadata,
    };
    this.transactions.push(transaction);
    return { transaction, replayed: false };
  }

  async settleHold(id: string, action: string, reference: string): Promise<LedgerTransaction> {
    return { ...(await this.getTransaction(id))!, id: `${id}_${action}`, parentId: id, reference };
  }

  async getTransaction(id: string) {
    return this.transactions.find(row => row.id === id) ?? null;
  }

  async findByReference(reference: string) {
    return this.transactions.find(row => row.reference === reference) ?? null;
  }

  async listTransactions(accountId: string, limit?: number) {
    return this.transactions
      .filter(row => row.sourceId === accountId || row.destinationId === accountId)
      .reverse()
      .slice(0, limit);
  }
}
