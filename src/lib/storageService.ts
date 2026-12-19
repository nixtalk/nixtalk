import { auth, db, storage } from './firebase';
import { updateProfile } from 'firebase/auth';
import { doc, setDoc, deleteDoc, serverTimestamp } from 'firebase/firestore';
import { ref, uploadBytes, uploadBytesResumable, getDownloadURL } from 'firebase/storage';
export {
  getOptimizedCloudinaryUrl,
  getOptimizedCloudinaryVideoPoster,
  isCloudinaryDeliveryUrl,
  type CloudinaryTransformPreset,
} from './cloudinaryUrl';

const RECENT_UPLOAD_TTL_MS = 5 * 60 * 1000;
const RECENT_UPLOAD_MAX_ENTRIES = 100;
const recentUploadsCache = new Map<string, { attachment: MediaAttachment; expiresAt: number }>();
const inFlightUploadsCache = new Map<string, Promise<MediaAttachment>>();

export function buildUploadFingerprint(conversationId: string, file: File): string {
  return `${conversationId}:${file.name}:${file.size}:${file.lastModified || 0}:${file.type || ''}`;
}

export function clearRecentUploadCache(): void {
  recentUploadsCache.clear();
  inFlightUploadsCache.clear();
}

function getCachedRecentUpload(key: string, nowMs = Date.now()): MediaAttachment | null {
  const entry = recentUploadsCache.get(key);
  if (!entry) return null;
  if (entry.expiresAt <= nowMs) {
    recentUploadsCache.delete(key);
    return null;
  }
  return entry.attachment;
}

function setCachedRecentUpload(key: string, attachment: MediaAttachment, nowMs = Date.now()): void {
  if (recentUploadsCache.size >= RECENT_UPLOAD_MAX_ENTRIES) {
    for (const [k, v] of recentUploadsCache.entries()) {
      if (v.expiresAt <= nowMs) recentUploadsCache.delete(k);
    }
    if (recentUploadsCache.size >= RECENT_UPLOAD_MAX_ENTRIES) {
      const oldestKey = recentUploadsCache.keys().next().value;
      if (oldestKey) recentUploadsCache.delete(oldestKey);
    }
  }
  recentUploadsCache.set(key, { attachment, expiresAt: nowMs + RECENT_UPLOAD_TTL_MS });
}

export interface UploadResult {
  downloadURL: string;
  provider: 'firebase-storage' | 'cloudinary' | 'app-server' | 'firestore';
  publicId?: string;
  resourceType?: string;
  notice?: string;
}

/**
 * Compresses oversized profile photos (>150 KB) to <=512px JPEG before uploading to Cloudinary
 * so avatars upload fast and conserve storage/bandwidth credits while keeping visual crispness.
 */
export async function compressProfilePhotoIfNeeded(file: File): Promise<File> {
  if (!file || file.size <= 150 * 1024) return file;
  const mime = (file.type || '').toLowerCase().trim().split(';')[0];
  if (!['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/bmp'].includes(mime)) {
    return file;
  }
  if (typeof document === 'undefined' || typeof createImageBitmap === 'undefined') {
    return file;
  }
  try {
    const bitmap = await createImageBitmap(file);
    const maxDim = 512;
    let { width, height } = bitmap;
    if (width > maxDim || height > maxDim) {
      const ratio = Math.min(maxDim / width, maxDim / height);
      width = Math.max(1, Math.round(width * ratio));
      height = Math.max(1, Math.round(height * ratio));
    }
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      bitmap.close();
      return file;
    }
    ctx.drawImage(bitmap, 0, 0, width, height);
    bitmap.close();
    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, 'image/jpeg', 0.82)
    );
    if (blob && blob.size < file.size) {
      const baseName = file.name && /\.[^.]+$/.test(file.name)
        ? file.name.replace(/\.[^.]+$/, '')
        : file.name || `avatar_${Date.now()}`;
      return new File([blob], `${baseName}.jpg`, { type: 'image/jpeg' });
    }
  } catch (err) {
    console.warn('[Avatar Compression Notice]:', err);
  }
  return file;
}

/**
 * Uploads a profile photo directly to Cloudinary via authenticated server-signed
 * UID-scoped parameters (`nixtalk_profiles/{uid}`). Never uses unsigned presets.
 */
export async function uploadProfilePhotoToCloudinary(
  file: File,
  onProgress?: (percent: number) => void,
  uid?: string
): Promise<UploadResult> {
  const result = await uploadMediaSigned(file, 'nixtalk_profiles', onProgress, undefined, uid);
  if (auth.currentUser && result.downloadURL) {
    try {
      await updateProfile(auth.currentUser, { photoURL: result.downloadURL });
    } catch (authErr) {
      console.warn('[Auth Profile Sync Notice]:', authErr);
    }
  }
  return result;
}

/**
 * Uploads a cropped profile photo via authenticated signed Cloudinary or backend Storage fallback,
 * preserving the existing profile picture on failure and reporting actual backend errors.
 */
