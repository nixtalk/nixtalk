import { describe, it, expect } from 'vitest';

export interface SpeakerRequest {
  uid: string;
  displayName: string;
  avatar?: string;
  countryFlag?: string;
  requestedAt: number | string;
  status: 'pending' | 'accepted' | 'rejected';
}

/**
 * Pure function that replicates RoomsScreen deterministic request sorting.
 */
export function sortPendingSpeakerRequests(requestMap: Record<string, SpeakerRequest>): SpeakerRequest[] {
  return Object.values(requestMap || {})
    .filter(req => req.status === 'pending')
    .sort((a, b) => {
      const timeA = typeof a.requestedAt === 'number' ? a.requestedAt : new Date(a.requestedAt || 0).getTime();
      const timeB = typeof b.requestedAt === 'number' ? b.requestedAt : new Date(b.requestedAt || 0).getTime();
      if (timeA !== timeB) return timeA - timeB; // Earliest request first
      return (a.uid || '').localeCompare(b.uid || ''); // Stable fallback by UID
    });
}

/**
 * Pure function replicating request status update when accepted by host.
 */
export function acceptRequestToSpeak(
  requestMap: Record<string, SpeakerRequest>,
  speakerUids: string[],
  uidToAccept: string
): { updatedMap: Record<string, SpeakerRequest>; updatedSpeakers: string[] } {
  const updatedMap = { ...requestMap };
  let updatedSpeakers = [...speakerUids];

  if (updatedMap[uidToAccept]) {
    updatedMap[uidToAccept] = {
      ...updatedMap[uidToAccept],
      status: 'accepted',
    };
  }

  if (!updatedSpeakers.includes(uidToAccept)) {
    updatedSpeakers.push(uidToAccept);
  }

  return { updatedMap, updatedSpeakers };
}

/**
 * Pure function replicating request status update when rejected by host.
 */
export function rejectRequestToSpeak(
  requestMap: Record<string, SpeakerRequest>,
  uidToReject: string
): Record<string, SpeakerRequest> {
  const updatedMap = { ...requestMap };
  if (updatedMap[uidToReject]) {
    updatedMap[uidToReject] = {
      ...updatedMap[uidToReject],
      status: 'rejected',
    };
  }
  return updatedMap;
}

describe('Voice Room Speaker Requests Logic', () => {
  it('sorts pending requests deterministically by earliest requestedAt timestamp', () => {
    const mockMap: Record<string, SpeakerRequest> = {
      user_c: { uid: 'user_c', displayName: 'Charlie', requestedAt: 1700000300, status: 'pending' },
      user_a: { uid: 'user_a', displayName: 'Alice', requestedAt: 1700000100, status: 'pending' },
      user_b: { uid: 'user_b', displayName: 'Bob', requestedAt: 1700000200, status: 'pending' },
    };

    const sorted = sortPendingSpeakerRequests(mockMap);
    expect(sorted.map(r => r.uid)).toEqual(['user_a', 'user_b', 'user_c']);
  });

  it('uses stable UID tie-breaking when requestedAt timestamps are identical', () => {
    const mockMap: Record<string, SpeakerRequest> = {
      user_z: { uid: 'user_z', displayName: 'Zack', requestedAt: 1700000100, status: 'pending' },
      user_a: { uid: 'user_a', displayName: 'Alice', requestedAt: 1700000100, status: 'pending' },
      user_m: { uid: 'user_m', displayName: 'Mike', requestedAt: 1700000100, status: 'pending' },
    };

    const sorted = sortPendingSpeakerRequests(mockMap);
    expect(sorted.map(r => r.uid)).toEqual(['user_a', 'user_m', 'user_z']);
  });

  it('filters out accepted and rejected requests from pending list', () => {
    const mockMap: Record<string, SpeakerRequest> = {
      user_1: { uid: 'user_1', displayName: 'User 1', requestedAt: 100, status: 'pending' },
      user_2: { uid: 'user_2', displayName: 'User 2', requestedAt: 200, status: 'accepted' },
      user_3: { uid: 'user_3', displayName: 'User 3', requestedAt: 300, status: 'rejected' },
    };

    const pending = sortPendingSpeakerRequests(mockMap);
    expect(pending.length).toBe(1);
    expect(pending[0].uid).toBe('user_1');
  });

  it('correctly promotes participant to speaker and marks request accepted', () => {
    const initialMap: Record<string, SpeakerRequest> = {
      user_1: { uid: 'user_1', displayName: 'User 1', requestedAt: 100, status: 'pending' },
    };
    const initialSpeakers: string[] = ['host_uid'];

    const { updatedMap, updatedSpeakers } = acceptRequestToSpeak(initialMap, initialSpeakers, 'user_1');

    expect(updatedMap.user_1.status).toBe('accepted');
    expect(updatedSpeakers).toEqual(['host_uid', 'user_1']);
    expect(sortPendingSpeakerRequests(updatedMap)).toEqual([]);
  });

  it('correctly marks request rejected', () => {
    const initialMap: Record<string, SpeakerRequest> = {
      user_1: { uid: 'user_1', displayName: 'User 1', requestedAt: 100, status: 'pending' },
    };

    const updatedMap = rejectRequestToSpeak(initialMap, 'user_1');

    expect(updatedMap.user_1.status).toBe('rejected');
    expect(sortPendingSpeakerRequests(updatedMap)).toEqual([]);
  });
});

import {
  getPendingSpeakerRequests,
  PendingSpeakerRequestItem,
} from '../lib/voiceRoomService';

describe('Production getPendingSpeakerRequests Helper', () => {
  it('returns empty array for null/undefined maps', () => {
    expect(getPendingSpeakerRequests(null, [])).toEqual([]);
    expect(getPendingSpeakerRequests(undefined, ['host_1'])).toEqual([]);
  });

  it('sorts pending requests chronologically by requestedAt with UID tiebreaker', () => {
    const requestMap: Record<string, PendingSpeakerRequestItem> = {
      u3: { uid: 'u3', displayName: 'Third', requestedAt: 300, status: 'pending' },
      u2: { uid: 'u2', displayName: 'Second', requestedAt: 100, status: 'pending' },
      u1: { uid: 'u1', displayName: 'First', requestedAt: 100, status: 'pending' },
    };

    const result = getPendingSpeakerRequests(requestMap, ['host_1']);
    expect(result.map(r => r.uid)).toEqual(['u1', 'u2', 'u3']);
  });

  it('filters out accepted, rejected, and users already promoted to speakerUids', () => {
    const requestMap: Record<string, PendingSpeakerRequestItem> = {
      u_pending: { uid: 'u_pending', displayName: 'Pending', requestedAt: 100, status: 'pending' },
      u_speaker: { uid: 'u_speaker', displayName: 'Already Speaker', requestedAt: 150, status: 'pending' },
      u_accepted: { uid: 'u_accepted', displayName: 'Accepted', requestedAt: 200, status: 'accepted' },
      u_rejected: { uid: 'u_rejected', displayName: 'Rejected', requestedAt: 250, status: 'rejected' },
    };

    const result = getPendingSpeakerRequests(requestMap, ['host_1', 'u_speaker']);
    expect(result.map(r => r.uid)).toEqual(['u_pending']);
  });
});

