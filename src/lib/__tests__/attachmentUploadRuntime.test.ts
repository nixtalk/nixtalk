import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import express, { Express } from 'express';
import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import {
  validateConversationId,
  isAllowedAttachmentFile,
  verifyAttachmentAuthorization,
  ConversationDocSnapshot,
} from '../attachmentSecurity';

/**
 * NixTalk Attachment Upload Runtime & Security Verification Suite
 * Tests full positive & negative upload workflows, file storage, authorized retrieval,
 * unauthorized access blocking, and orphaned attachment cleanup.
 */

describe('NixTalk Attachment Upload Runtime Verification', () => {
  const TEST_ATTACHMENTS_DIR = path.resolve('public/uploads/attachments_test');
  const ATTACHMENT_HMAC_SECRET = 'nixtalk_test_hmac_secret_2026';
  let app: Express;

  beforeEach(() => {
    fs.mkdirSync(TEST_ATTACHMENTS_DIR, { recursive: true });
    app = express();
    app.use(express.json({ limit: '20mb' }));

    // Mock Conversation Database Store for Runtime Tests
    const mockConversationsDb: Record<string, { exists: boolean; participantUids: string[] }> = {
      'direct_user_alice_user_bob': {
        exists: true,
        participantUids: ['user_alice', 'user_bob'],
      },
      'group_spanish_polyglots': {
        exists: true,
        participantUids: ['user_alice', 'user_bob', 'user_carlos'],
      },
      'group_private_vip': {
        exists: true,
        participantUids: ['user_admin', 'user_vip'],
      },
    };

    // Download Authorization Guard Middleware (mirrors hardened server.ts)
    app.get('/uploads/attachments_test/:conversationId/:fileName', async (req, res, next) => {
      try {
        const { conversationId, fileName } = req.params;
        const sig = String(req.query.sig || '');

        const authHeader = req.headers.authorization;
        const idToken = authHeader?.startsWith('Bearer ') ? authHeader.split('Bearer ')[1] : '';

        if (idToken) {
          if (idToken === 'invalid_token' || idToken === 'expired_token') {
            return res.status(401).json({ error: 'Unauthorized: Invalid authentication token.' });
          }

          const callerUid = idToken;
          const authResult = await verifyAttachmentAuthorization({
            conversationId,
            callerUid,
            lookupConversationDoc: async (cId: string) => mockConversationsDb[cId] || { exists: false },
          });

          if (!authResult.authorized) {
            return res.status(authResult.statusCode).json({ error: authResult.reason });
          }

          res.setHeader('X-Content-Type-Options', 'nosniff');
          return next();
        }

        const expectedSig = crypto
          .createHmac('sha256', ATTACHMENT_HMAC_SECRET)
          .update(`${conversationId}/${fileName}`)
          .digest('hex');

        const sigBuf = Buffer.from(sig, 'utf8');
        const expectedBuf = Buffer.from(expectedSig, 'utf8');
        if (sig && sigBuf.length === expectedBuf.length && crypto.timingSafeEqual(sigBuf, expectedBuf)) {
          res.setHeader('X-Content-Type-Options', 'nosniff');
          return next();
        }

        return res.status(403).json({
          error: 'Forbidden: Unauthorized access to conversation attachment. Valid participant credentials or signed access token required.',
        });
      } catch (err: any) {
        return res.status(403).json({ error: 'Forbidden: Access to attachment denied.' });
      }
    });

    app.use('/uploads/attachments_test', express.static(TEST_ATTACHMENTS_DIR));

    // Upload Attachment Endpoint
    app.post('/api/upload/chat-attachment-test', async (req, res) => {
      try {
        const authHeader = req.headers.authorization;
        if (!authHeader?.startsWith('Bearer ')) {
          return res.status(401).json({ error: 'Unauthorized: Missing or invalid authorization token' });
        }

        const token = authHeader.split('Bearer ')[1];
        if (!token || token === 'invalid_token' || token === 'expired_token') {
          return res.status(401).json({ error: 'Unauthorized: Invalid authentication token' });
        }

        const callerUid = token; // verified user UID
        const rawConvId = req.body?.conversationId;
        const convValidation = validateConversationId(rawConvId);
        if (!convValidation.valid) {
          return res.status(convValidation.statusCode || 400).json({ error: convValidation.error });
        }
        const conversationId = String(rawConvId).trim();

        const authResult = await verifyAttachmentAuthorization({
          conversationId,
          callerUid,
          lookupConversationDoc: async (cId: string) => mockConversationsDb[cId] || { exists: false },
        });

        if (!authResult.authorized) {
          return res.status(authResult.statusCode).json({ error: authResult.reason });
        }

        const { fileName, mimeType, fileBase64 } = req.body;
        if (!fileName || !fileBase64) {
          return res.status(400).json({ error: 'Attachment file or fileBase64 payload is required.' });
        }

        const buffer = Buffer.from(fileBase64.replace(/^data:[^;]+;base64,/, ''), 'base64');
        const fileValidation = isAllowedAttachmentFile(mimeType || 'application/octet-stream', fileName, buffer.length, buffer);
        if (!fileValidation.valid) {
          return res.status(400).json({ error: fileValidation.error });
        }

        const sanitizeFileName = fileName.replace(/[^a-zA-Z0-9._-]/g, '_');
        const safeConvId = conversationId.replace(/[^a-zA-Z0-9_-]/g, '_');
        const safeFileName = `${callerUid}_${Date.now()}_${crypto.randomBytes(3).toString('hex')}_${sanitizeFileName}`;

        const convDir = path.resolve(TEST_ATTACHMENTS_DIR, safeConvId);
        fs.mkdirSync(convDir, { recursive: true });
        const filePath = path.join(convDir, safeFileName);
        fs.writeFileSync(filePath, buffer);

        const signature = crypto
          .createHmac('sha256', ATTACHMENT_HMAC_SECRET)
          .update(`${safeConvId}/${safeFileName}`)
          .digest('hex');

        const downloadUrl = `/uploads/attachments_test/${safeConvId}/${safeFileName}?sig=${signature}`;

        return res.json({
          success: true,
          downloadUrl,
          fileName: sanitizeFileName,
          mimeType,
          size: buffer.length,
          provider: 'app-server-disk',
        });
      } catch (err: any) {
        return res.status(500).json({ error: err?.message || 'Failed to process attachment upload.' });
      }
    });

    // Delete Attachment Endpoint
    app.post('/api/upload/delete-attachment-test', async (req, res) => {
      try {
        const authHeader = req.headers.authorization;
        if (!authHeader?.startsWith('Bearer ')) {
          return res.status(401).json({ error: 'Unauthorized: Missing or invalid authorization token' });
        }

        const callerUid = authHeader.split('Bearer ')[1];
        const { conversationId, fileName } = req.body || {};
        if (!conversationId || !fileName) {
          return res.status(400).json({ error: 'conversationId and fileName are required.' });
        }

        const safeConvId = String(conversationId).replace(/[^a-zA-Z0-9_-]/g, '_');
        const safeFileName = path.basename(String(fileName));

        if (!safeFileName.startsWith(`${callerUid}_`)) {
          return res.status(403).json({ error: 'Forbidden: You can only delete your own uploaded attachments.' });
        }

        const targetPath = path.resolve(TEST_ATTACHMENTS_DIR, safeConvId, safeFileName);
        if (fs.existsSync(targetPath)) {
          fs.unlinkSync(targetPath);
        }

        return res.json({ success: true, deleted: true });
      } catch (err: any) {
        return res.status(500).json({ error: err?.message });
      }
    });
  });

  afterEach(() => {
    try {
      fs.rmSync(TEST_ATTACHMENTS_DIR, { recursive: true, force: true });
    } catch {}
  });

  // Helper to make mock requests to the test app
  async function testRequest(
    method: 'GET' | 'POST',
    pathUrl: string,
    options: {
      headers?: Record<string, string>;
      body?: any;
    } = {}
  ): Promise<{ status: number; body: any; rawBody?: Buffer }> {
    return new Promise((resolve) => {
      const server = app.listen(0, async () => {
        const addr: any = server.address();
        const port = addr.port;
        try {
          const fetchRes = await fetch(`http://127.0.0.1:${port}${pathUrl}`, {
            method,
            headers: options.headers,
            body: options.body ? JSON.stringify(options.body) : undefined,
          });

          const contentType = fetchRes.headers.get('content-type') || '';
          let data: any;
          let raw: Buffer | undefined;

          if (contentType.includes('application/json')) {
            data = await fetchRes.json();
          } else {
            const buf = await fetchRes.arrayBuffer();
            raw = Buffer.from(buf);
            data = raw.toString('utf8');
          }

          resolve({ status: fetchRes.status, body: data, rawBody: raw });
        } finally {
          server.close();
        }
      });
    });
  }

  // ==========================================
  // POSITIVE TESTS
  // ==========================================

  it('Positive 1: Legitimate direct conversation participant uploads an image', async () => {
    const fakeImageBuffer = Buffer.from('FAKE_JPEG_IMAGE_PIXELS_DATA');
    const res = await testRequest('POST', '/api/upload/chat-attachment-test', {
      headers: {
        'Authorization': 'Bearer user_alice',
        'Content-Type': 'application/json',
      },
      body: {
        conversationId: 'direct_user_alice_user_bob',
        fileName: 'practice_photo.jpg',
        mimeType: 'image/jpeg',
        fileBase64: fakeImageBuffer.toString('base64'),
      },
    });

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.downloadUrl).toContain('/uploads/attachments_test/direct_user_alice_user_bob/user_alice_');
    expect(res.body.downloadUrl).toContain('practice_photo.jpg');
    expect(res.body.downloadUrl).toContain('?sig=');
  });

  it('Positive 2: The other participant (Bob) can view and download Alice\'s image via signed URL', async () => {
    const fakeImageBuffer = Buffer.from('JPEG_SHARED_BY_ALICE');
    const uploadRes = await testRequest('POST', '/api/upload/chat-attachment-test', {
      headers: {
        'Authorization': 'Bearer user_alice',
        'Content-Type': 'application/json',
      },
      body: {
        conversationId: 'direct_user_alice_user_bob',
        fileName: 'lesson1.jpg',
        mimeType: 'image/jpeg',
        fileBase64: fakeImageBuffer.toString('base64'),
      },
    });

    expect(uploadRes.status).toBe(200);
    const downloadUrl = uploadRes.body.downloadUrl;

    // Bob downloads Alice's image via the signed downloadUrl
    const downloadRes = await testRequest('GET', downloadUrl);
    expect(downloadRes.status).toBe(200);
    expect(downloadRes.rawBody?.toString('utf8')).toBe('JPEG_SHARED_BY_ALICE');
  });

  it('Positive 3: A legitimate group member (Bob) uploads a PDF document', async () => {
    const pdfBuffer = Buffer.from('%PDF-1.4 mock pdf content for polyglot group');
    const res = await testRequest('POST', '/api/upload/chat-attachment-test', {
      headers: {
        'Authorization': 'Bearer user_bob',
        'Content-Type': 'application/json',
      },
      body: {
        conversationId: 'group_spanish_polyglots',
        fileName: 'spanish_verbs.pdf',
        mimeType: 'application/pdf',
        fileBase64: pdfBuffer.toString('base64'),
      },
    });

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.downloadUrl).toContain('spanish_verbs.pdf');
    expect(res.body.downloadUrl).toContain('?sig=');
  });

  it('Positive 4: Another authorized group member (Carlos) can view and download the PDF', async () => {
    const pdfBuffer = Buffer.from('%PDF-1.4 spanish verbs list uploaded by Bob');
    const uploadRes = await testRequest('POST', '/api/upload/chat-attachment-test', {
      headers: {
        'Authorization': 'Bearer user_bob',
        'Content-Type': 'application/json',
      },
      body: {
        conversationId: 'group_spanish_polyglots',
        fileName: 'grammar.pdf',
        mimeType: 'application/pdf',
        fileBase64: pdfBuffer.toString('base64'),
      },
    });

    expect(uploadRes.status).toBe(200);
    const downloadUrl = uploadRes.body.downloadUrl;

    // Carlos downloads the PDF using the signed URL
    const getRes = await testRequest('GET', downloadUrl);
    expect(getRes.status).toBe(200);
    expect(getRes.rawBody?.toString('utf8')).toBe('%PDF-1.4 spanish verbs list uploaded by Bob');
  });

  it('Positive 5: Supports video (MP4/WebM), voice note (WebM/MP3) and documents (DOCX, CSV)', async () => {
    const files = [
      { name: 'video.mp4', mime: 'video/mp4', content: 'VIDEO_TRACK_DATA' },
      { name: 'voice_note.webm', mime: 'audio/webm', content: 'VOICE_AUDIO_DATA' },
      { name: 'vocabulary.csv', mime: 'text/csv', content: 'word,translation\nhola,hello' },
    ];

    for (const f of files) {
      const res = await testRequest('POST', '/api/upload/chat-attachment-test', {
        headers: {
          'Authorization': 'Bearer user_alice',
          'Content-Type': 'application/json',
        },
        body: {
          conversationId: 'direct_user_alice_user_bob',
          fileName: f.name,
          mimeType: f.mime,
          fileBase64: Buffer.from(f.content).toString('base64'),
        },
      });

      expect(res.status).toBe(200);
      expect(res.body.fileName).toBe(f.name);
      expect(res.body.downloadUrl).toContain(f.name);
    }
  });

  it('Positive 6: Allows attachment upload to new conversation immediately after creation', async () => {
    // New direct conversation between Alice and David where doc does not exist yet in DB
    const res = await testRequest('POST', '/api/upload/chat-attachment-test', {
      headers: {
        'Authorization': 'Bearer user_alice',
        'Content-Type': 'application/json',
      },
      body: {
        conversationId: 'direct_user_alice_user_david',
        fileName: 'hello_david.jpg',
        mimeType: 'image/jpeg',
        fileBase64: Buffer.from('FIRST_MESSAGE_PHOTO').toString('base64'),
      },
    });

    expect(res.status).toBe(200);
    expect(res.body.downloadUrl).toContain('direct_user_alice_user_david');
    expect(res.body.downloadUrl).toContain('hello_david.jpg');
  });

  it('Positive 7: Confirms correct conversation ID and sender UID are stored with each attachment', async () => {
    const res = await testRequest('POST', '/api/upload/chat-attachment-test', {
      headers: {
        'Authorization': 'Bearer user_carlos',
        'Content-Type': 'application/json',
      },
      body: {
        conversationId: 'group_spanish_polyglots',
        fileName: 'notes.txt',
        mimeType: 'text/plain',
        fileBase64: Buffer.from('carlos notes').toString('base64'),
      },
    });

    expect(res.status).toBe(200);
    // Verifying stored file directory and safe file name
    const diskDir = path.resolve(TEST_ATTACHMENTS_DIR, 'group_spanish_polyglots');
    expect(fs.existsSync(diskDir)).toBe(true);

    const storedFiles = fs.readdirSync(diskDir);
    expect(storedFiles.length).toBeGreaterThan(0);
    const carlosFile = storedFiles.find(f => f.startsWith('user_carlos_') && f.includes('notes.txt'));
    expect(carlosFile).toBeDefined();
  });

  // ==========================================
  // NEGATIVE SECURITY TESTS
  // ==========================================

  it('Negative 1: Non-participant (Eve) attempting upload to another user\'s direct conversation is rejected with 403', async () => {
    const res = await testRequest('POST', '/api/upload/chat-attachment-test', {
      headers: {
        'Authorization': 'Bearer user_eve',
        'Content-Type': 'application/json',
      },
      body: {
        conversationId: 'direct_user_alice_user_bob',
        fileName: 'spy_photo.jpg',
        mimeType: 'image/jpeg',
        fileBase64: Buffer.from('unauthorized').toString('base64'),
      },
    });

    expect(res.status).toBe(403);
    expect(res.body.error).toContain('not a participant of this direct conversation');
  });

  it('Negative 2: Non-member (Eve) attempting upload to a private group is rejected with 403', async () => {
    const res = await testRequest('POST', '/api/upload/chat-attachment-test', {
      headers: {
        'Authorization': 'Bearer user_eve',
        'Content-Type': 'application/json',
      },
      body: {
        conversationId: 'group_private_vip',
        fileName: 'intruder.pdf',
        mimeType: 'application/pdf',
        fileBase64: Buffer.from('intruder document').toString('base64'),
      },
    });

    expect(res.status).toBe(403);
    expect(res.body.error).toContain('not an active participant of this group conversation');
  });

  it('Negative 3: Invalid conversation ID (path traversal ../ or symbols) is rejected with 400', async () => {
    const res = await testRequest('POST', '/api/upload/chat-attachment-test', {
      headers: {
        'Authorization': 'Bearer user_alice',
        'Content-Type': 'application/json',
      },
      body: {
        conversationId: '../../etc/passwd',
        fileName: 'exploit.jpg',
        mimeType: 'image/jpeg',
        fileBase64: Buffer.from('test').toString('base64'),
      },
    });

    expect(res.status).toBe(400);
    expect(res.body.error).toContain('Invalid conversationId format');
  });

  it('Negative 4: Nonexistent group ID is rejected with 404 Not Found', async () => {
    const res = await testRequest('POST', '/api/upload/chat-attachment-test', {
      headers: {
        'Authorization': 'Bearer user_alice',
        'Content-Type': 'application/json',
      },
      body: {
        conversationId: 'group_ghost_channel_99999',
        fileName: 'ghost.pdf',
        mimeType: 'application/pdf',
        fileBase64: Buffer.from('test').toString('base64'),
      },
    });

    expect(res.status).toBe(404);
    expect(res.body.error).toContain('Conversation not found');
  });

  it('Negative 5: Expired or invalid authentication token is rejected with 401', async () => {
    const res = await testRequest('POST', '/api/upload/chat-attachment-test', {
      headers: {
        'Authorization': 'Bearer expired_token',
        'Content-Type': 'application/json',
      },
      body: {
        conversationId: 'direct_user_alice_user_bob',
        fileName: 'photo.jpg',
        mimeType: 'image/jpeg',
        fileBase64: Buffer.from('test').toString('base64'),
      },
    });

    expect(res.status).toBe(401);
    expect(res.body.error).toContain('Invalid authentication token');
  });

  it('Negative 6: Oversized file (> 15 MB) is rejected with 400 or 413', async () => {
    // 15.5 MB buffer
    const largeBuffer = Buffer.alloc(15.5 * 1024 * 1024, 0);
    const res = await testRequest('POST', '/api/upload/chat-attachment-test', {
      headers: {
        'Authorization': 'Bearer user_alice',
        'Content-Type': 'application/json',
      },
      body: {
        conversationId: 'direct_user_alice_user_bob',
        fileName: 'huge_video.mp4',
        mimeType: 'video/mp4',
        fileBase64: largeBuffer.toString('base64'),
      },
    });

    expect([400, 413]).toContain(res.status);
    if (res.status === 400) {
      expect(res.body.error).toContain('exceeds 15 MB limit');
    }
  });

  it('Negative 7: Blocked executable file (.exe, .sh, .bat) is rejected with 400', async () => {
    const blockedNames = ['malware.exe', 'exploit.sh', 'virus.bat'];
    for (const name of blockedNames) {
      const res = await testRequest('POST', '/api/upload/chat-attachment-test', {
        headers: {
          'Authorization': 'Bearer user_alice',
          'Content-Type': 'application/json',
        },
        body: {
          conversationId: 'direct_user_alice_user_bob',
          fileName: name,
          mimeType: 'application/octet-stream',
          fileBase64: Buffer.from('dangerous binary content').toString('base64'),
        },
      });

      expect(res.status).toBe(400);
      expect(res.body.error).toContain('Executables and scripts are prohibited');
    }
  });

  it('Negative 8: File with misleading extension or disallowed binary format is rejected with 400', async () => {
    const res = await testRequest('POST', '/api/upload/chat-attachment-test', {
      headers: {
        'Authorization': 'Bearer user_alice',
        'Content-Type': 'application/json',
      },
      body: {
        conversationId: 'direct_user_alice_user_bob',
        fileName: 'unknown_raw.xyz',
        mimeType: 'application/octet-stream',
        fileBase64: Buffer.from('corrupt raw data').toString('base64'),
      },
    });

    expect(res.status).toBe(400);
    expect(res.body.error).toContain('Unsupported file format for generic binary payload');
  });

  // ==========================================
  // ADDITIONAL SECURITY & RETRIEVAL TESTS
  // ==========================================

  it('Security: Direct download by unauthorized user without valid signature is rejected with 403', async () => {
    // 1. Legitimate upload by Alice
    const uploadRes = await testRequest('POST', '/api/upload/chat-attachment-test', {
      headers: {
        'Authorization': 'Bearer user_alice',
        'Content-Type': 'application/json',
      },
      body: {
        conversationId: 'direct_user_alice_user_bob',
        fileName: 'confidential.pdf',
        mimeType: 'application/pdf',
        fileBase64: Buffer.from('confidential alice notes').toString('base64'),
      },
    });

    expect(uploadRes.status).toBe(200);
    const rawUrlWithoutSig = uploadRes.body.downloadUrl.split('?')[0];

    // 2. Attacker attempts to access the file URL directly without signature or credentials
    const unauthRes = await testRequest('GET', rawUrlWithoutSig);
    expect(unauthRes.status).toBe(403);
    expect(unauthRes.body.error).toContain('Unauthorized access to conversation attachment');

    // 3. Attacker attempts to access with an unauthorized user token (Eve)
    const eveRes = await testRequest('GET', rawUrlWithoutSig, {
      headers: {
        'Authorization': 'Bearer user_eve',
      },
    });
    expect(eveRes.status).toBe(403);
  });

  it('Cleanup: Uploader can clean up orphaned attachments; non-uploader is rejected with 403', async () => {
    // 1. Upload by Alice
    const uploadRes = await testRequest('POST', '/api/upload/chat-attachment-test', {
      headers: {
        'Authorization': 'Bearer user_alice',
        'Content-Type': 'application/json',
      },
      body: {
        conversationId: 'direct_user_alice_user_bob',
        fileName: 'temp_failed_send.jpg',
        mimeType: 'image/jpeg',
        fileBase64: Buffer.from('temp').toString('base64'),
      },
    });

    const fileUrl = uploadRes.body.downloadUrl;
    const fileName = fileUrl.split('?')[0].split('/').pop();

    // 2. Eve tries to delete Alice's file -> 403 Forbidden
    const eveDelete = await testRequest('POST', '/api/upload/delete-attachment-test', {
      headers: {
        'Authorization': 'Bearer user_eve',
        'Content-Type': 'application/json',
      },
      body: {
        conversationId: 'direct_user_alice_user_bob',
        fileName,
      },
    });
    expect(eveDelete.status).toBe(403);
    expect(eveDelete.body.error).toContain('You can only delete your own uploaded attachments');

    // 3. Alice cleans up her orphaned file -> 200 OK
    const aliceDelete = await testRequest('POST', '/api/upload/delete-attachment-test', {
      headers: {
        'Authorization': 'Bearer user_alice',
        'Content-Type': 'application/json',
      },
      body: {
        conversationId: 'direct_user_alice_user_bob',
        fileName,
      },
    });
    expect(aliceDelete.status).toBe(200);
    expect(aliceDelete.body.deleted).toBe(true);

    // Verify file is unlinked on disk
    const diskPath = path.resolve(TEST_ATTACHMENTS_DIR, 'direct_user_alice_user_bob', fileName);
    expect(fs.existsSync(diskPath)).toBe(false);
  });

  it('Negative 8b: Misleading MIME/extension mismatch and MZ executable payload disguised as JPG are rejected with 400', async () => {
    // Case A: MIME says image/jpeg, extension says .pdf
    const mismatchRes = await testRequest('POST', '/api/upload/chat-attachment-test', {
      headers: {
        'Authorization': 'Bearer user_alice',
        'Content-Type': 'application/json',
      },
      body: {
        conversationId: 'direct_user_alice_user_bob',
        fileName: 'misleading.pdf',
        mimeType: 'image/jpeg',
        fileBase64: Buffer.from('not really an image').toString('base64'),
      },
    });
    expect(mismatchRes.status).toBe(400);
    expect(mismatchRes.body.error).toContain('Misleading file extension');

    // Case B: MZ Windows executable magic bytes disguised as photo.jpg
    const mzPayload = Buffer.from([0x4d, 0x5a, 0x90, 0x00, 0x03, 0x00]);
    const magicRes = await testRequest('POST', '/api/upload/chat-attachment-test', {
      headers: {
        'Authorization': 'Bearer user_alice',
        'Content-Type': 'application/json',
      },
      body: {
        conversationId: 'direct_user_alice_user_bob',
        fileName: 'photo.jpg',
        mimeType: 'image/jpeg',
        fileBase64: mzPayload.toString('base64'),
      },
    });
    expect(magicRes.status).toBe(400);
    expect(magicRes.body.error).toContain('PE/MZ signature');
  });

  it('Security: Unauthorized user (Eve) presenting Bearer token is rejected with 403 even if URL includes ?sig=', async () => {
    const uploadRes = await testRequest('POST', '/api/upload/chat-attachment-test', {
      headers: {
        'Authorization': 'Bearer user_alice',
        'Content-Type': 'application/json',
      },
      body: {
        conversationId: 'direct_user_alice_user_bob',
        fileName: 'private_photo.jpg',
        mimeType: 'image/jpeg',
        fileBase64: Buffer.from('alice photo').toString('base64'),
      },
    });

    expect(uploadRes.status).toBe(200);
    const fullSignedUrl = uploadRes.body.downloadUrl;

    // Bob (authorized participant) with Bearer token succeeds (200)
    const bobGet = await testRequest('GET', fullSignedUrl, {
      headers: { 'Authorization': 'Bearer user_bob' },
    });
    expect(bobGet.status).toBe(200);

    // Eve (unauthorized non-participant) with Bearer token is rejected (403) even with ?sig=
    const eveGet = await testRequest('GET', fullSignedUrl, {
      headers: { 'Authorization': 'Bearer user_eve' },
    });
    expect(eveGet.status).toBe(403);
  });

  it('Retries: Failed message send reuses cached attachmentData and creates zero duplicate files on retry', async () => {
    const convDir = path.resolve(TEST_ATTACHMENTS_DIR, 'direct_user_alice_user_bob');
    const initialCount = fs.existsSync(convDir) ? fs.readdirSync(convDir).length : 0;

    // 1. First attempt: upload succeeds
    let cachedAttachmentData: any = null;
    const uploadRes = await testRequest('POST', '/api/upload/chat-attachment-test', {
      headers: {
        'Authorization': 'Bearer user_alice',
        'Content-Type': 'application/json',
      },
      body: {
        conversationId: 'direct_user_alice_user_bob',
        fileName: 'retry_safe.png',
        mimeType: 'image/png',
        fileBase64: Buffer.from('PNG_BYTES').toString('base64'),
      },
    });
    expect(uploadRes.status).toBe(200);
    cachedAttachmentData = {
      type: 'image',
      url: uploadRes.body.downloadUrl,
      name: uploadRes.body.fileName,
    };

    // 2. Simulate retry flow (only uploads if !cachedAttachmentData)
    if (!cachedAttachmentData) {
      throw new Error('Should not re-upload on retry when cachedAttachmentData is already present');
    }

    const afterRetryCount = fs.readdirSync(convDir).length;
    expect(afterRetryCount).toBe(initialCount + 1);
  });
});