export async function uploadProfilePhoto(
  uid: string,
  file: File,
  allowServerFallback = true,
  onProgress?: (percent: number) => void
): Promise<UploadResult> {
  if (!file) {
    throw new Error('No image file provided for upload.');
  }

  const lowerMime = (file.type || '').toLowerCase().trim().split(';')[0];
  const ext = file.name.split('.').pop()?.toLowerCase() || '';
  if (lowerMime === 'image/svg+xml' || ext === 'svg') {
    throw new Error('SVG files are not supported for security reasons. Please upload a JPG, PNG, or WebP image.');
  }

  // Validate file type
  const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
  if (!validTypes.includes(lowerMime)) {
    throw new Error('Unsupported file format. Please upload a JPG, PNG, or WebP image.');
  }

  // Validate file size (max 5 MB)
  const maxSize = 5 * 1024 * 1024;
  if (file.size > maxSize) {
    throw new Error('File size exceeds the 5 MB limit.');
  }

  if (auth.currentUser && uid && auth.currentUser.uid !== uid) {
    throw new Error('Forbidden: Profile photo can only be uploaded for your own account.');
  }

  const preparedPhoto = await compressProfilePhotoIfNeeded(file);

  try {
    console.log(`[Photo Upload]: Initiating authenticated signed upload (${preparedPhoto.size} bytes)...`);
    const result = await uploadProfilePhotoToCloudinary(preparedPhoto, onProgress, uid);
    console.log(`[Photo Upload]: Cloudinary upload succeeded!`);
    return result;
  } catch (err: any) {
    const errStatus = typeof err?.status === 'number' ? err.status : 0;
    if ([400, 401, 403, 429].includes(errStatus)) {
      throw err;
    }
    console.warn('[Cloudinary Photo Upload Notice]:', err?.message);

    if (allowServerFallback) {
      console.log('[Photo Upload]: Falling back to authenticated app server profile upload...');
      try {
        const reader = new FileReader();
        const base64Data = await new Promise<string>((resolve, reject) => {
          reader.onload = () => resolve(reader.result as string);
          reader.onerror = () => reject(new Error('Failed to read image file.'));
          reader.readAsDataURL(preparedPhoto);
        });

        const idToken = await auth.currentUser?.getIdToken();
        if (!idToken) {
          throw new Error('Authentication expired. Please sign in again to upload your profile photo.');
        }

        const res = await fetch('/api/upload/profile-photo', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${idToken}`,
          },
          body: JSON.stringify({
            uid,
            imageBase64: base64Data,
            mimeType: (preparedPhoto.type || lowerMime || 'image/jpeg').toLowerCase().trim().split(';')[0],
          }),
        });

        if (!res.ok) {
          const serverErr = await res.json().catch(() => ({}));
          throw new Error(serverErr?.error || `App server returned status ${res.status}`);
        }

        const data = await res.json();
        const downloadUrl = data.downloadUrl;

        if (auth.currentUser && downloadUrl) {
          try {
            await updateProfile(auth.currentUser, { photoURL: downloadUrl });
          } catch (e) {
            // ignore
          }
        }

        if (onProgress) onProgress(100);

        return {
          downloadURL: downloadUrl,
          provider: 'app-server' as any,
        };
      } catch (fallbackErr: any) {
        console.error('[Photo Server Fallback Error]:', fallbackErr);
        throw new Error(fallbackErr?.message || err?.message || 'Failed to upload photo to media server.');
      }
    }

    throw new Error(err?.message || 'Failed to upload photo to media server.');
  }
}

export function isStorageUnavailableUploadError(err: any): boolean {
  const msg = String(err?.message || err || '').toLowerCase();
  if (!msg) return false;
  if (
    msg.includes('svg') ||
    msg.includes('unsupported file format') ||
    msg.includes('exceeds the 5 mb') ||
    msg.includes('forbidden') ||
    msg.includes('authentication expired') ||
    msg.includes('must be authenticated') ||
    msg.includes('no image file')
  ) {
    return false;
  }
  return (
    msg.includes('cloudinary') ||
    msg.includes('configuration missing') ||
    msg.includes('storage service is unavailable') ||
    msg.includes('bucket unavailable') ||
    msg.includes('bucket does not exist') ||
    msg.includes('failed to authorize media upload') ||
    msg.includes('media server') ||
    msg.includes('status 503') ||
    msg.includes('status 500') ||
    msg.includes('storage')
  );
}

async function compressProfilePhotoForFirestore(file: File): Promise<File> {
  const maxBytes = 450 * 1024;
  if (file.size <= maxBytes) return file;
  if (typeof document === 'undefined' || typeof createImageBitmap === 'undefined') {
    return file;
  }

  try {
    const bitmap = await createImageBitmap(file);
    const maxDim = 400;
    let { width, height } = bitmap;
    if (width > maxDim || height > maxDim) {
      const ratio = Math.min(maxDim / width, maxDim / height);
      width = Math.max(1, Math.round(width * ratio));
      height = Math.max(1, Math.round(height * ratio));
    }

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      bitmap.close();
      return file;
    }
    ctx.drawImage(bitmap, 0, 0, width, height);
    bitmap.close();

    for (const quality of [0.82, 0.7, 0.58]) {
      const blob = await new Promise<Blob | null>((resolve) =>
        canvas.toBlob(resolve, 'image/jpeg', quality)
      );
      if (blob && blob.size <= maxBytes) {
        const nextName = file.name.replace(/\.[^.]+$/, '') + '.jpg';
        return new File([blob], nextName, { type: 'image/jpeg' });
      }
    }
  } catch (err) {
    console.warn('[Profile Photo Compression Notice]:', err);
  }
  return file;
}

/**
 * Stores a cropped profile photo in `/profilePhotos/{uid}` in Firestore and serves it via `/api/profile-photo/{uid}`
 * when external object storage (Cloudinary / Firebase Storage bucket) is not provisioned.
 */
export async function uploadProfilePhotoToFirestore(
  uid: string,
  file: File,
  onProgress?: (percent: number) => void
): Promise<UploadResult> {
  if (!file) {
    throw new Error('No image file provided for upload.');
  }

  const lowerMime = (file.type || '').toLowerCase().trim().split(';')[0];
  const ext = file.name.split('.').pop()?.toLowerCase() || '';
  if (lowerMime === 'image/svg+xml' || ext === 'svg') {
    throw new Error('SVG files are not supported for security reasons. Please upload a JPG, PNG, or WebP image.');
  }

  const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
  if (!validTypes.includes(lowerMime)) {
    throw new Error('Unsupported file format. Please upload a JPG, PNG, or WebP image.');
  }

  const maxSize = 5 * 1024 * 1024;
  if (file.size > maxSize) {
    throw new Error('File size exceeds the 5 MB limit.');
  }

  if (!auth.currentUser) {
    throw new Error('Authentication expired. Please sign in again to upload your profile photo.');
  }

  if (uid && auth.currentUser.uid !== uid) {
    throw new Error('Forbidden: Profile photo can only be uploaded for your own account.');
  }

  const targetUid = uid || auth.currentUser.uid;
  const preparedFile = await compressProfilePhotoForFirestore(file);
  const preparedMime = (preparedFile.type || lowerMime || 'image/jpeg').toLowerCase().trim().split(';')[0];

  const dataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () => reject(new Error('Failed to read image file.'));
    reader.readAsDataURL(preparedFile);
  });

  const pureBase64 = String(dataUrl).replace(/^data:image\/\w+;base64,/, '').trim();
  if (!pureBase64 || pureBase64.length > 750000) {
    throw new Error('Profile photo is too large after compression. Please select a smaller image.');
  }

  if (onProgress) onProgress(60);

  await setDoc(doc(db, 'profilePhotos', targetUid), {
    uid: targetUid,
    mimeType: preparedMime === 'image/jpg' ? 'image/jpeg' : preparedMime,
    dataBase64: pureBase64,
    updatedAt: serverTimestamp(),
  });

  const downloadURL = `/api/profile-photo/${encodeURIComponent(targetUid)}?v=${Date.now()}`;

  if (auth.currentUser) {
    try {
      await updateProfile(auth.currentUser, { photoURL: downloadURL });
    } catch {
      // Non-blocking Auth profile sync
    }
  }

  if (onProgress) onProgress(100);

  return {
    downloadURL,
    provider: 'firestore',
  };
}

export interface MediaAttachment {
  type: 'image' | 'video' | 'audio' | 'document';
  url: string;
  name: string;
  size?: string;
  publicId?: string;
  resourceType?: string;
}

/**
 * Uploads a file to Cloudinary using a secure signed request from the backend.
 * Uses XMLHttpRequest to provide real-time progress tracking and cancellation.
 */
export async function uploadMediaSigned(
  file: File,
  folder: 'nixtalk_chats' | 'nixtalk_stories' | 'nixtalk_profiles',
  onProgress?: (percent: number) => void,
  conversationId?: string,
  userId?: string,
  onTask?: (task: any) => void
): Promise<UploadResult> {
  if (!file) throw new Error('No file provided for upload.');
  if (folder === 'nixtalk_chats' && (!conversationId || conversationId === 'room-attachment')) {
    throw new Error('A valid conversationId or roomId is required for chat media uploads.');
  }

  const detected = detectAttachmentType(file);
  if (!detected.isSupported) {
    throw new Error(detected.rejectionReason || 'Unsupported attachment file format.');
  }

  // 1. Get signature from backend
  const idToken = await auth.currentUser?.getIdToken();
  if (!idToken) throw new Error('User must be authenticated to upload media.');

  const resourceType =
    detected.type === 'video' || detected.type === 'audio'
      ? 'video'
      : detected.type === 'image'
      ? 'image'
      : 'auto';

  const signResponse = await fetch('/api/media/sign', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${idToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      folder,
      ...(conversationId ? { conversationId } : {}),
      ...(userId ? { userId } : {}),
      fileName: file.name,
      mimeType: detected.mimeType,
      fileSize: file.size,
      resourceType,
    }),
  });

  if (!signResponse.ok) {
    const signErr = await signResponse.json().catch(() => ({}));
    const err = Object.assign(
      new Error(signErr.error || 'Failed to authorize media upload.'),
      { status: signResponse.status }
    );
    throw err;
  }

  const {
    signature,
    timestamp,
    cloudName,
    apiKey,
    folder: signedFolder,
    resourceType: signedResourceType,
  } = await signResponse.json();

  // 2. Perform signed upload to Cloudinary
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    const uploadResourceType = signedResourceType || resourceType;

    const url = `https://api.cloudinary.com/v1_1/${cloudName}/${uploadResourceType}/upload`;

    xhr.open('POST', url, true);

    if (onTask) {
      onTask({
        cancel: () => {
          try {
            xhr.abort();
          } catch {
            // ignore
          }
        },
      });
    }

    xhr.upload.onprogress = (event) => {
      if (event.lengthComputable && onProgress) {
        const percent = Math.round((event.loaded / event.total) * 100);
        onProgress(percent);
      }
    };

    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        try {
          const response = JSON.parse(xhr.responseText);
          resolve({
            downloadURL: response.secure_url,
            provider: 'cloudinary',
            publicId: response.public_id,
            resourceType: response.resource_type,
          });
        } catch (e) {
          reject(new Error('Invalid response from media server.'));
        }
      } else {
        try {
          const errData = JSON.parse(xhr.responseText);
          reject(
            Object.assign(
              new Error(errData.error?.message || `Upload failed with status ${xhr.status}`),
              { status: xhr.status }
            )
          );
        } catch (e) {
          reject(
            Object.assign(new Error(`Media upload failed (${xhr.status})`), { status: xhr.status })
          );
        }
      }
    };

    xhr.onerror = () => reject(new Error('Network error during media upload.'));
    xhr.onabort = () => reject(new Error('Upload was canceled.'));

    const formData = new FormData();
    formData.append('file', file);
    formData.append('api_key', apiKey);
    formData.append('timestamp', String(timestamp));
    formData.append('signature', signature);
    formData.append('folder', signedFolder || folder);

    xhr.send(formData);
  });
}

