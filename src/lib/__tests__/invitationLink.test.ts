import { describe, it, expect } from 'vitest';
import { isRestrictedPreviewUrl, buildRoomShareUrl } from '../appConfig';

describe('Voice Room Invitation Link & Access Control', () => {
  describe('isRestrictedPreviewUrl', () => {
    it('detects AI Studio dev preview URLs as restricted', () => {
      expect(isRestrictedPreviewUrl('https://ais-dev-nlu5hjmjl4nzvqn3iop722-313043924079.asia-east1.run.app')).toBe(true);
    });

    it('detects AI Studio shared preview URLs as restricted', () => {
      expect(isRestrictedPreviewUrl('https://ais-pre-nlu5hjmjl4nzvqn3iop722-313043924079.asia-east1.run.app')).toBe(true);
    });

    it('detects localhost and 127.0.0.1 as restricted', () => {
      expect(isRestrictedPreviewUrl('http://localhost:3000')).toBe(true);
      expect(isRestrictedPreviewUrl('http://127.0.0.1:3000')).toBe(true);
    });

    it('recognizes published or custom production domains as non-restricted', () => {
      expect(isRestrictedPreviewUrl('https://nixtalk.com')).toBe(false);
      expect(isRestrictedPreviewUrl('https://app.nixtalk.org')).toBe(false);
      expect(isRestrictedPreviewUrl('https://nixtalk-prod.web.app')).toBe(false);
    });

    it('handles undefined or empty string safely', () => {
      expect(isRestrictedPreviewUrl(undefined)).toBe(false);
      expect(isRestrictedPreviewUrl('')).toBe(false);
    });
  });

  describe('buildRoomShareUrl', () => {
    it('generates a stable deep link with proper room ID encoding', () => {
      const url = buildRoomShareUrl('room_123_abc');
      expect(url).toContain('room=room_123_abc');
      expect(url).toContain('#rooms');
    });

    it('escapes special characters in room ID', () => {
      const url = buildRoomShareUrl('room_test&special=true');
      expect(url).toContain('room=room_test%26special%3Dtrue');
    });
  });

  describe('Room ID Deep Link Extraction', () => {
    function extractRoomId(href: string): string | null {
      const url = new URL(href);
      let roomParam = url.searchParams.get('room') || url.searchParams.get('roomId');

      if (!roomParam && url.hash.includes('?')) {
        const hashQuery = url.hash.split('?')[1];
        const hashParams = new URLSearchParams(hashQuery);
        roomParam = hashParams.get('room') || hashParams.get('roomId');
      }

      if (!roomParam && url.hash.startsWith('#rooms/')) {
        roomParam = url.hash.replace('#rooms/', '').split('?')[0];
      }

      if (!roomParam && url.pathname.includes('/rooms/')) {
        const parts = url.pathname.split('/rooms/');
        if (parts[1]) {
          roomParam = parts[1].split('/')[0].split('?')[0];
        }
      }

      return roomParam && roomParam.length > 3 ? roomParam : null;
    }

    it('extracts room ID from query parameter ?room=ID', () => {
      expect(extractRoomId('https://nixtalk.com/?room=room_spanish_123#rooms')).toBe('room_spanish_123');
    });

    it('extracts room ID from query parameter ?roomId=ID', () => {
      expect(extractRoomId('https://nixtalk.com/?roomId=room_japanese_456')).toBe('room_japanese_456');
    });

    it('extracts room ID from hash query #rooms?room=ID', () => {
      expect(extractRoomId('https://nixtalk.com/#rooms?room=room_french_789')).toBe('room_french_789');
    });

    it('extracts room ID from hash path #rooms/ID', () => {
      expect(extractRoomId('https://nixtalk.com/#rooms/room_german_101')).toBe('room_german_101');
    });

    it('extracts room ID from direct pathname /rooms/ID', () => {
      expect(extractRoomId('https://nixtalk.com/rooms/room_english_202')).toBe('room_english_202');
    });

    it('rejects too short or absent parameters', () => {
      expect(extractRoomId('https://nixtalk.com/#rooms')).toBeNull();
      expect(extractRoomId('https://nixtalk.com/?room=12')).toBeNull();
    });
  });

  describe('Authoritative Role & Privilege Escalation Prevention', () => {
    function resolveUserRole(
      roomData: { hostUserId: string; speakerUids: string[] },
      joiningUserId: string,
      requestedSpeaker: boolean
    ): 'host' | 'speaker' | 'listener' {
      const isHost = roomData.hostUserId === joiningUserId;
      const isApprovedSpeaker = (roomData.speakerUids || []).includes(joiningUserId);
      return isHost ? 'host' : isApprovedSpeaker ? 'speaker' : 'listener';
    }

    it('assigns host role only if user matches room hostUserId', () => {
      const room = { hostUserId: 'host_alice', speakerUids: ['host_alice'] };
      expect(resolveUserRole(room, 'host_alice', false)).toBe('host');
      expect(resolveUserRole(room, 'host_alice', true)).toBe('host');
    });

    it('forces invitee joining via URL link to be listener even if requestedSpeaker is true', () => {
      const room = { hostUserId: 'host_alice', speakerUids: ['host_alice'] };
      // Bob opens shared link as an invitee
      expect(resolveUserRole(room, 'guest_bob', true)).toBe('listener');
      expect(resolveUserRole(room, 'guest_bob', false)).toBe('listener');
    });

    it('grants speaker role only if already approved in speakerUids', () => {
      const room = { hostUserId: 'host_alice', speakerUids: ['host_alice', 'guest_bob'] };
      expect(resolveUserRole(room, 'guest_bob', false)).toBe('speaker');
    });
  });
});
