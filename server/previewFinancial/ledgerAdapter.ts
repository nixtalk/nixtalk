import { FinancialError } from './errors';

export type LedgerMetadata = Record<string, string | number | boolean>;

export interface LedgerAccount {
  id: string;
  indicator: string;
  currency: string;
  balance: number;
  /** Balance minus funds reserved by inflight holds. */
  available: number;
  credits: number;
  debits: number;
}

export interface LedgerTransaction {
  id: string;
  parentId: string;
  reference: string;
  sourceId: string;
  destinationId: string;
  amount: number;
  currency: string;
  status: string;
  description: string;
  createdAt: string;
  metadata: LedgerMetadata;
}

export interface PostTransactionInput {
  source: LedgerAccount;
  destination: LedgerAccount;
  /** Whole minor units: Diamonds, or cents for money. */
  amount: number;
  /** Idempotency key. The same reference can never be applied twice. */
  reference: string;
  description: string;
  metadata: LedgerMetadata;
  allowOverdraft?: boolean;
  inflight?: boolean;
}

export interface PostResult {
  transaction: LedgerTransaction;
  /** True when this reference had already been applied and nothing new was posted. */
  replayed: boolean;
}

export interface FinancialLedgerAdapter {
  isHealthy(): Promise<boolean>;
  findAccount(indicator: string, currency: string): Promise<LedgerAccount | null>;
  ensureAccount(indicator: string, currency: string): Promise<LedgerAccount>;
  getAccount(id: string): Promise<LedgerAccount | null>;
  listAccounts(indicatorPrefix: string): Promise<LedgerAccount[]>;
  post(input: PostTransactionInput): Promise<PostResult>;
  settleHold(transactionId: string, action: 'commit' | 'void', reference: string, amount?: number): Promise<LedgerTransaction>;
  getTransaction(id: string): Promise<LedgerTransaction | null>;
  findByReference(reference: string): Promise<LedgerTransaction | null>;
  /** Newest first. Pass no limit to read the full history. */
  listTransactions(accountId: string, limit?: number): Promise<LedgerTransaction[]>;
}

export interface BlnkAdapterOptions {
  baseUrl: string;
  apiKey: string;
  timeoutMs?: number;
  maxAttempts?: number;
  retryDelayMs?: number;
  fetchFn?: typeof fetch;
}

// Blnk only allows unique indicators on its built-in General Ledger. Custom ledgers would
// permit duplicate accounts, and Blnk also permits duplicate ledger names.
const GENERAL_LEDGER_ID = 'general_ledger_id';
const PAGE_SIZE = 100;

class BlnkApiError extends Error {
  constructor(
    readonly status: number,
    readonly blnkCode: string
  ) {
    super(`Blnk request failed (${status} ${blnkCode})`);
  }
}

function toSafeAmount(value: unknown): number {
  const amount = Number(value ?? 0);
  if (!Number.isSafeInteger(amount)) {
    throw new FinancialError(502, 'ledger_amount_unsafe', 'The ledger returned an amount outside the supported range.');
  }
  return amount;
}

function toAccount(raw: any): LedgerAccount {
  const balance = toSafeAmount(raw.balance);
  return {
    id: String(raw.balance_id),
    indicator: String(raw.indicator || ''),
    currency: String(raw.currency),
    balance,
    available: balance - toSafeAmount(raw.inflight_debit_balance),
    credits: toSafeAmount(raw.credit_balance),
    debits: toSafeAmount(raw.debit_balance),
  };
}

function toTransaction(raw: any): LedgerTransaction {
  return {
    id: String(raw.transaction_id),
    parentId: String(raw.parent_transaction || ''),
    reference: String(raw.reference || ''),
    sourceId: String(raw.source || ''),
    destinationId: String(raw.destination || ''),
    amount: toSafeAmount(raw.precise_amount),
    currency: String(raw.currency),
    status: String(raw.status),
    description: String(raw.description || ''),
    createdAt: String(raw.created_at || ''),
    metadata: raw.meta_data || {},
  };
}

/** Server-side client for the Blnk Core HTTP API. Verified against Blnk 0.15.10. */
export class BlnkHttpLedgerAdapter implements FinancialLedgerAdapter {
  private readonly timeoutMs: number;
  private readonly maxAttempts: number;
  private readonly retryDelayMs: number;
  private readonly fetchFn: typeof fetch;

  constructor(private readonly options: BlnkAdapterOptions) {
    this.timeoutMs = options.timeoutMs ?? 5000;
    this.maxAttempts = options.maxAttempts ?? 3;
    this.retryDelayMs = options.retryDelayMs ?? 150;
    this.fetchFn = options.fetchFn ?? fetch;
  }

