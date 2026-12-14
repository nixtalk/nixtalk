import { describe, test, expect, vi, beforeEach } from 'vitest';

const mockGetDoc = vi.fn();
const mockUpdateDoc = vi.fn();
const mockSetDoc = vi.fn();
const mockDoc = vi.fn((_db: any, ...segments: string[]) => ({ path: segments.join('/') }));

vi.mock('firebase/firestore', () => ({
  getFirestore: vi.fn(() => ({})),
  getDocFromServer: vi.fn(),
  collection: vi.fn(),
  doc: (...args: any[]) => (mockDoc as any)(...args),
  getDoc: (...args: any[]) => mockGetDoc(...args),
  getDocs: vi.fn(),
  setDoc: (...args: any[]) => mockSetDoc(...args),
  addDoc: vi.fn(),
  updateDoc: (...args: any[]) => mockUpdateDoc(...args),
  deleteDoc: vi.fn(),
  deleteField: vi.fn(),
  writeBatch: vi.fn(),
  query: vi.fn(),
  where: vi.fn(),
  orderBy: vi.fn(),
  limit: vi.fn(),
  onSnapshot: vi.fn(),
  serverTimestamp: () => ({ __serverTimestamp: true }),
  arrayUnion: vi.fn(),
  arrayRemove: vi.fn(),
  Timestamp: { now: () => ({ toMillis: () => Date.now() }) },
}));

vi.mock('../firebase', async importOriginal => {
  const actual = (await importOriginal()) as Record<string, any>;
  return {
    ...actual,
    db: {},
    auth: {
      currentUser: {
        uid: 'user_1',
        email: 'user1@example.com',
        emailVerified: true,
        isAnonymous: false,
        tenantId: null,
        providerData: [],
        getIdToken: async () => 'tok_1',
      },
    },
  };
});

import { joinVoiceRoom, leaveVoiceRoom, updateRoomPresence } from '../voiceRoomService';

describe('Voice Room Leave/Presence Race Safety', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test('leaveVoiceRoom exits cleanly without updateDoc when room is closing or cleanup is pending', async () => {
    mockGetDoc.mockResolvedValueOnce({
      exists: () => true,
      data: () => ({
        status: 'closing',
        cleanupStatus: 'pending',
        hostUserId: 'user_1',
        speakerUids: ['user_1'],
        listenerUids: [],
        participantsMeta: { user_1: { uid: 'user_1', role: 'host' } },
      }),
    });

    await expect(leaveVoiceRoom('room_closing_1', 'user_1')).resolves.toBeUndefined();
    expect(mockUpdateDoc).not.toHaveBeenCalled();
  });

  test('leaveVoiceRoom exits idempotently when user was already removed by beacon-leave', async () => {
    mockGetDoc.mockResolvedValueOnce({
      exists: () => true,
      data: () => ({
        status: 'active',
        hostUserId: 'host_other',
        currentHostUid: 'host_other',
        speakerUids: ['host_other'],
        listenerUids: [],
        handRaisedUids: [],
        participantsMeta: { host_other: { uid: 'host_other', role: 'host' } },
      }),
    });

    await expect(leaveVoiceRoom('room_already_left', 'user_1')).resolves.toBeUndefined();
    expect(mockUpdateDoc).not.toHaveBeenCalled();
  });

  test('leaveVoiceRoom swallows concurrent closing permission-denied race cleanly', async () => {
    // Initial snapshot shows active participant
    mockGetDoc
      .mockResolvedValueOnce({
        exists: () => true,
        data: () => ({
          status: 'active',
          hostUserId: 'user_1',
          currentHostUid: 'user_1',
          speakerUids: ['user_1'],
          listenerUids: [],
          handRaisedUids: [],
          participantsMeta: { user_1: { uid: 'user_1', role: 'host' } },
        }),
      })
      // Post-catch re-read sees room transitioned to closing concurrently
      .mockResolvedValueOnce({
        exists: () => true,
        data: () => ({
          status: 'closing',
          cleanupStatus: 'pending',
          speakerUids: [],
          listenerUids: [],
          participantsMeta: {},
        }),
      });

    const permErr = Object.assign(new Error('Missing or insufficient permissions.'), { code: 'permission-denied' });
    mockUpdateDoc.mockRejectedValueOnce(permErr);

    await expect(leaveVoiceRoom('room_race_1', 'user_1')).resolves.toBeUndefined();
    expect(mockUpdateDoc).toHaveBeenCalledTimes(1);
  });

  test('updateRoomPresence skips writes when room is closing, closed, or cleanup pending', async () => {
    mockGetDoc.mockResolvedValueOnce({
      exists: () => true,
      data: () => ({
        status: 'closing',
        cleanupStatus: 'pending',
        hostUserId: 'user_1',
      }),
    });

    await expect(
      updateRoomPresence({ roomId: 'room_closing_2', uid: 'user_1', role: 'host', isOnline: false })
    ).resolves.toBeUndefined();

    expect(mockSetDoc).not.toHaveBeenCalled();
    expect(mockUpdateDoc).not.toHaveBeenCalled();
  });

  test('joinVoiceRoom converts concurrent close permission-denied race into friendly room-ended error', async () => {
    mockGetDoc
      .mockResolvedValueOnce({
        exists: () => true,
        data: () => ({
          id: 'room_join_race',
          status: 'active',
          hostUserId: 'host_other',
          speakerUids: ['host_other'],
          listenerUids: [],
          participantsMeta: { host_other: { uid: 'host_other', role: 'host' } },
        }),
      })
      .mockResolvedValueOnce({
        exists: () => true,
        data: () => ({
          id: 'room_join_race',
          status: 'closing',
        }),
      });

    const permErr = Object.assign(new Error('Missing or insufficient permissions.'), { code: 'permission-denied' });
    mockUpdateDoc.mockRejectedValueOnce(permErr);

    await expect(
      joinVoiceRoom('room_join_race', {
        uid: 'user_1',
        name: 'User One',
        displayName: 'User One',
        avatar: '',
        nativeLanguage: 'English',
        targetLanguage: 'Spanish',
      } as any)
    ).rejects.toThrow('This voice room has already ended or was closed by the host.');
  });
});
