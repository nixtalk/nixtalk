import { describe, it, expect, vi } from 'vitest';
import { parseMediaError } from '../mediaDeviceService';
import { ICE_SERVERS, WebRTCCallManager } from '../webrtcCallManager';

describe('MediaDeviceService Error Parser', () => {
  it('parses NotAllowedError accurately', () => {
    const error = new Error('Permission denied');
    error.name = 'NotAllowedError';

    const parsed = parseMediaError(error, 'microphone');
    expect(parsed.type).toBe('NotAllowedError');
    expect(parsed.canRetry).toBe(true);
    expect(parsed.message).toContain('Microphone access was denied');
  });

  it('parses NotFoundError when hardware is missing', () => {
    const error = new Error('Requested device not found');
    error.name = 'NotFoundError';

    const parsed = parseMediaError(error, 'camera');
    expect(parsed.type).toBe('NotFoundError');
    expect(parsed.canRetry).toBe(true);
    expect(parsed.message).toContain('No camera device was detected');
  });

  it('parses NotReadableError when device is in use by another application', () => {
    const error = new Error('Device is busy');
    error.name = 'NotReadableError';

    const parsed = parseMediaError(error, 'microphone');
    expect(parsed.type).toBe('NotReadableError');
    expect(parsed.canRetry).toBe(true);
    expect(parsed.message).toContain('busy or being used by another application');
  });
});

describe('WebRTCCallManager Configuration', () => {
  it('has valid Google STUN servers configured', () => {
    expect(ICE_SERVERS.length).toBeGreaterThan(0);
    const urls = ICE_SERVERS.flatMap(s => (Array.isArray(s.urls) ? s.urls : [s.urls]));
    expect(urls.some(u => u.includes('stun.l.google.com:19302'))).toBe(true);
  });

  it('initializes and cleans up WebRTCCallManager instance', () => {
    const onRemoteStream = vi.fn();
    const manager = new WebRTCCallManager('call_test_123', true, { onRemoteStream });

    expect(manager).toBeDefined();
    expect(() => manager.destroy()).not.toThrow();
  });
});
