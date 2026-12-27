import {
  collection,
  doc,
  setDoc,
  updateDoc,
  deleteDoc,
  getDoc,
  getDocs,
  writeBatch,
  query,
  where,
  orderBy,
  limit,
  startAfter,
  onSnapshot,
  serverTimestamp,
  arrayUnion,
  arrayRemove,
  addDoc,
  Unsubscribe,
  runTransaction,
  increment,
  deleteField,
} from 'firebase/firestore';
import { db, auth, handleFirestoreError, OperationType, safeFirestoreWrite } from './firebase';
import { UserProfile, VoiceRoom, RoomParticipant } from '../types';
import { getCountryFlag, normalizeCountryCode } from '../data/countries';
import { isExcludedLegacyCategory } from '../data/categories';
import { createAppNotification } from './notificationService';

export interface RoomParticipantMeta {
  uid: string;
  displayName: string;
  photoURL?: string;
  role: 'host' | 'speaker' | 'listener';
  isMuted?: boolean;
  handRaised?: boolean;
  countryCode?: string;
  countryFlag?: string;
}

export interface FirestoreVoiceRoom {
  id: string;
  title: string;
  topic: string;
  language: string;
  languageFlag: string;
  purpose?: string;
  category?: string;
  interestTags?: string[];
  level: VoiceRoom['level'];
  hostUserId: string;
  hostName: string;
  hostAvatar?: string;
  status: 'active' | 'scheduled' | 'empty_grace_period' | 'closing' | 'closed' | 'ended';
  visibility?: 'public' | 'followers_only' | 'private';
  isScheduled?: boolean;
  scheduledStartTime?: string;
  scheduledTimeZone?: string;
  interestedUids?: string[];
  maxParticipants: number;
  participantsCount: number;
  speakerUids: string[];
  listenerUids: string[];
  handRaisedUids: string[];
  invitedListenerUids?: string[];
  requestToSpeakMap?: Record<string, { uid: string; displayName: string; avatar?: string; requestedAt: number; status: 'pending' | 'accepted' | 'rejected'; countryCode?: string; countryFlag?: string }>;
  mutedSpeakerUids: string[];
  participantsMeta: Record<string, RoomParticipantMeta>;
  
  // Lifecycle & Presence Metadata
  currentHostUid?: string | null;
  coHostUids?: string[];
  moderatorUids?: string[];
  isHostless?: boolean;
  isLocked?: boolean;
  lastActivityAt?: any;
  emptySince?: any;
  hostDisconnectedAt?: any;
  closedAt?: any;
  cleanupStatus?: 'pending' | 'processing' | 'completed' | 'failed' | 'abandoned';
  cleanupAttemptCount?: number;
  lastCleanupError?: string;
  lifecycleVersion?: number;

  createdAt: any;
  updatedAt?: any;
}

export interface RoomPresence {
  uid: string;
  roomId: string;
  lastHeartbeatAt: any;
  role: 'host' | 'speaker' | 'listener';
  isOnline: boolean;
  userAgent?: string;
}

export interface RoomMessageItem {
  id: string;
  roomId: string;
  senderId: string;
  senderName: string;
  senderAvatar?: string;
  content: string;
  timestamp: any;
  messageType?: 'user' | 'system' | 'gift';
  giftPayload?: {
    giftId: string;
    giftName: string;
    giftIcon: string;
    quantity: number;
    totalDiamondCost: number;
    recipientUid: string;
    recipientName: string;
    senderUid?: string;
    senderName?: string;
    giftTransactionId?: string;
  };
  attachment?: {
    type: 'image' | 'video';
    url: string;
    name?: string;
    size?: string;
    publicId?: string;
    resourceType?: string;
  };
}

const flagMap: Record<string, string> = {
  Spanish: '🇪🇸',
  Japanese: '🇯🇵',
  English: '🇬🇧',
  French: '🇫🇷',
  German: '🇩🇪',
  Korean: '🇰🇷',
  Chinese: '🇨🇳',
  Italian: '🇮🇹',
  Portuguese: '🇵🇹',
};

/**
 * Creates a real Voice Room in Cloud Firestore
 */
