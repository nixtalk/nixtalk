/**
 * NixTalk Attachment Upload Security & Access Control
 * Enforces strict validation, participant authorization, MIME whitelisting,
 * and safeguards against permission bypasses or forged conversation IDs.
 */

export interface ConversationValidationResult {
  valid: boolean;
  type?: 'direct' | 'group' | 'room';
  directUids?: [string, string];
  error?: string;
  statusCode?: number;
}

export interface AttachmentFileValidationResult {
  valid: boolean;
  error?: string;
}

export interface AuthorizationResult {
  authorized: boolean;
  statusCode: number;
  reason: string;
}

export const MAX_ATTACHMENT_SIZE_BYTES = 15 * 1024 * 1024; // 15 MB

const DANGEROUS_EXTENSIONS = new Set([
  'exe', 'bat', 'cmd', 'sh', 'php', 'py', 'pl', 'jar', 'vbs', 'scr', 'msi',
  'com', 'pif', 'action', 'apk', 'app', 'bin', 'command', 'csh', 'gadget',
  'inf1', 'ins', 'inx', 'isu', 'job', 'jse', 'ksh', 'lnk', 'msc', 'msp',
  'mst', 'osx', 'out', 'paf', 'prg', 'ps1', 'reg', 'rgs', 'run',
  'sct', 'shb', 'shs', 'u3p', 'vb', 'vbe', 'ws', 'wsf', 'wsh', 'dll', 'so',
  'html', 'htm', 'js', 'mjs', 'cjs', 'svg', 'xhtml', 'hta'
]);

const ALLOWED_TEXT_MIMES = new Set([
  'text/plain',
  'text/csv',
  'text/tab-separated-values',
  'text/rtf',
  'text/markdown',
]);

const ALLOWED_MIME_EXACT = new Set([
  'application/pdf',
  'application/zip',
  'application/x-zip-compressed',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/vnd.ms-excel',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  'application/vnd.ms-powerpoint',
  'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  'application/rtf',
  'application/vnd.oasis.opendocument.text',
  'application/octet-stream', // evaluated strictly alongside valid file extension
]);

const IMAGE_EXTENSIONS = new Set(['jpg', 'jpeg', 'png', 'webp', 'gif', 'bmp', 'heic', 'heif', 'avif', 'jfif']);
const VIDEO_EXTENSIONS = new Set(['mp4', 'mov', 'webm', 'mkv', 'avi', 'm4v', '3gp', '3gpp']);
const AUDIO_EXTENSIONS = new Set(['mp3', 'wav', 'ogg', 'm4a', 'aac', 'weba', 'opus', 'amr', 'caf', 'webm', 'mp4']);
const DOC_EXTENSIONS = new Set(['pdf', 'doc', 'docx', 'txt', 'csv', 'zip', 'ppt', 'pptx', 'xls', 'xlsx', 'rtf', 'odt']);

const ALLOWED_EXTENSIONS = new Set([
  ...IMAGE_EXTENSIONS,
  ...VIDEO_EXTENSIONS,
  ...AUDIO_EXTENSIONS,
  ...DOC_EXTENSIONS,
]);

/**
 * Validates magic bytes (when buffer is available) against dangerous executables,
 * scripts, and cross-format MIME spoofing.
 */
