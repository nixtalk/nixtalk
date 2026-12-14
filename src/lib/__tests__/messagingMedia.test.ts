import { describe, it, expect } from 'vitest';

/**
 * Unit & Integration Test Suite for NixTalk Media Attachments, Message Deletion, and Messaging Privacy
 */

// 1. Attachment File Validation Logic
export function validateChatAttachmentFile(file: { type: string; size: number; name: string }): {
  valid: boolean;
  type?: 'image' | 'video';
  formattedSize?: string;
  error?: string;
} {
  if (!file) return { valid: false, error: 'No file provided.' };

  const allowedImages = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
  const allowedVideos = ['video/mp4', 'video/webm'];
  const mime = file.type.toLowerCase();

  const isImage = allowedImages.includes(mime);
  const isVideo = allowedVideos.includes(mime);

  if (!isImage && !isVideo) {
    return { valid: false, error: 'Unsupported format. Allowed: JPG, PNG, WebP, MP4, WebM.' };
  }

  const MAX_SIZE = 10 * 1024 * 1024; // 10MB
  if (file.size > MAX_SIZE) {
    return { valid: false, error: 'Attachment file size exceeds 10 MB limit.' };
  }

  const formattedSize =
    file.size >= 1024 * 1024
      ? `${(file.size / (1024 * 1024)).toFixed(1)} MB`
      : `${Math.round(file.size / 1024)} KB`;

  return {
    valid: true,
    type: isVideo ? 'video' : 'image',
    formattedSize,
  };
}

// 2. Summary Formatting for Conversation List
export function formatConversationLastMessage(content: string, attachment?: { type: 'image' | 'video' | 'audio' | 'document' } | null): string {
  const clean = content.trim();
  if (clean) return clean;
  if (!attachment) return 'Message';
  if (attachment.type === 'video') return '🎥 Video';
  if (attachment.type === 'image') return '📷 Photo';
  if (attachment.type === 'audio') return '🎙️ Voice note';
  return '📎 Attachment';
}

// 3. Message Visibility Filter for "Delete for Me"
export interface MessageRecord {
  id: string;
  senderId: string;
  content: string;
  attachment?: any;
  deletedFor?: string[];
  isDeleted?: boolean;
}

export function filterMessagesForUser(messages: MessageRecord[], userId: string): MessageRecord[] {
  return messages.filter(m => !m.deletedFor || !m.deletedFor.includes(userId));
}

// 4. "Delete for Everyone" Transformation
export function deleteMessageForEveryone(msg: MessageRecord, requestingUserId: string): MessageRecord {
  if (msg.senderId !== requestingUserId) {
    throw new Error('You can only delete your own messages for everyone.');
  }
  return {
    ...msg,
    content: '[Message deleted]',
    attachment: null,
    isDeleted: true,
  };
}

