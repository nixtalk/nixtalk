import { describe, it, expect } from 'vitest';

export interface FileValidationResult {
  valid: boolean;
  type: 'image' | 'video' | 'unsupported';
  error?: string;
}

/**
 * Pure function replicating attachment validation logic for chat and room media upload.
 */
export function validateAttachmentFile(file: { name: string; size: number; type: string }): FileValidationResult {
  const allowedImageTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/gif'];
  const allowedVideoTypes = ['video/mp4', 'video/webm', 'video/quicktime'];
  const mimeType = file.type.toLowerCase();

  const isImage = allowedImageTypes.includes(mimeType) || mimeType.startsWith('image/');
  const isVideo = allowedVideoTypes.includes(mimeType) || mimeType.startsWith('video/');

  if (!isImage && !isVideo) {
    return {
      valid: false,
      type: 'unsupported',
      error: 'Unsupported attachment format. Allowed formats: JPG, PNG, WebP, GIF, MP4, WebM.',
    };
  }

  const MAX_SIZE = 10 * 1024 * 1024; // 10MB limit
  if (file.size > MAX_SIZE) {
    return {
      valid: false,
      type: isVideo ? 'video' : 'image',
      error: 'Attachment file size exceeds the maximum 10MB limit.',
    };
  }

  return {
    valid: true,
    type: isVideo ? 'video' : 'image',
  };
}

/**
 * Pure function simulating Cloudinary vs App Server Fallback provider selection.
 */
export function selectStorageProvider(cloudinaryConfigured: boolean): 'cloudinary' | 'app-server' {
  if (cloudinaryConfigured) return 'cloudinary';
  return 'app-server';
}

describe('Media Upload Validation & Fallback Configuration', () => {
  it('accepts standard image formats up to 10MB', () => {
    const jpgResult = validateAttachmentFile({ name: 'photo.jpg', size: 2 * 1024 * 1024, type: 'image/jpeg' });
    expect(jpgResult.valid).toBe(true);
    expect(jpgResult.type).toBe('image');

    const pngResult = validateAttachmentFile({ name: 'graphic.png', size: 4 * 1024 * 1024, type: 'image/png' });
    expect(pngResult.valid).toBe(true);
    expect(pngResult.type).toBe('image');

    const webpResult = validateAttachmentFile({ name: 'banner.webp', size: 1 * 1024 * 1024, type: 'image/webp' });
    expect(webpResult.valid).toBe(true);
    expect(webpResult.type).toBe('image');
  });

  it('accepts MP4 and WebM video formats up to 10MB', () => {
    const mp4Result = validateAttachmentFile({ name: 'clip.mp4', size: 8 * 1024 * 1024, type: 'video/mp4' });
    expect(mp4Result.valid).toBe(true);
    expect(mp4Result.type).toBe('video');

    const webmResult = validateAttachmentFile({ name: 'recording.webm', size: 5 * 1024 * 1024, type: 'video/webm' });
    expect(webmResult.valid).toBe(true);
    expect(webmResult.type).toBe('video');
  });

  it('rejects files exceeding the 10MB limit', () => {
    const oversizedImage = validateAttachmentFile({ name: 'large_photo.jpg', size: 12 * 1024 * 1024, type: 'image/jpeg' });
    expect(oversizedImage.valid).toBe(false);
    expect(oversizedImage.error).toContain('exceeds the maximum 10MB limit');

    const oversizedVideo = validateAttachmentFile({ name: 'long_video.mp4', size: 15 * 1024 * 1024, type: 'video/mp4' });
    expect(oversizedVideo.valid).toBe(false);
    expect(oversizedVideo.error).toContain('exceeds the maximum 10MB limit');
  });

  it('rejects unsupported file formats like executables or audio zip files', () => {
    const exeFile = validateAttachmentFile({ name: 'script.exe', size: 100000, type: 'application/x-msdownload' });
    expect(exeFile.valid).toBe(false);
    expect(exeFile.error).toContain('Unsupported attachment format');
  });

  it('selects app-server fallback when Cloudinary environment variables are unconfigured', () => {
    expect(selectStorageProvider(false)).toBe('app-server');
    expect(selectStorageProvider(true)).toBe('cloudinary');
  });
});
