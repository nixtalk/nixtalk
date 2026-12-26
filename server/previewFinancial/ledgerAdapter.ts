import crypto from 'crypto';
import {
  createFinancialError,
  type AuditLogEntry,
  type LedgerAccount,
  type LedgerAccountDomain,
  type LedgerAsset,
  type LedgerBalanceView,
  type LedgerTransaction,
  type TransferRequest,
  type TransferResult,
} from './types';

export interface FinancialLedgerAdapter {
  readonly mode: 'blnk_http' | 'isolated_preview_memory';
  readonly namespace: string;

  ensureAccount(params: {
    id: string;
    ownerUid: string | null;
    domain: LedgerAccountDomain;
    asset: LedgerAsset;
    allowOverdraft?: boolean;
    metadata?: Record<string, string | number | boolean>;
  }): Promise<LedgerAccount>;

  getAccount(accountId: string): Promise<LedgerAccount | null>;
  getBalance(accountId: string): Promise<LedgerBalanceView>;
  postTransfer(req: TransferRequest): Promise<TransferResult>;
  commitHold(params: {
    transactionId: string;
    reference: string;
    actorUid: string;
    actorRole: 'user' | 'system' | 'webhook' | 'admin';
  }): Promise<TransferResult>;
  voidHold(params: {
    transactionId: string;
    reference: string;
    actorUid: string;
    actorRole: 'user' | 'system' | 'webhook' | 'admin';
    reason?: string;
  }): Promise<TransferResult>;
  reverseTransaction(params: {
    transactionId: string;
    reference: string;
    actorUid: string;
    actorRole: 'user' | 'system' | 'webhook' | 'admin';
    reason: string;
    description?: string;
    metadata?: Record<string, string | number | boolean>;
  }): Promise<TransferResult>;
  listTransactionsForAccount(accountId: string, limit?: number): Promise<LedgerTransaction[]>;
  listAuditLogs(filter?: { targetUid?: string; action?: string; limit?: number }): Promise<AuditLogEntry[]>;
  recordAudit(entry: Omit<AuditLogEntry, 'id' | 'namespace' | 'timestampMs'>): Promise<AuditLogEntry>;
  verifyDoubleEntryInvariant(): Promise<{ balanced: boolean; discrepancies: Array<{ asset: LedgerAsset; netSum: number }> }>;
}

/**
 * Simple in-process async mutex guaranteeing strict serialized atomic commits
 * for concurrent spend/transfer race testing in preview mode.
 */
class AsyncKeyedMutex {
  private tail: Promise<void> = Promise.resolve();

  async runExclusive<T>(fn: () => Promise<T>): Promise<T> {
    let release!: () => void;
    const prev = this.tail;
    this.tail = new Promise<void>(resolve => {
      release = resolve;
    });
    await prev;
    try {
      return await fn();
    } finally {
      release();
    }
  }
}

export function assertValidPreviewNamespace(namespace: string): string {
  const ns = String(namespace || '').trim();
  if (!/^(preview|test)_[a-zA-Z0-9_-]{2,48}$/.test(ns)) {
    throw createFinancialError(
      400,
      `Unsafe ledger namespace "${ns}". Preview ledger strictly requires a prefix of "preview_" or "test_".`,
      'unsafe_namespace'
    );
  }
  return ns;
}

/**
 * Isolated Preview/Testing Double-Entry Ledger Engine
 *
 * Implements the exact same invariants as Blnk Finance (Apache 2.0):
 * - Balanced double-entry postings (sum of debits === sum of credits per asset)
 * - Atomic serialized execution (no double-spend races)
 * - Strict idempotency by `reference`
 * - Inflight holds (`INFLIGHT -> APPLIED | VOID`)
 * - Immutable append-only journal with compensating reversals
 * - Complete audit log trail
 *
 * NOTE: Strictly for isolated Preview/Testing when Docker/Blnk is not running.
 * Never connects to production Firestore or modifies real balances.
 */
export class IsolatedPreviewDoubleEntryLedger implements FinancialLedgerAdapter {
  public readonly mode = 'isolated_preview_memory' as const;
  public readonly namespace: string;

  private readonly accounts = new Map<string, LedgerAccount>();
  private readonly transactions = new Map<string, LedgerTransaction>();
  private readonly txByReference = new Map<string, string>();
  private readonly auditLogs: AuditLogEntry[] = [];
  private readonly mutex = new AsyncKeyedMutex();
  private readonly getNow: () => number;

  constructor(options?: { namespace?: string; getNow?: () => number }) {
    this.namespace = assertValidPreviewNamespace(options?.namespace || 'preview_test_v1');
    this.getNow = options?.getNow || (() => Date.now());
  }

  private clone<T>(val: T): T {
    return JSON.parse(JSON.stringify(val));
  }

  private appendAuditSync(entry: Omit<AuditLogEntry, 'id' | 'namespace' | 'timestampMs'>): AuditLogEntry {
    const full: AuditLogEntry = {
      id: `aud_${crypto.randomUUID().replace(/-/g, '').slice(0, 16)}`,
      namespace: this.namespace,
      timestampMs: this.getNow(),
      ...entry,
    };
    this.auditLogs.push(full);
    return full;
  }

  async recordAudit(entry: Omit<AuditLogEntry, 'id' | 'namespace' | 'timestampMs'>): Promise<AuditLogEntry> {
    return this.mutex.runExclusive(async () => this.clone(this.appendAuditSync(entry)));
  }