function inspectMagicBytes(buffer: Buffer, ext: string, lowerMime: string): AttachmentFileValidationResult {
  if (!buffer || buffer.length < 2) {
    return { valid: true };
  }

  // Block PE/DOS executables ('MZ')
  if (buffer[0] === 0x4d && buffer[1] === 0x5a) {
    return { valid: false, error: 'Blocked insecure executable payload (PE/MZ signature detected).' };
  }

  // Block ELF binaries ('\x7fELF')
  if (buffer.length >= 4 && buffer[0] === 0x7f && buffer[1] === 0x45 && buffer[2] === 0x4c && buffer[3] === 0x46) {
    return { valid: false, error: 'Blocked insecure executable payload (ELF binary signature detected).' };
  }

  // Block Mach-O binaries
  if (
    buffer.length >= 4 &&
    ((buffer[0] === 0xfe && buffer[1] === 0xed && buffer[2] === 0xfa && (buffer[3] === 0xce || buffer[3] === 0xcf)) ||
      (buffer[0] === 0xcf && buffer[1] === 0xfa && buffer[2] === 0xed && buffer[3] === 0xfe))
  ) {
    return { valid: false, error: 'Blocked insecure executable payload (Mach-O binary signature detected).' };
  }

  // Block Shebang shell scripts ('#!')
  if (buffer[0] === 0x23 && buffer[1] === 0x21) {
    return { valid: false, error: 'Blocked executable script payload (shebang detected).' };
  }

  // Check leading ASCII snippet for HTML/PHP/script injection
  const headText = buffer.subarray(0, Math.min(256, buffer.length)).toString('utf8').trimStart().toLowerCase();
  if (
    headText.startsWith('<?php') ||
    headText.startsWith('<script') ||
    headText.startsWith('<!doctype html') ||
    headText.startsWith('<html')
  ) {
    return { valid: false, error: 'Blocked insecure HTML/script payload inside attachment.' };
  }

  // Detect cross-format spoofing (e.g., PDF magic header masquerading as image, or image header masquerading as PDF)
  const isPdfHeader = headText.startsWith('%pdf-');
  const isPngHeader = buffer.length >= 8 && buffer[0] === 0x89 && buffer[1] === 0x50 && buffer[2] === 0x4e && buffer[3] === 0x47;
  const isJpegHeader = buffer.length >= 3 && buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;

  if (isPdfHeader && (lowerMime.startsWith('image/') || IMAGE_EXTENSIONS.has(ext))) {
    return { valid: false, error: 'Misleading file format: PDF content does not match image extension or MIME type.' };
  }
  if ((isPngHeader || isJpegHeader) && (lowerMime === 'application/pdf' || ext === 'pdf')) {
    return { valid: false, error: 'Misleading file format: Image content does not match PDF extension or MIME type.' };
  }

  return { valid: true };
}

/**
 * Validates the conversation ID format, ensuring no path traversal,
 * correct length, and adherence to known NixTalk conversation namespaces.
 */
export function validateConversationId(rawId: unknown): ConversationValidationResult {
  if (typeof rawId !== 'string') {
    return { valid: false, statusCode: 400, error: 'Valid conversationId is required.' };
  }

  const id = rawId.trim();
  if (!id) {
    return { valid: false, statusCode: 400, error: 'Valid conversationId is required.' };
  }

  // Strict structural regex: alphanumeric, underscores, hyphens only (3 to 128 chars)
  if (!/^[a-zA-Z0-9_-]{3,128}$/.test(id)) {
    return {
      valid: false,
      statusCode: 400,
      error: 'Invalid conversationId format. Conversation ID must be 3-128 alphanumeric characters, underscores, or hyphens.'
    };
  }

  // Prevent directory traversal attempts even if sanitized
  if (id.includes('..') || id.includes('/') || id.includes('\\')) {
    return { valid: false, statusCode: 400, error: 'Invalid conversationId format: Path traversal detected.' };
  }

  if (id.startsWith('direct_')) {
    const pairPart = id.slice('direct_'.length);
    const sepIdx = pairPart.indexOf('_');
    if (sepIdx <= 0 || sepIdx >= pairPart.length - 1) {
      return {
        valid: false,
        statusCode: 400,
        error: 'Invalid direct conversation format. Expected direct_{uid1}_{uid2}.',
      };
    }
    return { valid: true, type: 'direct' };
  }

  if (id.startsWith('group_')) {
    if (id.length < 'group_'.length + 3) {
      return { valid: false, statusCode: 400, error: 'Invalid group conversation ID format: ID is too short.' };
    }
    return { valid: true, type: 'group' };
  }

  if (id.startsWith('room_') || id.startsWith('room-') || id.startsWith('scheduled_') || id === 'room-attachment') {
    return { valid: true, type: 'room' };
  }

  return {
    valid: false,
    statusCode: 400,
    error: 'Invalid conversationId format: Conversation ID must have a direct_, group_, or room_ prefix.'
  };
}