/**
 * Compress oversized raster images (>900KB) client-side before upload so gallery photos send in <500ms on mobile.
 */
async function compressImageIfNeeded(file: File): Promise<File> {
  if (!file || file.size <= 900 * 1024) return file;
  const mime = (file.type || '').toLowerCase();
  if (!['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/bmp'].includes(mime)) {
    return file;
  }
  if (typeof document === 'undefined') {
    return file;
  }

  try {
    let drawSource: CanvasImageSource | null = null;
    let width = 0;
    let height = 0;
    let cleanup: (() => void) | null = null;

    if (typeof createImageBitmap === 'function') {
      try {
        const bitmap = await createImageBitmap(file);
        drawSource = bitmap;
        width = bitmap.width;
        height = bitmap.height;
        cleanup = () => {
          try { bitmap.close(); } catch {}
        };
      } catch {
        drawSource = null;
      }
    }

    if (!drawSource && typeof URL !== 'undefined' && typeof Image !== 'undefined') {
      const objUrl = URL.createObjectURL(file);
      try {
        const img = await new Promise<HTMLImageElement>((resolve, reject) => {
          const el = new Image();
          el.onload = () => resolve(el);
          el.onerror = () => reject(new Error('Image decode failed'));
          el.src = objUrl;
        });
        drawSource = img;
        width = img.naturalWidth || img.width;
        height = img.naturalHeight || img.height;
      } finally {
        URL.revokeObjectURL(objUrl);
      }
    }

    if (!drawSource || !width || !height) {
      cleanup?.();
      return file;
    }

    const maxDim = 1920;
    if (width > maxDim || height > maxDim) {
      const ratio = Math.min(maxDim / width, maxDim / height);
      width = Math.round(width * ratio);
      height = Math.round(height * ratio);
    }

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      cleanup?.();
      return file;
    }
    ctx.drawImage(drawSource, 0, 0, width, height);
    cleanup?.();

    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, 'image/jpeg', 0.85)
    );
    if (blob && blob.size < file.size) {
      const baseName = file.name && /\.[^.]+$/.test(file.name)
        ? file.name.replace(/\.[^.]+$/, '')
        : file.name || `photo_${Date.now()}`;
      return new File([blob], `${baseName}.jpg`, { type: 'image/jpeg' });
    }
  } catch (err) {
    console.warn('[Image Compression Notice]:', err);
  }
  return file;
}

