import { describe, expect, it, vi } from 'vitest';
import { assertSafeBlnkUrl, isPreviewFinancialEnabled, loadPreviewFinancialConfig } from '../config';
import { BlnkHttpLedgerAdapter, type LedgerAccount } from '../ledgerAdapter';

const json = (status: number, body: unknown) => new Response(JSON.stringify(body), { status });
const blnkError = (status: number, code: string) =>
  json(status, { error: 'SELECT secret FROM table', error_detail: { code } });
const account = (id: string, currency = 'NTPD'): LedgerAccount => ({
  id, indicator: `@${id}`, currency, balance: 0, available: 0, credits: 0, debits: 0,
});
const row = {
  transaction_id: 'txn_1', source: 'a', destination: 'b', precise_amount: 10,
  currency: 'NTPD', status: 'APPLIED', reference: 'ref', created_at: '2026-01-01',
};
const input = { source: account('a'), destination: account('b'), amount: 10, reference: 'ref', description: 'd', metadata: {} };

function adapter(...responses: Array<Response | Error>) {
  const fetchFn = vi.fn(async (_url: any, _init?: any) => {
    const next = responses.shift();
    if (!next) throw new Error('unexpected request');
    if (next instanceof Error) throw next;
    return next;
  });
  return { fetchFn, ledger: new BlnkHttpLedgerAdapter({ baseUrl: 'http://127.0.0.1:1', apiKey: 'k', retryDelayMs: 1, fetchFn }) };
}

describe('MOCKED: preview configuration', () => {
  it('is off by default and can never be enabled in production', () => {
    expect(isPreviewFinancialEnabled(false, {})).toBe(false);
    expect(isPreviewFinancialEnabled(false, { PREVIEW_FINANCIAL_ENABLED: 'true' })).toBe(true);
    expect(isPreviewFinancialEnabled(true, { PREVIEW_FINANCIAL_ENABLED: 'true' })).toBe(false);
    expect(isPreviewFinancialEnabled(false, { PREVIEW_FINANCIAL_ENABLED: 'true', NODE_ENV: 'production' })).toBe(false);
  });

  it('refuses to send the ledger key over plain HTTP to another machine', () => {
    expect(assertSafeBlnkUrl('http://127.0.0.1:5001')).toBe('http://127.0.0.1:5001');
    expect(() => assertSafeBlnkUrl('http://ledger.example.com')).toThrow(/HTTPS/);
    expect(() => assertSafeBlnkUrl('http://localhost.evil.com')).toThrow(/HTTPS/);
  });

  it('accepts preview and test namespaces only', () => {
    const load = (namespace?: string) =>
      loadPreviewFinancialConfig({ BLNK_API_KEY: 'k', PREVIEW_FINANCIAL_NAMESPACE: namespace }).namespace;
    expect([load(), load('preview_qa'), load('test_run_2')]).toEqual(['preview', 'preview_qa', 'test_run_2']);
    for (const namespace of ['production', 'live', 'previews', 'preview_', 'preview:x', 'Preview', `test_${'a'.repeat(40)}`]) {
      expect(() => load(namespace)).toThrow(/PREVIEW_FINANCIAL_NAMESPACE/);
    }
  });

  it('requires a ledger key', () => {
    expect(() => loadPreviewFinancialConfig({})).toThrow(/BLNK_API_KEY/);
  });
});

describe('MOCKED: Blnk adapter contract', () => {
  it('sends the key, an integer amount and a no-overdraft default', async () => {
    const { ledger, fetchFn } = adapter(json(201, row));
    await ledger.post(input);
    const [url, init] = fetchFn.mock.calls[0];
    expect(url).toBe('http://127.0.0.1:1/transactions');
    expect(init.headers['X-Blnk-Key']).toBe('k');
    expect(JSON.parse(init.body)).toMatchObject({ precise_amount: 10, precision: 1, allow_overdraft: false, skip_queue: true });
  });

  it('retries an outage with the same reference', async () => {
    const { ledger, fetchFn } = adapter(new Error('timeout'), json(503, {}), json(201, row));
    await ledger.post(input);
    const references = fetchFn.mock.calls.map(call => JSON.parse(call[1].body).reference);
    expect(references).toEqual(['ref', 'ref', 'ref']);
  });

  it('recovers when a timed-out request had already been applied', async () => {
    const { ledger } = adapter(new Error('timeout'), blnkError(409, 'TXN_DUPLICATE_REFERENCE'), json(200, row));
    expect(await ledger.post(input)).toMatchObject({ replayed: true, transaction: { id: 'txn_1' } });
  });

  it('rejects a reused key when the request is different', async () => {
    const { ledger } = adapter(blnkError(409, 'TXN_DUPLICATE_REFERENCE'), json(200, { ...row, precise_amount: 99 }));
    await expect(ledger.post(input)).rejects.toMatchObject({ code: 'idempotency_conflict' });
  });

  it('gives up safely after three attempts', async () => {
    const { ledger, fetchFn } = adapter(new Error('x'), new Error('x'), new Error('x'));
    await expect(ledger.post(input)).rejects.toMatchObject({ statusCode: 503, code: 'ledger_unavailable' });
    expect(fetchFn).toHaveBeenCalledTimes(3);
  });

  it('does not retry a business rejection', async () => {
    const { ledger, fetchFn } = adapter(blnkError(400, 'TXN_INSUFFICIENT_FUNDS'));
    await expect(ledger.post(input)).rejects.toMatchObject({ statusCode: 422, code: 'insufficient_balance' });
    expect(fetchFn).toHaveBeenCalledTimes(1);
  });

  it('blocks mixed currencies and invalid amounts before contacting Blnk', async () => {
    const { ledger, fetchFn } = adapter();
    await expect(ledger.post({ ...input, destination: account('b', 'USD') })).rejects.toMatchObject({ code: 'currency_mismatch' });
    for (const amount of [0, -1, 1.5, NaN, Number.MAX_SAFE_INTEGER + 1]) {
      await expect(ledger.post({ ...input, amount })).rejects.toMatchObject({ code: 'invalid_amount' });
    }
    expect(fetchFn).not.toHaveBeenCalled();
  });

  it('hides a rejected key and upstream details from callers', async () => {
    const log = vi.spyOn(console, 'error').mockImplementation(() => {});
    const { ledger } = adapter(blnkError(401, 'AUTH_INVALID_API_KEY'));
    const error = await ledger.post(input).catch(err => err);
    expect(error).toMatchObject({ statusCode: 502, code: 'ledger_auth_failed' });
    expect(error.message).not.toMatch(/SELECT|key/i);
    log.mockRestore();
  });

  it('refuses an account that is not the one requested', async () => {
    const wrong = { balance_id: 'bln_1', indicator: '@nt:test:user:bob:purchased_diamonds', currency: 'NTPD' };
    const { ledger } = adapter(json(200, wrong), json(200, wrong));
    await expect(ledger.findAccount('@nt:test:user:alice:purchased_diamonds', 'NTPD')).rejects.toMatchObject({
      code: 'ledger_account_mismatch',
    });
    await expect(ledger.findAccount(wrong.indicator, 'NTRD')).rejects.toMatchObject({ code: 'ledger_account_mismatch' });
  });
});
