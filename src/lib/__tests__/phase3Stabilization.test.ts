import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { CANONICAL_CATEGORIES } from '../../data/categories';
import { computeDropdownPosition } from '../../components/common/SmartSelect';

describe('Phase 3 Stabilization Regression Checks', () => {
  it('preserves all 22 canonical Discover categories with unique IDs and names', () => {
    expect(CANONICAL_CATEGORIES.length).toBe(22);
    expect(new Set(CANONICAL_CATEGORIES.map(c => c.id)).size).toBe(22);
    expect(new Set(CANONICAL_CATEGORIES.map(c => c.name)).size).toBe(22);
  });

  it('handles empty option lists safely in SmartSelect computeDropdownPosition', () => {
    const pos = computeDropdownPosition({
      triggerRect: { top: 100, bottom: 144, left: 16, right: 200, width: 184, height: 44 },
      viewportWidth: 320,
      viewportHeight: 568,
      optionCount: 0,
    });
    expect(pos.maxHeight).toBeGreaterThan(0);
    expect(pos.left).toBeGreaterThanOrEqual(8);
    expect(pos.left + pos.width).toBeLessThanOrEqual(312);
  });

  it('guards LearnScreen against cross-account legacy target-language leakage and halts unavailable heartbeat timers', () => {
    const source = readFileSync(
      resolve(process.cwd(), 'src/components/screens/LearnScreen.tsx'),
      'utf8'
    );
    expect(source).toContain("if (!userId || userId === 'user_current') {");
    expect(source).toContain("localStorage.getItem('nixtalk_preferred_target_lang')");
    expect(source).toContain('if (startRes?.unavailable)');
    expect(source).toContain('heartbeatUnavailable = true;');
  });

  it('stops background heartbeat polling and detaches lifecycle listeners in activeSessionService when unavailable', () => {
    const source = readFileSync(
      resolve(process.cwd(), 'src/lib/activeSessionService.ts'),
      'utf8'
    );
    expect(source).toContain('const haltHeartbeatPolling = () => {');
    expect(source).toContain('if (startRes?.unavailable)');
    expect(source).toContain('if (hbRes?.unavailable)');
    expect(source).toContain('haltHeartbeatPolling();');
  });
});