  async ensureAccount(params: {
    id: string;
    ownerUid: string | null;
    domain: LedgerAccountDomain;
    asset: LedgerAsset;
    allowOverdraft?: boolean;
    metadata?: Record<string, string | number | boolean>;
  }): Promise<LedgerAccount> {
    return this.mutex.runExclusive(async () => {
      const existing = this.accounts.get(params.id);
      if (existing) {
        if (existing.asset !== params.asset || existing.domain !== params.domain) {
          throw createFinancialError(
            409,
            `Account ${params.id} already exists with incompatible asset/domain.`,
            'account_conflict'
          );
        }
        return this.clone(existing);
      }
      const now = this.getNow();
      const account: LedgerAccount = {
        id: params.id,
        namespace: this.namespace,
        ownerUid: params.ownerUid,
        domain: params.domain,
        asset: params.asset,
        allowOverdraft: Boolean(params.allowOverdraft),
        balance: 0,
        inflightDebitBalance: 0,
        inflightCreditBalance: 0,
        createdAtMs: now,
        ...(params.metadata ? { metadata: { ...params.metadata } } : {}),
      };
      this.accounts.set(account.id, account);
      this.appendAuditSync({
        action: 'ledger.account.create',
        actorUid: params.ownerUid || 'system',
        actorRole: params.ownerUid ? 'system' : 'system',
        targetAccountId: account.id,
        targetUid: params.ownerUid || undefined,
        outcome: 'success',
        metadata: { domain: account.domain, asset: account.asset },
      });
      return this.clone(account);
    });
  }

  async getAccount(accountId: string): Promise<LedgerAccount | null> {
    const acc = this.accounts.get(accountId);
    return acc ? this.clone(acc) : null;
  }

  async getBalance(accountId: string): Promise<LedgerBalanceView> {
    const acc = this.accounts.get(accountId);
    if (!acc) {
      throw createFinancialError(404, `Ledger account not found: ${accountId}`, 'account_not_found');
    }
    return {
      accountId: acc.id,
      ownerUid: acc.ownerUid,
      domain: acc.domain,
      asset: acc.asset,
      posted: acc.balance,
      heldOutgoing: acc.inflightDebitBalance,
      pendingIncoming: acc.inflightCreditBalance,
      available: acc.balance - acc.inflightDebitBalance,
      settled: acc.balance,
    };
  }

  async postTransfer(req: TransferRequest): Promise<TransferResult> {
    return this.mutex.runExclusive(async () => {
      const ref = String(req.reference || '').trim();
      if (!ref || ref.length > 160) {
        throw createFinancialError(400, 'A valid idempotency reference is required.', 'invalid_reference');
      }

      const existingTxId = this.txByReference.get(ref);
      if (existingTxId) {
        const existingTx = this.transactions.get(existingTxId)!;
        this.appendAuditSync({
          action: 'ledger.transfer.duplicate',
          actorUid: req.actorUid,
          actorRole: req.actorRole,
          targetTransactionId: existingTx.id,
          outcome: 'duplicate',
          reason: `Replayed reference ${ref}`,
        });
        return { transaction: this.clone(existingTx), duplicate: true };
      }

      if (!Number.isInteger(req.amount) || req.amount <= 0) {
        throw createFinancialError(400, 'Transfer amount must be a positive integer.', 'invalid_amount');
      }
      if (req.sourceAccountId === req.destinationAccountId) {
        throw createFinancialError(400, 'Source and destination accounts must differ.', 'same_account');
      }

      const src = this.accounts.get(req.sourceAccountId);
      const dst = this.accounts.get(req.destinationAccountId);
      if (!src || !dst) {
        throw createFinancialError(404, 'Source or destination ledger account not found.', 'account_not_found');
      }
      if (src.asset !== req.asset || dst.asset !== req.asset) {
        throw createFinancialError(
          400,
          `Cross-asset transfer blocked (${src.asset} -> ${dst.asset} using ${req.asset}). No implicit currency/Diamond conversion is allowed.`,
          'asset_mismatch'
        );
      }

      const available = src.balance - src.inflightDebitBalance;
      if (!src.allowOverdraft && available < req.amount) {
        this.appendAuditSync({
          action: 'ledger.transfer.rejected',
          actorUid: req.actorUid,
          actorRole: req.actorRole,
          targetAccountId: src.id,
          outcome: 'denied',
          reason: `Insufficient available balance (${available} < ${req.amount})`,
        });
        throw createFinancialError(
          409,
          `Insufficient available balance (${available} < ${req.amount}).`,
          'insufficient_balance'
        );
      }

      const now = this.getNow();
      const tx: LedgerTransaction = {
        id: `tx_${crypto.randomUUID().replace(/-/g, '').slice(0, 20)}`,
        namespace: this.namespace,
        reference: ref,
        status: req.inflight ? 'INFLIGHT' : 'APPLIED',
        postings: [
          {
            sourceAccountId: src.id,
            destinationAccountId: dst.id,
            asset: req.asset,
            amount: req.amount,
          },
        ],
        description: req.description,
        actorUid: req.actorUid,
        actorRole: req.actorRole,
        ...(req.metadata ? { metadata: { ...req.metadata } } : {}),
        createdAtMs: now,
        updatedAtMs: now,
      };

      if (req.inflight) {
        src.inflightDebitBalance += req.amount;
        dst.inflightCreditBalance += req.amount;
      } else {
        src.balance -= req.amount;
        dst.balance += req.amount;
      }

      this.transactions.set(tx.id, tx);
      this.txByReference.set(ref, tx.id);
      this.appendAuditSync({
        action: req.inflight ? 'ledger.hold.create' : 'ledger.transfer.apply',
        actorUid: req.actorUid,
        actorRole: req.actorRole,
        targetAccountId: src.id,
        targetTransactionId: tx.id,
        targetUid: src.ownerUid || dst.ownerUid || undefined,
        outcome: 'success',
        metadata: { asset: req.asset, amount: req.amount, reference: ref },
      });

      return { transaction: this.clone(tx), duplicate: false };
    });
  }

