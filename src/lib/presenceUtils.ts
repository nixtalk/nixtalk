export const PRESENCE_HEARTBEAT_MS = 25_000;
export const PRESENCE_FRESHNESS_MS = 75_000;

export function parsePresenceTimestampMs(lastActiveAt: any): number | null {
  if (!lastActiveAt) return null;
  if (typeof lastActiveAt === 'number' && !isNaN(lastActiveAt)) {
    return lastActiveAt;
  }
  if (typeof lastActiveAt?.toMillis === 'function') {
    return lastActiveAt.toMillis();
  }
  if (typeof lastActiveAt?.seconds === 'number') {
    return lastActiveAt.seconds * 1000;
  }
  if (lastActiveAt instanceof Date) {
    return lastActiveAt.getTime();
  }
  if (typeof lastActiveAt === 'string') {
    const parsed = new Date(lastActiveAt).getTime();
    return isNaN(parsed) ? null : parsed;
  }
  return null;
}

/**
 * Pure presence evaluator.
 * Requires explicit `isOnline === true`, `showOnlineStatus !== false`, AND a fresh heartbeat
 * timestamp within PRESENCE_FRESHNESS_MS (75s) so abrupt disconnects / closed tabs never leave
 * stale green dots on offline profiles.
 */
export function evaluateUserOnline(
  data: { isOnline?: boolean; showOnlineStatus?: boolean; lastActiveAt?: any } | null | undefined,
  nowMs: number = Date.now()
): boolean {
  if (!data) return false;
  if (data.showOnlineStatus === false) return false;
  if (data.isOnline !== true) return false;

  const lastActiveMs = parsePresenceTimestampMs(data.lastActiveAt);
  if (!lastActiveMs) return false;

  const age = nowMs - lastActiveMs;
  // Tolerate slight client clock skew (-10s) up to PRESENCE_FRESHNESS_MS
  return age < PRESENCE_FRESHNESS_MS && age > -60_000;
}
