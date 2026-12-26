import crypto from 'crypto';
import fs from 'fs/promises';
import path from 'path';
import { FinancialError } from './errors';

export type ActorRole = 'admin' | 'user' | 'system';
/** "attempted" is saved before value moves, so an interrupted operation still leaves a record. */
export type AuditOutcome = 'attempted' | 'succeeded' | 'failed' | 'denied';

export interface AuditDetails {
  targetUid?: string;
  counterpartyUid?: string;
  kind?: string;
  amount?: number;
  currency?: string;
  transactionId?: string;
  /** Ledger reference: the idempotent identity of the transaction. */
  reference?: string;
  /** Error code, or "replayed" when a repeated request returned the original result. */
  code?: string;
}

export interface AuditEntry extends AuditDetails {
  actorUid: string;
  actorRole: ActorRole;
  action: string;
  reason?: string;
}

export interface AuditRecord extends AuditEntry {
  id: string;
  /** Shared by the "attempted" record and the final record of one operation. */
  operationId: string;
  at: string;
  namespace: string;
  outcome: AuditOutcome;
}

export interface AuditFilter {
  actorUid?: string;
  targetUid?: string;
  action?: string;
  outcome?: string;
  transactionId?: string;
  reference?: string;
  operationId?: string;
  /** ISO timestamps, inclusive. */
  from?: string;
  to?: string;
}

export interface AuditStore {
  append(record: AuditRecord): Promise<void>;
  /** Newest first. */
  search(namespace: string, filter: AuditFilter, limit: number): Promise<AuditRecord[]>;
}

/** Append-only preview storage: one JSON record per line. Supports a single server process only. */
export class FileAuditStore implements AuditStore {
  private queue: Promise<unknown> = Promise.resolve();
  private readonly file: string;

  constructor(private readonly dir: string) {
    this.file = path.join(dir, 'audit.jsonl');
  }

  append(record: AuditRecord): Promise<void> {
    const run = this.queue.then(async () => {
      await fs.mkdir(this.dir, { recursive: true, mode: 0o700 });
      // The leading newline keeps a line cut short by a crash from damaging this record.
      await fs.appendFile(this.file, `\n${JSON.stringify(record)}`, { mode: 0o600 });
    });
    this.queue = run.catch(() => undefined);
    return run;
  }

  async search(namespace: string, filter: AuditFilter, limit: number): Promise<AuditRecord[]> {
    await this.queue;
    let text: string;
    try {
      text = await fs.readFile(this.file, 'utf8');
    } catch (err: any) {
      if (err?.code === 'ENOENT') return [];
      throw err;
    }
    const { from, to, ...exact } = filter;
    const wanted = Object.entries(exact).filter(([, value]) => value !== undefined);
    const lines = text.split('\n');
    const found: AuditRecord[] = [];
    for (let i = lines.length - 1; i >= 0 && found.length < limit; i -= 1) {
      const record = parseLine(lines[i]);
      if (!record || record.namespace !== namespace) continue;
      if ((from && record.at < from) || (to && record.at > to)) continue;
      if (wanted.every(([key, value]) => record[key as keyof AuditRecord] === value)) found.push(record);
    }
    return found;
  }
}

function parseLine(line: string): AuditRecord | null {
  if (!line) return null;
  try {
    return JSON.parse(line);
  } catch {
    return null;
  }
}

const auditedErrors = new WeakSet<object>();

/** True when the operation that threw this error has already written its own audit record. */
export function wasAudited(err: unknown): boolean {
  return typeof err === 'object' && err !== null && auditedErrors.has(err);
}

export class AuditTrail {
  constructor(
    private readonly store: AuditStore,
    private readonly namespace: string,
    private readonly getNow: () => number = Date.now
  ) {}

  search(filter: AuditFilter, limit: number): Promise<AuditRecord[]> {
    return this.store.search(this.namespace, filter, limit);
  }

  /** Saves a record. A storage failure is reported but does not replace the result being recorded. */
  async note(entry: AuditEntry, outcome: AuditOutcome, operationId: string = crypto.randomUUID()): Promise<void> {
    try {
      await this.save(entry, outcome, operationId);
    } catch (err: any) {
      console.error(`[preview-financial] Audit record lost: ${entry.action} ${outcome} ${operationId}: ${err?.message}`);
    }
  }

  /** Runs an operation that moves value. Nothing runs unless the attempt has been recorded first. */
  async run<T>(entry: AuditEntry, operation: () => Promise<T>, describe: (result: T) => AuditDetails): Promise<T> {
    const operationId = crypto.randomUUID();
    try {
      await this.save(entry, 'attempted', operationId);
    } catch (err: any) {
      console.error(`[preview-financial] Audit storage failed: ${err?.message}`);
      throw new FinancialError(503, 'audit_unavailable', 'The audit log is unavailable, so nothing was changed.');
    }
    try {
      const result = await operation();
      await this.note({ ...entry, ...describe(result) }, 'succeeded', operationId);
      return result;
    } catch (err) {
      const known = err instanceof FinancialError;
      await this.note(
        { ...entry, code: known ? err.code : 'internal_error' },
        known && err.statusCode === 403 ? 'denied' : 'failed',
        operationId
      );
      if (typeof err === 'object' && err !== null) auditedErrors.add(err);
      throw err;
    }
  }

  private save(entry: AuditEntry, outcome: AuditOutcome, operationId: string): Promise<void> {
    return this.store.append({
      ...entry,
      id: crypto.randomUUID(),
      operationId,
      at: new Date(this.getNow()).toISOString(),
      namespace: this.namespace,
      outcome,
    });
  }
}
