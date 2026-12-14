import { describe, it, expect } from 'vitest';
import {
  evaluateUserOnline,
  parsePresenceTimestampMs,
  PRESENCE_FRESHNESS_MS,
} from '../../hooks/useUserPresence';
import { deriveEffectiveMessageStatus } from '../messagingService';
import { detectAttachmentType } from '../storageService';

describe('Live User Presence Evaluator', () => {
  const now = 1_700_000_000_000;

  it('parses numeric, Date, ISO string, and Firestore Timestamp-like values', () => {
    expect(parsePresenceTimestampMs(now)).toBe(now);
    expect(parsePresenceTimestampMs(new Date(now))).toBe(now);
    expect(parsePresenceTimestampMs(new Date(now).toISOString())).toBe(now);
    expect(parsePresenceTimestampMs({ toMillis: () => now })).toBe(now);
    expect(parsePresenceTimestampMs({ seconds: Math.floor(now / 1000) })).toBe(Math.floor(now / 1000) * 1000);
    expect(parsePresenceTimestampMs(null)).toBeNull();
  });

  it('returns true only when isOnline is true, visible, and heartbeat is fresh', () => {
    expect(
      evaluateUserOnline(
        { isOnline: true, showOnlineStatus: true, lastActiveAt: now - 10_000 },
        now
      )
    ).toBe(true);
  });

  it('decays stale presence to offline when heartbeat exceeds freshness window', () => {
    expect(
      evaluateUserOnline(
        {
          isOnline: true,
          showOnlineStatus: true,
          lastActiveAt: now - PRESENCE_FRESHNESS_MS - 1_000,
        },
        now
      )
    ).toBe(false);
  });

  it('respects explicit offline state and hidden online status privacy setting', () => {
    expect(
      evaluateUserOnline({ isOnline: false, showOnlineStatus: true, lastActiveAt: now }, now)
    ).toBe(false);
    expect(
      evaluateUserOnline({ isOnline: true, showOnlineStatus: false, lastActiveAt: now }, now)
    ).toBe(false);
    expect(evaluateUserOnline(null, now)).toBe(false);
  });
});

describe('4-Condition Message Delivery & Seen Status', () => {
  const participants = ['sender_1', 'recipient_2'];

  it('returns sending / failed immediately for Condition 1', () => {
    expect(
      deriveEffectiveMessageStatus(
        { senderId: 'sender_1', status: 'sending', deliveredTo: [], readBy: ['sender_1'] },
        participants
      )
    ).toBe('sending');

    expect(
      deriveEffectiveMessageStatus(
        { senderId: 'sender_1', status: 'failed', deliveredTo: [], readBy: ['sender_1'] },
        participants
      )
    ).toBe('failed');
  });

  it('returns sent for Condition 2 when recipient is offline / not yet delivered', () => {
    expect(
      deriveEffectiveMessageStatus(
        { senderId: 'sender_1', status: 'sent', deliveredTo: [], readBy: ['sender_1'] },
        participants
      )
    ).toBe('sent');
  });

  it('returns delivered for Condition 3 when recipient device received it online but has not seen it', () => {
    expect(
      deriveEffectiveMessageStatus(
        {
          senderId: 'sender_1',
          status: 'sent',
          deliveredTo: ['recipient_2'],
          readBy: ['sender_1'],
        },
        participants
      )
    ).toBe('delivered');
  });

  it('returns read for Condition 4 when recipient visibly opened & read it', () => {
    expect(
      deriveEffectiveMessageStatus(
        {
          senderId: 'sender_1',
          status: 'delivered',
          deliveredTo: ['recipient_2'],
          readBy: ['sender_1', 'recipient_2'],
        },
        participants
      )
    ).toBe('read');
  });
});

describe('Attachment Media & Document Detection', () => {
  it('classifies voice notes and mobile audio files accurately', () => {
    const webmVoice = new File(['abc'], 'voice_note_123.webm', { type: 'audio/webm' });
    expect(detectAttachmentType(webmVoice)).toMatchObject({ type: 'audio', isSupported: true });

    const m4aAudio = new File(['abc'], 'recording.m4a', { type: '' });
    expect(detectAttachmentType(m4aAudio)).toMatchObject({ type: 'audio', mimeType: 'audio/mp4', isSupported: true });
  });

  it('classifies gallery images including HEIC even when MIME is generic', () => {
    const jpg = new File(['abc'], 'photo.jpg', { type: 'image/jpeg' });
    expect(detectAttachmentType(jpg)).toMatchObject({ type: 'image', mimeType: 'image/jpeg', isSupported: true });

    const heic = new File(['abc'], 'IMG_001.HEIC', { type: '' });
    expect(detectAttachmentType(heic)).toMatchObject({ type: 'image', mimeType: 'image/heic', isSupported: true });
  });

  it('classifies videos including MP4, MOV, MKV', () => {
    const mov = new File(['abc'], 'clip.mov', { type: '' });
    expect(detectAttachmentType(mov)).toMatchObject({ type: 'video', mimeType: 'video/quicktime', isSupported: true });

    const mp4 = new File(['abc'], 'clip.mp4', { type: 'video/mp4' });
    expect(detectAttachmentType(mp4)).toMatchObject({ type: 'video', isSupported: true });
  });

  it('classifies PDFs and Office documents cleanly', () => {
    const pdf = new File(['abc'], 'lesson.pdf', { type: 'application/pdf' });
    expect(detectAttachmentType(pdf)).toMatchObject({ type: 'document', mimeType: 'application/pdf', isSupported: true });

    const docx = new File(['abc'], 'notes.docx', { type: '' });
    expect(detectAttachmentType(docx)).toMatchObject({ type: 'document', isSupported: true });
  });
});