  async isHealthy(): Promise<boolean> {
    try {
      return (await this.request('GET', '/health'))?.status === 'UP';
    } catch {
      return false;
    }
  }

  async findAccount(indicator: string, currency: string): Promise<LedgerAccount | null> {
    const path = `/balances/indicator/${encodeURIComponent(indicator)}/currency/${encodeURIComponent(currency)}`;
    const raw = await this.orNull(this.request('GET', path));
    return raw && this.expectAccount(raw, indicator, currency);
  }

  async getAccount(id: string): Promise<LedgerAccount | null> {
    const raw = await this.orNull(this.request('GET', `/balances/${encodeURIComponent(id)}`));
    return raw && toAccount(raw);
  }

  async ensureAccount(indicator: string, currency: string): Promise<LedgerAccount> {
    const existing = await this.findAccount(indicator, currency);
    if (existing) return existing;
    try {
      const raw = await this.request('POST', '/balances', { ledger_id: GENERAL_LEDGER_ID, indicator, currency });
      return this.expectAccount(raw, indicator, currency);
    } catch (err) {
      // A concurrent request may have created it: the database allows only one per indicator.
      if (err instanceof BlnkApiError && err.blnkCode === 'GEN_CONFLICT') {
        const created = await this.findAccount(indicator, currency);
        if (created) return created;
      }
      throw this.toFinancialError(err);
    }
  }

  async listAccounts(indicatorPrefix: string): Promise<LedgerAccount[]> {
    const rows = await this.filterAll('/balances/filter', [
      { field: 'ledger_id', operator: 'eq', value: GENERAL_LEDGER_ID },
    ]);
    return rows.filter(row => String(row.indicator || '').startsWith(indicatorPrefix)).map(toAccount);
  }

  async post(input: PostTransactionInput): Promise<PostResult> {
    const { source, destination, amount, reference } = input;
    if (!Number.isSafeInteger(amount) || amount <= 0) {
      throw new FinancialError(400, 'invalid_amount', 'Amount must be a positive whole number of minor units.');
    }
    // Blnk 0.15.10 applies a transaction even when its currency differs from its accounts.
    if (source.currency !== destination.currency) {
      throw new FinancialError(400, 'currency_mismatch', 'Both accounts must hold the same asset.');
    }
    if (source.id === destination.id) {
      throw new FinancialError(400, 'same_account', 'Source and destination must be different accounts.');
    }
    try {
      const raw = await this.request('POST', '/transactions', {
        precise_amount: amount,
        precision: 1,
        currency: source.currency,
        source: source.id,
        destination: destination.id,
        reference,
        description: input.description,
        meta_data: input.metadata,
        allow_overdraft: input.allowOverdraft === true,
        inflight: input.inflight === true,
        skip_queue: true,
      });
      return { transaction: toTransaction(raw), replayed: false };
    } catch (err) {
      if (!(err instanceof BlnkApiError) || err.blnkCode !== 'TXN_DUPLICATE_REFERENCE') {
        throw this.toFinancialError(err);
      }
    }
    // Also reached when a timed-out attempt had in fact been applied.
    const original = await this.findByReference(reference);
    if (
      !original ||
      original.amount !== amount ||
      original.currency !== source.currency ||
      original.sourceId !== source.id ||
      original.destinationId !== destination.id
    ) {
      throw new FinancialError(409, 'idempotency_conflict', 'This idempotency key was already used for a different request.');
    }
    return { transaction: original, replayed: true };
  }

  async settleHold(
    transactionId: string,
    action: 'commit' | 'void',
    reference: string,
    amount?: number
  ): Promise<LedgerTransaction> {
    try {
      const raw = await this.request('PUT', `/transactions/inflight/${encodeURIComponent(transactionId)}`, {
        status: action,
        reference,
        skip_queue: true,
        ...(amount === undefined ? {} : { precise_amount: amount }),
      });
      return toTransaction(raw);
    } catch (err) {
      throw this.toFinancialError(err);
    }
  }

  async getTransaction(id: string): Promise<LedgerTransaction | null> {
    const raw = await this.orNull(this.request('GET', `/transactions/${encodeURIComponent(id)}`));
    return raw && toTransaction(raw);
  }

  async findByReference(reference: string): Promise<LedgerTransaction | null> {
    const raw = await this.orNull(this.request('GET', `/transactions/reference/${encodeURIComponent(reference)}`));
    return raw && toTransaction(raw);
  }