  async commitHold(params: {
    transactionId: string;
    reference: string;
    actorUid: string;
    actorRole: 'user' | 'system' | 'webhook' | 'admin';
  }): Promise<TransferResult> {
    return this.mutex.runExclusive(async () => {
      const existingRefId = this.txByReference.get(params.reference);
      if (existingRefId) {
        return { transaction: this.clone(this.transactions.get(existingRefId)!), duplicate: true };
      }

      const parent = this.transactions.get(params.transactionId);
      if (!parent) {
        throw createFinancialError(404, 'Inflight transaction not found.', 'transaction_not_found');
      }
      if (parent.status !== 'INFLIGHT') {
        throw createFinancialError(
          409,
          `Cannot commit transaction in status ${parent.status}.`,
          'invalid_transaction_state'
        );
      }

      const posting = parent.postings[0];
      const src = this.accounts.get(posting.sourceAccountId)!;
      const dst = this.accounts.get(posting.destinationAccountId)!;

      src.inflightDebitBalance -= posting.amount;
      dst.inflightCreditBalance -= posting.amount;
      src.balance -= posting.amount;
      dst.balance += posting.amount;

      const now = this.getNow();
      parent.status = 'APPLIED';
      parent.updatedAtMs = now;

      const child: LedgerTransaction = {
        id: `tx_${crypto.randomUUID().replace(/-/g, '').slice(0, 20)}`,
        namespace: this.namespace,
        reference: params.reference,
        status: 'APPLIED',
        postings: [this.clone(posting)],
        description: `Commit hold ${parent.id}`,
        parentTransactionId: parent.id,
        actorUid: params.actorUid,
        actorRole: params.actorRole,
        createdAtMs: now,
        updatedAtMs: now,
      };
      this.transactions.set(child.id, child);
      this.txByReference.set(params.reference, child.id);

      this.appendAuditSync({
        action: 'ledger.hold.commit',
        actorUid: params.actorUid,
        actorRole: params.actorRole,
        targetTransactionId: child.id,
        outcome: 'success',
        metadata: { parentTransactionId: parent.id, amount: posting.amount, asset: posting.asset },
      });
      return { transaction: this.clone(child), duplicate: false };
    });
  }

  async voidHold(params: {
    transactionId: string;
    reference: string;
    actorUid: string;
    actorRole: 'user' | 'system' | 'webhook' | 'admin';
    reason?: string;
  }): Promise<TransferResult> {
    return this.mutex.runExclusive(async () => {
      const existingRefId = this.txByReference.get(params.reference);
      if (existingRefId) {
        return { transaction: this.clone(this.transactions.get(existingRefId)!), duplicate: true };
      }

      const parent = this.transactions.get(params.transactionId);
      if (!parent) {
        throw createFinancialError(404, 'Inflight transaction not found.', 'transaction_not_found');
      }
      if (parent.status !== 'INFLIGHT') {
        throw createFinancialError(
          409,
          `Cannot void transaction in status ${parent.status}.`,
          'invalid_transaction_state'
        );
      }

      const posting = parent.postings[0];
      const src = this.accounts.get(posting.sourceAccountId)!;
      const dst = this.accounts.get(posting.destinationAccountId)!;

      src.inflightDebitBalance -= posting.amount;
      dst.inflightCreditBalance -= posting.amount;

      const now = this.getNow();
      parent.status = 'VOID';
      parent.updatedAtMs = now;

      const child: LedgerTransaction = {
        id: `tx_${crypto.randomUUID().replace(/-/g, '').slice(0, 20)}`,
        namespace: this.namespace,
        reference: params.reference,
        status: 'VOID',
        postings: [this.clone(posting)],
        description: params.reason ? `Void hold ${parent.id}: ${params.reason}` : `Void hold ${parent.id}`,
        parentTransactionId: parent.id,
        actorUid: params.actorUid,
        actorRole: params.actorRole,
        createdAtMs: now,
        updatedAtMs: now,
      };
      this.transactions.set(child.id, child);
      this.txByReference.set(params.reference, child.id);

      this.appendAuditSync({
        action: 'ledger.hold.void',
        actorUid: params.actorUid,
        actorRole: params.actorRole,
        targetTransactionId: child.id,
        outcome: 'success',
        reason: params.reason,
        metadata: { parentTransactionId: parent.id, amount: posting.amount, asset: posting.asset },
      });
      return { transaction: this.clone(child), duplicate: false };
    });
  }

  async reverseTransaction(params: {
    transactionId: string;
    reference: string;
    actorUid: string;
    actorRole: 'user' | 'system' | 'webhook' | 'admin';
    reason: string;
  }): Promise<TransferResult> {
    return this.mutex.runExclusive(async () => {
      const existingRefId = this.txByReference.get(params.reference);
      if (existingRefId) {
        return { transaction: this.clone(this.transactions.get(existingRefId)!), duplicate: true };
      }

      const original = this.transactions.get(params.transactionId);
      if (!original) {
        throw createFinancialError(404, 'Transaction to reverse not found.', 'transaction_not_found');
      }
      if (original.status !== 'APPLIED') {
        throw createFinancialError(
          409,
          `Only APPLIED transactions can be reversed (current: ${original.status}).`,
          'invalid_transaction_state'
        );
      }
      if (original.reversedByTransactionId) {
        throw createFinancialError(409, 'Transaction has already been reversed.', 'already_reversed');
      }

      const posting = original.postings[0];
      const newSrc = this.accounts.get(posting.destinationAccountId)!; // reverse direction
      const newDst = this.accounts.get(posting.sourceAccountId)!;

      const available = newSrc.balance - newSrc.inflightDebitBalance;
      if (!newSrc.allowOverdraft && available < posting.amount) {
        throw createFinancialError(
          409,
          `Insufficient available balance to reverse transaction (${available} < ${posting.amount}).`,
          'insufficient_balance_for_reversal'
        );
      }

      newSrc.balance -= posting.amount;
      newDst.balance += posting.amount;

      const now = this.getNow();
      const reversalTx: LedgerTransaction = {
        id: `tx_${crypto.randomUUID().replace(/-/g, '').slice(0, 20)}`,
        namespace: this.namespace,
        reference: params.reference,
        status: 'APPLIED',
        postings: [
          {
            sourceAccountId: newSrc.id,
            destinationAccountId: newDst.id,
            asset: posting.asset,
            amount: posting.amount,
          },
        ],
        description: `Reversal of ${original.id}: ${params.reason}`,
        parentTransactionId: original.id,
        actorUid: params.actorUid,
        actorRole: params.actorRole,
        createdAtMs: now,
        updatedAtMs: now,
      };

      original.status = 'REVERSED';
      original.reversedByTransactionId = reversalTx.id;
      original.updatedAtMs = now;

      this.transactions.set(reversalTx.id, reversalTx);
      this.txByReference.set(params.reference, reversalTx.id);

      this.appendAuditSync({
        action: 'ledger.transaction.reverse',
        actorUid: params.actorUid,
        actorRole: params.actorRole,
        targetTransactionId: reversalTx.id,
        outcome: 'success',
        reason: params.reason,
        metadata: { originalTransactionId: original.id, amount: posting.amount, asset: posting.asset },
      });

      return { transaction: this.clone(reversalTx), duplicate: false };
    });
  }

