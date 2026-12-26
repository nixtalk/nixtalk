import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import { DEFAULT_ECONOMY_CONFIG } from '../../../src/lib/economyConfig';
import { evaluatePrestige } from '../prestige';

vi.mock('../../../src/lib/firebase', () => ({ auth: { currentUser: null } }));

describe('MOCKED: preview VIP and Holder display', () => {
  it('shows the standing calculated by the server', async () => {
    const { PreviewPrestigeDetails } = await import('../../../src/components/economy/PreviewPrestigeCard');
    const nowMs = Date.UTC(2026, 11, 20);
    const row = (id: string, amount: number, credit: boolean, operation: string) => ({
      id, parentId: '', reference: id, amount, currency: 'NTPD', status: 'APPLIED', description: '',
      sourceId: credit ? 'issuance' : 'me', destinationId: credit ? 'me' : 'spent',
      createdAt: new Date(nowMs - 10 * 86_400_000).toISOString(), metadata: { nt_operation: operation },
    });
    const rows = [row('gift', 25_000, false, 'gift_spend'), row('paid', 40_000, true, 'deposit')];
    const prestige = evaluatePrestige({ accountId: 'me', rows, config: DEFAULT_ECONOMY_CONFIG, nowMs });
    const html = renderToStaticMarkup(createElement(PreviewPrestigeDetails, { prestige }));
    for (const text of ['Holder II', 'Gold VIP', '15,000 / 30,000 for Holder III', '25,000 / 100,000 for Platinum VIP']) {
      expect(html).toContain(text);
    }
  });

  it('is hidden unless switched on at build time', async () => {
    const { PREVIEW_FINANCIAL_UI_ENABLED } = await import('../../../src/lib/previewFinancialService');
    expect(PREVIEW_FINANCIAL_UI_ENABLED).toBe(false);
  });
});
