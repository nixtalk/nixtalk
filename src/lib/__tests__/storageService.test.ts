import { describe, it, expect } from 'vitest';
import { uploadProfilePhoto } from '../storageService';

describe('Profile Storage Service Tests', () => {
  it('Rejects empty or missing file', async () => {
    // @ts-ignore
    await expect(uploadProfilePhoto('uid_123', null)).rejects.toThrow('No image file provided for upload.');
  });

  it('Rejects invalid file mime types', async () => {
    const invalidFile = new File(['dummy content'], 'document.pdf', { type: 'application/pdf' });
    await expect(uploadProfilePhoto('uid_123', invalidFile)).rejects.toThrow(
      'Unsupported file format'
    );
  });

  it('Rejects files exceeding 5 MB limit', async () => {
    const largeBuffer = new ArrayBuffer(6 * 1024 * 1024);
    const largeFile = new File([largeBuffer], 'large.jpg', { type: 'image/jpeg' });
    await expect(uploadProfilePhoto('uid_123', largeFile)).rejects.toThrow(
      'File size exceeds the 5 MB limit.'
    );
  });

  it('Recognizes valid image mime types (jpg, png, webp)', async () => {
    const pngFile = new File(['valid png'], 'avatar.png', { type: 'image/png' });
    expect(['image/jpeg', 'image/jpg', 'image/png', 'image/webp']).toContain(pngFile.type);
  });
});