/**
 * Validates file size, dangerous executable extensions, MIME-to-extension consistency,
 * and magic-byte integrity (when buffer is provided).
 */
export function isAllowedAttachmentFile(
  mimeType: string,
  fileName: string,
  sizeBytes: number,
  buffer?: Buffer
): AttachmentFileValidationResult {
  if (sizeBytes <= 0) {
    return { valid: false, error: 'Attachment file cannot be empty.' };
  }

  if (sizeBytes > MAX_ATTACHMENT_SIZE_BYTES) {
    return { valid: false, error: 'File size exceeds 15 MB limit.' };
  }

  const cleanName = (fileName || '').trim();
  const ext = cleanName.includes('.') ? cleanName.split('.').pop()?.toLowerCase() || '' : '';

  if (DANGEROUS_EXTENSIONS.has(ext)) {
    return {
      valid: false,
      error: 'Unsupported or insecure attachment file format. Executables and scripts are prohibited.'
    };
  }

  const lowerMime = (mimeType || '').toLowerCase().trim().split(';')[0];

  // Block SVG explicitly to prevent inline XSS scripts
  if (lowerMime === 'image/svg+xml') {
    return { valid: false, error: 'Unsupported or insecure attachment file format. SVG files are prohibited.' };
  }

  if (buffer) {
    const magicCheck = inspectMagicBytes(buffer, ext, lowerMime);
    if (!magicCheck.valid) {
      return magicCheck;
    }
  }

  // Generic/missing MIME: strictly require an allowed non-dangerous extension
  if (!lowerMime || lowerMime === 'application/octet-stream') {
    if (ALLOWED_EXTENSIONS.has(ext)) {
      return { valid: true };
    }
    return {
      valid: false,
      error: 'Unsupported file format for generic binary payload. Allowed extensions: documents, media, or archives.'
    };
  }

  // Image MIME check + extension consistency
  if (lowerMime.startsWith('image/')) {
    if (ext && !IMAGE_EXTENSIONS.has(ext)) {
      return { valid: false, error: 'Misleading file extension: File extension does not match image MIME type.' };
    }
    return { valid: true };
  }

  // Video MIME check + extension consistency
  if (lowerMime.startsWith('video/')) {
    if (ext && !VIDEO_EXTENSIONS.has(ext)) {
      return { valid: false, error: 'Misleading file extension: File extension does not match video MIME type.' };
    }
    return { valid: true };
  }

  // Audio MIME check + extension consistency
  if (lowerMime.startsWith('audio/')) {
    if (ext && !AUDIO_EXTENSIONS.has(ext)) {
      return { valid: false, error: 'Misleading file extension: File extension does not match audio MIME type.' };
    }
    return { valid: true };
  }

  // Safe text MIME types
  if (ALLOWED_TEXT_MIMES.has(lowerMime)) {
    if (lowerMime === 'text/csv' && ext && ext !== 'csv' && ext !== 'txt') {
      return { valid: false, error: 'Misleading file extension: Expected .csv or .txt for text/csv MIME type.' };
    }
    if (ext && !DOC_EXTENSIONS.has(ext)) {
      return { valid: false, error: 'Misleading file extension: File extension does not match text document MIME type.' };
    }
    return { valid: true };
  }

  // Exact allowed application MIME types + extension consistency
  if (ALLOWED_MIME_EXACT.has(lowerMime)) {
    if (lowerMime === 'application/pdf' && ext && ext !== 'pdf') {
      return { valid: false, error: 'Misleading file extension: Expected .pdf for application/pdf MIME type.' };
    }
    if ((lowerMime === 'application/zip' || lowerMime === 'application/x-zip-compressed') && ext && ext !== 'zip') {
      return { valid: false, error: 'Misleading file extension: Expected .zip for zip MIME type.' };
    }
    if (ext && !DOC_EXTENSIONS.has(ext)) {
      return { valid: false, error: 'Misleading file extension: File extension does not match document MIME type.' };
    }
    return { valid: true };
  }

  return {
    valid: false,
    error: 'Unsupported attachment file format or misleading MIME type. Allowed: Images, Videos, Audio/Voice notes, and Documents (PDF, Word, Excel, PowerPoint, Text, CSV, Zip).'
  };
}