/**
 * Detects attachment media category and validates MIME types and extensions.
 * Accurately recognizes mobile gallery photos (JPG, PNG, WebP, HEIC, JFIF), videos (MP4, MOV, MKV, WebM),
 * voice notes (WEBM, M4A, MP3, OGG, AAC, OPUS, WAV), and documents (PDF, DOC, DOCX, TXT, CSV).
 */
export function detectAttachmentType(file: File): {
  type: 'image' | 'video' | 'audio' | 'document';
  mimeType: string;
  isSupported: boolean;
  rejectionReason?: string;
} {
  const mime = (file.type || '').toLowerCase().trim().split(';')[0];
  const ext = file.name.split('.').pop()?.toLowerCase() || '';

  if (mime === 'image/svg+xml' || ext === 'svg') {
    return {
      type: 'image',
      mimeType: mime || 'image/svg+xml',
      isSupported: false,
      rejectionReason: 'SVG files are not supported for security reasons. Please choose a JPG, PNG, WebP, or GIF image instead.',
    };
  }

  const dangerousExts = new Set([
    'exe', 'bat', 'cmd', 'sh', 'php', 'py', 'pl', 'jar', 'vbs', 'scr', 'msi',
    'com', 'pif', 'ps1', 'html', 'htm', 'xhtml', 'hta', 'js', 'mjs', 'cjs', 'dll', 'so',
  ]);
  if (
    dangerousExts.has(ext) ||
    mime === 'text/html' ||
    mime === 'application/xhtml+xml' ||
    mime === 'text/javascript' ||
    mime === 'application/javascript' ||
    mime === 'application/x-msdownload'
  ) {
    return {
      type: 'document',
      mimeType: mime || 'application/octet-stream',
      isSupported: false,
      rejectionReason: 'HTML, script, and executable files are not supported for security reasons.',
    };
  }

  const imageExts = ['jpg', 'jpeg', 'png', 'webp', 'jfif', 'gif', 'bmp', 'heic', 'heif', 'avif'];
  const videoExts = ['mp4', 'mov', 'avi', 'mkv', 'm4v', '3gp', '3gpp', 'flv'];
  const audioExts = ['mp3', 'wav', 'ogg', 'm4a', 'aac', 'weba', 'opus', 'amr', 'caf'];
  const docExts = ['pdf', 'doc', 'docx', 'txt', 'csv', 'zip', 'ppt', 'pptx', 'xls', 'xlsx'];

  // Priority 1: Audio detection - any audio mime, voice note naming, or audio extension MUST be audio!
  const isAudio =
    mime.startsWith('audio/') ||
    file.name.toLowerCase().includes('voice_note') ||
    file.name.toLowerCase().includes('voicenote') ||
    audioExts.includes(ext) ||
    (ext === 'webm' && (mime.startsWith('audio') || !mime.startsWith('video/')));

  const isImage = !isAudio && (mime.startsWith('image/') || imageExts.includes(ext));
  const isVideo = !isAudio && !isImage && (mime.startsWith('video/') || videoExts.includes(ext) || (ext === 'webm' && mime.startsWith('video/')));
  const safeTextMimes = new Set(['text/plain', 'text/csv', 'text/tab-separated-values', 'text/rtf', 'text/markdown']);
  const isDoc =
    !isImage &&
    !isVideo &&
    !isAudio &&
    (mime.includes('pdf') ||
      mime.includes('word') ||
      mime.includes('document') ||
      mime.includes('spreadsheet') ||
      mime.includes('presentation') ||
      safeTextMimes.has(mime) ||
      mime.includes('csv') ||
      docExts.includes(ext));

  if (isAudio) {
    let normalizedMime = mime;
    if (!normalizedMime || normalizedMime === 'application/octet-stream') {
      if (ext === 'm4a') normalizedMime = 'audio/mp4';
      else if (ext === 'mp3') normalizedMime = 'audio/mpeg';
      else if (ext === 'wav') normalizedMime = 'audio/wav';
      else if (ext === 'ogg') normalizedMime = 'audio/ogg';
      else if (ext === 'aac') normalizedMime = 'audio/aac';
      else normalizedMime = 'audio/webm';
    }
    return { type: 'audio', mimeType: normalizedMime, isSupported: true };
  }
  if (isImage) {
    let normalizedMime = mime || 'image/jpeg';
    if (ext === 'jfif' || ext === 'jpg' || ext === 'jpeg') normalizedMime = 'image/jpeg';
    else if (ext === 'png') normalizedMime = 'image/png';
    else if (ext === 'webp') normalizedMime = 'image/webp';
    else if (ext === 'heic' || ext === 'heif') normalizedMime = 'image/heic';
    return { type: 'image', mimeType: normalizedMime, isSupported: true };
  }
  if (isVideo) {
    let normalizedMime = mime;
    if (!normalizedMime || normalizedMime === 'application/octet-stream') {
      if (ext === 'mov') normalizedMime = 'video/quicktime';
      else if (ext === 'mkv') normalizedMime = 'video/x-matroska';
      else if (ext === 'webm') normalizedMime = 'video/webm';
      else normalizedMime = 'video/mp4';
    }
    return { type: 'video', mimeType: normalizedMime, isSupported: true };
  }
  if (isDoc) {
    let normalizedMime = mime;
    if (!normalizedMime || normalizedMime === 'application/octet-stream') {
      if (ext === 'pdf') normalizedMime = 'application/pdf';
      else if (ext === 'doc') normalizedMime = 'application/msword';
      else if (ext === 'docx') normalizedMime = 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
      else if (ext === 'txt') normalizedMime = 'text/plain';
      else if (ext === 'csv') normalizedMime = 'text/csv';
      else if (ext === 'zip') normalizedMime = 'application/zip';
      else normalizedMime = 'application/pdf';
    }
    return { type: 'document', mimeType: normalizedMime, isSupported: true };
  }

  return { type: 'document', mimeType: mime || 'application/octet-stream', isSupported: false };
}

