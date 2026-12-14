/**
 * Application Configuration
 * Contains stable deployment URLs and environment-specific settings.
 */

export const APP_CONFIG = {
  // Canonical public published URL for shared links and voice room invitations.
  SHARED_ORIGIN: import.meta.env.VITE_PUBLIC_URL || import.meta.env.VITE_APP_URL || '',
  
  // Development deployment URL
  STABLE_ORIGIN: 'https://ais-dev-nlu5hjmjl4nzvqn3iop722-313043924079.asia-east1.run.app',
};

/**
 * Detects whether a URL is an internal Google AI Studio preview or local dev URL
 * which enforces IAM access checks (returning Google 403 to external users).
 */
export function isRestrictedPreviewUrl(url?: string): boolean {
  if (!url) return false;
  const lower = url.toLowerCase();
  return lower.includes('ais-dev-') || 
         lower.includes('ais-pre-') || 
         lower.includes('localhost') || 
         lower.includes('127.0.0.1');
}

/**
 * Returns the best available base URL for sharing and deep linking.
 * 
 * 1. Checks VITE_PUBLIC_URL or VITE_APP_URL environment variable.
 * 2. If running on a public custom domain, uses window.location.origin.
 * 3. Falls back to window.location.origin or preview origin.
 */
export function getAppBaseUrl(): string {
  // Priority 1: User-defined public URL via environment variables
  const envPublicUrl = import.meta.env.VITE_PUBLIC_URL || import.meta.env.VITE_APP_URL;
  if (envPublicUrl && typeof envPublicUrl === 'string' && envPublicUrl.startsWith('http')) {
    return envPublicUrl.replace(/\/$/, ''); // Remove trailing slash
  }

  // Priority 2: Current browser origin
  if (typeof window !== 'undefined' && window.location?.origin) {
    return window.location.origin.replace(/\/$/, '');
  }

  return 'https://ais-pre-nlu5hjmjl4nzvqn3iop722-313043924079.asia-east1.run.app';
}

/**
 * Generates a stable, direct room invitation deep link.
 * Supports query and hash routing across all static/SPA hosts.
 */
export function buildRoomShareUrl(roomId: string): string {
  const base = getAppBaseUrl();
  return `${base}/?room=${encodeURIComponent(roomId)}#rooms`;
}

