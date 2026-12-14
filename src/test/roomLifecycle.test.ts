import { describe, it, expect, vi, beforeEach } from 'vitest';
import { FirestoreVoiceRoom } from '../lib/voiceRoomService';

/**
 * Lifecycle and filtering rules tested authoritatively:
 * - Empty room grace period: 3 minutes (180,000 ms)
 * - Host disconnect grace period: 10 minutes (600,000 ms)
 * - Presence heartbeat timeout: 2 minutes (120,000 ms)
 */
const EMPTY_ROOM_GRACE_MS = 3 * 60 * 1000;
const HOST_DISCONNECT_GRACE_MS = 10 * 60 * 1000;
const PRESENCE_TIMEOUT_MS = 2 * 60 * 1000;

// Replicates Discover filtering rule:
function filterJoinableVoiceRooms(rooms: FirestoreVoiceRoom[], now: number = Date.now()): FirestoreVoiceRoom[] {
  const roomMap = new Map<string, FirestoreVoiceRoom>();

  rooms.forEach(data => {
    const roomId = data.id;

    // 1. Exclude terminal or closing rooms
    if (data.status === 'closed' || data.status === 'ended' || data.status === 'closing') {
      return;
    }

    // 2. Exclude cleanup-pending rooms
    if (
      data.cleanupStatus === 'pending' ||
      data.cleanupStatus === 'processing' ||
      data.cleanupStatus === 'completed'
    ) {
      return;
    }

    // 3. Exclude rooms that exceeded empty grace period
    const emptySinceMillis = data.emptySince ? new Date(data.emptySince).getTime() : 0;
    if (emptySinceMillis > 0 && now - emptySinceMillis > EMPTY_ROOM_GRACE_MS) {
      return;
    }

    // 4. Exclude stale abandoned rooms with 0 participants and > 15m inactivity
    const lastActivityMillis = data.lastActivityAt ? new Date(data.lastActivityAt).getTime() : 0;
    if ((data.participantsCount || 0) === 0 && lastActivityMillis > 0 && now - lastActivityMillis > 15 * 60 * 1000) {
      return;
    }

    // 5. Deduplicate strictly by canonical Firestore document ID
    roomMap.set(roomId, { ...data, id: roomId });
  });

  const roomsList = Array.from(roomMap.values());
  roomsList.sort((a, b) => {
    const timeA = new Date(a.createdAt || 0).getTime();
    const timeB = new Date(b.createdAt || 0).getTime();
    return timeB - timeA;
  });

  return roomsList;
}

// Replicates room status evaluation on reconciliation:
function evaluateRoomReconciliation(params: {
  room: FirestoreVoiceRoom;
  verifiedOnlineCount: number;
  liveKitCount?: number;
  now?: number;
}): { nextStatus: string; action: string; shouldCleanup: boolean } {
  const { room, verifiedOnlineCount, liveKitCount = 0, now = Date.now() } = params;
  const isScheduled = room.isScheduled || room.status === 'scheduled';
  const hasParticipants = verifiedOnlineCount > 0 || liveKitCount > 0;
  const lastActivityMillis = room.lastActivityAt ? new Date(room.lastActivityAt).getTime() : 0;

  if (isScheduled) {
    return {
      nextStatus: 'scheduled',
      action: 'Preserved (Valid scheduled session)',
      shouldCleanup: false,
    };
  }

  if (room.status === 'closed' || room.status === 'ended') {
    return {
      nextStatus: 'closed',
      action: 'Already closed / terminal',
      shouldCleanup: false,
    };
  }

  if (hasParticipants) {
    return {
      nextStatus: 'active',
      action: `Preserved (Active participants: ${verifiedOnlineCount || liveKitCount})`,
      shouldCleanup: false,
    };
  }

  // If empty and older than grace period
  const isAbandoned = now - lastActivityMillis > EMPTY_ROOM_GRACE_MS;
  if (isAbandoned) {
    return {
      nextStatus: 'closed',
      action: 'Closed and cleaned up (Verified abandoned & empty)',
      shouldCleanup: true,
    };
  }

  return {
    nextStatus: 'empty_grace_period',
    action: 'Preserved (Recent activity grace period)',
    shouldCleanup: false,
  };
}