/**
 * Uploads a file directly to Firebase Storage with fast atomic path for voice/small media
 * and activity-based stall detection for large mobile videos & PDFs.
 */
export async function uploadToFirebaseStorage(
  file: File,
  conversationId: string,
  onProgress?: (percent: number) => void,
  onTask?: (task: any) => void
): Promise<UploadResult> {
  const currentUser = auth.currentUser;
  if (!currentUser) {
    throw new Error('Authentication expired. Please sign in again to upload files.');
  }

  const { mimeType } = detectAttachmentType(file);
  const sanitizeFileName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
  const storagePath = `chat-attachments/${conversationId}/${currentUser.uid}_${Date.now()}_${sanitizeFileName}`;
  const storageRef = ref(storage, storagePath);

  // Fast direct atomic upload for voice notes and files under 1.5 MB
  if (file.size < 1.5 * 1024 * 1024) {
    try {
      const uploadPromise = uploadBytes(storageRef, file, {
        contentType: mimeType,
        customMetadata: {
          uploaderUid: currentUser.uid,
          conversationId,
          originalName: file.name,
        },
      });

      const timeoutPromise = new Promise<never>((_, reject) =>
        setTimeout(() => reject(new Error('Fast upload timed out')), 12000)
      );

      const snapshot = await Promise.race([uploadPromise, timeoutPromise]);
      if (onProgress) onProgress(100);
      const downloadURL = await getDownloadURL(snapshot.ref);
      return { downloadURL, provider: 'firebase-storage' };
    } catch (directErr: any) {
      if (
        directErr?.code === 'storage/unauthorized' ||
        String(directErr?.message || '').includes('Permission denied')
      ) {
        throw new Error('Permission denied. You do not have access to this conversation or the file is too large.');
      }
      console.warn('[Storage]: Direct upload fallback notice, trying resumable:', directErr?.message || directErr);
    }
  }

  return new Promise((resolve, reject) => {
    const uploadTask = uploadBytesResumable(storageRef, file, {
      contentType: mimeType,
      customMetadata: {
        uploaderUid: currentUser.uid,
        conversationId,
        originalName: file.name,
      },
    });

    if (onTask) onTask(uploadTask);

    let lastBytes = -1;
    let stallTimer: any = null;
    const resetStallTimer = () => {
      if (stallTimer) clearTimeout(stallTimer);
      stallTimer = setTimeout(() => {
        uploadTask.cancel();
        reject(new Error('Upload stalled due to slow network. Please retry.'));
      }, 30000);
    };

    const hardCapTimer = setTimeout(() => {
      uploadTask.cancel();
      reject(new Error('Upload timed out after 120s. Please retry on a stronger connection.'));
    }, 120000);

    resetStallTimer();

    uploadTask.on(
      'state_changed',
      (snapshot) => {
        if (snapshot.bytesTransferred > lastBytes) {
          lastBytes = snapshot.bytesTransferred;
          resetStallTimer();
        }
        if (snapshot.totalBytes > 0 && onProgress) {
          const percent = Math.round((snapshot.bytesTransferred / snapshot.totalBytes) * 100);
          onProgress(percent);
        }
      },
      (error) => {
        if (stallTimer) clearTimeout(stallTimer);
        clearTimeout(hardCapTimer);
        console.error('[Firebase Storage Error]:', error);

        if (error.code === 'storage/unauthorized') {
          reject(new Error('Permission denied. You do not have access to this conversation or the file is too large.'));
        } else if (error.code === 'storage/canceled') {
          reject(new Error('Upload was canceled.'));
        } else if (error.code === 'storage/quota-exceeded') {
          reject(new Error('Storage quota exceeded. Please contact support.'));
        } else {
          reject(new Error(error.message || 'Firebase Storage upload failed.'));
        }
      },
      async () => {
        if (stallTimer) clearTimeout(stallTimer);
        clearTimeout(hardCapTimer);
        try {
          const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);
          resolve({
            downloadURL,
            provider: 'firebase-storage',
          });
        } catch (urlErr) {
          reject(urlErr);
        }
      }
    );
  });
}

