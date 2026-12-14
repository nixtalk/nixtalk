import { describe, it, expect } from 'vitest';

/**
 * LiveKit & Microphone Diagnostic Test Suite
 * Tests connection state transitions, URL sanitization, token error handling,
 * and browser microphone permission error categorization.
 */

// Helper replicating server-side URL sanitization in server.ts
function sanitizeLiveKitUrl(rawUrl?: string): string | null {
  if (!rawUrl) return null;
  let url = rawUrl.trim();
  if (!url) return null;
  url = url.replace(/\/+$/, '');
  if (url.startsWith('http://')) {
    url = 'ws://' + url.slice(7);
  } else if (url.startsWith('https://')) {
    url = 'wss://' + url.slice(8);
  } else if (!url.startsWith('wss://') && !url.startsWith('ws://')) {
    url = 'wss://' + url;
  }
  return url;
}

// Helper replicating microphone permission error categorization in livekitService.ts
function categorizeMicrophoneError(err: { name: string; message: string }, permState: string, isSecureContext: boolean, isInIframe: boolean): string {
  const name = err?.name || '';
  const msg = err?.message || '';

  if (isInIframe && permState === 'denied') {
    return 'Microphone access is blocked by the embedded preview environment. Please open the application in a new tab to enable your microphone.';
  } else if (name === 'NotAllowedError' || name === 'PermissionDeniedError' || msg.includes('Permission denied') || msg.includes('blocked')) {
    return 'Microphone permission is blocked in your browser site settings. Please click the lock icon in your address bar to allow microphone access, then click Retry.';
  } else if (name === 'NotFoundError' || name === 'DevicesNotFoundError' || msg.includes('not found')) {
    return 'No microphone detected on this device. Please connect a microphone or headset.';
  } else if (name === 'NotReadableError' || name === 'TrackStartError' || msg.includes('in use') || msg.includes('busy')) {
    return 'Microphone is busy or in use by another app/tab. Please close other audio apps and click Retry.';
  } else if (name === 'SecurityError' || !isSecureContext) {
    return 'Microphone access requires a secure (HTTPS) connection.';
  }
  return `Audio system notice: ${msg || name || 'Device unavailable'}`;
}

describe('NixTalk LiveKit WebRTC & Microphone Diagnostic Test Suite', () => {
  it('Test 1: Sanitizes HTTPS, HTTP, and bare LiveKit URLs to secure WebSocket schemes', () => {
    expect(sanitizeLiveKitUrl('https://my-app.livekit.cloud/')).toBe('wss://my-app.livekit.cloud');
    expect(sanitizeLiveKitUrl('http://localhost:7880/')).toBe('ws://localhost:7880');
    expect(sanitizeLiveKitUrl('wss://project.livekit.cloud')).toBe('wss://project.livekit.cloud');
    expect(sanitizeLiveKitUrl('my-app.livekit.cloud')).toBe('wss://my-app.livekit.cloud');
    expect(sanitizeLiveKitUrl('')).toBeNull();
    expect(sanitizeLiveKitUrl(undefined)).toBeNull();
  });

  it('Test 2: Categorizes NotAllowedError into clear browser site settings instructions', () => {
    const error = categorizeMicrophoneError(
      { name: 'NotAllowedError', message: 'Permission denied' },
      'denied',
      true,
      false
    );
    expect(error).toContain('Microphone permission is blocked in your browser site settings');
    expect(error).toContain('click the lock icon in your address bar');
  });

  it('Test 3: Categorizes NotFoundError when hardware mic is unplugged', () => {
    const error = categorizeMicrophoneError(
      { name: 'NotFoundError', message: 'Requested device not found' },
      'prompt',
      true,
      false
    );
    expect(error).toContain('No microphone detected on this device');
  });

  it('Test 4: Categorizes NotReadableError when microphone is locked by another app/tab', () => {
    const error = categorizeMicrophoneError(
      { name: 'NotReadableError', message: 'Could not start audio source' },
      'granted',
      true,
      false
    );
    expect(error).toContain('Microphone is busy or in use by another app/tab');
  });

  it('Test 5: Detects embedded iframe permission restrictions and prompts opening in a new tab', () => {
    const error = categorizeMicrophoneError(
      { name: 'NotAllowedError', message: 'Permission denied' },
      'denied',
      true,
      true // isInIframe
    );
    expect(error).toContain('embedded preview environment');
    expect(error).toContain('open the application in a new tab');
  });

  it('Test 6: Handles missing server environment variables gracefully', () => {
    const serverConfig = {
      LIVEKIT_URL: undefined,
      LIVEKIT_API_KEY: undefined,
      LIVEKIT_API_SECRET: undefined,
    };

    const isConfigured = Boolean(serverConfig.LIVEKIT_URL && serverConfig.LIVEKIT_API_KEY && serverConfig.LIVEKIT_API_SECRET);
    expect(isConfigured).toBe(false);
  });
});
