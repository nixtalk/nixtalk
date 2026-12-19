import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { computeDropdownPosition } from '../../components/common/SmartSelect';
import {
  formatScheduledRoomTimes,
  getSupportedTimeZones,
  utcIsoToZonedDateAndTime,
  zonedDateTimeToUtcIso,
} from '../voiceRoomService';
import {
  resetActivityHeartbeatAvailabilityForTests,
  sendActivityHeartbeat,
} from '../rewardService';
import { CANONICAL_CATEGORIES } from '../../data/categories';
import { LANGUAGES } from '../../data/languages';
import { auth } from '../firebase';

describe('Issue 1 — SmartSelect computeDropdownPosition', () => {
  it('opens downward when sufficient space exists below trigger', () => {
    const pos = computeDropdownPosition({
      triggerRect: { top: 120, bottom: 164, left: 40, right: 260, width: 220, height: 44 },
      viewportWidth: 1280,
      viewportHeight: 800,
      optionCount: CANONICAL_CATEGORIES.length + 1, // 22 canonical categories + "All"
    });
    expect(pos.placement).toBe('bottom');
    expect(pos.top).toBe(168);
    expect(pos.maxHeight).toBe(280);
    expect(pos.top + pos.maxHeight).toBeLessThanOrEqual(800 - 8);
  });

  it('flips upward when trigger is near bottom of viewport and keeps full menu inside viewport', () => {
    const pos = computeDropdownPosition({
      triggerRect: { top: 680, bottom: 724, left: 40, right: 260, width: 220, height: 44 },
      viewportWidth: 1280,
      viewportHeight: 760,
      optionCount: LANGUAGES.length + 1,
    });
    expect(pos.placement).toBe('top');
    expect(pos.bottom).toBe(760 - 680 + 4);
    expect(pos.top).toBeGreaterThanOrEqual(8);
    expect(pos.maxHeight).toBeLessThanOrEqual(680 - 4 - 8);
  });

  it('clamps maxHeight strictly within available space in short viewports', () => {
    const pos = computeDropdownPosition({
      triggerRect: { top: 180, bottom: 224, left: 20, right: 220, width: 200, height: 44 },
      viewportWidth: 375,
      viewportHeight: 360,
      optionCount: 30,
    });
    const spaceAbove = 180 - 4 - 8;
    expect(pos.placement).toBe('top');
    expect(pos.maxHeight).toBe(spaceAbove);
    expect(pos.top).toBeGreaterThanOrEqual(8);
  });

  it('clamps horizontal left and width inside narrow mobile viewports', () => {
    const pos = computeDropdownPosition({
      triggerRect: { top: 100, bottom: 144, left: 290, right: 510, width: 220, height: 44 },
      viewportWidth: 320,
      viewportHeight: 640,
      optionCount: 10,
    });
    expect(pos.left).toBeGreaterThanOrEqual(8);
    expect(pos.left + pos.width).toBeLessThanOrEqual(320 - 8);
  });
});

