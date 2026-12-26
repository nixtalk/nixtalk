import { afterEach, describe, expect, it, vi } from 'vitest';
import type { AddressInfo } from 'net';
import { createApp } from '../../../server';

async function status(token?: string): Promise<number> {
  const app: any = await createApp({
    skipVite: true,
    disableBackgroundWorkers: true,
    firestore: null,
    verifyIdToken: async value => ({ uid: 'alice', email_verified: value === 'verified' }),
  });
  const server = app.listen(0, '127.0.0.1');
  await new Promise(resolve => server.once('listening', resolve));
  try {
    const { port } = server.address() as AddressInfo;
    const res = await fetch(`http://127.0.0.1:${port}/api/preview-financial/admin/health`, {
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    });
    return res.status;
  } finally {
    server.close();
  }
}

describe('MOCKED: preview financial system in the real server', () => {
  afterEach(() => vi.unstubAllEnvs());

  it('is not there by default', async () => {
    expect(await status('verified')).toBe(404);
  });

  it('uses the existing sign-in and administrator checks when enabled', async () => {
    vi.stubEnv('PREVIEW_FINANCIAL_ENABLED', 'true');
    vi.stubEnv('BLNK_API_KEY', 'unused');
    vi.spyOn(console, 'info').mockImplementation(() => {});
    expect(await status()).toBe(401);
    expect(await status('unverified')).toBe(403);
    expect(await status('verified')).toBe(403);
  });
});
