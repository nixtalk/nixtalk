import {
  FirestoreMessage,
  generateClientMessageId,
} from './messagingService';
import { detectAttachmentType } from './storageService';

export type MediaQueueKind = 'image' | 'video' | 'audio' | 'document';
export type MediaQueueSource = 'gallery' | 'camera' | 'video' | 'document' | 'paste';
export type MediaQueueItemStatus = 'queued' | 'uploading' | 'sent' | 'failed';

export const MAX_MEDIA_QUEUE_ITEMS = 20;
export const MAX_ATTACHMENT_SIZE_BYTES = 15 * 1024 * 1024;

export interface MediaQueueItem {
  id: string;
  clientMessageId: string;
  file: File;
  kind: MediaQueueKind;
  previewUrl: string;
  name: string;
  sizeBytes: number;
  formattedSize: string;
  durationSec?: number;
  status: MediaQueueItemStatus;
  progress: number;
  error?: string | null;
  uploadedAttachment?: FirestoreMessage['attachment'] | null;
  source: MediaQueueSource;
}

export interface RejectedMediaSelection {
  name: string;
  reason: string;
}

export function formatFileSize(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '1 KB';
  if (bytes >= 1024 * 1024) {
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }
  return `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

export function createQueueItemId(): string {
  const rand =
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID().replace(/-/g, '').slice(0, 10)
      : Math.random().toString(36).slice(2, 12);
  return `mqi_${Date.now().toString(36)}_${rand}`;
}

export function validateAndClassifyMediaFile(file: File): {
  valid: boolean;
  kind: MediaQueueKind;
  reason?: string;
} {
  if (!file) {
    return { valid: false, kind: 'document', reason: 'No file selected.' };
  }
  const detected = detectAttachmentType(file);
  if (!detected.isSupported) {
    return {
      valid: false,
      kind: detected.type,
      reason:
        detected.rejectionReason ||
        'Unsupported format. Allowed: Images (JPG, PNG, WebP, HEIC), Videos (MP4, MOV, MKV, WebM), Audio, PDF, DOCX, TXT, CSV.',
    };
  }
  if (file.size > MAX_ATTACHMENT_SIZE_BYTES) {
    return {
      valid: false,
      kind: detected.type,
      reason: `${file.name} exceeds the 15 MB size limit.`,
    };
  }
  if (file.size <= 0) {
    return {
      valid: false,
      kind: detected.type,
      reason: `${file.name} appears to be empty.`,
    };
  }
  return { valid: true, kind: detected.type };
}

export function createSafeObjectUrl(file: File): string {
  try {
    if (typeof URL !== 'undefined' && typeof URL.createObjectURL === 'function') {
      return URL.createObjectURL(file);
    }
  } catch {
    // ignore in non-DOM test runtimes
  }
  return '';
}

export function revokeSafeObjectUrl(url?: string | null): void {
  if (!url || !url.startsWith('blob:')) return;
  try {
    if (typeof URL !== 'undefined' && typeof URL.revokeObjectURL === 'function') {
      URL.revokeObjectURL(url);
    }
  } catch {
    // ignore
  }
}

export function appendFilesToMediaQueue(params: {
  existing: MediaQueueItem[];
  files: File[];
  source: MediaQueueSource;
  maxItems?: number;
  createPreviewUrl?: (file: File) => string;
}): {
  nextQueue: MediaQueueItem[];
  addedCount: number;
  rejected: RejectedMediaSelection[];
  truncatedCount: number;
} {
  const {
    existing,
    files,
    source,
    maxItems = MAX_MEDIA_QUEUE_ITEMS,
    createPreviewUrl = createSafeObjectUrl,
  } = params;

  const rejected: RejectedMediaSelection[] = [];
  const nextQueue = [...existing];
  let addedCount = 0;
  let truncatedCount = 0;

  for (const file of files) {
    if (!file) continue;

    if (nextQueue.length >= maxItems) {
      truncatedCount += 1;
      continue;
    }

    const check = validateAndClassifyMediaFile(file);
    if (!check.valid) {
      rejected.push({
        name: file.name || 'File',
        reason: check.reason || 'Unsupported file.',
      });
      continue;
    }

    const previewUrl =
      check.kind === 'image' || check.kind === 'video' || check.kind === 'audio'
        ? createPreviewUrl(file)
        : '';

    nextQueue.push({
      id: createQueueItemId(),
      clientMessageId: generateClientMessageId(),
      file,
      kind: check.kind,
      previewUrl,
      name: file.name || `attachment_${Date.now()}`,
      sizeBytes: file.size,
      formattedSize: formatFileSize(file.size),
      status: 'queued',
      progress: 0,
      error: null,
      uploadedAttachment: null,
      source,
    });
    addedCount += 1;
  }

  return {
    nextQueue,
    addedCount,
    rejected,
    truncatedCount,
  };
}

export function removeMediaQueueItem(
  queue: MediaQueueItem[],
  itemId: string
): {
  nextQueue: MediaQueueItem[];
  removedItem: MediaQueueItem | null;
} {
  const target = queue.find(item => item.id === itemId) || null;
  if (!target) {
    return { nextQueue: queue, removedItem: null };
  }
  return {
    nextQueue: queue.filter(item => item.id !== itemId),
    removedItem: target,
  };
}

export function revokeMediaQueueUrls(items: MediaQueueItem[]): void {
  for (const item of items) {
    revokeSafeObjectUrl(item.previewUrl);
  }
}

export function computeOverallQueueProgress(items: MediaQueueItem[]): number {
  if (!items || items.length === 0) return 0;
  const total = items.reduce((sum, item) => {
    if (item.status === 'sent') return sum + 100;
    if (item.status === 'uploading') return sum + Math.max(0, Math.min(100, item.progress));
    return sum;
  }, 0);
  return Math.round(total / items.length);
}

export function supportsMultipleFileInput(): boolean {
  if (typeof document === 'undefined') return true;
  const input = document.createElement('input');
  return 'multiple' in input;
}

export function collectConversationImageGallery(messages: FirestoreMessage[]): Array<{
  url: string;
  name?: string;
  senderName?: string;
  messageId: string;
}> {
  const gallery: Array<{
    url: string;
    name?: string;
    senderName?: string;
    messageId: string;
  }> = [];

  for (const m of messages) {
    if (!m || m.isDeleted) continue;
    if (m.attachment?.type === 'image' && m.attachment.url) {
      gallery.push({
        url: m.attachment.url,
        name: m.attachment.name,
        senderName: m.senderName,
        messageId: m.id,
      });
    }
  }

  return gallery;
}