describe('Issue 2 — DST-safe IANA timezone scheduling conversion', () => {
  const fixedNow = Date.parse('2026-12-19T12:00:00.000Z');

  it('converts winter standard time (EST) accurately to UTC ISO-8601', () => {
    const iso = zonedDateTimeToUtcIso('2027-01-15', '14:30', 'America/New_York', fixedNow);
    expect(iso).toBe('2027-01-15T19:30:00.000Z');
  });

  it('converts summer daylight time (EDT) accurately to UTC ISO-8601', () => {
    const iso = zonedDateTimeToUtcIso('2027-07-15', '14:30', 'America/New_York', fixedNow);
    expect(iso).toBe('2027-07-15T18:30:00.000Z');
  });

  it('handles half-hour offset timezones (Asia/Kolkata +05:30)', () => {
    const iso = zonedDateTimeToUtcIso('2027-02-10', '20:00', 'Asia/Kolkata', fixedNow);
    expect(iso).toBe('2027-02-10T14:30:00.000Z');
  });

  it('rejects nonexistent DST spring-forward gap times with a clear error', () => {
    expect(() =>
      zonedDateTimeToUtcIso('2027-03-14', '02:30', 'America/New_York', fixedNow)
    ).toThrow(/daylight saving time/i);
  });

  it('deterministically resolves ambiguous DST fall-back times to the earlier instant', () => {
    // America/New_York falls back on 2027-11-07 at 02:00 EDT -> 01:00 EST.
    // 01:30 occurs at 05:30Z (EDT, UTC-4) and 06:30Z (EST, UTC-5). Earlier instant is 05:30Z.
    const iso = zonedDateTimeToUtcIso('2027-11-07', '01:30', 'America/New_York', fixedNow);
    expect(iso).toBe('2027-11-07T05:30:00.000Z');
  });

  it('round-trips UTC ISO back to host date and time in the selected timezone', () => {
    const iso = zonedDateTimeToUtcIso('2027-07-15', '09:15', 'Asia/Tokyo', fixedNow);
    expect(iso).toBe('2027-07-15T00:15:00.000Z');
    const split = utcIsoToZonedDateAndTime(iso, 'Asia/Tokyo');
    expect(split).toEqual({
      date: '2027-07-15',
      time: '09:15',
      timeZone: 'Asia/Tokyo',
    });
  });

  it('rejects invalid calendar dates, invalid times, past times, and unsupported timezones', () => {
    expect(() => zonedDateTimeToUtcIso('2027-02-29', '10:00', 'UTC', fixedNow)).toThrow();
    expect(() => zonedDateTimeToUtcIso('2027-02-30', '10:00', 'UTC', fixedNow)).toThrow();
    expect(() => zonedDateTimeToUtcIso('2027-04-31', '10:00', 'UTC', fixedNow)).toThrow();
    expect(() => zonedDateTimeToUtcIso('2027-05-01', '25:00', 'UTC', fixedNow)).toThrow();
    expect(() => zonedDateTimeToUtcIso('2027-05-01', '10:60', 'UTC', fixedNow)).toThrow();
    expect(() => zonedDateTimeToUtcIso('2026-12-18', '10:00', 'UTC', fixedNow)).toThrow(/future/i);
    expect(() => zonedDateTimeToUtcIso('2027-05-01', '10:00', 'Not/A_Zone', fixedNow)).toThrow(
      /unsupported timezone/i
    );
  });

  it('preserves compatibility with legacy naive YYYY-MM-DDTHH:mm scheduled room docs', () => {
    const split = utcIsoToZonedDateAndTime('2027-05-20T18:45', 'Europe/London');
    expect(split).toEqual({
      date: '2027-05-20',
      time: '18:45',
      timeZone: 'Europe/London',
    });

    const formatted = formatScheduledRoomTimes(
      '2027-05-20T18:45:00.000Z',
      'Europe/London',
      'America/New_York'
    );
    expect(formatted.showHostZone).toBe(true);
    expect(formatted.hostTimeZone).toBe('Europe/London');
    expect(formatted.localTimeZone).toBe('America/New_York');
    expect(formatted.hostLabel).toBeTruthy();
  });

  it('returns supported IANA timezone list containing UTC and requested extra zone', () => {
    const zones = getSupportedTimeZones('America/New_York');
    expect(zones).toContain('UTC');
    expect(zones).toContain('America/New_York');
  });
});

describe('Activity Heartbeat — Starter Tier permission-denied circuit breaker', () => {
  const originalFetch = globalThis.fetch;

  beforeEach(() => {
    resetActivityHeartbeatAvailabilityForTests();
    vi.spyOn(auth, 'currentUser', 'get').mockReturnValue({
      uid: 'test-user',
      getIdToken: vi.fn().mockResolvedValue('mock-token'),
    } as any);
  });

  afterEach(() => {
    globalThis.fetch = originalFetch;
    vi.restoreAllMocks();
    resetActivityHeartbeatAvailabilityForTests();
  });

  it('stops polling for the session after 503 firestore_permission_denied', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: false,
      status: 503,
      json: async () => ({
        error: 'Rewards service temporarily unavailable due to Firestore permissions.',
        code: 'firestore_permission_denied',
      }),
    });
    globalThis.fetch = fetchMock as any;

    const first = await sendActivityHeartbeat('start', 'sess-1', 'app');
    const second = await sendActivityHeartbeat('heartbeat', 'sess-1', 'app');

    expect(first).toEqual({ success: false, unavailable: true });
    expect(second).toEqual({ success: false, unavailable: true });
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it('does not trip the circuit breaker on transient HTTP 500 errors', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: false,
      status: 500,
      json: async () => ({ error: 'Internal error' }),
    });
    globalThis.fetch = fetchMock as any;

    const first = await sendActivityHeartbeat('heartbeat', 'sess-2', 'app');
    const second = await sendActivityHeartbeat('heartbeat', 'sess-2', 'app');

    expect(first).toEqual({ success: false });
    expect(second).toEqual({ success: false });
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });
});
