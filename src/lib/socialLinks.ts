import { SocialLinkItem, UserSocialLinks } from '../types';

export type SocialPlatform = 'youtube' | 'instagram' | 'tiktok';

export interface SocialPlatformConfig {
  id: SocialPlatform;
  name: string;
  placeholder: string;
  example: string;
  baseUrl: string;
  brandColor: string;
  brandBg: string;
}

export const SOCIAL_PLATFORMS: Record<SocialPlatform, SocialPlatformConfig> = {
  youtube: {
    id: 'youtube',
    name: 'YouTube',
    placeholder: '@YourChannel or https://youtube.com/@...',
    example: '@YourChannel',
    baseUrl: 'https://www.youtube.com',
    brandColor: '#FF0000',
    brandBg: 'rgba(255, 0, 0, 0.1)',
  },
  instagram: {
    id: 'instagram',
    name: 'Instagram',
    placeholder: '@yourusername or https://instagram.com/...',
    example: '@yourusername',
    baseUrl: 'https://www.instagram.com',
    brandColor: '#E1306C',
    brandBg: 'rgba(225, 48, 108, 0.1)',
  },
  tiktok: {
    id: 'tiktok',
    name: 'TikTok',
    placeholder: '@yourusername or https://tiktok.com/@...',
    example: '@yourusername',
    baseUrl: 'https://www.tiktok.com',
    brandColor: '#00F2FE',
    brandBg: 'rgba(0, 242, 254, 0.1)',
  },
};

/**
 * Normalizes and validates user input for a social platform.
 * Supports both handles (@username or username) and full profile URLs.
 */
export function normalizeSocialLink(
  platform: SocialPlatform,
  rawInput: string
): { valid: boolean; handle: string; url: string; error?: string } {
  const trimmed = rawInput.trim();
  if (!trimmed) {
    return { valid: false, handle: '', url: '', error: 'Input cannot be empty' };
  }

  // Prevent dangerous protocols or script injection
  const lower = trimmed.toLowerCase();
  if (lower.startsWith('javascript:') || lower.startsWith('data:') || lower.startsWith('vbscript:')) {
    return { valid: false, handle: '', url: '', error: 'Invalid URL protocol' };
  }

  if (trimmed.length > 500) {
    return { valid: false, handle: '', url: '', error: 'Input is too long (maximum 500 characters)' };
  }

  const isUrl = /^https?:\/\//i.test(trimmed) || /^(www\.)?(youtube\.com|youtu\.be|instagram\.com|tiktok\.com)/i.test(trimmed);

  if (isUrl) {
    let fullUrlStr = trimmed;
    if (!/^https?:\/\//i.test(fullUrlStr)) {
      fullUrlStr = `https://${fullUrlStr}`;
    }

    try {
      const parsed = new URL(fullUrlStr);
      const host = parsed.hostname.toLowerCase().replace(/^www\./, '');

      if (platform === 'youtube') {
        if (!['youtube.com', 'm.youtube.com', 'youtu.be'].includes(host)) {
          return { valid: false, handle: '', url: '', error: 'URL must belong to youtube.com' };
        }

        const path = parsed.pathname;
        let handle = '';

        if (path.startsWith('/@')) {
          const channelName = path.slice(2).split('/')[0];
          handle = `@${channelName}`;
        } else if (path.startsWith('/channel/') || path.startsWith('/c/') || path.startsWith('/user/')) {
          const parts = path.split('/').filter(Boolean);
          handle = parts.length > 1 ? `@${parts[1]}` : '@YouTubeChannel';
        } else {
          handle = '@YouTubeChannel';
        }

        // Canonical URL preserving valid channel format
        const canonicalUrl = `https://www.youtube.com${path}${parsed.search ? parsed.search : ''}`;
        return { valid: true, handle, url: canonicalUrl };
      }

      if (platform === 'instagram') {
        if (!['instagram.com', 'm.instagram.com'].includes(host)) {
          return { valid: false, handle: '', url: '', error: 'URL must belong to instagram.com' };
        }

        const parts = parsed.pathname.split('/').filter(Boolean);
        if (parts.length === 0 || ['p', 'reel', 'stories', 'explore', 'direct'].includes(parts[0].toLowerCase())) {
          return { valid: false, handle: '', url: '', error: 'Please enter a valid Instagram profile URL' };
        }

        const username = parts[0].replace(/^@/, '');
        if (!/^[a-zA-Z0-9._]{1,30}$/.test(username)) {
          return { valid: false, handle: '', url: '', error: 'Invalid Instagram username in URL' };
        }

        return {
          valid: true,
          handle: `@${username}`,
          url: `https://www.instagram.com/${username}/`,
        };
      }

      if (platform === 'tiktok') {
        if (!['tiktok.com', 'm.tiktok.com', 'vm.tiktok.com'].includes(host)) {
          return { valid: false, handle: '', url: '', error: 'URL must belong to tiktok.com' };
        }

        const parts = parsed.pathname.split('/').filter(Boolean);
        if (parts.length === 0) {
          return { valid: false, handle: '', url: '', error: 'Please enter a valid TikTok profile URL' };
        }

        const firstPart = parts[0];
        const username = firstPart.startsWith('@') ? firstPart.slice(1) : firstPart;

        if (!/^[a-zA-Z0-9._]{1,30}$/.test(username)) {
          return { valid: false, handle: '', url: '', error: 'Invalid TikTok handle in URL' };
        }

        return {
          valid: true,
          handle: `@${username}`,
          url: `https://www.tiktok.com/@${username}`,
        };
      }
    } catch {
      return { valid: false, handle: '', url: '', error: 'Malformed URL' };
    }
  }

  // Not a full URL: Treat as handle or username
  const cleanHandle = trimmed.startsWith('@') ? trimmed.slice(1) : trimmed;

  if (platform === 'youtube') {
    if (!/^[a-zA-Z0-9._-]{3,60}$/.test(cleanHandle)) {
      return {
        valid: false,
        handle: '',
        url: '',
        error: 'YouTube handle may only contain letters, numbers, dots, underscores, and dashes (3-60 characters)',
      };
    }
    return {
      valid: true,
      handle: `@${cleanHandle}`,
      url: `https://www.youtube.com/@${cleanHandle}`,
    };
  }

  if (platform === 'instagram') {
    if (!/^[a-zA-Z0-9._]{1,30}$/.test(cleanHandle)) {
      return {
        valid: false,
        handle: '',
        url: '',
        error: 'Instagram username may only contain letters, numbers, periods, and underscores (1-30 characters)',
      };
    }
    return {
      valid: true,
      handle: `@${cleanHandle}`,
      url: `https://www.instagram.com/${cleanHandle}/`,
    };
  }

  if (platform === 'tiktok') {
    if (!/^[a-zA-Z0-9._]{1,30}$/.test(cleanHandle)) {
      return {
        valid: false,
        handle: '',
        url: '',
        error: 'TikTok handle may only contain letters, numbers, periods, and underscores (1-30 characters)',
      };
    }
    return {
      valid: true,
      handle: `@${cleanHandle}`,
      url: `https://www.tiktok.com/@${cleanHandle}`,
    };
  }

  return { valid: false, handle: '', url: '', error: 'Unknown platform' };
}