  async listTransactions(accountId: string, limit?: number): Promise<LedgerTransaction[]> {
    const [outgoing, incoming] = await Promise.all(
      ['source', 'destination'].map(field =>
        this.filterAll('/transactions/filter', [{ field, operator: 'eq', value: accountId }], limit)
      )
    );
    const rows = [...outgoing, ...incoming].map(toTransaction);
    rows.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    return limit === undefined ? rows : rows.slice(0, limit);
  }

  /** Refuses to use an account that is not exactly the one asked for. */
  private expectAccount(raw: any, indicator: string, currency: string): LedgerAccount {
    const account = toAccount(raw);
    if (account.indicator !== indicator || account.currency !== currency) {
      throw new FinancialError(502, 'ledger_account_mismatch', 'The financial ledger returned an unexpected account.');
    }
    return account;
  }

  private async filterAll(path: string, filters: object[], max = Infinity): Promise<any[]> {
    const rows: any[] = [];
    try {
      while (rows.length < max) {
        const limit = Math.min(PAGE_SIZE, max - rows.length);
        const page = await this.request('POST', path, {
          filters,
          limit,
          offset: rows.length,
          sort_by: 'created_at',
          sort_order: 'desc',
        });
        const items: any[] = Array.isArray(page) ? page : page?.data || [];
        rows.push(...items);
        if (items.length < limit) break;
      }
      return rows;
    } catch (err) {
      throw this.toFinancialError(err);
    }
  }

  private async orNull(request: Promise<any>): Promise<any | null> {
    try {
      return await request;
    } catch (err) {
      if (err instanceof BlnkApiError && err.status === 404) return null;
      throw this.toFinancialError(err);
    }
  }

  /** Retries are safe because every write carries a unique reference or indicator. */
  private async request(method: string, path: string, body?: object): Promise<any> {
    for (let attempt = 1; ; attempt += 1) {
      try {
        return await this.requestOnce(method, path, body);
      } catch (err) {
        const retryable =
          !(err instanceof BlnkApiError) ||
          err.status >= 500 ||
          err.status === 429 ||
          err.blnkCode === 'GEN_RESOURCE_LOCKED';
        if (!retryable || attempt >= this.maxAttempts) throw err;
        await new Promise(resolve => setTimeout(resolve, this.retryDelayMs * 2 ** (attempt - 1)));
      }
    }
  }

  private async requestOnce(method: string, path: string, body?: object): Promise<any> {
    const res = await this.fetchFn(`${this.options.baseUrl}${path}`, {
      method,
      headers: { 'X-Blnk-Key': this.options.apiKey, 'Content-Type': 'application/json' },
      body: body && JSON.stringify(body),
      redirect: 'error',
      signal: AbortSignal.timeout(this.timeoutMs),
    });
    const data: any = await res.json().catch(() => null);
    if (!res.ok) throw new BlnkApiError(res.status, String(data?.error_detail?.code || 'UNKNOWN'));
    return data;
  }

  /** Maps upstream failures to client-safe errors. Blnk's own details can include SQL. */
  private toFinancialError(err: unknown): Error {
    if (err instanceof FinancialError) return err;
    if (!(err instanceof BlnkApiError)) {
      return new FinancialError(503, 'ledger_unavailable', 'The financial ledger is temporarily unavailable.');
    }
    switch (err.blnkCode) {
      case 'TXN_INSUFFICIENT_FUNDS':
        return new FinancialError(422, 'insufficient_balance', 'The account does not have enough available balance.');
      case 'TXN_ALREADY_COMMITTED':
      case 'TXN_ALREADY_VOIDED':
      case 'TXN_NOT_INFLIGHT':
        return new FinancialError(409, 'hold_already_settled', 'This hold has already been settled.');
      case 'TXN_COMMIT_AMOUNT_EXCEEDED':
        return new FinancialError(422, 'commit_exceeds_hold', 'The amount is larger than the remaining hold.');
      case 'GEN_CONFLICT':
        return new FinancialError(409, 'ledger_conflict', 'The request conflicts with an earlier ledger operation.');
    }
    if (err.status === 401 || err.status === 403) {
      console.error('[preview-financial] Blnk rejected the configured API key.');
      return new FinancialError(502, 'ledger_auth_failed', 'The financial ledger is not configured correctly.');
    }
    if (err.status >= 500 || err.status === 429 || err.blnkCode === 'GEN_RESOURCE_LOCKED') {
      return new FinancialError(503, 'ledger_unavailable', 'The financial ledger is temporarily unavailable.');
    }
    console.error(`[preview-financial] ${err.message}`);
    return new FinancialError(502, 'ledger_rejected', 'The financial ledger rejected the request.');
  }
}
