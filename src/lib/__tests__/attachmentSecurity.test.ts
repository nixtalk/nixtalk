import { describe, it, expect, vi } from 'vitest';
import {
  validateConversationId,
  isAllowedAttachmentFile,
  verifyAttachmentAuthorization,
  MAX_ATTACHMENT_SIZE_BYTES,
  ConversationDocSnapshot,
} from '../attachmentSecurity';

describe('Attachment Security: Conversation ID Format & Traversal Validation', () => {
  it('Rejects empty or non-string conversation IDs with 400', () => {
    expect(validateConversationId('')).toEqual({
      valid: false,
      statusCode: 400,
      error: 'Valid conversationId is required.',
    });
    // @ts-ignore
    expect(validateConversationId(null)).toEqual({
      valid: false,
      statusCode: 400,
      error: 'Valid conversationId is required.',
    });
    // @ts-ignore
    expect(validateConversationId(undefined)).toEqual({
      valid: false,
      statusCode: 400,
      error: 'Valid conversationId is required.',
    });
  });

  it('Rejects path traversal attempts and special characters with 400', () => {
    expect(validateConversationId('../../etc/passwd').valid).toBe(false);
    expect(validateConversationId('../../etc/passwd').statusCode).toBe(400);

    expect(validateConversationId('group_123/../../secret').valid).toBe(false);
    expect(validateConversationId('group_123\\..\\secret').valid).toBe(false);
    expect(validateConversationId('direct_alice_bob!@#$').valid).toBe(false);
    expect(validateConversationId('direct_alice bob').valid).toBe(false);
  });

  it('Rejects conversation IDs outside known namespaces with 400', () => {
    const res = validateConversationId('unknown_namespace_12345');
    expect(res.valid).toBe(false);
    expect(res.statusCode).toBe(400);
    expect(res.error).toContain('direct_, group_, or room_ prefix');
  });

  it('Rejects malformed direct conversation IDs with 400', () => {
    // Only one UID
    const res1 = validateConversationId('direct_alice');
    expect(res1.valid).toBe(false);
    expect(res1.statusCode).toBe(400);
    expect(res1.error).toContain('Expected direct_{uid1}_{uid2}');

    // Empty suffix
    const res2 = validateConversationId('direct_');
    expect(res2.valid).toBe(false);
    expect(res2.statusCode).toBe(400);
  });

  it('Validates legitimate direct, group, and room conversation IDs', () => {
    const direct = validateConversationId('direct_alice_bob');
    expect(direct.valid).toBe(true);
    expect(direct.type).toBe('direct');

    const group = validateConversationId('group_1700000000000_abc12');
    expect(group.valid).toBe(true);
    expect(group.type).toBe('group');

    const room = validateConversationId('room_es_practice_456');
    expect(room.valid).toBe(true);
    expect(room.type).toBe('room');

    const roomAttachment = validateConversationId('room-attachment');
    expect(roomAttachment.valid).toBe(true);
    expect(roomAttachment.type).toBe('room');
  });
});