/**
 * Streaming multipart/form-data upload to app server with live XHR progress (no base64 413 overhead).
 */
async function uploadAttachmentViaAppServer(
  file: File,
  conversationId: string,
  mimeType: string,
  onProgress?: (percent: number) => void,
  onTask?: (task: any) => void
): Promise<UploadResult> {
  const idToken = await auth.currentUser?.getIdToken().catch(() => null);
  if (!idToken) {
    throw new Error('Authentication required for attachment upload.');
  }

  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open('POST', '/api/upload/chat-attachment', true);
    xhr.setRequestHeader('Authorization', `Bearer ${idToken}`);
    xhr.timeout = 90000;

    if (onTask) {
      onTask({
        cancel: () => {
          try { xhr.abort(); } catch {}
        },
      });
    }

    if (xhr.upload && onProgress) {
      xhr.upload.onprogress = (event) => {
        if (event.lengthComputable) {
          onProgress(Math.round((event.loaded / event.total) * 100));
        }
      };
    }

    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        try {
          const data = JSON.parse(xhr.responseText);
          if (data.downloadUrl) {
            if (onProgress) onProgress(100);
            resolve({
              downloadURL: data.downloadUrl,
              provider: 'app-server',
            });
            return;
          }
        } catch {
          // fall through
        }
      }
      let errMsg = `Server upload failed (${xhr.status})`;
      try {
        const parsed = JSON.parse(xhr.responseText);
        if (parsed?.error) errMsg = parsed.error;
      } catch {
        // ignore
      }
      reject(new Error(errMsg));
    };

    xhr.onerror = () => reject(new Error('Network error while uploading attachment.'));
    xhr.ontimeout = () => reject(new Error('Attachment upload timed out.'));
    xhr.onabort = () => reject(new Error('Upload was canceled.'));

    const formData = new FormData();
    formData.append('conversationId', conversationId);
    formData.append('fileName', file.name);
    formData.append('mimeType', mimeType);
    formData.append('file', file);
    xhr.send(formData);
  });
}