describe('Chat Media Attachments & File Validation', () => {
  it('Validates allowed image types (JPG, PNG, WebP)', () => {
    const jpg = validateChatAttachmentFile({ type: 'image/jpeg', size: 2 * 1024 * 1024, name: 'photo.jpg' });
    expect(jpg.valid).toBe(true);
    expect(jpg.type).toBe('image');
    expect(jpg.formattedSize).toBe('2.0 MB');

    const png = validateChatAttachmentFile({ type: 'image/png', size: 500 * 1024, name: 'chart.png' });
    expect(png.valid).toBe(true);
    expect(png.type).toBe('image');
    expect(png.formattedSize).toBe('500 KB');

    const webp = validateChatAttachmentFile({ type: 'image/webp', size: 1.5 * 1024 * 1024, name: 'sticker.webp' });
    expect(webp.valid).toBe(true);
    expect(webp.type).toBe('image');
    expect(webp.formattedSize).toBe('1.5 MB');
  });

  it('Validates allowed video types (MP4, WebM)', () => {
    const mp4 = validateChatAttachmentFile({ type: 'video/mp4', size: 8 * 1024 * 1024, name: 'clip.mp4' });
    expect(mp4.valid).toBe(true);
    expect(mp4.type).toBe('video');
    expect(mp4.formattedSize).toBe('8.0 MB');

    const webm = validateChatAttachmentFile({ type: 'video/webm', size: 4 * 1024 * 1024, name: 'screen.webm' });
    expect(webm.valid).toBe(true);
    expect(webm.type).toBe('video');
    expect(webm.formattedSize).toBe('4.0 MB');
  });

  it('Rejects unsupported file formats (e.g. PDF, EXE, GIF)', () => {
    const pdf = validateChatAttachmentFile({ type: 'application/pdf', size: 1 * 1024 * 1024, name: 'doc.pdf' });
    expect(pdf.valid).toBe(false);
    expect(pdf.error).toContain('Unsupported format');

    const exe = validateChatAttachmentFile({ type: 'application/octet-stream', size: 2 * 1024 * 1024, name: 'app.exe' });
    expect(exe.valid).toBe(false);
    expect(exe.error).toContain('Unsupported format');
  });

  it('Rejects files exceeding the 10 MB limit', () => {
    const oversized = validateChatAttachmentFile({ type: 'image/png', size: 11 * 1024 * 1024, name: 'large.png' });
    expect(oversized.valid).toBe(false);
    expect(oversized.error).toContain('exceeds 10 MB limit');
  });
});

describe('Conversation Last Message Summary Formatting', () => {
  it('Returns text content if present', () => {
    expect(formatConversationLastMessage('¡Hola! ¿Cómo estás?', { type: 'image' })).toBe('¡Hola! ¿Cómo estás?');
  });

  it('Returns 📷 Photo for image attachment without text', () => {
    expect(formatConversationLastMessage('', { type: 'image' })).toBe('📷 Photo');
  });

  it('Returns 🎥 Video for video attachment without text', () => {
    expect(formatConversationLastMessage('', { type: 'video' })).toBe('🎥 Video');
  });

  it('Returns 🎙️ Voice note for audio attachment without text', () => {
    expect(formatConversationLastMessage('', { type: 'audio' })).toBe('🎙️ Voice note');
  });
});

describe('Delete for Me & Delete for Everyone Scenarios', () => {
  const initialMessages: MessageRecord[] = [
    { id: 'm1', senderId: 'user_alice', content: 'Message 1' },
    { id: 'm2', senderId: 'user_bob', content: 'Message 2' },
    { id: 'm3', senderId: 'user_alice', content: 'Message 3', attachment: { type: 'image', url: 'http://example.com/3.jpg' } },
  ];

  it('Delete for Me removes message from requesting user view only', () => {
    // Alice deletes m1 for herself
    const updatedMessages = initialMessages.map(m =>
      m.id === 'm1' ? { ...m, deletedFor: ['user_alice'] } : m
    );

    const aliceView = filterMessagesForUser(updatedMessages, 'user_alice');
    expect(aliceView.map(m => m.id)).toEqual(['m2', 'm3']);

    // Bob still sees all 3 messages
    const bobView = filterMessagesForUser(updatedMessages, 'user_bob');
    expect(bobView.map(m => m.id)).toEqual(['m1', 'm2', 'm3']);
  });

  it('Delete for Everyone replaces content with [Message deleted] and clears media attachment', () => {
    const msg = initialMessages[2]; // m3 sent by Alice
    const deleted = deleteMessageForEveryone(msg, 'user_alice');

    expect(deleted.content).toBe('[Message deleted]');
    expect(deleted.attachment).toBeNull();
    expect(deleted.isDeleted).toBe(true);
  });

  it('Delete for Everyone throws when non-owner attempts deletion', () => {
    const msg = initialMessages[2]; // m3 sent by Alice
    expect(() => deleteMessageForEveryone(msg, 'user_bob')).toThrow('You can only delete your own messages');
  });
});