describe('Attachment Security: File Types, Executables & Size Limits', () => {
  it('Rejects empty or 0-byte files with 400', () => {
    const res = isAllowedAttachmentFile('image/jpeg', 'photo.jpg', 0);
    expect(res.valid).toBe(false);
    expect(res.error).toContain('cannot be empty');
  });

  it('Rejects files exceeding the 15 MB limit with 400', () => {
    const oversized = MAX_ATTACHMENT_SIZE_BYTES + 1;
    const res = isAllowedAttachmentFile('image/jpeg', 'huge.jpg', oversized);
    expect(res.valid).toBe(false);
    expect(res.error).toContain('exceeds 15 MB limit');
  });

  it('Strictly prohibits dangerous executable or script extensions', () => {
    const dangerousNames = [
      'payload.exe', 'script.bat', 'shell.sh', 'server.php', 'hack.py',
      'malware.msi', 'trojan.scr', 'exploit.vbs', 'macro.jar', 'lib.dll', 'binary.bin'
    ];

    for (const name of dangerousNames) {
      const res = isAllowedAttachmentFile('application/octet-stream', name, 1024);
      expect(res.valid).toBe(false);
      expect(res.error).toContain('Executables and scripts are prohibited');
    }
  });

  it('Allows legitimate images (JPG, PNG, WebP, GIF, SVG, HEIC)', () => {
    expect(isAllowedAttachmentFile('image/jpeg', 'photo.jpg', 2 * 1024 * 1024).valid).toBe(true);
    expect(isAllowedAttachmentFile('image/png', 'screenshot.png', 500 * 1024).valid).toBe(true);
    expect(isAllowedAttachmentFile('image/webp', 'avatar.webp', 300 * 1024).valid).toBe(true);
    expect(isAllowedAttachmentFile('image/heic', 'camera.heic', 4 * 1024 * 1024).valid).toBe(true);
  });

  it('Allows legitimate videos (MP4, WebM, MOV, MKV)', () => {
    expect(isAllowedAttachmentFile('video/mp4', 'presentation.mp4', 8 * 1024 * 1024).valid).toBe(true);
    expect(isAllowedAttachmentFile('video/webm', 'recording.webm', 4 * 1024 * 1024).valid).toBe(true);
    expect(isAllowedAttachmentFile('video/quicktime', 'video.mov', 6 * 1024 * 1024).valid).toBe(true);
  });

  it('Allows legitimate audio & voice notes (WebM, MP3, WAV, M4A, Opus, AAC)', () => {
    expect(isAllowedAttachmentFile('audio/webm', 'voice_note.webm', 256 * 1024).valid).toBe(true);
    expect(isAllowedAttachmentFile('audio/mpeg', 'audio.mp3', 1024 * 1024).valid).toBe(true);
    expect(isAllowedAttachmentFile('audio/wav', 'sound.wav', 1024 * 1024).valid).toBe(true);
    expect(isAllowedAttachmentFile('audio/mp4', 'memo.m4a', 512 * 1024).valid).toBe(true);
  });

  it('Allows legitimate documents (PDF, DOCX, XLSX, PPTX, TXT, CSV, Zip)', () => {
    expect(isAllowedAttachmentFile('application/pdf', 'grammar_guide.pdf', 3 * 1024 * 1024).valid).toBe(true);
    expect(isAllowedAttachmentFile('application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'notes.docx', 500 * 1024).valid).toBe(true);
    expect(isAllowedAttachmentFile('text/plain', 'vocab_list.txt', 50 * 1024).valid).toBe(true);
    expect(isAllowedAttachmentFile('text/csv', 'flashcards.csv', 100 * 1024).valid).toBe(true);
    expect(isAllowedAttachmentFile('application/zip', 'study_pack.zip', 5 * 1024 * 1024).valid).toBe(true);
  });
});

describe('Attachment Security: Direct Conversation Authorization', () => {
  it('Authorizes legitimate participant to upload to existing direct conversation', async () => {
    const mockLookup = vi.fn().mockResolvedValue({
      exists: true,
      participantUids: ['user_alice', 'user_bob'],
    });

    const res = await verifyAttachmentAuthorization({
      conversationId: 'direct_user_alice_user_bob',
      callerUid: 'user_alice',
      lookupConversationDoc: mockLookup,
    });

    expect(res.authorized).toBe(true);
    expect(res.statusCode).toBe(200);
  });

  it('Authorizes legitimate participant immediately when new direct conversation is created (before doc exists)', async () => {
    // When Alice initiates a new 1:1 chat with Bob, the doc does not exist yet in Firestore
    const mockLookup = vi.fn().mockResolvedValue({
      exists: false,
    });

    const res = await verifyAttachmentAuthorization({
      conversationId: 'direct_user_alice_user_bob',
      callerUid: 'user_alice',
      lookupConversationDoc: mockLookup,
    });

    // Legitimate participant (Alice is in the deterministic pair) is allowed
    expect(res.authorized).toBe(true);
    expect(res.statusCode).toBe(200);
    expect(res.reason).toContain('Authorized direct participant');
  });

  it('Rejects non-participant trying to upload to another user direct conversation with 403', async () => {
    const mockLookup = vi.fn().mockResolvedValue({
      exists: true,
      participantUids: ['user_alice', 'user_bob'],
    });

    // Eve tries to upload to Alice & Bob's direct conversation
    const res = await verifyAttachmentAuthorization({
      conversationId: 'direct_user_alice_user_bob',
      callerUid: 'user_eve',
      lookupConversationDoc: mockLookup,
    });

    expect(res.authorized).toBe(false);
    expect(res.statusCode).toBe(403);
    expect(res.reason).toContain('not a participant of this direct conversation');
    // Security check: Eve was rejected without even needing a database roundtrip!
    expect(mockLookup).not.toHaveBeenCalled();
  });

  it('Rejects user who was removed from direct conversation doc with 403', async () => {
    const mockLookup = vi.fn().mockResolvedValue({
      exists: true,
      participantUids: ['user_bob'], // Alice was removed/blocked
    });

    const res = await verifyAttachmentAuthorization({
      conversationId: 'direct_user_alice_user_bob',
      callerUid: 'user_alice',
      lookupConversationDoc: mockLookup,
    });

    expect(res.authorized).toBe(false);
    expect(res.statusCode).toBe(403);
    expect(res.reason).toContain('not an active participant');
  });
});

describe('Attachment Security: Group Conversation Authorization & Bypasses Safeguards', () => {
  it('Authorizes active group member to upload attachments', async () => {
    const mockLookup = vi.fn().mockResolvedValue({
      exists: true,
      participantUids: ['user_alice', 'user_bob', 'user_charlie'],
    });

    const res = await verifyAttachmentAuthorization({
      conversationId: 'group_polyglot_club_123',
      callerUid: 'user_bob',
      lookupConversationDoc: mockLookup,
    });

    expect(res.authorized).toBe(true);
    expect(res.statusCode).toBe(200);
  });

  it('Rejects non-member from uploading to a group with 403', async () => {
    const mockLookup = vi.fn().mockResolvedValue({
      exists: true,
      participantUids: ['user_alice', 'user_bob'],
    });

    // Eve is not in group participantUids
    const res = await verifyAttachmentAuthorization({
      conversationId: 'group_polyglot_club_123',
      callerUid: 'user_eve',
      lookupConversationDoc: mockLookup,
    });

    expect(res.authorized).toBe(false);
    expect(res.statusCode).toBe(403);
    expect(res.reason).toContain('not an active participant of this group');
  });

  it('CRITICAL: NOT_FOUND handling rejects non-existent group conversations with 404', async () => {
    const mockLookup = vi.fn().mockResolvedValue({
      exists: false,
    });

    const res = await verifyAttachmentAuthorization({
      conversationId: 'group_non_existent_9999',
      callerUid: 'user_alice',
      lookupConversationDoc: mockLookup,
    });

    // Requirement 7: NOT_FOUND handling cannot authorize uploads to conversations that do not exist!
    expect(res.authorized).toBe(false);
    expect(res.statusCode).toBe(404);
    expect(res.reason).toContain('Conversation not found. Cannot upload attachments to non-existent group conversations');
  });

  it('CRITICAL: PERMISSION_DENIED never becomes an unconditional authorization bypass', async () => {
    // If the database query throws a permission error (e.g. 7 PERMISSION_DENIED)
    const mockLookup = vi.fn().mockRejectedValue(
      new Error('7 PERMISSION_DENIED: Missing or insufficient permissions.')
    );

    const res = await verifyAttachmentAuthorization({
      conversationId: 'group_private_vip_333',
      callerUid: 'user_attacker',
      lookupConversationDoc: mockLookup,
    });

    // Requirement 6: PERMISSION_DENIED never becomes an unconditional authorization bypass!
    expect(res.authorized).toBe(false);
    expect(res.statusCode).toBe(403);
    expect(res.reason).toContain('Forbidden: You are not authorized as a participant of this conversation');
  });

  it('Rejects unauthenticated callers with 401', async () => {
    const res = await verifyAttachmentAuthorization({
      conversationId: 'group_test_123',
      callerUid: '',
    });

    expect(res.authorized).toBe(false);
    expect(res.statusCode).toBe(401);
  });
});

describe('Attachment Security: Temporary Propagation & Delay Resilience', () => {
  it('Handles temporary Firestore propagation delay via retry lookup', async () => {
    let callCount = 0;
    const retryLookup = vi.fn().mockImplementation(async (convId: string) => {
      callCount++;
      if (callCount === 1) {
        // First instant: propagation delay, doc appears not found
        return { exists: false };
      }
      // Second instant (after retry): document has propagated to Firestore
      return {
        exists: true,
        participantUids: ['user_alice', 'user_bob'],
      };
    });

    // Simulating server retry wrapper
    const snapshotWithRetry = async (cId: string): Promise<ConversationDocSnapshot | null> => {
      let snap = await retryLookup(cId);
      if (!snap || !snap.exists) {
        // Fast retry for propagation delay
        snap = await retryLookup(cId);
      }
      return snap;
    };

    const res = await verifyAttachmentAuthorization({
      conversationId: 'group_freshly_created_777',
      callerUid: 'user_alice',
      lookupConversationDoc: snapshotWithRetry,
    });

    expect(res.authorized).toBe(true);
    expect(res.statusCode).toBe(200);
    expect(callCount).toBe(2);
  });
});

describe('Attachment Security: Misleading Extensions, MIME Mismatches & Magic Bytes', () => {
  it('Rejects mismatched MIME type vs extension (e.g., PDF extension with image MIME)', () => {
    const res1 = isAllowedAttachmentFile('image/jpeg', 'secret.pdf', 1024);
    expect(res1.valid).toBe(false);
    expect(res1.error).toContain('Misleading file extension');

    const res2 = isAllowedAttachmentFile('application/pdf', 'avatar.jpg', 1024);
    expect(res2.valid).toBe(false);
    expect(res2.error).toContain('Misleading file extension');
  });

  it('Rejects explicitly disallowed dangerous MIME types even with valid image/pdf extension', () => {
    const res1 = isAllowedAttachmentFile('application/x-msdownload', 'fake.png', 1024);
    expect(res1.valid).toBe(false);
    expect(res1.error).toContain('Unsupported attachment file format or misleading MIME type');

    const res2 = isAllowedAttachmentFile('text/html', 'notes.html', 1024);
    expect(res2.valid).toBe(false);

    const res3 = isAllowedAttachmentFile('text/javascript', 'script.js', 1024);
    expect(res3.valid).toBe(false);

    const res4 = isAllowedAttachmentFile('image/svg+xml', 'xss.svg', 1024);
    expect(res4.valid).toBe(false);
  });

  it('Rejects dangerous magic bytes disguised with valid image/document extension', () => {
    // PE/MZ executable disguised as .jpg
    const mzBuffer = Buffer.from([0x4d, 0x5a, 0x90, 0x00, 0x03, 0x00]);
    const peRes = isAllowedAttachmentFile('image/jpeg', 'innocent.jpg', mzBuffer.length, mzBuffer);
    expect(peRes.valid).toBe(false);
    expect(peRes.error).toContain('PE/MZ signature');

    // ELF binary disguised as .png
    const elfBuffer = Buffer.from([0x7f, 0x45, 0x4c, 0x46, 0x02, 0x01]);
    const elfRes = isAllowedAttachmentFile('image/png', 'innocent.png', elfBuffer.length, elfBuffer);
    expect(elfRes.valid).toBe(false);
    expect(elfRes.error).toContain('ELF binary signature');

    // HTML/script disguised as .txt
    const htmlBuffer = Buffer.from('<script>alert(1)</script>');
    const htmlRes = isAllowedAttachmentFile('text/plain', 'notes.txt', htmlBuffer.length, htmlBuffer);
    expect(htmlRes.valid).toBe(false);
    expect(htmlRes.error).toContain('HTML/script payload');

    // PDF content disguised as .jpg
    const pdfBuffer = Buffer.from('%PDF-1.4\n1 0 obj');
    const spoofRes = isAllowedAttachmentFile('image/jpeg', 'fake.jpg', pdfBuffer.length, pdfBuffer);
    expect(spoofRes.valid).toBe(false);
    expect(spoofRes.error).toContain('Misleading file format');
  });

  it('Rejects direct conversation when existing Firestore doc returns empty participantUids (403 REST fallback)', async () => {
    // Simulates REST API returning 403 PERMISSION_DENIED -> { exists: true, participantUids: [] }
    const mockLookup = vi.fn().mockResolvedValue({
      exists: true,
      participantUids: [],
    });

    const res = await verifyAttachmentAuthorization({
      conversationId: 'direct_user_alice_user_bob',
      callerUid: 'user_alice',
      lookupConversationDoc: mockLookup,
    });

    expect(res.authorized).toBe(false);
    expect(res.statusCode).toBe(403);
    expect(res.reason).toContain('not an active participant');
  });
});