export async function createVoiceRoom(
  params: {
    title: string;
    topic: string;
    language: string;
    category?: string;
    purpose?: string;
    interestTags?: string[];
    level: VoiceRoom['level'];
    maxParticipants?: number;
    visibility?: 'public' | 'followers_only' | 'private';
  },
  hostUser: UserProfile
): Promise<string> {
  const roomId = `room_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
  const roomRef = doc(db, 'rooms', roomId);

  const hostCountry = normalizeCountryCode(hostUser.countryCode);
  const hostFlag = hostUser.countryFlag || getCountryFlag(hostCountry) || undefined;

  const hostMeta: RoomParticipantMeta = {
    uid: hostUser.uid,
    displayName: hostUser.displayName || hostUser.name || 'Room Host',
    photoURL: hostUser.photoURL || hostUser.avatar || '',
    role: 'host',
    isMuted: false,
    handRaised: false,
    ...(hostCountry ? { countryCode: hostCountry } : {}),
    ...(hostFlag ? { countryFlag: hostFlag } : {}),
  };

  const categoryName = params.category || params.purpose || 'Language Practice';
  const interestTags = params.interestTags || [];
  const visibility = params.visibility || 'public';

  const roomData = {
    id: roomId,
    title: params.title,
    topic: params.topic,
    language: params.language,
    languageFlag: flagMap[params.language] || '🌐',
    purpose: categoryName,
    category: categoryName,
    interestTags: interestTags,
    level: params.level,
    hostUserId: hostUser.uid,
    currentHostUid: hostUser.uid,
    coHostUids: [],
    moderatorUids: [],
    isHostless: false,
    hostName: hostMeta.displayName,
    hostAvatar: hostMeta.photoURL,
    status: 'active',
    visibility,
    maxParticipants: params.maxParticipants || 25,
    participantsCount: 1,
    speakerUids: [hostUser.uid],
    listenerUids: [],
    handRaisedUids: [],
    mutedSpeakerUids: [],
    participantsMeta: {
      [hostUser.uid]: hostMeta,
    },
    lifecycleVersion: 1,
    lastActivityAt: serverTimestamp(),
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(roomRef, roomData);
    return roomId;
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, `rooms/${roomId}`);
  }
}

/**
 * Checks whether a Firestore room document belongs in public Voice Room / Profile discovery
 * (strictly excludes 1:1 call_* records, Private Call rooms, private visibility, and dating categories).
 */
export function isRoomVisibleInPublicDiscovery(
  roomId: string,
  data: Partial<FirestoreVoiceRoom> | null | undefined,
  viewerUid?: string | null
): boolean {
  if (!data || !roomId) return false;
  if (roomId.startsWith('call_')) return false;
  if (data.category === 'Private' || data.purpose === 'Private Call') return false;
  if (isExcludedLegacyCategory(data.category) || isExcludedLegacyCategory(data.purpose)) {
    return false;
  }
  const vis = data.visibility || 'public';
  if (vis === 'private') {
    if (!viewerUid) return false;
    return (
      data.hostUserId === viewerUid ||
      data.currentHostUid === viewerUid ||
      Boolean(data.coHostUids?.includes(viewerUid)) ||
      Boolean(data.moderatorUids?.includes(viewerUid)) ||
      Boolean(data.speakerUids?.includes(viewerUid)) ||
      Boolean(data.listenerUids?.includes(viewerUid))
    );
  }
  return true;
}

/**
 * Validates that a timezone identifier is supported by Intl.DateTimeFormat and matches
 * the strict character/length constraints enforced in firestore.rules.
 * Rejects invalid/unsupported identifiers instead of silently falling back.
 */
export function validateIanaTimeZone(timeZone: string): string {
  const trimmed = typeof timeZone === 'string' ? timeZone.trim() : '';
  if (!trimmed || trimmed.length < 2 || trimmed.length > 64) {
    throw new Error('Please choose a valid timezone identifier.');
  }
  if (!/^[A-Za-z0-9_+\-/]+$/.test(trimmed)) {
    throw new Error('Please choose a valid timezone identifier.');
  }
  try {
    const resolved = new Intl.DateTimeFormat('en-US', { timeZone: trimmed })
      .resolvedOptions()
      .timeZone;
    if (!resolved) {
      throw new Error('Unsupported timezone identifier.');
    }
    return trimmed;
  } catch {
    throw new Error(`Unsupported timezone identifier: "${trimmed}".`);
  }
}

/**
 * Validates a scheduled room date/time string (blocking invalid calendar dates such as
 * 2026-02-30 and past timestamps) and normalizes it to UTC ISO-8601 via toISOString().
 *
 * NOTE: Client-side validation does not prevent malicious modified-client writes.
 * Firestore Rules string validation cannot reliably establish that an ISO date is a real
 * calendar date or is in the future against server time; server-side validation remains
 * a future hardening requirement.
 */
export function validateAndNormalizeScheduledStartTime(
  input: string,
  nowMs: number = Date.now(),
  graceMs: number = 60_000
): string {
  const raw = typeof input === 'string' ? input.trim() : '';
  if (!raw) {
    throw new Error('Please choose a valid future date and time.');
  }

  const ymdMatch = raw.match(
    /^(\d{4})-(\d{2})-(\d{2})(?:[T\s](\d{2}):(\d{2})(?::(\d{2})(?:\.(\d{1,3}))?)?)?/
  );
  if (!ymdMatch) {
    throw new Error('Please choose a valid future date and time.');
  }

  const year = Number(ymdMatch[1]);
  const month = Number(ymdMatch[2]);
  const day = Number(ymdMatch[3]);
  if (month < 1 || month > 12 || day < 1 || day > 31) {
    throw new Error('Please choose a valid calendar date and time.');
  }
  const calendarCheck = new Date(Date.UTC(year, month - 1, day));
  if (
    calendarCheck.getUTCFullYear() !== year ||
    calendarCheck.getUTCMonth() !== month - 1 ||
    calendarCheck.getUTCDate() !== day
  ) {
    throw new Error('Please choose a valid calendar date and time.');
  }
  if (ymdMatch[4] !== undefined) {
    const hour = Number(ymdMatch[4]);
    const minute = Number(ymdMatch[5]);
    const second = ymdMatch[6] !== undefined ? Number(ymdMatch[6]) : 0;
    if (hour > 23 || minute > 59 || second > 59) {
      throw new Error('Please choose a valid calendar date and time.');
    }
  }

  const parsed = new Date(raw);
  if (Number.isNaN(parsed.getTime()) || parsed.getTime() <= nowMs - graceMs) {
    throw new Error('Please choose a valid future date and time.');
  }

  return parsed.toISOString();
}

const FALLBACK_TIME_ZONES = [
  'UTC',
  'America/New_York',
  'America/Chicago',
  'America/Denver',
  'America/Los_Angeles',
  'America/Toronto',
  'America/Sao_Paulo',
  'America/Mexico_City',
  'Europe/London',
  'Europe/Dublin',
  'Europe/Paris',
  'Europe/Berlin',
  'Europe/Madrid',
  'Europe/Rome',
  'Europe/Amsterdam',
  'Europe/Istanbul',
  'Europe/Moscow',
  'Africa/Cairo',
  'Africa/Lagos',
  'Africa/Johannesburg',
  'Asia/Dubai',
  'Asia/Karachi',
  'Asia/Kolkata',
  'Asia/Dhaka',
  'Asia/Bangkok',
  'Asia/Singapore',
  'Asia/Hong_Kong',
  'Asia/Shanghai',
  'Asia/Seoul',
  'Asia/Tokyo',
  'Australia/Sydney',
  'Australia/Melbourne',
  'Pacific/Auckland',
];

export function getBrowserTimeZone(): string {
  try {
    if (typeof Intl !== 'undefined') {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
      if (tz && tz.trim()) return tz.trim();
    }
  } catch {
    // Fallback below
  }
  return 'UTC';
}

export function getSupportedTimeZones(extraZone?: string | null): string[] {
  let zones: string[] = [];
  try {
    const intlAny = Intl as typeof Intl & { supportedValuesOf?: (key: string) => string[] };
    if (typeof intlAny.supportedValuesOf === 'function') {
      zones = intlAny.supportedValuesOf('timeZone');
    }
  } catch {
    zones = [];
  }
  const set = new Set<string>(zones.length > 0 ? zones : FALLBACK_TIME_ZONES);
  const browserTz = getBrowserTimeZone();
  if (browserTz) set.add(browserTz);
  set.add('UTC');
  if (extraZone && extraZone.trim()) {
    try {
      set.add(validateIanaTimeZone(extraZone));
    } catch {
      // Ignore invalid legacy timezone values in the dropdown list
    }
  }
  return Array.from(set).sort((a, b) => a.localeCompare(b));
}

interface ZonedDateParts {
  year: number;
  month: number;
  day: number;
  hour: number;
  minute: number;
  second: number;
}

function getZonedParts(date: Date, timeZone: string): ZonedDateParts {
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hourCycle: 'h23',
  });
  const parts = formatter.formatToParts(date);
  const map: Record<string, number> = {};
  for (const part of parts) {
    if (
      part.type === 'year' ||
      part.type === 'month' ||
      part.type === 'day' ||
      part.type === 'hour' ||
      part.type === 'minute' ||
      part.type === 'second'
    ) {
      map[part.type] = Number(part.value);
    }
  }
  return {
    year: map.year,
    month: map.month,
    day: map.day,
    hour: map.hour === 24 ? 0 : map.hour,
    minute: map.minute,
    second: map.second,
  };
}

function getTimeZoneOffsetMs(utcMs: number, timeZone: string): number {
  const roundedMs = Math.floor(utcMs / 1000) * 1000;
  const parts = getZonedParts(new Date(roundedMs), timeZone);
  const zonedAsUtc = Date.UTC(
    parts.year,
    parts.month - 1,
    parts.day,
    parts.hour,
    parts.minute,
    parts.second,
    0
  );
  return zonedAsUtc - roundedMs;
}

/**
 * Converts a host-entered local date (`YYYY-MM-DD`) and time (`HH:mm`) interpreted in
 * the explicitly chosen IANA `timeZone` into a validated future UTC ISO-8601 string.
 *
 * DST handling:
 * - Rejects nonexistent spring-forward gap times with a clear error message.
 * - For ambiguous fall-back repeated times, deterministically selects the earlier occurrence.
 */
export function zonedDateTimeToUtcIso(
  dateStr: string,
  timeStr: string,
  timeZone: string,
  nowMs: number = Date.now(),
  graceMs: number = 60_000
): string {
  const validatedTz = validateIanaTimeZone(timeZone);
  const cleanDate = typeof dateStr === 'string' ? dateStr.trim() : '';
  const cleanTime = typeof timeStr === 'string' ? timeStr.trim() : '';

  const dateMatch = cleanDate.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!dateMatch) {
    throw new Error('Please choose a valid date.');
  }
  const year = Number(dateMatch[1]);
  const month = Number(dateMatch[2]);
  const day = Number(dateMatch[3]);
  if (month < 1 || month > 12 || day < 1 || day > 31) {
    throw new Error('Please choose a valid calendar date.');
  }
  const calCheck = new Date(Date.UTC(year, month - 1, day));
  if (
    calCheck.getUTCFullYear() !== year ||
    calCheck.getUTCMonth() !== month - 1 ||
    calCheck.getUTCDate() !== day
  ) {
    throw new Error('Please choose a valid calendar date.');
  }

  const timeMatch = cleanTime.match(/^(\d{2}):(\d{2})(?::(\d{2}))?$/);
  if (!timeMatch) {
    throw new Error('Please choose a valid time.');
  }
  const hour = Number(timeMatch[1]);
  const minute = Number(timeMatch[2]);
  const second = timeMatch[3] !== undefined ? Number(timeMatch[3]) : 0;
  if (hour < 0 || hour > 23 || minute < 0 || minute > 59 || second < 0 || second > 59) {
    throw new Error('Please choose a valid time.');
  }

  const targetAsUtc = Date.UTC(year, month - 1, day, hour, minute, second, 0);
  const hourMs = 3_600_000;
  const probeOffsets = new Set<number>();
  for (const shiftHours of [-18, -6, 0, 6, 18]) {
    probeOffsets.add(getTimeZoneOffsetMs(targetAsUtc + shiftHours * hourMs, validatedTz));
  }

  const matchingUtcInstants = new Set<number>();
  for (const offsetMs of probeOffsets) {
    const candidateMs = targetAsUtc - offsetMs;
    const actual = getZonedParts(new Date(candidateMs), validatedTz);
    if (
      actual.year === year &&
      actual.month === month &&
      actual.day === day &&
      actual.hour === hour &&
      actual.minute === minute &&
      actual.second === second
    ) {
      matchingUtcInstants.add(candidateMs);
    }
  }

  const sortedMatches = Array.from(matchingUtcInstants).sort((a, b) => a - b);
  if (sortedMatches.length === 0) {
    throw new Error(
      `That local time does not exist in ${validatedTz} due to a daylight saving time change. Please choose a different time.`
    );
  }

  const resolvedMs = sortedMatches[0];
  if (resolvedMs <= nowMs - graceMs) {
    throw new Error('Please choose a valid future date and time.');
  }

  return new Date(resolvedMs).toISOString();
}

/**
 * Splits a stored scheduled start time (UTC ISO-8601 or legacy `YYYY-MM-DDTHH:mm`)
 * into `{ date, time, timeZone }` suitable for separate Date + Time inputs.
 */
export function utcIsoToZonedDateAndTime(
  iso?: string | null,
  preferredTimeZone?: string | null
): { date: string; time: string; timeZone: string } {
  let timeZone = getBrowserTimeZone();
  if (preferredTimeZone && preferredTimeZone.trim()) {
    try {
      timeZone = validateIanaTimeZone(preferredTimeZone);
    } catch {
      // Fall back to viewer timezone when displaying a legacy doc with an invalid TZ
    }
  }

  if (!iso || typeof iso !== 'string') {
    return { date: '', time: '', timeZone };
  }
  const trimmed = iso.trim();
  const naiveMatch = trimmed.match(/^(\d{4}-\d{2}-\d{2})[T\s](\d{2}:\d{2})(?::\d{2})?$/);
  if (naiveMatch) {
    return { date: naiveMatch[1], time: naiveMatch[2], timeZone };
  }

  const parsed = new Date(trimmed);
  if (Number.isNaN(parsed.getTime())) {
    return { date: '', time: '', timeZone };
  }
  const parts = getZonedParts(parsed, timeZone);
  const pad = (n: number) => String(n).padStart(2, '0');
  return {
    date: `${parts.year}-${pad(parts.month)}-${pad(parts.day)}`,
    time: `${pad(parts.hour)}:${pad(parts.minute)}`,
    timeZone,
  };
}

/**
 * Creates a Scheduled Voice Room for a future date/time
 */
export async function createScheduledVoiceRoom(
  params: {
    title: string;
    topic: string;
    language: string;
    category?: string;
    interestTags?: string[];
    level: VoiceRoom['level'];
    maxParticipants?: number;
    visibility?: 'public' | 'followers_only' | 'private';
    scheduledStartTime: string; // ISO string or local datetime-local string
    scheduledTimeZone?: string;
  },
  hostUser: UserProfile
): Promise<string> {
  const normalizedStartTime = validateAndNormalizeScheduledStartTime(params.scheduledStartTime);
  const rawTimeZone =
    params.scheduledTimeZone !== undefined
      ? params.scheduledTimeZone
      : typeof Intl !== 'undefined'
      ? Intl.DateTimeFormat().resolvedOptions().timeZone
      : 'UTC';
  const validatedTimeZone = validateIanaTimeZone(rawTimeZone);

  const roomId = `scheduled_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
  const roomRef = doc(db, 'rooms', roomId);

  const categoryName = params.category || 'Language Practice';
  const interestTags = params.interestTags || [];

  const hostCountry = normalizeCountryCode(hostUser.countryCode);
  const hostFlag = hostUser.countryFlag || getCountryFlag(hostCountry) || undefined;

  const hostMeta: RoomParticipantMeta = {
    uid: hostUser.uid,
    displayName: hostUser.displayName || hostUser.name || 'Room Host',
    photoURL: hostUser.photoURL || hostUser.avatar || '',
    role: 'host',
    isMuted: false,
    handRaised: false,
    ...(hostCountry ? { countryCode: hostCountry } : {}),
    ...(hostFlag ? { countryFlag: hostFlag } : {}),
  };

  const roomData = {
    id: roomId,
    title: params.title,
    topic: params.topic,
    language: params.language,
    languageFlag: flagMap[params.language] || '🌐',
    purpose: categoryName,
    category: categoryName,
    interestTags: interestTags,
    level: params.level,
    hostUserId: hostUser.uid,
    currentHostUid: hostUser.uid,
    coHostUids: [],
    moderatorUids: [],
    isHostless: false,
    hostName: hostMeta.displayName,
    hostAvatar: hostMeta.photoURL,
    status: 'scheduled',
    visibility: params.visibility || 'public',
    isScheduled: true,
    scheduledStartTime: normalizedStartTime,
    scheduledTimeZone: validatedTimeZone,
    maxParticipants: params.maxParticipants || 25,
    participantsCount: 1,
    speakerUids: [hostUser.uid],
    listenerUids: [],
    handRaisedUids: [],
    mutedSpeakerUids: [],
    interestedUids: [],
    participantsMeta: {
      [hostUser.uid]: hostMeta,
    },
    lifecycleVersion: 1,
    lastActivityAt: serverTimestamp(),
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(roomRef, roomData);
    return roomId;
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, `rooms/${roomId}`);
  }
}

/**
 * Toggle user interest/reminder for a scheduled room
 */
