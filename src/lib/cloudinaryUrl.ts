export type CloudinaryTransformPreset =
  | 'avatar_sm'
  | 'avatar_md'
  | 'avatar_lg'
  | 'chat_image'
  | 'story_media'
  | 'video_poster'
  | 'video_stream';

const PRESET_TRANSFORMS: Record<CloudinaryTransformPreset, string> = {
  avatar_sm: 'f_auto,q_auto,w_96,h_96,c_fill,g_face',
  avatar_md: 'f_auto,q_auto,w_160,h_160,c_fill,g_face',
  avatar_lg: 'f_auto,q_auto,w_256,h_256,c_fill,g_face',
  chat_image: 'f_auto,q_auto,w_800,c_limit',
  story_media: 'f_auto,q_auto,w_1080,c_limit',
  video_poster: 'so_0,w_640,c_limit,f_jpg,q_auto',
  video_stream: 'f_auto,q_auto:eco,w_720,c_limit',
};

const KNOWN_TRANSFORM_PREFIX = /^(f_|q_|w_|h_|c_|g_|so_|eo_|dpr_|ar_|e_|t_|fl_|vc_|ac_|br_)/;

export function isCloudinaryDeliveryUrl(rawUrl?: string | null): boolean {
  if (!rawUrl || typeof rawUrl !== 'string') return false;
  if (!rawUrl.includes('cloudinary.com')) return false;
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return false;
    return (
      parsed.hostname === 'res.cloudinary.com' ||
      parsed.hostname.endsWith('.cloudinary.com')
    );
  } catch {
    return false;
  }
}

function hasExistingTransformSegment(segment: string): boolean {
  if (!segment) return false;
  if (/^v\d+$/.test(segment)) return false;
  const tokens = segment.split(',');
  return tokens.every(token => KNOWN_TRANSFORM_PREFIX.test(token));
}

/**
 * Returns a render-time optimized Cloudinary delivery URL without modifying
 * stored database references or existing Cloudinary assets.
 * Non-Cloudinary URLs, raw documents, and already-transformed URLs pass through unchanged.
 */
export function getOptimizedCloudinaryUrl(
  rawUrl: string | undefined | null,
  preset: CloudinaryTransformPreset
): string {
  if (!rawUrl || typeof rawUrl !== 'string') return rawUrl || '';
  if (!isCloudinaryDeliveryUrl(rawUrl)) return rawUrl;

  try {
    const parsed = new URL(rawUrl);
    const parts = parsed.pathname.split('/');
    const uploadIdx = parts.indexOf('upload');
    if (uploadIdx < 2 || uploadIdx + 1 >= parts.length) {
      return rawUrl;
    }

    const resourceType = parts[uploadIdx - 1];
    // Never transform raw documents (PDF, DOCX, ZIP, etc.)
    if (resourceType === 'raw') {
      return rawUrl;
    }

    // Poster & stream presets only apply to video resources
    if ((preset === 'video_poster' || preset === 'video_stream') && resourceType !== 'video') {
      return rawUrl;
    }

    const firstAfterUpload = parts[uploadIdx + 1];
    // Avoid double-transforming URLs that already contain a Cloudinary transformation segment
    if (hasExistingTransformSegment(firstAfterUpload)) {
      return rawUrl;
    }

    const transform = PRESET_TRANSFORMS[preset];
    parts.splice(uploadIdx + 1, 0, transform);

    if (preset === 'video_poster') {
      const lastIdx = parts.length - 1;
      if (/\.(mp4|mov|webm|mkv|avi|m4v|3gp|flv)$/i.test(parts[lastIdx])) {
        parts[lastIdx] = parts[lastIdx].replace(/\.[^./]+$/i, '.jpg');
      } else if (!/\.[a-z0-9]+$/i.test(parts[lastIdx])) {
        parts[lastIdx] = `${parts[lastIdx]}.jpg`;
      }
    }

    parsed.pathname = parts.join('/');
    return parsed.toString();
  } catch {
    return rawUrl;
  }
}

export function getOptimizedCloudinaryVideoPoster(rawUrl?: string | null): string | undefined {
  if (!rawUrl || !isCloudinaryDeliveryUrl(rawUrl)) return undefined;
  const poster = getOptimizedCloudinaryUrl(rawUrl, 'video_poster');
  return poster !== rawUrl ? poster : undefined;
}