/**
 * Validates, compresses large gallery images, and uploads a chat/room media attachment (Voice, PDF, Image, Video).
 * Uses signed Cloudinary uploads as the primary provider without attempting unprovisioned Firebase Storage first,
 * falling back to the authenticated App Server multipart endpoint only if Cloudinary is unavailable.
 */
export async function uploadMessageAttachment(
  rawFile: File,
  conversationId: string,
  onProgress?: (percent: number) => void,
  onTask?: (task: any) => void
): Promise<MediaAttachment> {
  if (!rawFile) throw new Error('No file provided for attachment upload.');
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    throw new Error('You appear to be offline. Check your connection and tap Retry.');
  }

  // 1. Validate MIME type & file extension
  const { type, mimeType, isSupported, rejectionReason } = detectAttachmentType(rawFile);
  if (!isSupported) {
    throw new Error(rejectionReason || 'Unsupported file format. Allowed: Images, Videos (MP4, MOV, WebM), Voice/Audio, Documents (PDF, DOC, DOCX, TXT, CSV).');
  }

  // 2. Validate max file size (15 MB)
  const MAX_ATTACHMENT_SIZE = 15 * 1024 * 1024;
  if (rawFile.size > MAX_ATTACHMENT_SIZE) {
    throw new Error('Attachment file size exceeds the 15 MB limit.');
  }

  // 3. Optimize large gallery images so mobile photos upload near-instantly
  const uploadFingerprint = buildUploadFingerprint(conversationId, rawFile);
  const cachedDuplicate = getCachedRecentUpload(uploadFingerprint);
  if (cachedDuplicate) {
    if (onProgress) onProgress(100);
    return cachedDuplicate;
  }

  const existingInFlight = inFlightUploadsCache.get(uploadFingerprint);
  if (existingInFlight) {
    return existingInFlight;
  }

  const uploadPromise = (async (): Promise<MediaAttachment> => {
    const file = type === 'image' ? await compressImageIfNeeded(rawFile) : rawFile;

    const formattedSize = file.size >= 1024 * 1024
      ? `${(file.size / (1024 * 1024)).toFixed(1)} MB`
      : `${Math.max(1, Math.round(file.size / 1024))} KB`;

    const effectiveMimeType = file.type || mimeType;

    // 4. Strategy 1 (Primary): Signed Cloudinary Upload
    try {
      const cloudResult = await uploadMediaSigned(
        file,
        'nixtalk_chats',
        onProgress,
        conversationId,
        undefined,
        onTask
      );
      const attachment: MediaAttachment = {
        type,
        url: cloudResult.downloadURL,
        name: file.name,
        size: formattedSize,
        ...(cloudResult.publicId ? { publicId: cloudResult.publicId } : {}),
        ...(cloudResult.resourceType ? { resourceType: cloudResult.resourceType } : {}),
      };
      setCachedRecentUpload(uploadFingerprint, attachment);
      return attachment;
    } catch (cloudErr: any) {
      const msg = String(cloudErr?.message || '');
      const lowerMsg = msg.toLowerCase();
      const errStatus = typeof cloudErr?.status === 'number' ? cloudErr.status : 0;
      const isCanceled =
        lowerMsg.includes('canceled') ||
        lowerMsg.includes('cancelled');
      const isHardRejection =
        [400, 401, 403, 429].includes(errStatus) ||
        lowerMsg.includes('forbidden') ||
        lowerMsg.includes('permission denied') ||
        lowerMsg.includes('unauthorized') ||
        lowerMsg.includes('not a participant') ||
        lowerMsg.includes('not an active member') ||
        lowerMsg.includes('blocked') ||
        lowerMsg.includes('must be authenticated');
      if (isCanceled || isHardRejection) {
        throw cloudErr;
      }
      console.warn('[Attachment Upload Notice]: Cloudinary unavailable, trying App Server multipart upload:', msg);
    }

    // 5. Strategy 2 (Fallback): Multipart/form-data streaming upload to App Server
    try {
      const serverResult = await uploadAttachmentViaAppServer(file, conversationId, effectiveMimeType, onProgress, onTask);
      const attachment: MediaAttachment = {
        type,
        url: serverResult.downloadURL,
        name: file.name,
        size: formattedSize,
      };
      setCachedRecentUpload(uploadFingerprint, attachment);
      return attachment;
    } catch (serverErr: any) {
      if (serverErr?.message?.includes('canceled')) throw serverErr;
      console.error('[Attachment Upload Error]: All upload endpoints failed:', serverErr);
      throw new Error(serverErr?.message || 'Upload failed. Please check your internet connection and tap Retry.');
    }
  })().finally(() => {
    inFlightUploadsCache.delete(uploadFingerprint);
  });

  inFlightUploadsCache.set(uploadFingerprint, uploadPromise);
  return uploadPromise;
}