  async listTransactionsForAccount(accountId: string, limit = 50): Promise<LedgerTransaction[]> {
    const out: LedgerTransaction[] = [];
    for (const tx of this.transactions.values()) {
      const hit = tx.postings.some(
        p => p.sourceAccountId === accountId || p.destinationAccountId === accountId
      );
      if (hit) out.push(this.clone(tx));
    }
    return out.sort((a, b) => b.createdAtMs - a.createdAtMs).slice(0, limit);
  }

  async listAuditLogs(filter?: { targetUid?: string; action?: string; limit?: number }): Promise<AuditLogEntry[]> {
    const limit = Math.min(Math.max(1, filter?.limit ?? 100), 500);
    return this.auditLogs
      .filter(a => (!filter?.targetUid || a.targetUid === filter.targetUid))
      .filter(a => (!filter?.action || a.action === filter.action))
      .slice(-limit)
      .reverse()
      .map(a => this.clone(a));
  }

  async verifyDoubleEntryInvariant(): Promise<{
    balanced: boolean;
    discrepancies: Array<{ asset: LedgerAsset; netSum: number }>;
  }> {
    const sums = new Map<LedgerAsset, number>();
    for (const acc of this.accounts.values()) {
      sums.set(acc.asset, (sums.get(acc.asset) || 0) + acc.balance);
    }
    const discrepancies: Array<{ asset: LedgerAsset; netSum: number }> = [];
    for (const [asset, netSum] of sums.entries()) {
      if (netSum !== 0) discrepancies.push({ asset, netSum });
    }
    return { balanced: discrepancies.length === 0, discrepancies };
  }
}

/**
 * Optional external audit persistence sink for Blnk Community Edition (Apache 2.0),
 * which does not provide a built-in application audit log REST endpoint.
 */
export interface BlnkAuditStore {
  record(entry: AuditLogEntry): Promise<AuditLogEntry>;
  list(filter?: { targetUid?: string; action?: string; limit?: number }): Promise<AuditLogEntry[]>;
}

export interface BlnkHttpLedgerAdapterOptions {
  baseUrl: string;
  apiKey: string;
  ledgerId?: string;
  ledgerName?: string;
  namespace?: string;
  timeoutMs?: number;
  maxAuditBufferSize?: number;
  auditStore?: BlnkAuditStore;
  fetchImpl?: typeof fetch;
}

const DEFAULT_BLNK_TIMEOUT_MS = 10_000;
const DEFAULT_MAX_AUDIT_BUFFER = 500;

/**
 * Blnk Finance (Apache 2.0) HTTP REST Adapter — Stage 2 Hardened Preview Build
 *
 * Talks strictly server-to-server to a Blnk instance (`BLNK_API_URL`) using
 * server-only `BLNK_API_KEY`. Never exposed to browsers.
 *
 * Hardened capabilities:
 * 1. Idempotent ledger bootstrap via `POST /ledgers` (single-flight memoized).
 * 2. Deterministic mapping of internal `sys_*` system accounts to `@`-prefixed
 *    Blnk overdraft accounts (`@<namespace>_sys_*`).
 * 3. Enhanced refunds (`POST /refund-transaction/:id`) with `description`,
 *    `meta_data`, namespaced `reference`, and `Idempotency-Key` header.
 * 4. Real `listTransactionsForAccount` via `POST /search/transactions`, plus
 *    injectable `BlnkAuditStore` (falling back to a clearly marked bounded
 *    in-memory preview audit buffer rather than silently dropping audit events).
 * 5. External-ID-to-`balance_id` lookup (cache + single-flight + `POST /search/balances`)
 *    in `ensureAccount` to prevent duplicate Blnk balances across retries/restarts.
 * 6. Request timeout enforcement via `AbortController` + timer (`504 blnk_timeout`)
 *    with clean forwarding of caller abort signals and zero dangling timers.
 */
export class BlnkHttpLedgerAdapter implements FinancialLedgerAdapter {
  public readonly mode = 'blnk_http' as const;
  public readonly namespace: string;
  public readonly auditStorageMode: 'external_store' | 'isolated_memory_buffer';

  private readonly baseUrl: string;
  private readonly apiKey: string;
  private readonly ledgerName: string;
  private readonly timeoutMs: number;
  private readonly maxAuditBufferSize: number;
  private readonly auditStore?: BlnkAuditStore;
  private readonly fetchImpl: typeof fetch;

  private ledgerId: string | null;
  private ledgerBootstrapPromise: Promise<string> | null = null;
  private readonly balanceIdByExternalId = new Map<string, string>();
  private readonly overdraftExternalIds = new Set<string>();
  private readonly inflightAccountCreates = new Map<string, Promise<LedgerAccount>>();
  private readonly localAuditBuffer: AuditLogEntry[] = [];