export interface ConversationDocSnapshot {
  exists: boolean;
  participantUids?: string[];
}

export interface RoomDocSnapshot {
  exists: boolean;
  status?: string;
  hostUserId?: string;
  currentHostUid?: string | null;
  coHostUids?: string[];
  moderatorUids?: string[];
  speakerUids?: string[];
  listenerUids?: string[];
}

/**
 * Evaluates caller authorization to upload attachments to the specified conversation.
 * Ensures PERMISSION_DENIED never becomes an authorization bypass, non-existent groups/rooms
 * are rejected with 404, non-participants are rejected with 403, and direct chats
 * enforce canonical participant identity and optional block validation.
 */
export async function verifyAttachmentAuthorization(params: {
  conversationId: string;
  callerUid: string;
  lookupConversationDoc?: (convId: string) => Promise<ConversationDocSnapshot | null>;
  lookupRoomDoc?: (roomId: string) => Promise<RoomDocSnapshot | null>;
  checkDirectAllowed?: (callerUid: string, otherUid: string) => Promise<{ allowed: boolean; reason?: string }>;
}): Promise<AuthorizationResult> {
  const { conversationId, callerUid, lookupConversationDoc, lookupRoomDoc, checkDirectAllowed } = params;

  if (!callerUid) {
    return { authorized: false, statusCode: 401, reason: 'Authentication required.' };
  }

  const validation = validateConversationId(conversationId);
  if (!validation.valid) {
    return {
      authorized: false,
      statusCode: validation.statusCode || 400,
      reason: validation.error || 'Invalid conversationId format.'
    };
  }

  // 1. Direct Conversation Authorization
  if (validation.type === 'direct') {
    const pairPart = conversationId.slice('direct_'.length);
    let otherUid: string | null = null;

    if (pairPart.startsWith(callerUid + '_')) {
      otherUid = pairPart.slice(callerUid.length + 1);
    } else if (pairPart.endsWith('_' + callerUid)) {
      otherUid = pairPart.slice(0, pairPart.length - (callerUid.length + 1));
    }

    // Requirement 4: Non-participants cannot upload attachments to another conversation
    if (!otherUid || otherUid === callerUid || !/^[a-zA-Z0-9_-]{1,100}$/.test(otherUid)) {
      return {
        authorized: false,
        statusCode: 403,
        reason: 'Forbidden: You are not a participant of this direct conversation.',
      };
    }

    // Enforce canonical sorting getDirectConversationId(callerUid, otherUid)
    const sorted = [callerUid, otherUid].sort();
    const expectedDirectId = `direct_${sorted[0]}_${sorted[1]}`;
    if (conversationId !== expectedDirectId) {
      return {
        authorized: false,
        statusCode: 400,
        reason: 'Invalid direct conversation format: Canonical sorted UID order required.',
      };
    }

    // If a document lookup function is provided, verify against existing document and fail closed on denial
    if (lookupConversationDoc) {
      let doc: ConversationDocSnapshot | null = null;
      try {
        doc = await lookupConversationDoc(conversationId);
      } catch (err: any) {
        return {
          authorized: false,
          statusCode: 403,
          reason: 'Forbidden: Unable to verify conversation participant authorization.',
        };
      }
      if (doc && doc.exists) {
        if (!Array.isArray(doc.participantUids) || !doc.participantUids.includes(callerUid)) {
          return {
            authorized: false,
            statusCode: 403,
            reason: 'Forbidden: You are not an active participant of this conversation.',
          };
        }
      }
    }

    if (checkDirectAllowed) {
      try {
        const directPerm = await checkDirectAllowed(callerUid, otherUid);
        if (!directPerm.allowed) {
          return {
            authorized: false,
            statusCode: 403,
            reason: directPerm.reason || 'Forbidden: Direct communication is restricted between these users.',
          };
        }
      } catch {
        return {
          authorized: false,
          statusCode: 403,
          reason: 'Forbidden: Unable to verify direct communication permission.',
        };
      }
    }

    return {
      authorized: true,
      statusCode: 200,
      reason: 'Authorized direct participant.',
    };
  }

  // 2. Group Conversation Authorization
  if (validation.type === 'group') {
    if (!lookupConversationDoc) {
      return {
        authorized: false,
        statusCode: 403,
        reason: 'Forbidden: Cannot verify group conversation membership without database validation.'
      };
    }

    let doc: ConversationDocSnapshot | null = null;
    try {
      doc = await lookupConversationDoc(conversationId);
    } catch (err: any) {
      // Requirement 6: PERMISSION_DENIED never becomes an unconditional authorization bypass
      return {
        authorized: false,
        statusCode: 403,
        reason: 'Forbidden: You are not authorized as a participant of this conversation.'
      };
    }

    // Requirement 7: NOT_FOUND handling cannot authorize uploads to conversations that do not exist
    if (!doc || !doc.exists) {
      return {
        authorized: false,
        statusCode: 404,
        reason: 'Conversation not found. Cannot upload attachments to non-existent group conversations.'
      };
    }

    // Requirement 4: Non-participants cannot upload attachments to another conversation
    const participants = doc.participantUids || [];
    if (!participants.includes(callerUid)) {
      return {
        authorized: false,
        statusCode: 403,
        reason: 'Forbidden: You are not an active participant of this group conversation.'
      };
    }

    return {
      authorized: true,
      statusCode: 200,
      reason: 'Authorized group participant.'
    };
  }

  // 3. Room Conversation Authorization
  if (validation.type === 'room') {
    if (lookupRoomDoc) {
      if (conversationId === 'room-attachment') {
        return {
          authorized: false,
          statusCode: 400,
          reason: 'Valid active room ID is required for room attachments.',
        };
      }
      let roomDoc: RoomDocSnapshot | null = null;
      try {
        roomDoc = await lookupRoomDoc(conversationId);
      } catch {
        return {
          authorized: false,
          statusCode: 403,
          reason: 'Forbidden: Unable to verify voice room membership.',
        };
      }
      if (!roomDoc || !roomDoc.exists) {
        return {
          authorized: false,
          statusCode: 404,
          reason: 'Voice room not found.',
        };
      }
      if (roomDoc.status === 'closed' || roomDoc.status === 'ended' || roomDoc.status === 'closing') {
        return {
          authorized: false,
          statusCode: 403,
          reason: 'Forbidden: This voice room has ended.',
        };
      }
      const isRoomMember =
        roomDoc.hostUserId === callerUid ||
        roomDoc.currentHostUid === callerUid ||
        (roomDoc.coHostUids || []).includes(callerUid) ||
        (roomDoc.moderatorUids || []).includes(callerUid) ||
        (roomDoc.speakerUids || []).includes(callerUid) ||
        (roomDoc.listenerUids || []).includes(callerUid);

      if (!isRoomMember) {
        return {
          authorized: false,
          statusCode: 403,
          reason: 'Forbidden: You are not a participant of this voice room.',
        };
      }
    }

    return {
      authorized: true,
      statusCode: 200,
      reason: 'Authorized room participant.'
    };
  }

  return {
    authorized: false,
    statusCode: 400,
    reason: 'Unsupported conversation category.'
  };
}