export function extractCloudinaryAssetFromUrl(downloadUrl: string): {
  publicId: string;
  resourceType: 'image' | 'video' | 'raw';
} | null {
  if (!downloadUrl || !downloadUrl.includes('res.cloudinary.com')) return null;
  try {
    const parsed = new URL(downloadUrl);
    if (parsed.hostname !== 'res.cloudinary.com' && !parsed.hostname.endsWith('.cloudinary.com')) {
      return null;
    }
    const parts = parsed.pathname.split('/').filter(Boolean);
    // Expected: /<cloudName>/<resourceType>/upload/[v<version>/]<publicId>[.<ext>]
    const uploadIdx = parts.indexOf('upload');
    if (uploadIdx < 2 || uploadIdx + 1 >= parts.length) return null;
    const rawResourceType = parts[uploadIdx - 1];
    const resourceType: 'image' | 'video' | 'raw' =
      rawResourceType === 'video' ? 'video' : rawResourceType === 'raw' ? 'raw' : 'image';
    let tailParts = parts.slice(uploadIdx + 1);
    if (tailParts[0] && /^v\d+$/.test(tailParts[0])) {
      tailParts = tailParts.slice(1);
    }
    if (tailParts.length === 0) return null;
    let publicId = decodeURIComponent(tailParts.join('/'));
    if (resourceType !== 'raw') {
      publicId = publicId.replace(/\.[^./]+$/, '');
    }
    return publicId ? { publicId, resourceType } : null;
  } catch {
    return null;
  }
}

/**
 * Cleans up orphaned Cloudinary, app-server, or Firebase Storage files after failed message creation or cancelled uploads.
 */
export async function deleteOrphanedAttachment(
  conversationId: string,
  downloadUrl: string,
  attachmentMeta?: { publicId?: string; resourceType?: string }
): Promise<void> {
  if (!conversationId) return;

  const hasCloudinaryInfo =
    Boolean(attachmentMeta?.publicId) || Boolean(downloadUrl && downloadUrl.includes('res.cloudinary.com'));

  // 1. If it's a Cloudinary asset (or carries Cloudinary publicId)
  if (hasCloudinaryInfo) {
    try {
      const idToken = await auth.currentUser?.getIdToken();
      if (!idToken) return;

      const derived = downloadUrl ? extractCloudinaryAssetFromUrl(downloadUrl) : null;
      const publicId = attachmentMeta?.publicId || derived?.publicId;
      const rawResourceType = attachmentMeta?.resourceType || derived?.resourceType || 'image';
      const resourceType = ['image', 'video', 'raw'].includes(rawResourceType)
        ? rawResourceType
        : 'image';

      if (!publicId) return;

      await fetch('/api/upload/delete-attachment', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${idToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          conversationId,
          publicId,
          resourceType,
          downloadUrl,
        }),
      });
    } catch (err) {
      console.warn('[Cloudinary Orphaned Attachment Cleanup Notice]:', err);
    }
    return;
  }

  if (!downloadUrl) return;

  // 2. If it's a server-stored attachment (/uploads/attachments/...)
  if (downloadUrl.includes('/uploads/attachments/')) {
    try {
      const idToken = await auth.currentUser?.getIdToken();
      if (!idToken) return;

      const fileNameWithSig = downloadUrl.split('/').pop() || '';
      const fileName = fileNameWithSig.split('?')[0];

      await fetch('/api/upload/delete-attachment', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${idToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          conversationId,
          fileName,
        }),
      });
    } catch (err) {
      console.warn('[Orphaned Attachment Cleanup Notice]:', err);
    }
  }

  // 3. If it's a legacy Firebase Storage file (contains firebasestorage.googleapis.com)
  if (downloadUrl.includes('firebasestorage.googleapis.com')) {
    try {
      const storageRef = ref(storage, downloadUrl);
      const { deleteObject } = await import('firebase/storage');
      await deleteObject(storageRef);
    } catch (err) {
      console.warn('[Firebase Storage Orphaned Cleanup Notice]:', err);
    }
  }
}

/**
 * Removes the profile photo (sets photoURL to empty string in Auth and cleans up Firestore photo payload).
 */
export async function removeProfilePhoto(): Promise<void> {
  try {
    if (auth.currentUser) {
      await updateProfile(auth.currentUser, {
        photoURL: '',
      });
      await deleteDoc(doc(db, 'profilePhotos', auth.currentUser.uid)).catch(() => {});
    }
  } catch (error: any) {
    console.error('Error removing profile photo:', error);
    throw new Error(error?.message || 'Failed to remove profile photo.');
  }
}