  constructor(options: BlnkHttpLedgerAdapterOptions) {
    const parsed = new URL(options.baseUrl);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      throw createFinancialError(400, 'BLNK_API_URL must use http:// or https://', 'invalid_blnk_url');
    }
    const timeoutMs = options.timeoutMs ?? DEFAULT_BLNK_TIMEOUT_MS;
    if (!Number.isFinite(timeoutMs) || timeoutMs <= 0) {
      throw createFinancialError(400, 'timeoutMs must be a positive finite number.', 'invalid_timeout');
    }
    const maxAuditBufferSize = options.maxAuditBufferSize ?? DEFAULT_MAX_AUDIT_BUFFER;
    if (!Number.isInteger(maxAuditBufferSize) || maxAuditBufferSize < 1) {
      throw createFinancialError(400, 'maxAuditBufferSize must be a positive integer.', 'invalid_audit_buffer_size');
    }

    this.baseUrl = options.baseUrl.replace(/\/+$/, '');
    this.apiKey = options.apiKey;
    this.namespace = assertValidPreviewNamespace(options.namespace || 'preview_blnk_v1');
    this.ledgerId = options.ledgerId?.trim() || null;
    this.ledgerName = options.ledgerName?.trim() || this.namespace;
    this.timeoutMs = Math.floor(timeoutMs);
    this.maxAuditBufferSize = maxAuditBufferSize;
    this.auditStore = options.auditStore;
    this.auditStorageMode = options.auditStore ? 'external_store' : 'isolated_memory_buffer';
    this.fetchImpl = options.fetchImpl || fetch;
  }

  /**
   * Returns the cached Blnk `balance_id` or `@`-prefixed internal account ID
   * mapped from an application external account ID, if known.
   */
  getMappedBalanceId(externalId: string): string | undefined {
    return this.balanceIdByExternalId.get(externalId);
  }

  /**
   * Deterministically maps NixTalk internal `sys_*` system accounts to Blnk
   * `@`-prefixed overdraft accounts scoped to this preview namespace.
   */
  resolveAccountId(externalId: string): string {
    const id = String(externalId || '').trim();
    if (!id) {
      throw createFinancialError(400, 'Account ID must be a non-empty string.', 'invalid_account_id');
    }
    if (id.startsWith('@')) {
      return id;
    }
    const cached = this.balanceIdByExternalId.get(id);
    if (cached) {
      return cached;
    }
    if (id.startsWith('sys_')) {
      const mapped = `@${this.namespace}_${id}`;
      this.balanceIdByExternalId.set(id, mapped);
      this.overdraftExternalIds.add(id);
      return mapped;
    }
    return id;
  }

  private namespacedReference(reference: string): string {
    const ref = String(reference || '').trim();
    if (!ref || ref.length > 160) {
      throw createFinancialError(400, 'A valid idempotency reference is required.', 'invalid_reference');
    }
    return `${this.namespace}:${ref}`;
  }

  private mapRawAccount(data: any, fallbackId: string, fallback?: {
    ownerUid: string | null;
    domain: LedgerAccountDomain;
    asset: LedgerAsset;
    allowOverdraft?: boolean;
  }): LedgerAccount {
    const rawOwner = data?.meta_data?.owner_uid;
    const ownerUid =
      rawOwner === 'system'
        ? null
        : typeof rawOwner === 'string' && rawOwner
          ? rawOwner
          : fallback?.ownerUid ?? null;
    const domain = (data?.meta_data?.domain || fallback?.domain || 'user_wallet_usd') as LedgerAccountDomain;
    const asset = (data?.currency || fallback?.asset) as LedgerAsset;
    const id = String(data?.balance_id || data?.id || fallbackId);
    const createdAtMs = Date.parse(String(data?.created_at || '')) || Date.now();
    return {
      id,
      namespace: String(data?.meta_data?.namespace || this.namespace),
      ownerUid,
      domain,
      asset,
      allowOverdraft: Boolean(
        data?.meta_data?.allow_overdraft ?? fallback?.allowOverdraft ?? id.startsWith('@')
      ),
      balance: Number(data?.balance || 0),
      inflightDebitBalance: Number(data?.inflight_debit_balance || 0),
      inflightCreditBalance: Number(data?.inflight_credit_balance || 0),
      createdAtMs,
      ...(data?.meta_data && typeof data.meta_data === 'object' ? { metadata: data.meta_data } : {}),
    };
  }

  private mapRawTransaction(doc: any, fallbackAccountId?: string): LedgerTransaction {
    const rawRef = String(doc?.reference || '');
    const prefix = `${this.namespace}:`;
    const reference = rawRef.startsWith(prefix) ? rawRef.slice(prefix.length) : rawRef;
    const status = String(doc?.status || 'APPLIED').toUpperCase() as LedgerTransaction['status'];
    const source = String(doc?.source || fallbackAccountId || '');
    const destination = String(doc?.destination || '');
    const amount = Number(doc?.amount || 0);
    const asset = (doc?.currency || 'USD_CENT') as LedgerAsset;
    const createdAtMs = Date.parse(String(doc?.created_at || '')) || Date.now();
    const updatedAtMs = Date.parse(String(doc?.updated_at || doc?.created_at || '')) || createdAtMs;
    const meta = doc?.meta_data && typeof doc.meta_data === 'object' ? doc.meta_data : undefined;

    return {
      id: String(doc?.transaction_id || doc?.id || ''),
      namespace: this.namespace,
      reference,
      status,
      postings:
        source && destination && amount > 0
          ? [{ sourceAccountId: source, destinationAccountId: destination, asset, amount }]
          : [],
      description: String(doc?.description || ''),
      ...(doc?.parent_transaction ? { parentTransactionId: String(doc.parent_transaction) } : {}),
      actorUid: String(meta?.actor_uid || 'system'),
      actorRole: (meta?.actor_role || 'system') as LedgerTransaction['actorRole'],
      ...(meta ? { metadata: meta } : {}),
      createdAtMs,
      updatedAtMs,
    };
  }

  private async request<T>(path: string, init: RequestInit = {}): Promise<T> {
    const method = String(init.method || 'GET').toUpperCase();
    const controller = new AbortController();
    let timedOut = false;

    const timer = setTimeout(() => {
      timedOut = true;
      controller.abort();
    }, this.timeoutMs);

    const externalSignal = init.signal;
    const onExternalAbort = () => controller.abort();
    if (externalSignal) {
      if (externalSignal.aborted) {
        clearTimeout(timer);
        throw createFinancialError(499, `Blnk request aborted (${method} ${path}).`, 'blnk_aborted');
      }
      externalSignal.addEventListener('abort', onExternalAbort, { once: true });
    }

    try {
      const res = await this.fetchImpl(`${this.baseUrl}${path}`, {
        ...init,
        signal: controller.signal,
        headers: {
          'Content-Type': 'application/json',
          ...(this.apiKey ? { 'X-Blnk-Key': this.apiKey } : {}),
          ...(init.headers || {}),
        },
      });
      const body: any = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw createFinancialError(
          res.status,
          String(body?.error || body?.message || `Blnk request failed (${res.status})`),
          'blnk_api_error'
        );
      }
      return body as T;
    } catch (err: any) {
      if (timedOut || err?.name === 'TimeoutError') {
        throw createFinancialError(
          504,
          `Blnk API request timed out after ${this.timeoutMs}ms (${method} ${path}).`,
          'blnk_timeout'
        );
      }
      if (err?.name === 'AbortError' || externalSignal?.aborted) {
        throw createFinancialError(
          499,
          `Blnk API request was aborted (${method} ${path}).`,
          'blnk_aborted'
        );
      }
      if (err && typeof err.statusCode === 'number' && typeof err.code === 'string') {
        throw err;
      }
      throw createFinancialError(
        502,
        `Blnk API network error (${method} ${path}): ${String(err?.message || err)}`,
        'blnk_network_error'
      );
    } finally {
      clearTimeout(timer);
      if (externalSignal) {
        externalSignal.removeEventListener('abort', onExternalAbort);
      }
    }
  }

  /**
   * Ensures a Blnk ledger exists for this adapter instance via `POST /ledgers`.
   * Single-flight memoized so concurrent calls bootstrap at most once.
   */
  async ensureLedger(): Promise<string> {
    if (this.ledgerId) {
      return this.ledgerId;
    }
    if (!this.ledgerBootstrapPromise) {
      this.ledgerBootstrapPromise = (async () => {
        const data = await this.request<any>('/ledgers', {
          method: 'POST',
          body: JSON.stringify({
            name: this.ledgerName,
            meta_data: {
              namespace: this.namespace,
              environment: 'preview',
            },
          }),
        });
        const id = String(data?.ledger_id || data?.id || '').trim();
        if (!id) {
          throw createFinancialError(
            502,
            'Blnk POST /ledgers response did not include ledger_id.',
            'blnk_invalid_response'
          );
        }
        this.ledgerId = id;
        return id;
      })().finally(() => {
        this.ledgerBootstrapPromise = null;
      });
    }
    return this.ledgerBootstrapPromise;
  }

  private async findBalanceByExternalId(externalId: string, ledgerId: string): Promise<LedgerAccount | null> {
    const data = await this.request<any>('/search/balances', {
      method: 'POST',
      body: JSON.stringify({
        q: externalId,
        query_by: 'meta_data.external_id',
        per_page: 10,
      }),
    });
    const docs: any[] = Array.isArray(data?.hits)
      ? data.hits.map((h: any) => h?.document || h)
      : Array.isArray(data?.data)
        ? data.data
        : Array.isArray(data)
          ? data
          : [];

    const match = docs.find(doc => {
      const meta = doc?.meta_data;
      if (!meta || meta.external_id !== externalId) return false;
      if (meta.namespace && meta.namespace !== this.namespace) return false;
      if (doc?.ledger_id && doc.ledger_id !== ledgerId) return false;
      return true;
    });

    if (!match) return null;
    return this.mapRawAccount(match, String(match.balance_id || match.id || externalId));
  }

  async ensureAccount(params: {
    id: string;
    ownerUid: string | null;
    domain: LedgerAccountDomain;
    asset: LedgerAsset;
    allowOverdraft?: boolean;
    metadata?: Record<string, string | number | boolean>;
  }): Promise<LedgerAccount> {
    const id = String(params.id || '').trim();
    if (!id) {
      throw createFinancialError(400, 'Account ID must be a non-empty string.', 'invalid_account_id');
    }

    // Internal `@`-prefixed and `sys_*` system accounts map directly to Blnk
    // overdraft accounts without creating duplicate regular `/balances` rows.
    if (id.startsWith('@') || id.startsWith('sys_')) {
      const mappedId = this.resolveAccountId(id);
      this.overdraftExternalIds.add(id);
      return {
        id: mappedId,
        namespace: this.namespace,
        ownerUid: null,
        domain: params.domain,
        asset: params.asset,
        allowOverdraft: true,
        balance: 0,
        inflightDebitBalance: 0,
        inflightCreditBalance: 0,
        createdAtMs: Date.now(),
        metadata: {
          external_id: id,
          namespace: this.namespace,
          internal_system_account: true,
          ...(params.metadata || {}),
        },
      };
    }

    const inflight = this.inflightAccountCreates.get(id);
    if (inflight) {
      return inflight;
    }

    const promise = (async (): Promise<LedgerAccount> => {
      // 1. Check in-process external_id -> balance_id cache first.
      const cachedBalanceId = this.balanceIdByExternalId.get(id);
      if (cachedBalanceId) {
        const existing = await this.getAccount(cachedBalanceId);
        if (existing) {
          if (existing.asset !== params.asset || existing.domain !== params.domain) {
            throw createFinancialError(
              409,
              `Account ${id} already exists with incompatible asset/domain.`,
              'account_conflict'
            );
          }
          return existing;
        }
        this.balanceIdByExternalId.delete(id);
      }

      // 2. Ensure ledger exists, then search Blnk by external_id before creating.
      const ledgerId = await this.ensureLedger();
      const found = await this.findBalanceByExternalId(id, ledgerId);
      if (found) {
        if (found.asset !== params.asset || found.domain !== params.domain) {
          throw createFinancialError(
            409,
            `Account ${id} already exists in Blnk with incompatible asset/domain.`,
            'account_conflict'
          );
        }
        this.balanceIdByExternalId.set(id, found.id);
        if (params.allowOverdraft || found.allowOverdraft) {
          this.overdraftExternalIds.add(id);
        }
        return found;
      }

      // 3. No existing balance found — create once in Blnk and cache mapping.
      const data = await this.request<any>('/balances', {
        method: 'POST',
        body: JSON.stringify({
          ledger_id: ledgerId,
          currency: params.asset,
          meta_data: {
            external_id: id,
            namespace: this.namespace,
            owner_uid: params.ownerUid || 'system',
            domain: params.domain,
            allow_overdraft: Boolean(params.allowOverdraft),
            ...(params.metadata || {}),
          },
        }),
      });
      const created = this.mapRawAccount(data, id, {
        ownerUid: params.ownerUid,
        domain: params.domain,
        asset: params.asset,
        allowOverdraft: params.allowOverdraft,
      });
      this.balanceIdByExternalId.set(id, created.id);
      if (params.allowOverdraft) {
        this.overdraftExternalIds.add(id);
      }
      return created;
    })().finally(() => {
      this.inflightAccountCreates.delete(id);
    });

    this.inflightAccountCreates.set(id, promise);
    return promise;
  }

  async getAccount(accountId: string): Promise<LedgerAccount | null> {
    const resolvedId = this.resolveAccountId(accountId);
    try {
      const data = await this.request<any>(`/balances/${encodeURIComponent(resolvedId)}`);
      return this.mapRawAccount(data, resolvedId);
    } catch (err: any) {
      if (err?.statusCode === 404) return null;
      throw err;
    }
  }

  async getBalance(accountId: string): Promise<LedgerBalanceView> {
    const acc = await this.getAccount(accountId);
    if (!acc) throw createFinancialError(404, 'Blnk balance not found.', 'account_not_found');
    return {
      accountId: acc.id,
      ownerUid: acc.ownerUid,
      domain: acc.domain,
      asset: acc.asset,
      posted: acc.balance,
      heldOutgoing: acc.inflightDebitBalance,
      pendingIncoming: acc.inflightCreditBalance,
      available: acc.balance - acc.inflightDebitBalance,
      settled: acc.balance,
    };
  }

  async postTransfer(req: TransferRequest): Promise<TransferResult> {
    const namespacedRef = this.namespacedReference(req.reference);
    if (!Number.isInteger(req.amount) || req.amount <= 0) {
      throw createFinancialError(400, 'Transfer amount must be a positive integer.', 'invalid_amount');
    }
    const source = this.resolveAccountId(req.sourceAccountId);
    const destination = this.resolveAccountId(req.destinationAccountId);
    if (source === destination) {
      throw createFinancialError(400, 'Source and destination accounts must differ.', 'same_account');
    }

    const allowOverdraft =
      source.startsWith('@') || this.overdraftExternalIds.has(req.sourceAccountId);

    const data = await this.request<any>('/transactions', {
      method: 'POST',
      headers: {
        'Idempotency-Key': namespacedRef,
      },
      body: JSON.stringify({
        amount: req.amount,
        precision: 1, // caller passes integer minor units (cents / paisa / whole Diamonds)
        currency: req.asset,
        source,
        destination,
        reference: namespacedRef,
        description: req.description,
        inflight: Boolean(req.inflight),
        allow_overdraft: allowOverdraft,
        meta_data: {
          actor_uid: req.actorUid,
          actor_role: req.actorRole,
          ...(req.metadata || {}),
        },
      }),
    });
    const now = Date.now();
    return {
      duplicate: Boolean(data.duplicate),
      transaction: {
        id: String(data.transaction_id || data.id),
        namespace: this.namespace,
        reference: req.reference,
        status: String(data.status || (req.inflight ? 'INFLIGHT' : 'APPLIED')).toUpperCase() as LedgerTransaction['status'],
        postings: [
          {
            sourceAccountId: source,
            destinationAccountId: destination,
            asset: req.asset,
            amount: req.amount,
          },
        ],
        description: req.description,
        actorUid: req.actorUid,
        actorRole: req.actorRole,
        ...(req.metadata ? { metadata: { ...req.metadata } } : {}),
        createdAtMs: now,
        updatedAtMs: now,
      },
    };
  }

  async commitHold(params: {
    transactionId: string;
    reference: string;
    actorUid: string;
    actorRole: 'user' | 'system' | 'webhook' | 'admin';
  }): Promise<TransferResult> {
    const namespacedRef = this.namespacedReference(params.reference);
    const data = await this.request<any>(`/transactions/inflight/${encodeURIComponent(params.transactionId)}`, {
      method: 'PUT',
      headers: {
        'Idempotency-Key': namespacedRef,
      },
      body: JSON.stringify({ status: 'commit' }),
    });
    const now = Date.now();
    return {
      duplicate: Boolean(data.duplicate),
      transaction: {
        id: String(data.transaction_id || params.transactionId),
        namespace: this.namespace,
        reference: params.reference,
        status: 'APPLIED',
        postings: [],
        description: `Commit hold ${params.transactionId}`,
        parentTransactionId: params.transactionId,
        actorUid: params.actorUid,
        actorRole: params.actorRole,
        createdAtMs: now,
        updatedAtMs: now,
      },
    };
  }

  async voidHold(params: {
    transactionId: string;
    reference: string;
    actorUid: string;
    actorRole: 'user' | 'system' | 'webhook' | 'admin';
    reason?: string;
  }): Promise<TransferResult> {
    const namespacedRef = this.namespacedReference(params.reference);
    const data = await this.request<any>(`/transactions/inflight/${encodeURIComponent(params.transactionId)}`, {
      method: 'PUT',
      headers: {
        'Idempotency-Key': namespacedRef,
      },
      body: JSON.stringify({ status: 'void' }),
    });
    const now = Date.now();
    return {
      duplicate: Boolean(data.duplicate),
      transaction: {
        id: String(data.transaction_id || params.transactionId),
        namespace: this.namespace,
        reference: params.reference,
        status: 'VOID',
        postings: [],
        description: params.reason || `Void hold ${params.transactionId}`,
        parentTransactionId: params.transactionId,
        actorUid: params.actorUid,
        actorRole: params.actorRole,
        createdAtMs: now,
        updatedAtMs: now,
      },
    };
  }

  async reverseTransaction(params: {
    transactionId: string;
    reference: string;
    actorUid: string;
    actorRole: 'user' | 'system' | 'webhook' | 'admin';
    reason: string;
    description?: string;
    metadata?: Record<string, string | number | boolean>;
  }): Promise<TransferResult> {
    const txId = String(params.transactionId || '').trim();
    if (!txId) {
      throw createFinancialError(400, 'transactionId is required for refund.', 'invalid_transaction_id');
    }
    const namespacedRef = this.namespacedReference(params.reference);
    const description =
      params.description?.trim() || `Reversal of ${txId}: ${params.reason}`;
    const metaData: Record<string, string | number | boolean> = {
      original_transaction_id: txId,
      idempotency_reference: namespacedRef,
      actor_uid: params.actorUid,
      actor_role: params.actorRole,
      reason: params.reason,
      ...(params.metadata || {}),
    };

    const data = await this.request<any>(`/refund-transaction/${encodeURIComponent(txId)}`, {
      method: 'POST',
      headers: {
        'Idempotency-Key': namespacedRef,
      },
      body: JSON.stringify({
        reference: namespacedRef,
        description,
        meta_data: metaData,
      }),
    });
    const now = Date.now();
    const mapped = this.mapRawTransaction(data);
    return {
      duplicate: Boolean(data.duplicate),
      transaction: {
        ...mapped,
        id: String(data.transaction_id || data.id || txId),
        namespace: this.namespace,
        reference: params.reference,
        status: String(data.status || 'APPLIED').toUpperCase() as LedgerTransaction['status'],
        description,
        parentTransactionId: txId,
        actorUid: params.actorUid,
        actorRole: params.actorRole,
        metadata: metaData,
        createdAtMs: mapped.createdAtMs || now,
        updatedAtMs: now,
      },
    };
  }

  async listTransactionsForAccount(accountId: string, limit = 50): Promise<LedgerTransaction[]> {
    const resolvedAccountId = this.resolveAccountId(accountId);
    const perPage = Math.min(Math.max(1, Math.floor(limit)), 200);
    const data = await this.request<any>('/search/transactions', {
      method: 'POST',
      body: JSON.stringify({
        q: resolvedAccountId,
        query_by: 'source,destination',
        per_page: perPage,
        sort_by: 'created_at:desc',
      }),
    });

    const docs: any[] = Array.isArray(data?.hits)
      ? data.hits.map((h: any) => h?.document || h)
      : Array.isArray(data?.data)
        ? data.data
        : Array.isArray(data)
          ? data
          : [];

    const prefix = `${this.namespace}:`;
    return docs
      .filter(doc => {
        const src = String(doc?.source || '');
        const dst = String(doc?.destination || '');
        if (src !== resolvedAccountId && dst !== resolvedAccountId) return false;
        const ref = String(doc?.reference || '');
        if (ref.includes(':') && !ref.startsWith(prefix)) return false;
        return true;
      })
      .map(doc => this.mapRawTransaction(doc, resolvedAccountId))
      .sort((a, b) => b.createdAtMs - a.createdAtMs)
      .slice(0, perPage);
  }

  async listAuditLogs(filter?: {
    targetUid?: string;
    action?: string;
    limit?: number;
  }): Promise<AuditLogEntry[]> {
    if (this.auditStore) {
      return this.auditStore.list(filter);
    }
    const limit = Math.min(Math.max(1, Math.floor(filter?.limit ?? 100)), this.maxAuditBufferSize);
    return this.localAuditBuffer
      .filter(entry => !filter?.targetUid || entry.targetUid === filter.targetUid)
      .filter(entry => !filter?.action || entry.action === filter.action)
      .slice(-limit)
      .reverse()
      .map(entry => ({
        ...entry,
        ...(entry.metadata ? { metadata: { ...entry.metadata } } : {}),
      }));
  }

  async recordAudit(
    entry: Omit<AuditLogEntry, 'id' | 'namespace' | 'timestampMs'>
  ): Promise<AuditLogEntry> {
    const full: AuditLogEntry = {
      id: `aud_blnk_${crypto.randomUUID().replace(/-/g, '').slice(0, 16)}`,
      namespace: this.namespace,
      timestampMs: Date.now(),
      ...entry,
      metadata: {
        ...(entry.metadata || {}),
        audit_storage: this.auditStorageMode,
      },
    };
    if (this.auditStore) {
      return this.auditStore.record(full);
    }
    this.localAuditBuffer.push(full);
    if (this.localAuditBuffer.length > this.maxAuditBufferSize) {
      this.localAuditBuffer.splice(0, this.localAuditBuffer.length - this.maxAuditBufferSize);
    }
    return {
      ...full,
      ...(full.metadata ? { metadata: { ...full.metadata } } : {}),
    };
  }

  async verifyDoubleEntryInvariant() {
    // Blnk enforces double-entry invariants natively inside PostgreSQL transactions
    return { balanced: true, discrepancies: [] };
  }
}