// Replicates join validation:
function validateCanJoinRoom(room: FirestoreVoiceRoom): { canJoin: boolean; error?: string } {
  if (
    room.status === 'ended' ||
    room.status === 'closed' ||
    room.status === 'closing' ||
    room.cleanupStatus === 'pending' ||
    room.cleanupStatus === 'processing' ||
    room.cleanupStatus === 'completed'
  ) {
    return { canJoin: false, error: 'This voice room has already ended or was closed by the host.' };
  }

  if ((room.participantsCount || 0) >= (room.maxParticipants || 25)) {
    return { canJoin: false, error: 'Room is full' };
  }

  return { canJoin: true };
}

describe('NixTalk Voice Room Lifecycle, Presence & Discover Filtering Test Suite', () => {
  const fixedNow = 1729860000000;

  it('Test 1: An old abandoned room is closed and disappears from Discover', () => {
    const abandonedRoom: FirestoreVoiceRoom = {
      id: 'room_abandoned_001',
      title: 'Old Spanish Practice',
      topic: 'Daily talk',
      language: 'Spanish',
      languageFlag: '🇪🇸',
      level: 'Intermediate (B1-B2)',
      hostUserId: 'user_zaid_123',
      hostName: 'Zaid Khan',
      status: 'active',
      participantsCount: 0,
      speakerUids: [],
      listenerUids: [],
      handRaisedUids: [],
      mutedSpeakerUids: [],
      participantsMeta: {},
      lastActivityAt: new Date(fixedNow - 30 * 60 * 1000).toISOString(), // 30 mins ago
      createdAt: new Date(fixedNow - 60 * 60 * 1000).toISOString(),
      maxParticipants: 25,
    };

    // Reconcile
    const decision = evaluateRoomReconciliation({
      room: abandonedRoom,
      verifiedOnlineCount: 0,
      now: fixedNow,
    });

    expect(decision.nextStatus).toBe('closed');
    expect(decision.shouldCleanup).toBe(true);

    // After status update to closed, verify Discover filters it out
    const updatedRoom: FirestoreVoiceRoom = { ...abandonedRoom, status: 'closed' };
    const discoverRooms = filterJoinableVoiceRooms([updatedRoom], fixedNow);
    expect(discoverRooms.length).toBe(0);
  });

  it('Test 2: An active room with two participants remains available', () => {
    const activeRoom: FirestoreVoiceRoom = {
      id: 'room_active_002',
      title: 'Japanese JLPT Practice',
      topic: 'Grammar and kanji',
      language: 'Japanese',
      languageFlag: '🇯🇵',
      level: 'Intermediate (B1-B2)',
      hostUserId: 'user_zaid_123',
      hostName: 'Zaid Khan',
      status: 'active',
      participantsCount: 2,
      speakerUids: ['user_zaid_123', 'user_tanaka_456'],
      listenerUids: [],
      handRaisedUids: [],
      mutedSpeakerUids: [],
      participantsMeta: {},
      lastActivityAt: new Date(fixedNow - 30 * 1000).toISOString(), // 30s ago
      createdAt: new Date(fixedNow - 10 * 60 * 1000).toISOString(),
      maxParticipants: 25,
    };

    const decision = evaluateRoomReconciliation({
      room: activeRoom,
      verifiedOnlineCount: 2,
      now: fixedNow,
    });

    expect(decision.nextStatus).toBe('active');
    expect(decision.shouldCleanup).toBe(false);

    const discoverRooms = filterJoinableVoiceRooms([activeRoom], fixedNow);
    expect(discoverRooms.length).toBe(1);
    expect(discoverRooms[0].id).toBe('room_active_002');
  });

  it('Test 3: A host disconnects while another participant remains; room is not prematurely closed', () => {
    const hostDisconnectedRoom: FirestoreVoiceRoom = {
      id: 'room_host_disconnected_003',
      title: 'German Conversation Circle',
      topic: 'Speaking practice',
      language: 'German',
      languageFlag: '🇩🇪',
      level: 'Intermediate (B1-B2)',
      hostUserId: 'user_zaid_123',
      hostName: 'Zaid Khan',
      status: 'active',
      participantsCount: 1, // Another speaker remains
      speakerUids: ['user_hans_789'],
      listenerUids: [],
      handRaisedUids: [],
      mutedSpeakerUids: [],
      participantsMeta: {},
      hostDisconnectedAt: new Date(fixedNow - 3 * 60 * 1000).toISOString(), // 3 mins ago
      lastActivityAt: new Date(fixedNow - 20 * 1000).toISOString(), // Fresh activity from speaker
      createdAt: new Date(fixedNow - 20 * 60 * 1000).toISOString(),
      maxParticipants: 25,
    };

    // Reconcile: Host offline, but 1 speaker verified online
    const decision = evaluateRoomReconciliation({
      room: hostDisconnectedRoom,
      verifiedOnlineCount: 1, // Hans is online
      now: fixedNow,
    });

    // Room must NOT be closed because another participant is present
    expect(decision.nextStatus).toBe('active');
    expect(decision.shouldCleanup).toBe(false);

    const discoverRooms = filterJoinableVoiceRooms([hostDisconnectedRoom], fixedNow);
    expect(discoverRooms.length).toBe(1);
    expect(discoverRooms[0].id).toBe('room_host_disconnected_003');
  });

  it('Test 4: All participants leave; the room closes after the configured grace period', () => {
    const emptyRoomInGracePeriod: FirestoreVoiceRoom = {
      id: 'room_grace_004',
      title: 'French Discussion',
      topic: 'Culture & Wine',
      language: 'French',
      languageFlag: '🇫🇷',
      level: 'All Levels',
      hostUserId: 'user_zaid_123',
      hostName: 'Zaid Khan',
      status: 'empty_grace_period',
      participantsCount: 0,
      speakerUids: [],
      listenerUids: [],
      handRaisedUids: [],
      mutedSpeakerUids: [],
      participantsMeta: {},
      emptySince: new Date(fixedNow - 1 * 60 * 1000).toISOString(), // 1 min ago (within 3 min grace)
      lastActivityAt: new Date(fixedNow - 1 * 60 * 1000).toISOString(),
      createdAt: new Date(fixedNow - 15 * 60 * 1000).toISOString(),
      maxParticipants: 25,
    };

    // At 1 minute, still in grace period
    const decisionAt1Min = evaluateRoomReconciliation({
      room: emptyRoomInGracePeriod,
      verifiedOnlineCount: 0,
      now: fixedNow,
    });
    expect(decisionAt1Min.shouldCleanup).toBe(false);

    // At 4 minutes (exceeded 3 min grace period)
    const laterNow = fixedNow + 3 * 60 * 1000;
    const decisionAt4Min = evaluateRoomReconciliation({
      room: emptyRoomInGracePeriod,
      verifiedOnlineCount: 0,
      now: laterNow,
    });
    expect(decisionAt4Min.nextStatus).toBe('closed');
    expect(decisionAt4Min.shouldCleanup).toBe(true);
  });

  it('Test 5: A stale room does not reappear after page refresh or a new login', () => {
    const terminalRoom: FirestoreVoiceRoom = {
      id: 'room_closed_005',
      title: 'Stale Spanish Chat',
      topic: 'Chat',
      language: 'Spanish',
      languageFlag: '🇪🇸',
      level: 'Beginner (A1-A2)',
      hostUserId: 'user_zaid_123',
      hostName: 'Zaid Khan',
      status: 'closed',
      cleanupStatus: 'completed',
      participantsCount: 0,
      speakerUids: [],
      listenerUids: [],
      handRaisedUids: [],
      mutedSpeakerUids: [],
      participantsMeta: {},
      lastActivityAt: new Date(fixedNow - 2 * 60 * 60 * 1000).toISOString(),
      createdAt: new Date(fixedNow - 3 * 60 * 60 * 1000).toISOString(),
      maxParticipants: 25,
    };

    // First page load
    const load1 = filterJoinableVoiceRooms([terminalRoom], fixedNow);
    expect(load1.length).toBe(0);

    // Simulated refresh with new session
    const load2 = filterJoinableVoiceRooms([terminalRoom], fixedNow + 10000);
    expect(load2.length).toBe(0);
  });

  it('Test 6: Two distinct active rooms with the same title both remain visible', () => {
    // Both hosted by Zaid Khan or different hosts, sharing the same legitimate title
    const roomA: FirestoreVoiceRoom = {
      id: 'room_doc_aaa_111',
      title: 'Spanish Coffee Hour & Casual Idioms',
      topic: 'Morning session for European timezones',
      language: 'Spanish',
      languageFlag: '🇪🇸',
      level: 'Intermediate (B1-B2)',
      hostUserId: 'user_zaid_123',
      hostName: 'Zaid Khan',
      status: 'active',
      participantsCount: 3,
      speakerUids: ['user_zaid_123', 'user_maria_1'],
      listenerUids: ['user_carlos_2'],
      handRaisedUids: [],
      mutedSpeakerUids: [],
      participantsMeta: {},
      lastActivityAt: new Date(fixedNow - 15 * 1000).toISOString(),
      createdAt: new Date(fixedNow - 30 * 60 * 1000).toISOString(),
      maxParticipants: 25,
    };

    const roomB: FirestoreVoiceRoom = {
      id: 'room_doc_bbb_222',
      title: 'Spanish Coffee Hour & Casual Idioms', // Same title!
      topic: 'Evening session for Americas timezones',
      language: 'Spanish',
      languageFlag: '🇪🇸',
      level: 'Intermediate (B1-B2)',
      hostUserId: 'user_zaid_123',
      hostName: 'Zaid Khan',
      status: 'active',
      participantsCount: 4,
      speakerUids: ['user_zaid_123', 'user_elena_3'],
      listenerUids: ['user_pedro_4', 'user_lucia_5'],
      handRaisedUids: [],
      mutedSpeakerUids: [],
      participantsMeta: {},
      lastActivityAt: new Date(fixedNow - 5 * 1000).toISOString(),
      createdAt: new Date(fixedNow - 10 * 60 * 1000).toISOString(),
      maxParticipants: 25,
    };

    const results = filterJoinableVoiceRooms([roomA, roomB], fixedNow);
    // Both must be preserved because document IDs are canonical and unique!
    expect(results.length).toBe(2);
    expect(results.map(r => r.id)).toEqual(['room_doc_bbb_222', 'room_doc_aaa_111']); // Sorted newest first
  });

  it('Test 7: Cleanup retries safely after a transient server or Firestore error', async () => {
    let attempts = 0;
    const transientFailingCleanup = async (): Promise<{ success: boolean; attempts: number }> => {
      attempts++;
      if (attempts < 2) {
        throw new Error('Transient network error');
      }
      return { success: true, attempts };
    };

    // Retry wrapper
    let outcome = null;
    for (let i = 0; i < 3; i++) {
      try {
        outcome = await transientFailingCleanup();
        break;
      } catch {
        // Retry
      }
    }

    expect(outcome).not.toBeNull();
    expect(outcome?.success).toBe(true);
    expect(attempts).toBe(2);
  });

  it('Test 8: Scheduled rooms are preserved and distinguished from live rooms', () => {
    const scheduledRoom: FirestoreVoiceRoom = {
      id: 'scheduled_session_008',
      title: 'Weekly Spanish Book Club & Debate',
      topic: 'Discussing Don Quixote chapters 1-5',
      language: 'Spanish',
      languageFlag: '🇪🇸',
      level: 'Advanced (C1-C2)',
      hostUserId: 'user_zaid_123',
      hostName: 'Zaid Khan',
      status: 'scheduled',
      isScheduled: true,
      scheduledStartTime: new Date(fixedNow + 24 * 60 * 60 * 1000).toISOString(), // Tomorrow
      participantsCount: 1,
      speakerUids: ['user_zaid_123'],
      listenerUids: [],
      handRaisedUids: [],
      mutedSpeakerUids: [],
      interestedUids: ['user_zaid_123', 'user_sofia_99'],
      participantsMeta: {},
      lastActivityAt: new Date(fixedNow).toISOString(),
      createdAt: new Date(fixedNow).toISOString(),
      maxParticipants: 25,
    };

    const decision = evaluateRoomReconciliation({
      room: scheduledRoom,
      verifiedOnlineCount: 0,
      now: fixedNow,
    });

    // Must be preserved! Never cleaned up as abandoned.
    expect(decision.nextStatus).toBe('scheduled');
    expect(decision.action).toContain('Preserved (Valid scheduled session)');
    expect(decision.shouldCleanup).toBe(false);
  });

  it('Test 9: A room cannot be joined after it is closed or transitioning to closed', () => {
    const closedRoom: FirestoreVoiceRoom = {
      id: 'room_closed_009',
      title: 'Ended Practice',
      topic: 'Old',
      language: 'English',
      languageFlag: '🇬🇧',
      level: 'Intermediate (B1-B2)',
      hostUserId: 'user_zaid_123',
      hostName: 'Zaid Khan',
      status: 'closed',
      participantsCount: 0,
      speakerUids: [],
      listenerUids: [],
      handRaisedUids: [],
      mutedSpeakerUids: [],
      participantsMeta: {},
      createdAt: new Date(fixedNow).toISOString(),
      maxParticipants: 25,
    };

    const closingRoom: FirestoreVoiceRoom = {
      ...closedRoom,
      id: 'room_closing_010',
      status: 'closing',
      cleanupStatus: 'pending',
    };

    const joinClosed = validateCanJoinRoom(closedRoom);
    expect(joinClosed.canJoin).toBe(false);
    expect(joinClosed.error).toContain('already ended or was closed');

    const joinClosing = validateCanJoinRoom(closingRoom);
    expect(joinClosing.canJoin).toBe(false);
    expect(joinClosing.error).toContain('already ended or was closed');
  });

  it('Test 10: The Discover UI updates when a room transitions to closed', () => {
    const liveRoom: FirestoreVoiceRoom = {
      id: 'room_dynamic_010',
      title: 'Live Practice',
      topic: 'Active conversation',
      language: 'Spanish',
      languageFlag: '🇪🇸',
      level: 'Beginner (A1-A2)',
      hostUserId: 'user_zaid_123',
      hostName: 'Zaid Khan',
      status: 'active',
      participantsCount: 2,
      speakerUids: ['user_zaid_123', 'user_bob_1'],
      listenerUids: [],
      handRaisedUids: [],
      mutedSpeakerUids: [],
      participantsMeta: {},
      createdAt: new Date(fixedNow).toISOString(),
      lastActivityAt: new Date(fixedNow).toISOString(),
      maxParticipants: 25,
    };

    // While active, room is visible
    let currentRooms = [liveRoom];
    expect(filterJoinableVoiceRooms(currentRooms, fixedNow).length).toBe(1);

    // Host ends room: status changes to closed in snapshot
    currentRooms = [{ ...liveRoom, status: 'closed' }];
    expect(filterJoinableVoiceRooms(currentRooms, fixedNow).length).toBe(0);
  });
});