export async function toggleRoomInterest(
  roomId: string,
  userId: string,
  isInterested: boolean
): Promise<void> {
  const roomRef = doc(db, 'rooms', roomId);
  try {
    await updateDoc(roomRef, {
      interestedUids: isInterested ? arrayUnion(userId) : arrayRemove(userId),
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `rooms/${roomId}`);
  }
}

/**
 * Start a scheduled room (Host changes status to active)
 */
export async function startScheduledRoom(roomId: string): Promise<void> {
  const roomRef = doc(db, 'rooms', roomId);
  try {
    await updateDoc(roomRef, {
      status: 'active',
      isScheduled: false,
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `rooms/${roomId}`);
  }
}

export interface FormattedScheduledTime {
  localLabel: string;
  hostLabel: string | null;
  showHostZone: boolean;
  hostTimeZone: string | null;
  localTimeZone: string;
}

/**
 * Formats a scheduled room start time in the viewer's local timezone and,
 * when different, also displays the host's scheduled timezone.
 */
export function formatScheduledRoomTimes(
  scheduledStartTime?: string | null,
  scheduledTimeZone?: string | null,
  viewerTimeZone?: string | null
): FormattedScheduledTime {
  const localTimeZone =
    viewerTimeZone ||
    (typeof Intl !== 'undefined'
      ? Intl.DateTimeFormat().resolvedOptions().timeZone
      : 'UTC');
  const hostTimeZone =
    typeof scheduledTimeZone === 'string' && scheduledTimeZone.trim()
      ? scheduledTimeZone.trim()
      : null;

  if (!scheduledStartTime) {
    return {
      localLabel: 'Scheduled',
      hostLabel: null,
      showHostZone: false,
      hostTimeZone,
      localTimeZone,
    };
  }

  const parsed = new Date(scheduledStartTime);
  if (Number.isNaN(parsed.getTime())) {
    return {
      localLabel: 'Scheduled',
      hostLabel: null,
      showHostZone: false,
      hostTimeZone,
      localTimeZone,
    };
  }

  let localLabel = parsed.toLocaleString([], {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
  try {
    localLabel = new Intl.DateTimeFormat(undefined, {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      timeZone: localTimeZone,
      timeZoneName: 'short',
    }).format(parsed);
  } catch {
    // Fallback to browser locale formatting if invalid timezone identifier
  }

  const showHostZone = Boolean(
    hostTimeZone && hostTimeZone.toLowerCase() !== localTimeZone.toLowerCase()
  );

  let hostLabel: string | null = null;
  if (showHostZone && hostTimeZone) {
    try {
      hostLabel = new Intl.DateTimeFormat(undefined, {
        weekday: 'short',
        hour: '2-digit',
        minute: '2-digit',
        timeZone: hostTimeZone,
        timeZoneName: 'short',
      }).format(parsed);
    } catch {
      hostLabel = `Host TZ: ${hostTimeZone}`;
    }
  }

  return {
    localLabel,
    hostLabel,
    showHostZone,
    hostTimeZone,
    localTimeZone,
  };
}

export function buildRoomRescheduleDedupeKey(
  roomId: string,
  newStartIso: string,
  recipientUid: string
): string {
  const safeTime = newStartIso.replace(/[^a-zA-Z0-9]/g, '').slice(0, 20);
  return `room_reschedule_${roomId}_${safeTime}_${recipientUid}`.slice(0, 120);
}

export function buildRoomCancelDedupeKey(
  roomId: string,
  recipientUid: string
): string {
  return `room_cancel_${roomId}_${recipientUid}`.slice(0, 120);
}

/**
 * Host-only reschedule of an existing scheduled room (no duplicate room docs created).
 * Notifies interested users with deterministic dedupe keys after the update succeeds.
 *
 * NOTE: Live Firestore requires `scheduledStartTime` and `scheduledTimeZone` to be present
 * in the `rooms` Tier 1A host update allowlist in `firestore.rules`. If rules reject the
 * update, this helper throws a clear error without fabricating success.
 */
export async function rescheduleScheduledRoom(
  roomId: string,
  hostUser: Pick<UserProfile, 'uid' | 'displayName' | 'name' | 'photoURL' | 'avatar'>,
  params: {
    newStartTimeIso: string;
    timeZone?: string;
    roomTitle?: string;
    interestedUids?: string[];
  }
): Promise<{ notifiedCount: number }> {
  if (!roomId || !hostUser?.uid) {
    throw new Error('Room and host details are required.');
  }
  const normalizedIso = validateAndNormalizeScheduledStartTime(params.newStartTimeIso);
  const rawTimeZone =
    params.timeZone !== undefined
      ? params.timeZone
      : typeof Intl !== 'undefined'
      ? Intl.DateTimeFormat().resolvedOptions().timeZone
      : 'UTC';
  const nextTimeZone = validateIanaTimeZone(rawTimeZone);

  const roomRef = doc(db, 'rooms', roomId);
  const snap = await getDoc(roomRef);
  if (!snap.exists()) {
    throw new Error('Scheduled room no longer exists.');
  }
  const data = snap.data() as FirestoreVoiceRoom;
  if (data.status !== 'scheduled') {
    throw new Error('Only upcoming scheduled rooms can be rescheduled.');
  }
  if (data.hostUserId !== hostUser.uid && data.currentHostUid !== hostUser.uid) {
    throw new Error('Only the room host can reschedule this session.');
  }

  try {
    await updateDoc(roomRef, {
      scheduledStartTime: normalizedIso,
      scheduledTimeZone: nextTimeZone,
      updatedAt: serverTimestamp(),
    });
  } catch (err: any) {
    const code = String(err?.code || '').toLowerCase();
    const msg = String(err?.message || '').toLowerCase();
    if (code.includes('permission-denied') || msg.includes('permission')) {
      throw new Error(
        'Rescheduling requires adding scheduledStartTime and scheduledTimeZone to the host allowlist in firestore.rules (no rules were changed automatically).'
      );
    }
    handleFirestoreError(err, OperationType.UPDATE, `rooms/${roomId}`);
    throw err;
  }

  const recipients = Array.from(
    new Set([
      ...(Array.isArray(data.interestedUids) ? data.interestedUids : []),
      ...(Array.isArray(params.interestedUids) ? params.interestedUids : []),
    ])
  ).filter(uid => uid && uid !== hostUser.uid);

  const formatted = formatScheduledRoomTimes(normalizedIso, nextTimeZone, nextTimeZone);
  const title = (params.roomTitle || data.title || 'Scheduled Voice Room').slice(0, 80);
  const senderName = hostUser.displayName || hostUser.name || 'Room Host';
  const senderAvatar = hostUser.photoURL || hostUser.avatar || '';

  const results = await Promise.allSettled(
    recipients.map(recipientUid =>
      createAppNotification({
        recipientId: recipientUid,
        senderId: hostUser.uid,
        senderName,
        senderAvatar,
        type: 'room_rescheduled',
        title: `Session rescheduled: ${title}`,
        body: `New time: ${formatted.localLabel}`,
        dedupeKey: buildRoomRescheduleDedupeKey(roomId, normalizedIso, recipientUid),
      })
    )
  );

  return {
    notifiedCount: results.filter(r => r.status === 'fulfilled' && r.value !== null).length,
  };
}

/**
 * Host-only cancellation of an upcoming scheduled room.
 * Updates only fields permitted by existing `firestore.rules` Tier 1A (`status`, `isScheduled`,
 * `closedAt`, `updatedAt`) and notifies interested users with deterministic dedupe keys.
 */
export async function cancelScheduledRoom(
  roomId: string,
  hostUser: Pick<UserProfile, 'uid' | 'displayName' | 'name' | 'photoURL' | 'avatar'>,
  params: {
    roomTitle?: string;
    interestedUids?: string[];
  } = {}
): Promise<{ notifiedCount: number }> {
  if (!roomId || !hostUser?.uid) {
    throw new Error('Room and host details are required.');
  }

  const roomRef = doc(db, 'rooms', roomId);
  const snap = await getDoc(roomRef);
  if (!snap.exists()) {
    throw new Error('Scheduled room no longer exists.');
  }
  const data = snap.data() as FirestoreVoiceRoom;
  if (data.status !== 'scheduled') {
    throw new Error('Only upcoming scheduled rooms can be cancelled.');
  }
  if (data.hostUserId !== hostUser.uid && data.currentHostUid !== hostUser.uid) {
    throw new Error('Only the room host can cancel this session.');
  }

  try {
    await updateDoc(roomRef, {
      status: 'ended',
      isScheduled: false,
      closedAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `rooms/${roomId}`);
    throw err;
  }

  const recipients = Array.from(
    new Set([
      ...(Array.isArray(data.interestedUids) ? data.interestedUids : []),
      ...(Array.isArray(params.interestedUids) ? params.interestedUids : []),
    ])
  ).filter(uid => uid && uid !== hostUser.uid);

  const title = (params.roomTitle || data.title || 'Scheduled Voice Room').slice(0, 80);
  const senderName = hostUser.displayName || hostUser.name || 'Room Host';
  const senderAvatar = hostUser.photoURL || hostUser.avatar || '';

  const results = await Promise.allSettled(
    recipients.map(recipientUid =>
      createAppNotification({
        recipientId: recipientUid,
        senderId: hostUser.uid,
        senderName,
        senderAvatar,
        type: 'room_cancelled',
        title: `Session cancelled: ${title}`,
        body: `${senderName} cancelled this upcoming voice room.`,
        dedupeKey: buildRoomCancelDedupeKey(roomId, recipientUid),
      })
    )
  );

  return {
    notifiedCount: results.filter(r => r.status === 'fulfilled' && r.value !== null).length,
  };
}

/**
 * Subscribe to upcoming scheduled voice rooms
 */
export function subscribeToScheduledVoiceRooms(
  onUpdate: (rooms: FirestoreVoiceRoom[]) => void
): Unsubscribe {
  if (!auth?.currentUser) {
    onUpdate([]);
    return () => {};
  }

  const q = query(
    collection(db, 'rooms'),
    where('status', '==', 'scheduled'),
    where('visibility', '==', 'public'),
    limit(50)
  );

  return onSnapshot(
    q,
    snapshot => {
      const rooms: FirestoreVoiceRoom[] = [];
      snapshot.forEach(docSnap => {
        const data = docSnap.data() as FirestoreVoiceRoom;
        if (isRoomVisibleInPublicDiscovery(docSnap.id, data)) {
          rooms.push({ ...data, id: docSnap.id });
        }
      });
      rooms.sort((a, b) => {
        const timeA = new Date(a.scheduledStartTime || 0).getTime();
        const timeB = new Date(b.scheduledStartTime || 0).getTime();
        return timeA - timeB;
      });
      onUpdate(rooms);
    },
    err => {
      console.warn('Scheduled rooms listener notice:', err);
      onUpdate([]);
    }
  );
}

/**
 * Real-time subscription to active voice rooms for Discovery
 */
export function subscribeToActiveVoiceRooms(
  onUpdate: (rooms: FirestoreVoiceRoom[]) => void,
  onError?: (error: Error) => void
): Unsubscribe {
  if (!auth?.currentUser) {
    onUpdate([]);
    return () => {};
  }

  const q = query(
    collection(db, 'rooms'),
    where('status', '==', 'active'),
    where('visibility', '==', 'public'),
    limit(50)
  );

  return onSnapshot(
    q,
    snapshot => {
      const roomMap = new Map<string, FirestoreVoiceRoom>();
      const now = Date.now();

      snapshot.forEach(docSnap => {
        const data = docSnap.data() as FirestoreVoiceRoom;
        const roomId = docSnap.id;

        if (!isRoomVisibleInPublicDiscovery(roomId, data)) {
          return;
        }

        // 1. Strictly exclude closed, ended, or transitioning rooms
        if (data.status === 'closed' || data.status === 'ended' || data.status === 'closing') {
          return;
        }

        // 2. Strictly exclude cleanup-pending or completed cleanup rooms
        if (
          data.cleanupStatus === 'pending' ||
          data.cleanupStatus === 'processing' ||
          data.cleanupStatus === 'completed'
        ) {
          return;
        }

        // 3. Exclude rooms that have exceeded empty grace period (3 minutes)
        const emptySinceMillis = data.emptySince?.toMillis
          ? data.emptySince.toMillis()
          : data.emptySince
          ? new Date(data.emptySince).getTime()
          : 0;
        if (emptySinceMillis > 0 && now - emptySinceMillis > 3 * 60 * 1000) {
          return;
        }

        // 4. Exclude stale abandoned rooms with 0 participants and > 15 minutes of inactivity
        const lastActivityMillis = data.lastActivityAt?.toMillis
          ? data.lastActivityAt.toMillis()
          : data.lastActivityAt
          ? new Date(data.lastActivityAt).getTime()
          : data.createdAt?.toMillis
          ? data.createdAt.toMillis()
          : 0;
        if ((data.participantsCount || 0) === 0 && lastActivityMillis > 0 && now - lastActivityMillis > 15 * 60 * 1000) {
          return;
        }
        if (
          !data.isScheduled &&
          (data.participantsCount || 0) <= 1 &&
          Boolean(data.hostDisconnectedAt) &&
          lastActivityMillis > 0 &&
          now - lastActivityMillis > 10 * 60 * 1000
        ) {
          return;
        }

        // 5. Store room keyed by its canonical Firestore document ID
        // This ensures that two distinct active rooms with the same title are both preserved and visible.
        roomMap.set(roomId, { ...data, id: roomId });
      });

      const rooms = Array.from(roomMap.values());
      // Sort in-memory by newest first
      rooms.sort((a, b) => {
        const timeA = a.createdAt?.toMillis ? a.createdAt.toMillis() : (a.createdAt || 0);
        const timeB = b.createdAt?.toMillis ? b.createdAt.toMillis() : (b.createdAt || 0);
        return timeB - timeA;
      });
      onUpdate(rooms);
    },
    err => {
      console.error('Error subscribing to active voice rooms:', err);
      if (onError) onError(err);
    }
  );
}

/**
 * Real-time subscription to a single voice room document
 */
export function subscribeToVoiceRoom(
  roomId: string,
  onUpdate: (room: FirestoreVoiceRoom | null) => void,
  onError?: (error: Error) => void
): Unsubscribe {
  if (!roomId || !auth?.currentUser) {
    onUpdate(null);
    return () => {};
  }

  const roomRef = doc(db, 'rooms', roomId);

  return onSnapshot(
    roomRef,
    docSnap => {
      if (!docSnap.exists()) {
        onUpdate(null);
        return;
      }
      onUpdate(docSnap.data() as FirestoreVoiceRoom);
    },
    err => {
      console.error(`Error subscribing to room ${roomId}:`, err);
      if (onError) onError(err);
    }
  );
}

/**
 * Join a voice room as Listener or Speaker
 */
export async function joinVoiceRoom(
  roomId: string,
  user: UserProfile,
  asSpeaker = false
): Promise<void> {
  const roomRef = doc(db, 'rooms', roomId);

  try {
    const snap = await getDoc(roomRef);
    if (!snap.exists()) {
      throw new Error('This voice room does not exist, has expired, or was closed by the host.');
    }

    const data = snap.data() as FirestoreVoiceRoom;
    if (
      data.status === 'ended' ||
      data.status === 'closed' ||
      data.status === 'closing' ||
      data.cleanupStatus === 'pending' ||
      data.cleanupStatus === 'processing' ||
      data.cleanupStatus === 'completed'
    ) {
      throw new Error('This voice room has already ended or was closed by the host.');
    }

    // Authoritative role resolution: host is ONLY primary host or explicitly authorized acting host
    const isPrimaryHost = data.hostUserId === user.uid;
    const isActingHost = isPrimaryHost || (!data.isHostless && data.currentHostUid === user.uid);
    const isApprovedSpeaker = (data.speakerUids || []).includes(user.uid);
    // Invitees joining via link always start as listeners unless they are an acting host or already on stage
    const role: 'host' | 'speaker' | 'listener' = isActingHost ? 'host' : isApprovedSpeaker ? 'speaker' : 'listener';

    const userCountry = normalizeCountryCode(user.countryCode);
    const userFlag = user.countryFlag || getCountryFlag(userCountry) || undefined;

    const userMeta: RoomParticipantMeta = {
      uid: user.uid,
      displayName: user.displayName || user.name || 'Learner',
      photoURL: user.photoURL || user.avatar || '',
      role,
      isMuted: role === 'listener',
      handRaised: false,
      ...(userCountry ? { countryCode: userCountry } : {}),
      ...(userFlag ? { countryFlag: userFlag } : {}),
    };

    const updates: any = {
      [`participantsMeta.${user.uid}`]: userMeta,
      status: 'active',
      updatedAt: serverTimestamp(),
    };

    if (role === 'host' || role === 'speaker') {
      updates.speakerUids = arrayUnion(user.uid);
      updates.listenerUids = arrayRemove(user.uid);
    } else {
      updates.listenerUids = arrayUnion(user.uid);
      updates.speakerUids = arrayRemove(user.uid);
    }

    // Recalculate unique count
    const uniqueUids = new Set([
      ...(data.speakerUids || []),
      ...(data.listenerUids || []),
      user.uid,
    ]);
    updates.participantsCount = uniqueUids.size;

    // Reset emptySince; if primary host returns, reclaim acting host status and exit hostless mode
    updates.emptySince = null;
    if (isPrimaryHost) {
      updates.hostDisconnectedAt = null;
      updates.currentHostUid = user.uid;
      updates.isHostless = false;
    }

    await updateDoc(roomRef, updates);
  } catch (err: any) {
    const errMsg = String(err?.message || '').toLowerCase();
    if (err?.code === 'permission-denied' || errMsg.includes('permission') || errMsg.includes('insufficient')) {
      const latestSnap = await getDoc(roomRef).catch(() => null);
      const latestData = latestSnap?.exists() ? (latestSnap.data() as FirestoreVoiceRoom) : null;
      if (
        !latestSnap?.exists() ||
        latestData?.status === 'closing' ||
        latestData?.status === 'closed' ||
        latestData?.status === 'ended' ||
        latestData?.cleanupStatus === 'pending' ||
        latestData?.cleanupStatus === 'processing' ||
        latestData?.cleanupStatus === 'completed'
      ) {
        throw new Error('This voice room has already ended or was closed by the host.');
      }
    }
    handleFirestoreError(err, OperationType.UPDATE, `rooms/${roomId}`);
  }
}

/**
 * Pure helper computing explicit host succession without random privilege escalation.
 * Succession priority:
 * 1. Explicit Co-Host currently present in the room
 * 2. Explicit Moderator currently present in the room
 * 3. Hostless state (currentHostUid: null, isHostless: true) - NEVER elect a random participant
 */
export function resolveVoiceRoomSuccession(
  room: Pick<FirestoreVoiceRoom, 'hostUserId' | 'currentHostUid' | 'coHostUids' | 'moderatorUids' | 'speakerUids' | 'listenerUids'>,
  leavingUid: string
): {
  nextHostUid: string | null;
  isHostless: boolean;
  hostWasLeaving: boolean;
  remainingUids: string[];
} {
  const remainingUids = Array.from(
    new Set([...(room.speakerUids || []), ...(room.listenerUids || [])].filter(id => id && id !== leavingUid))
  );
  const hostWasLeaving = room.hostUserId === leavingUid || room.currentHostUid === leavingUid;

  if (!hostWasLeaving) {
    return {
      nextHostUid: room.currentHostUid ?? room.hostUserId,
      isHostless: !room.currentHostUid && room.hostUserId === leavingUid,
      hostWasLeaving: false,
      remainingUids,
    };
  }

  if (remainingUids.length === 0) {
    return {
      nextHostUid: null,
      isHostless: true,
      hostWasLeaving: true,
      remainingUids,
    };
  }

  const coHosts = room.coHostUids || [];
  const mods = room.moderatorUids || [];
  const nextCoHost = remainingUids.find(id => coHosts.includes(id));
  if (nextCoHost) {
    return {
      nextHostUid: nextCoHost,
      isHostless: false,
      hostWasLeaving: true,
      remainingUids,
    };
  }

  const nextMod = remainingUids.find(id => mods.includes(id));
  if (nextMod) {
    return {
      nextHostUid: nextMod,
      isHostless: false,
      hostWasLeaving: true,
      remainingUids,
    };
  }

  // Never promote a random listener or speaker to host
  return {
    nextHostUid: null,
    isHostless: true,
    hostWasLeaving: true,
    remainingUids,
  };
}

/**
 * Leave a voice room
 */
export async function leaveVoiceRoom(roomId: string, userId: string): Promise<void> {
  const roomRef = doc(db, 'rooms', roomId);

  try {
    const snap = await getDoc(roomRef);
    if (!snap.exists()) return;
    const data = snap.data() as FirestoreVoiceRoom;

    // Do not modify a room that is already closing, closed, ended, or undergoing cleanup
    if (
      data.status === 'closing' ||
      data.status === 'closed' ||
      data.status === 'ended' ||
      data.cleanupStatus === 'pending' ||
      data.cleanupStatus === 'processing' ||
      data.cleanupStatus === 'completed'
    ) {
      return;
    }

    const inSpeakers = (data.speakerUids || []).includes(userId);
    const inListeners = (data.listenerUids || []).includes(userId);
    const inHandRaised = (data.handRaisedUids || []).includes(userId);
    const inMeta = Boolean(data.participantsMeta && Object.prototype.hasOwnProperty.call(data.participantsMeta, userId));
    const isActingHost = data.currentHostUid === userId;

    // Idempotent no-op if user was already removed (e.g., via beacon-leave or disconnect cleanup)
    if (!inSpeakers && !inListeners && !inHandRaised && !inMeta && !isActingHost) {
      return;
    }

    // Remove user from lists
    const newSpeakers = (data.speakerUids || []).filter(id => id !== userId);
    const newListeners = (data.listenerUids || []).filter(id => id !== userId);
    const newHandRaised = (data.handRaisedUids || []).filter(id => id !== userId);
    const newParticipantsMeta = { ...(data.participantsMeta || {}) };
    delete newParticipantsMeta[userId];

    const totalParticipants = Math.max(0, newSpeakers.length + newListeners.length);
    const updates: any = {
      speakerUids: newSpeakers,
      listenerUids: newListeners,
      handRaisedUids: newHandRaised,
      participantsMeta: newParticipantsMeta,
      participantsCount: totalParticipants,
      updatedAt: serverTimestamp(),
    };

    // Explicit succession only (Co-Host -> Moderator -> Hostless). Never grant random participant host powers.
    const succession = resolveVoiceRoomSuccession(data, userId);
    if (succession.hostWasLeaving) {
      updates.currentHostUid = succession.nextHostUid;
      updates.isHostless = succession.isHostless;
      updates.hostDisconnectedAt = serverTimestamp();
    }

    // If the room becomes empty, record when it happened; otherwise remain active
    if (totalParticipants === 0) {
      updates.emptySince = serverTimestamp();
      updates.status = 'empty_grace_period';
    } else {
      updates.emptySince = null;
      updates.status = 'active';
    }

    await safeFirestoreWrite(() => updateDoc(roomRef, updates));
  } catch (err: any) {
    const errMsg = String(err?.message || '').toLowerCase();
    if (
      err?.code === 'permission-denied' ||
      err?.code === 'not-found' ||
      errMsg.includes('permission') ||
      errMsg.includes('insufficient')
    ) {
      const latestSnap = await getDoc(roomRef).catch(() => null);
      if (!latestSnap?.exists()) return;
      const latest = latestSnap.data() as FirestoreVoiceRoom;
      const stillInRoom =
        (latest.speakerUids || []).includes(userId) ||
        (latest.listenerUids || []).includes(userId) ||
        Boolean(latest.participantsMeta && Object.prototype.hasOwnProperty.call(latest.participantsMeta, userId));
      if (
        latest.status === 'closing' ||
        latest.status === 'closed' ||
        latest.status === 'ended' ||
        latest.cleanupStatus === 'pending' ||
        latest.cleanupStatus === 'processing' ||
        latest.cleanupStatus === 'completed' ||
        !stillInRoom
      ) {
        return;
      }
    }
    handleFirestoreError(err, OperationType.UPDATE, `rooms/${roomId}`);
  }
}

/**
 * Reliable unload / back-navigation room exit notification using sendBeacon + keepalive fetch fallback.
 */
export function sendRoomBeaconLeave(roomId: string, idToken: string | null): void {
  if (!roomId || !idToken || typeof window === 'undefined') return;
  const payload = JSON.stringify({ roomId, idToken });

  try {
    if (typeof navigator !== 'undefined' && typeof navigator.sendBeacon === 'function') {
      const sent = navigator.sendBeacon(
        '/api/rooms/beacon-leave',
        new Blob([payload], { type: 'text/plain;charset=UTF-8' })
      );
      if (sent) return;
    }
  } catch {
    // Fall back to keepalive fetch below
  }

  try {
    if (typeof fetch === 'function') {
      fetch('/api/rooms/beacon-leave', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${idToken}`,
        },
        body: payload,
        keepalive: true,
      }).catch(() => {});
    }
  } catch {
    // Best-effort unload signal
  }
}

/**
 * Hand raising actions
 */
export async function raiseHandInRoom(roomId: string, userId: string): Promise<void> {
  const roomRef = doc(db, 'rooms', roomId);
  try {
    await updateDoc(roomRef, {
      handRaisedUids: arrayUnion(userId),
      [`participantsMeta.${userId}.handRaised`]: true,
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `rooms/${roomId}`);
  }
}

export interface PendingSpeakerRequestItem {
  uid: string;
  displayName: string;
  avatar?: string;
  requestedAt: number;
  status: 'pending' | 'accepted' | 'rejected';
  countryCode?: string;
  countryFlag?: string;
}

/**
 * Returns active pending speaker requests sorted chronologically (earliest first)
 * while excluding users already on stage or non-pending entries.
 */
export function getPendingSpeakerRequests(
  requestToSpeakMap?: Record<string, PendingSpeakerRequestItem> | null,
  speakerUids?: string[] | null
): PendingSpeakerRequestItem[] {
  if (!requestToSpeakMap) return [];
  const speakerSet = new Set(speakerUids || []);
  return Object.values(requestToSpeakMap)
    .filter(req => Boolean(req && req.uid && req.status === 'pending' && !speakerSet.has(req.uid)))
    .sort((a, b) => {
      const timeA =
        typeof a.requestedAt === 'number' ? a.requestedAt : new Date(a.requestedAt || 0).getTime();
      const timeB =
        typeof b.requestedAt === 'number' ? b.requestedAt : new Date(b.requestedAt || 0).getTime();
      if (timeA !== timeB) return timeA - timeB;
      return (a.uid || '').localeCompare(b.uid || '');
    });
}

export async function lowerHandInRoom(roomId: string, userId: string): Promise<void> {
  const roomRef = doc(db, 'rooms', roomId);
  try {
    await updateDoc(roomRef, {
      handRaisedUids: arrayRemove(userId),
      [`participantsMeta.${userId}.handRaised`]: false,
      [`requestToSpeakMap.${userId}`]: deleteField(),
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `rooms/${roomId}`);
  }
}

/**
 * Request to Speak (Listener Hand Raise / Microphone Request Workflow)
 */
export async function requestToSpeak(roomId: string, user: UserProfile): Promise<void> {
  const roomRef = doc(db, 'rooms', roomId);
  const userCountry = normalizeCountryCode(user.countryCode);
  const userFlag = user.countryFlag || getCountryFlag(userCountry) || undefined;
  try {
    await updateDoc(roomRef, {
      handRaisedUids: arrayUnion(user.uid),
      [`participantsMeta.${user.uid}.handRaised`]: true,
      [`requestToSpeakMap.${user.uid}`]: {
        uid: user.uid,
        displayName: user.displayName || user.name || 'Learner',
        avatar: user.photoURL || user.avatar || '',
        requestedAt: Date.now(),
        status: 'pending',
        ...(userCountry ? { countryCode: userCountry } : {}),
        ...(userFlag ? { countryFlag: userFlag } : {}),
      },
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `rooms/${roomId}`);
  }
}

/**
 * Host Action: Accept Speaker Request
 */
export async function acceptSpeakerRequest(roomId: string, targetUid: string): Promise<void> {
  const roomRef = doc(db, 'rooms', roomId);
  try {
    await updateDoc(roomRef, {
      speakerUids: arrayUnion(targetUid),
      listenerUids: arrayRemove(targetUid),
      handRaisedUids: arrayRemove(targetUid),
      [`requestToSpeakMap.${targetUid}.status`]: 'accepted',
      [`participantsMeta.${targetUid}.role`]: 'speaker',
      [`participantsMeta.${targetUid}.handRaised`]: false,
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `rooms/${roomId}`);
  }
}

/**
 * Host Action: Reject Speaker Request
 */
export async function rejectSpeakerRequest(roomId: string, targetUid: string): Promise<void> {
  const roomRef = doc(db, 'rooms', roomId);
  try {
    await updateDoc(roomRef, {
      handRaisedUids: arrayRemove(targetUid),
      [`requestToSpeakMap.${targetUid}.status`]: 'rejected',
      [`participantsMeta.${targetUid}.handRaised`]: false,
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `rooms/${roomId}`);
  }
}

/**
 * Host Stage Moderation: Promote Listener to Speaker
 */
export async function promoteToSpeaker(roomId: string, targetUserId: string): Promise<void> {
  const roomRef = doc(db, 'rooms', roomId);
  try {
    await updateDoc(roomRef, {
      speakerUids: arrayUnion(targetUserId),
      listenerUids: arrayRemove(targetUserId),
      handRaisedUids: arrayRemove(targetUserId),
      invitedListenerUids: arrayRemove(targetUserId),
      [`participantsMeta.${targetUserId}.role`]: 'speaker',
      [`participantsMeta.${targetUserId}.handRaised`]: false,
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `rooms/${roomId}`);
  }
}

/**
 * Host Stage Moderation: Invite Listener to Stage
 */
export async function inviteListenerToStage(roomId: string, targetUserId: string): Promise<void> {
  const roomRef = doc(db, 'rooms', roomId);
  try {
    await updateDoc(roomRef, {
      invitedListenerUids: arrayUnion(targetUserId),
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `rooms/${roomId}`);
  }
}

/**
 * Listener Action: Accept Stage Invitation
 */
export async function acceptStageInvitation(roomId: string, user: UserProfile): Promise<void> {
  const roomRef = doc(db, 'rooms', roomId);
  try {
    await updateDoc(roomRef, {
      speakerUids: arrayUnion(user.uid),
      listenerUids: arrayRemove(user.uid),
      handRaisedUids: arrayRemove(user.uid),
      invitedListenerUids: arrayRemove(user.uid),
      [`participantsMeta.${user.uid}.role`]: 'speaker',
      [`participantsMeta.${user.uid}.handRaised`]: false,
      [`participantsMeta.${user.uid}.isMuted`]: false,
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `rooms/${roomId}`);
  }
}

/**
 * Listener Action: Decline Stage Invitation
 */
export async function declineStageInvitation(roomId: string, targetUserId: string): Promise<void> {
  const roomRef = doc(db, 'rooms', roomId);
  try {
    await updateDoc(roomRef, {
      invitedListenerUids: arrayRemove(targetUserId),
      handRaisedUids: arrayRemove(targetUserId),
      [`participantsMeta.${targetUserId}.handRaised`]: false,
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `rooms/${roomId}`);
  }
}

/**
 * Host Stage Moderation: Demote Speaker to Listener
 */
export async function demoteToListener(roomId: string, targetUserId: string): Promise<void> {
  const roomRef = doc(db, 'rooms', roomId);
  try {
    await updateDoc(roomRef, {
      speakerUids: arrayRemove(targetUserId),
      listenerUids: arrayUnion(targetUserId),
      [`participantsMeta.${targetUserId}.role`]: 'listener',
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `rooms/${roomId}`);
  }
}

/**
 * Host Stage Moderation: Promote participant to Co-Host (acting succession eligible)
 */
export async function promoteToCoHost(roomId: string, targetUserId: string): Promise<void> {
  const roomRef = doc(db, 'rooms', roomId);
  try {
    await updateDoc(roomRef, {
      coHostUids: arrayUnion(targetUserId),
      speakerUids: arrayUnion(targetUserId),
      listenerUids: arrayRemove(targetUserId),
      handRaisedUids: arrayRemove(targetUserId),
      invitedListenerUids: arrayRemove(targetUserId),
      [`participantsMeta.${targetUserId}.role`]: 'speaker',
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `rooms/${roomId}`);
  }
}

/**
 * Host Stage Moderation: Demote Co-Host back to regular Speaker
 */
export async function demoteCoHost(roomId: string, targetUserId: string): Promise<void> {
  const roomRef = doc(db, 'rooms', roomId);
  try {
    await updateDoc(roomRef, {
      coHostUids: arrayRemove(targetUserId),
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `rooms/${roomId}`);
  }
}

/**
 * Host Action: Explicitly transfer acting Host privileges to a chosen active participant
 */
export async function transferRoomHost(roomId: string, targetUserId: string): Promise<void> {
  const roomRef = doc(db, 'rooms', roomId);
  try {
    await updateDoc(roomRef, {
      currentHostUid: targetUserId,
      isHostless: false,
      hostDisconnectedAt: null,
      coHostUids: arrayUnion(targetUserId),
      speakerUids: arrayUnion(targetUserId),
      listenerUids: arrayRemove(targetUserId),
      [`participantsMeta.${targetUserId}.role`]: 'host',
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `rooms/${roomId}`);
  }
}

/**
 * Host Stage Moderation: Promote Speaker to Moderator
 */
export async function promoteToModerator(roomId: string, targetUserId: string): Promise<void> {
  const roomRef = doc(db, 'rooms', roomId);
  try {
    await updateDoc(roomRef, {
      moderatorUids: arrayUnion(targetUserId),
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `rooms/${roomId}`);
  }
}

/**
 * Host Stage Moderation: Demote Moderator
 */
export async function demoteToModerator(roomId: string, targetUserId: string): Promise<void> {
  const roomRef = doc(db, 'rooms', roomId);
  try {
    await updateDoc(roomRef, {
      moderatorUids: arrayRemove(targetUserId),
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `rooms/${roomId}`);
  }
}

/**
 * Host Stage Moderation: Lock or unlock room
 */
export async function lockRoom(roomId: string, isLocked: boolean): Promise<void> {
  const roomRef = doc(db, 'rooms', roomId);
  try {
    await updateDoc(roomRef, {
      isLocked,
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `rooms/${roomId}`);
  }
}

/**
 * Host Stage Moderation: Mute a speaker
 */
export async function muteSpeakerByHost(roomId: string, targetUserId: string): Promise<void> {
  const roomRef = doc(db, 'rooms', roomId);
  try {
    await updateDoc(roomRef, {
      mutedSpeakerUids: arrayUnion(targetUserId),
      [`participantsMeta.${targetUserId}.isMuted`]: true,
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `rooms/${roomId}`);
  }
}

/**
 * Host Stage Moderation: Unmute a speaker
 */
export async function unmuteSpeakerByHost(roomId: string, targetUserId: string): Promise<void> {
  const roomRef = doc(db, 'rooms', roomId);
  try {
    await updateDoc(roomRef, {
      mutedSpeakerUids: arrayRemove(targetUserId),
      [`participantsMeta.${targetUserId}.isMuted`]: false,
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `rooms/${roomId}`);
  }
}

/**
 * Host/Staff Stage Moderation: Remove/Kick participant from room
 */
export async function kickParticipantFromRoom(roomId: string, targetUserId: string): Promise<void> {
  const roomRef = doc(db, 'rooms', roomId);
  try {
    const snap = await getDoc(roomRef);
    if (!snap.exists()) return;
    const data = snap.data() as FirestoreVoiceRoom;
    if (data.hostUserId === targetUserId) {
      throw new Error('The primary room host cannot be removed.');
    }

    const newSpeakers = (data.speakerUids || []).filter(id => id !== targetUserId);
    const newListeners = (data.listenerUids || []).filter(id => id !== targetUserId);
    const newHandRaised = (data.handRaisedUids || []).filter(id => id !== targetUserId);
    const newParticipantsMeta = { ...(data.participantsMeta || {}) };
    delete newParticipantsMeta[targetUserId];
    const totalParticipants = Math.max(0, newSpeakers.length + newListeners.length);

    await updateDoc(roomRef, {
      speakerUids: newSpeakers,
      listenerUids: newListeners,
      handRaisedUids: newHandRaised,
      participantsMeta: newParticipantsMeta,
      participantsCount: totalParticipants,
      emptySince: totalParticipants === 0 ? serverTimestamp() : null,
      status: totalParticipants === 0 ? 'empty_grace_period' : 'active',
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `rooms/${roomId}`);
  }
}

/**
 * Update the user's own microphone status in Firestore
 */
export async function setUserMicrophoneStatus(
  roomId: string,
  userId: string,
  isMuted: boolean
): Promise<void> {
  const roomRef = doc(db, 'rooms', roomId);
  try {
    await safeFirestoreWrite(() =>
      updateDoc(roomRef, {
        [`participantsMeta.${userId}.isMuted`]: isMuted,
        // If unmuting, also remove from mutedSpeakerUids if they were there
        ...(isMuted ? {} : { mutedSpeakerUids: arrayRemove(userId) }),
        updatedAt: serverTimestamp(),
      })
    );
  } catch (err) {
    console.warn('[Voice Service]: Failed to update user microphone status:', err);
  }
}

/**
 * Host Stage Moderation: End Room for all participants (Direct Firestore status update + Backend cleanup)
 */
export async function endVoiceRoom(roomId: string): Promise<void> {
  const user = auth.currentUser;
  if (!user) throw new Error('User not authenticated');

  // 1. Immediately transition room status to 'closing' with cleanupStatus: 'pending' in Firestore.
  // The host has explicit update permission in firestore.rules, instantaneously notifying
  // all connected peers via onSnapshot, blocking new messages/joins, and keeping cleanup
  // metadata updatable until the backend finishes deleting media and subcollections.
  const roomRef = doc(db, 'rooms', roomId);
  try {
    await updateDoc(roomRef, {
      status: 'closing',
      closedAt: serverTimestamp(),
      cleanupStatus: 'pending',
      updatedAt: serverTimestamp(),
    });
  } catch (fsErr) {
    console.warn('[End Room]: Client Firestore update notice:', fsErr);
  }

  // 2. Call secure backend endpoint to execute media & subcollection cleanup (1 retry on transient failure).
  // If offline or transiently unreachable, room remains in 'closing' + 'pending' so the background
  // worker or manual host audit finishes cleanup cleanly.
  const idToken = await user.getIdToken();
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const response = await fetch('/api/rooms/close', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${idToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ roomId }),
      });

      if (response.ok) {
        return;
      }

      const errData = await response.json().catch(() => ({}));
      if (response.status >= 400 && response.status < 500 && response.status !== 408 && response.status !== 429) {
        console.warn('[End Room]: Server close rejected:', errData.error || response.status);
        return;
      }
      console.warn('[End Room]: Server cleanup attempt notice:', errData.error || response.status);
    } catch (apiErr) {
      console.warn('[End Room]: Backend API network notice:', apiErr);
    }
  }
}

/**
 * In-Room Text Chat: Send Message (with optional Image/Video attachment)
 */
export async function sendRoomChatMessage(
  roomId: string,
  user: UserProfile,
  content: string,
  attachment?: {
    type: 'image' | 'video';
    url: string;
    name?: string;
    size?: string;
    publicId?: string;
    resourceType?: string;
  }
): Promise<void> {
  const messagesCol = collection(db, 'rooms', roomId, 'messages');
  try {
    const payload: any = {
      roomId,
      senderId: user.uid,
      senderName: user.displayName || user.name || 'Member',
      senderAvatar: user.photoURL || user.avatar || '',
      content: content.trim(),
      timestamp: serverTimestamp(),
    };

    if (attachment) {
      payload.attachment = attachment;
    }

    await addDoc(messagesCol, payload);
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, `rooms/${roomId}/messages`);
  }
}

/**
 * In-Room Text Chat: Subscribe to real-time messages
 */
export function subscribeToRoomChatMessages(
  roomId: string,
  onUpdate: (messages: RoomMessageItem[]) => void,
  limitCount: number = 100
): Unsubscribe {
  if (!roomId || !auth?.currentUser) {
    onUpdate([]);
    return () => {};
  }

  const safeLimit = Math.max(10, Math.min(200, Math.floor(limitCount)));
  const messagesCol = collection(db, 'rooms', roomId, 'messages');
  // Fetch the latest window in descending order (single-field auto-index), then reverse for chronological display
  const q = query(messagesCol, orderBy('timestamp', 'desc'), limit(safeLimit));

  let unsubscribe: Unsubscribe = () => {};
  let retryTimer: ReturnType<typeof setTimeout> | undefined;
  let stopped = false;

  // In a private room the chat opens once the join is saved, which can be a moment after this starts.
  const listen = (retriesLeft: number) => {
    unsubscribe = onSnapshot(
      q,
      snapshot => {
        const msgs: RoomMessageItem[] = [];
        snapshot.forEach(docSnap => {
          msgs.push({ id: docSnap.id, ...(docSnap.data() as any) });
        });
        msgs.reverse();
        onUpdate(msgs);
      },
      err => {
        if (err?.code === 'permission-denied' && retriesLeft > 0 && !stopped) {
          retryTimer = setTimeout(() => listen(retriesLeft - 1), 1500);
          return;
        }
        console.error(`Error subscribing to room messages (${roomId}):`, err);
      }
    );
  };
  listen(4);

  return () => {
    stopped = true;
    clearTimeout(retryTimer);
    unsubscribe();
  };
}

/**
 * Paginated loader for older voice room messages prior to the currently visible oldest message.
 */
export async function fetchOlderRoomChatMessages(
  roomId: string,
  beforeTimestamp: any,
  limitCount: number = 50
): Promise<{ messages: RoomMessageItem[]; hasMore: boolean }> {
  if (!roomId || !auth?.currentUser || beforeTimestamp === undefined || beforeTimestamp === null) {
    return { messages: [], hasMore: false };
  }
  const safeLimit = Math.max(10, Math.min(100, Math.floor(limitCount)));
  const messagesCol = collection(db, 'rooms', roomId, 'messages');
  const q = query(
    messagesCol,
    where('timestamp', '<', beforeTimestamp),
    orderBy('timestamp', 'desc'),
    limit(safeLimit)
  );
  const snapshot = await getDocs(q);
  const older: RoomMessageItem[] = [];
  snapshot.forEach(docSnap => {
    older.push({ id: docSnap.id, ...(docSnap.data() as any) });
  });
  older.reverse();
  return {
    messages: older,
    hasMore: snapshot.size >= safeLimit,
  };
}

/**
 * Safety & Moderation: Submit User Report
 */
export async function submitSafetyReport(params: {
  reporterId: string;
  reportedUserId: string;
  reportedUserName: string;
  roomId?: string;
  reason: string;
  details?: string;
}): Promise<string> {
  const reportsCol = collection(db, 'reports');
  try {
    const docRef = await addDoc(reportsCol, {
      ...params,
      timestamp: serverTimestamp(),
    });
    return docRef.id;
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, 'reports');
  }
}

/**
 * Helper to convert FirestoreVoiceRoom to UI VoiceRoom format
 */
export function convertFirestoreRoomToUIRoom(room: FirestoreVoiceRoom): VoiceRoom {
  const speakers: RoomParticipant[] = [];
  const listeners: RoomParticipant[] = [];

  const meta = room.participantsMeta || {};
  const isHostless = Boolean(room.isHostless);
  const effectiveHostUid = isHostless ? null : (room.currentHostUid || room.hostUserId);

  // Build speakers
  (room.speakerUids || []).forEach(uid => {
    const p = meta[uid];
    if (p) {
      const cCode = p.countryCode ? normalizeCountryCode(p.countryCode) : null;
      const cFlag = p.countryFlag || (cCode ? getCountryFlag(cCode) : undefined);
      speakers.push({
        id: p.uid,
        name: p.displayName,
        avatar: p.photoURL || '',
        role: effectiveHostUid && p.uid === effectiveHostUid ? 'host' : 'speaker',
        isMuted: (room.mutedSpeakerUids || []).includes(p.uid) || Boolean(p.isMuted),
        isSpeaking: false,
        nativeLang: room.language,
        learningLang: room.language,
        handRaised: Boolean(p.handRaised),
        countryCode: cCode || undefined,
        countryFlag: cFlag || undefined,
      });
    }
  });

  // Only show host fallback card on discovery/initial stage when room is NOT hostless and primary host is active
  if (!isHostless && effectiveHostUid && !speakers.find(s => s.id === effectiveHostUid) && !room.hostDisconnectedAt) {
    const hostMeta = meta[effectiveHostUid] || meta[room.hostUserId];
    const hostCCode = hostMeta?.countryCode ? normalizeCountryCode(hostMeta.countryCode) : null;
    const hostCFlag = hostMeta?.countryFlag || (hostCCode ? getCountryFlag(hostCCode) : undefined);
    speakers.unshift({
      id: effectiveHostUid,
      name: hostMeta?.displayName || room.hostName || 'Room Host',
      avatar: hostMeta?.photoURL || room.hostAvatar || '',
      role: 'host',
      isMuted: false,
      isSpeaking: false,
      nativeLang: room.language,
      learningLang: room.language,
      countryCode: hostCCode || undefined,
      countryFlag: hostCFlag || undefined,
    });
  }

  // Build listeners
  (room.listenerUids || []).forEach(uid => {
    const p = meta[uid];
    if (p) {
      const cCode = p.countryCode ? normalizeCountryCode(p.countryCode) : null;
      const cFlag = p.countryFlag || (cCode ? getCountryFlag(cCode) : undefined);
      listeners.push({
        id: p.uid,
        name: p.displayName,
        avatar: p.photoURL || '',
        role: 'listener',
        isMuted: true,
        isSpeaking: false,
        nativeLang: 'English',
        learningLang: room.language,
        handRaised: (room.handRaisedUids || []).includes(p.uid),
        countryCode: cCode || undefined,
        countryFlag: cFlag || undefined,
      });
    }
  });

  const cat = room.category || room.purpose || 'Language Practice';
  const tagsList = [
    'Live Room',
    cat,
    room.language,
    ...(room.interestTags && room.interestTags.length > 0 ? room.interestTags : [room.level]),
  ];

  const displayHostUid = effectiveHostUid || room.hostUserId;
  const displayHostMeta = meta[displayHostUid];

  return {
    id: room.id,
    title: room.title,
    topic: room.topic,
    language: room.language,
    languageFlag: room.languageFlag || '🌐',
    purpose: cat,
    category: cat,
    interestTags: room.interestTags || [],
    level: room.level,
    host: {
      id: displayHostUid,
      name: displayHostMeta?.displayName || room.hostName || 'Room Host',
      avatar: displayHostMeta?.photoURL || room.hostAvatar || '',
      isNative: false,
    },
    hostUserId: room.hostUserId,
    currentHostUid: room.currentHostUid ?? (isHostless ? null : room.hostUserId),
    coHostUids: room.coHostUids || [],
    moderatorUids: room.moderatorUids || [],
    isHostless,
    participantsCount: room.participantsCount ?? (speakers.length + listeners.length),
    maxParticipants: room.maxParticipants || 25,
    speakersCount: speakers.length,
    tags: tagsList,
    visibility: room.visibility || 'public',
    isPrivate: room.visibility === 'private',
    speakers,
    listeners,
    messages: [],
  };
}

/**
 * Update real-time presence record for a user in a room.
 * This is idempotent and can be used for both initial join and periodic heartbeats.
 */
export async function updateRoomPresence(params: {
  roomId: string;
  uid: string;
  role: 'host' | 'speaker' | 'listener';
  isOnline: boolean;
}): Promise<void> {
  const roomRef = doc(db, 'rooms', params.roomId);
  const presenceRef = doc(db, 'rooms', params.roomId, 'presence', params.uid);
  try {
    const roomSnap = await getDoc(roomRef).catch(() => null);
    if (!roomSnap?.exists()) return;
    const roomData = roomSnap.data() as FirestoreVoiceRoom;
    const isTerminalOrClosing =
      roomData.status === 'closing' ||
      roomData.status === 'closed' ||
      roomData.status === 'ended' ||
      roomData.cleanupStatus === 'pending' ||
      roomData.cleanupStatus === 'processing' ||
      roomData.cleanupStatus === 'completed';

    if (isTerminalOrClosing) {
      return;
    }

    await safeFirestoreWrite(() =>
      setDoc(
        presenceRef,
        {
          uid: params.uid,
          roomId: params.roomId,
          role: params.role,
          isOnline: params.isOnline,
          lastHeartbeatAt: serverTimestamp(),
          userAgent: typeof navigator !== 'undefined' ? navigator.userAgent : 'unknown',
        },
        { merge: true }
      )
    );

    // Also update lastActivityAt on the room itself while active/grace and user is a participant
    const isMember =
      roomData.hostUserId === params.uid ||
      roomData.currentHostUid === params.uid ||
      (roomData.coHostUids || []).includes(params.uid) ||
      (roomData.moderatorUids || []).includes(params.uid) ||
      (roomData.speakerUids || []).includes(params.uid) ||
      (roomData.listenerUids || []).includes(params.uid);

    if (
      params.isOnline &&
      isMember &&
      (roomData.status === 'active' || roomData.status === 'empty_grace_period')
    ) {
      const updates: any = {
        lastActivityAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };

      if (roomData.status === 'empty_grace_period') {
        updates.status = 'active';
        updates.emptySince = null;
      }

      await safeFirestoreWrite(() => updateDoc(roomRef, updates));
    }
  } catch (err) {
    console.warn('[Presence]: Failed to update presence:', err);
  }
}

/**
 * Starts a recurring heartbeat for the current user in a room.
 * Returns a cleanup function to stop the heartbeat.
 */
export function startRoomHeartbeat(roomId: string, uid: string, role: 'host' | 'speaker' | 'listener'): () => void {
  const interval = setInterval(() => {
    updateRoomPresence({ roomId, uid, role, isOnline: true });
  }, 120000); // 2 minute quota-safe heartbeat (primary live tracking is via WebSocket)

  // Immediate first heartbeat
  updateRoomPresence({ roomId, uid, role, isOnline: true });

  return () => {
    clearInterval(interval);
    updateRoomPresence({ roomId, uid, role, isOnline: false }).catch(() => {});
  };
}

export interface RoomAuditItem {
  roomId: string;
  title: string;
  hostUserId: string;
  status: string;
  lastActivity: string;
  verifiedParticipantCount: number;
  liveKitCount?: number;
  proposedAction: string;
  cleanupDetails?: {
    messagesDeleted: number;
    assetsDeleted: number;
    presenceDeleted: number;
  };
}

export interface RoomAuditReportResult {
  success: boolean;
  userId: string;
  totalRoomsAudited: number;
  roomsCleaned: number;
  roomsPreserved: number;
  auditReport: RoomAuditItem[];
}

/**
 * Audits and cleans up abandoned rooms owned by the current authenticated user.
 * Reconciles Firestore presence, checks LiveKit state, closes confirmed abandoned
 * empty rooms, deletes temporary room chat & media safely, and preserves valid/scheduled rooms.
 */
export async function auditAndCleanupMyRooms(): Promise<RoomAuditReportResult> {
  const currentUser = auth.currentUser;
  if (!currentUser) throw new Error('Must be authenticated');

  const now = Date.now();
  const PRESENCE_FRESHNESS_MS = 2 * 60 * 1000; // 2 minutes

  const roomsRef = collection(db, 'rooms');
  const q = query(roomsRef, where('hostUserId', '==', currentUser.uid), limit(50));
  const snap = await getDocs(q);

  const auditReport: RoomAuditItem[] = [];
  let roomsCleaned = 0;
  let roomsPreserved = 0;

  for (const docSnap of snap.docs) {
    const data = docSnap.data() as FirestoreVoiceRoom;
    const roomId = docSnap.id;
    const status = data.status || 'active';
    const title = data.title || 'Untitled Room';

    const createdAtMillis = data.createdAt?.toMillis
      ? data.createdAt.toMillis()
      : data.createdAt
      ? new Date(data.createdAt).getTime()
      : now;
    const lastActivityMillis = data.lastActivityAt?.toMillis
      ? data.lastActivityAt.toMillis()
      : data.lastActivityAt
      ? new Date(data.lastActivityAt).getTime()
      : createdAtMillis;

    // 1. Check verified presence subcollection
    const presenceSnap = await getDocs(collection(db, 'rooms', roomId, 'presence')).catch(() => null);
    let verifiedOnlineCount = 0;
    if (presenceSnap && !presenceSnap.empty) {
      presenceSnap.forEach(pDoc => {
        const pData = pDoc.data();
        const hb = pData.lastHeartbeatAt?.toMillis
          ? pData.lastHeartbeatAt.toMillis()
          : pData.lastHeartbeatAt
          ? new Date(pData.lastHeartbeatAt).getTime()
          : 0;
        if (pData.isOnline && now - hb < PRESENCE_FRESHNESS_MS) {
          verifiedOnlineCount++;
        }
      });
    }

    // 2. Query LiveKit participant state if available (authenticated)
    let liveKitCount = 0;
    try {
      const idToken = await currentUser.getIdToken();
      const lkRes = await fetch(`/api/livekit/room-participants/${encodeURIComponent(roomId)}`, {
        headers: { Authorization: `Bearer ${idToken}` },
      });
      if (lkRes.ok) {
        const lkData = await lkRes.json();
        liveKitCount = lkData.count || 0;
      }
    } catch {
      // Non-critical LiveKit fallback
    }

    const isScheduled = data.isScheduled || status === 'scheduled';
    const isTerminal = status === 'closed' || status === 'ended';
    const isClosing = status === 'closing';
    const hasLiveParticipants = verifiedOnlineCount > 0 || liveKitCount > 0;
    const isAbandoned = !hasLiveParticipants && (now - lastActivityMillis > 3 * 60 * 1000 || (data.participantsCount || 0) <= 0);

    let proposedAction = '';
    let shouldClean = false;

    if (isScheduled) {
      proposedAction = 'Preserved (Valid scheduled session)';
      roomsPreserved++;
    } else if (isTerminal) {
      if (data.cleanupStatus !== 'completed') {
        proposedAction = 'Completed pending cleanup for previously closed room';
        shouldClean = true;
        roomsCleaned++;
      } else {
        proposedAction = 'Already closed / terminal';
      }
    } else if (isClosing && !hasLiveParticipants) {
      proposedAction = 'Completed interrupted room closure cleanup';
      shouldClean = true;
      roomsCleaned++;
    } else if (hasLiveParticipants) {
      proposedAction = `Preserved (Active participants: ${verifiedOnlineCount || liveKitCount})`;
      roomsPreserved++;
    } else if (isAbandoned) {
      proposedAction = 'Closed and cleaned up (Verified abandoned & empty)';
      shouldClean = true;
      roomsCleaned++;
    } else {
      proposedAction = 'Preserved (Recent activity grace period)';
      roomsPreserved++;
    }

    let cleanupDetails = undefined;

    // Execute safe cleanup for confirmed abandoned, closing, or incomplete terminal rooms
    if (shouldClean) {
      try {
        // Step A: Mark cleanup state without making forbidden status transitions on terminal rooms
        if (!isTerminal && !isClosing) {
          await updateDoc(docSnap.ref, {
            status: 'closing',
            closedAt: serverTimestamp(),
            cleanupStatus: 'pending',
            updatedAt: serverTimestamp(),
          });
        } else {
          await updateDoc(docSnap.ref, {
            cleanupStatus: 'pending',
            updatedAt: serverTimestamp(),
          });
        }

        // Step B: Collect message docs & verify/clean Cloudinary attachments on server BEFORE deleting Firestore message records
        let messagesDeleted = 0;
        let assetsDeleted = 0;
        const assetPublicIds: string[] = [];

        const messagesSnap = await getDocs(collection(db, 'rooms', roomId, 'messages')).catch(() => null);
        if (messagesSnap && !messagesSnap.empty) {
          messagesSnap.forEach(mDoc => {
            const mData = mDoc.data();
            if (mData.attachment?.publicId && typeof mData.attachment.publicId === 'string') {
              assetPublicIds.push(mData.attachment.publicId);
            }
          });
        }

        // Step C: Trigger Cloudinary asset deletion on server while room messages still exist for server verification
        if (assetPublicIds.length > 0) {
          const token = await currentUser.getIdToken();
          const mediaRes = await fetch('/api/rooms/cleanup-media', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({ roomId, assetPublicIds }),
          });
          if (!mediaRes.ok) {
            const errBody = await mediaRes.json().catch(() => ({}));
            throw new Error(errBody.error || `Media cleanup failed (${mediaRes.status})`);
          }
          const mData = await mediaRes.json();
          assetsDeleted = mData.assetsDeleted || 0;
        }

        // Step D: Delete message records and presence records
        if (messagesSnap && !messagesSnap.empty) {
          const mBatch = writeBatch(db);
          messagesSnap.forEach(mDoc => {
            mBatch.delete(mDoc.ref);
          });
          await mBatch.commit();
          messagesDeleted = messagesSnap.size;
        }

        let presenceDeleted = 0;
        if (presenceSnap && !presenceSnap.empty) {
          const pBatch = writeBatch(db);
          presenceSnap.forEach(pDoc => pBatch.delete(pDoc.ref));
          await pBatch.commit();
          presenceDeleted = presenceSnap.size;
        }

        // Step E: Finalize cleanup metadata (preserving original terminal status when already closed/ended)
        const finalPatch: Record<string, any> = {
          cleanupStatus: 'completed',
          cleanedAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
          lastCleanupError: null,
          cleanupStats: {
            messagesDeleted,
            assetsDeleted,
            presenceDeleted,
          },
        };
        if (!isTerminal) {
          finalPatch.status = 'closed';
        }
        await updateDoc(docSnap.ref, finalPatch);

        cleanupDetails = {
          messagesDeleted,
          assetsDeleted,
          presenceDeleted,
        };
      } catch (cleanErr: any) {
        console.error(`[NixTalk Cleanup Error] Room ${roomId}:`, cleanErr);
        await updateDoc(docSnap.ref, {
          cleanupStatus: 'failed',
          lastCleanupError: cleanErr.message || 'Cleanup failed',
          updatedAt: serverTimestamp(),
        }).catch(() => {});
      }
    }

    const auditItem: RoomAuditItem = {
      roomId,
      title,
      hostUserId: data.hostUserId,
      status: shouldClean ? (isTerminal ? status : 'closed') : status,
      lastActivity: new Date(lastActivityMillis).toISOString(),
      verifiedParticipantCount: verifiedOnlineCount,
      liveKitCount,
      proposedAction,
      ...(cleanupDetails ? { cleanupDetails } : {}),
    };

    console.log(
      `[NixTalk Lifecycle Audit]: Room ${roomId} ("${title}") -> ${proposedAction} | verifiedCount: ${verifiedOnlineCount}`
    );

    auditReport.push(auditItem);
  }

  const result: RoomAuditReportResult = {
    success: true,
    userId: currentUser.uid,
    totalRoomsAudited: snap.size,
    roomsCleaned,
    roomsPreserved,
    auditReport,
  };

  console.log(
    `[NixTalk Lifecycle Summary]: Total: ${snap.size}, Cleaned: ${roomsCleaned}, Preserved: ${roomsPreserved}`
  );

  return result;
}

/**
 * Automatically reconciles and cleans up stale/abandoned voice rooms owned by the current user.
 * Runs non-destructively in the background on app start or authentication.
 */
export async function runAutomaticLifecycleReconciliation(currentUser: UserProfile): Promise<void> {
  if (!currentUser?.uid || currentUser.uid === 'user_current') return;

  try {
    const roomsRef = collection(db, 'rooms');
    const q = query(roomsRef, where('hostUserId', '==', currentUser.uid), limit(50));
    const snap = await getDocs(q);

    if (snap.empty) return;

    const now = Date.now();
    for (const docSnap of snap.docs) {
      const data = docSnap.data() as FirestoreVoiceRoom;
      if (data.status !== 'active' && data.status !== 'empty_grace_period') continue;
      if (data.isScheduled) continue;

      const lastActivityMillis = data.lastActivityAt?.toMillis
        ? data.lastActivityAt.toMillis()
        : data.lastActivityAt
        ? new Date(data.lastActivityAt).getTime()
        : 0;

      // If room is empty and inactive for > 3 minutes, automatically close and clean it
      if ((data.participantsCount || 0) <= 0 && lastActivityMillis > 0 && now - lastActivityMillis > 3 * 60 * 1000) {
        console.log(`[Auto Lifecycle]: Automatically closing abandoned empty room ${docSnap.id}`);
        await updateDoc(docSnap.ref, {
          status: 'closed',
          closedAt: serverTimestamp(),
          cleanupStatus: 'completed',
          cleanedAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        }).catch(() => {});
      }
    }
  } catch (err) {
    console.warn('[Auto Lifecycle Reconciliation Notice]:', err);
  }
}

export interface RoomInvitation {
  id: string;
  senderUid: string;
  senderName: string;
  senderAvatar?: string;
  recipientUid: string;
  roomId: string;
  roomTitle: string;
  roomTopic?: string;
  role: 'speaker' | 'listener' | 'handshake';
  status: 'pending' | 'accepted' | 'declined' | 'expired';
  createdAt: number;
  expiresAt: number;
}

export async function sendRoomInvitation(
  sender: UserProfile,
  recipientUid: string,
  roomId: string,
  roomTitle: string,
  roomTopic?: string,
  role: 'speaker' | 'listener' | 'handshake' = 'speaker'
): Promise<string> {
  const invitesCol = collection(db, 'users', recipientUid, 'roomInvitations');
  
  // Check for duplicate active pending invitation
  const existingQ = query(invitesCol, where('senderUid', '==', sender.uid), where('roomId', '==', roomId), where('status', '==', 'pending'));
  const existingSnap = await getDocs(existingQ).catch(() => null);
  if (existingSnap && !existingSnap.empty) {
    const activeDoc = existingSnap.docs[0];
    const data = activeDoc.data() as RoomInvitation;
    if (data.expiresAt > Date.now()) {
      return activeDoc.id; // Return existing active invitation
    }
  }

  const now = Date.now();
  const expiresAt = now + 120000; // 2 minutes auto-expiration
  const inviteData: Omit<RoomInvitation, 'id'> = {
    senderUid: sender.uid,
    senderName: sender.displayName || sender.name || 'User',
    senderAvatar: sender.photoURL || sender.avatar || '',
    recipientUid,
    roomId,
    roomTitle,
    roomTopic: roomTopic || '',
    role,
    status: 'pending',
    createdAt: now,
    expiresAt,
  };

  const docRef = await addDoc(invitesCol, inviteData);

  // Send push notification trigger to recipient with Firebase auth token
  try {
    const idToken = await auth.currentUser?.getIdToken().catch(() => null);
    if (idToken) {
      fetch('/api/notifications/push', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${idToken}`,
        },
        body: JSON.stringify({
          recipientUid,
          title: `Room Invitation from ${inviteData.senderName}`,
          body: `Invited you to join "${roomTitle}" as ${role}`,
          data: { url: `/#rooms?room=${roomId}`, roomId },
        }),
      }).catch(() => {});
    }
  } catch {}

  return docRef.id;
}

export function subscribeUserRoomInvitations(
  userId: string,
  onUpdate: (invitations: RoomInvitation[]) => void,
  limitCount: number = 30
): Unsubscribe {
  if (!userId || userId === 'user_current' || !auth?.currentUser) {
    onUpdate([]);
    return () => {};
  }
  const safeLimit = Math.max(10, Math.min(100, Math.floor(limitCount)));
  const invitesCol = collection(db, 'users', userId, 'roomInvitations');
  const q = query(invitesCol, where('status', '==', 'pending'), limit(safeLimit));

  return onSnapshot(
    q,
    snapshot => {
      const invites: RoomInvitation[] = [];
      const now = Date.now();
      snapshot.forEach(docSnap => {
        const data = docSnap.data() as Omit<RoomInvitation, 'id'>;
        if (data.expiresAt > now) {
          invites.push({ id: docSnap.id, ...data });
        }
      });
      onUpdate(invites);
    },
    err => {
      console.warn('Error subscribing to room invitations:', err);
      onUpdate([]);
    }
  );
}

export async function fetchMorePendingRoomInvitations(
  userId: string,
  limitCount: number = 30,
  startAfterDoc?: any
): Promise<{ invitations: RoomInvitation[]; lastDoc: any; hasMore: boolean }> {
  if (!userId || userId === 'user_current' || !auth?.currentUser) {
    return { invitations: [], lastDoc: null, hasMore: false };
  }
  const safeLimit = Math.max(10, Math.min(100, Math.floor(limitCount)));
  const invitesCol = collection(db, 'users', userId, 'roomInvitations');
  const q = startAfterDoc
    ? query(invitesCol, where('status', '==', 'pending'), startAfter(startAfterDoc), limit(safeLimit))
    : query(invitesCol, where('status', '==', 'pending'), limit(safeLimit));
  const snapshot = await getDocs(q);
  const now = Date.now();
  const invitations: RoomInvitation[] = [];
  snapshot.forEach(docSnap => {
    const data = docSnap.data() as Omit<RoomInvitation, 'id'>;
    if (data.expiresAt > now) {
      invitations.push({ id: docSnap.id, ...data });
    }
  });
  return {
    invitations,
    lastDoc: snapshot.docs.length > 0 ? snapshot.docs[snapshot.docs.length - 1] : null,
    hasMore: snapshot.size >= safeLimit,
  };
}

export async function respondToRoomInvitation(
  recipientUid: string,
  invitationId: string,
  status: 'accepted' | 'declined' | 'expired'
): Promise<void> {
  const inviteRef = doc(db, 'users', recipientUid, 'roomInvitations', invitationId);
  try {
    await updateDoc(inviteRef, {
      status,
      respondedAt: serverTimestamp(),
    });
  } catch (err) {
    console.warn('Error responding to invitation:', err);
  }
}