/**
 * Validates whether a given URL is safe and valid for external navigation.
 */
export function validateSocialUrl(url: string, platform?: SocialPlatform): boolean {
  if (!url || typeof url !== 'string') return false;
  const trimmed = url.trim();
  if (trimmed.length > 500) return false;
  if (!/^https?:\/\//i.test(trimmed)) return false;

  try {
    const parsed = new URL(trimmed);
    if (!['http:', 'https:'].includes(parsed.protocol)) return false;
    const host = parsed.hostname.toLowerCase().replace(/^www\./, '');

    if (platform === 'youtube') {
      return ['youtube.com', 'm.youtube.com', 'youtu.be'].includes(host);
    }
    if (platform === 'instagram') {
      return ['instagram.com', 'm.instagram.com'].includes(host);
    }
    if (platform === 'tiktok') {
      return ['tiktok.com', 'm.tiktok.com', 'vm.tiktok.com'].includes(host);
    }

    return ['youtube.com', 'instagram.com', 'tiktok.com', 'youtu.be'].some(d => host.endsWith(d));
  } catch {
    return false;
  }
}

/**
 * Helper to check if a user has any valid configured social links.
 */
export function hasSocialLinks(links?: UserSocialLinks): boolean {
  if (!links) return false;
  return Boolean(
    (links.youtube && links.youtube.url && validateSocialUrl(links.youtube.url, 'youtube')) ||
    (links.instagram && links.instagram.url && validateSocialUrl(links.instagram.url, 'instagram')) ||
    (links.tiktok && links.tiktok.url && validateSocialUrl(links.tiktok.url, 'tiktok'))
  );
}
