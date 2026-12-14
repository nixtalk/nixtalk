/**
 * Utility to create a cropped image File/Blob and preview URL from an image source and pixel crop coordinates.
 */

// In-memory cache for the currently active image element to prevent decoding lag on every drag/zoom change
let cachedUrl: string | null = null;
let cachedImagePromise: Promise<HTMLImageElement> | null = null;

export const createImage = (url: string): Promise<HTMLImageElement> =>
  new Promise((resolve, reject) => {
    const image = new Image();
    if (url.startsWith('http://') || url.startsWith('https://')) {
      image.crossOrigin = 'anonymous';
    }
    image.onload = () => resolve(image);
    image.onerror = (error) => reject(error);
    image.src = url;
  });

export function getLoadedImage(url: string): Promise<HTMLImageElement> {
  if (cachedUrl === url && cachedImagePromise) {
    return cachedImagePromise;
  }
  cachedUrl = url;
  cachedImagePromise = createImage(url);
  return cachedImagePromise;
}

export interface PixelCrop {
  x: number;
  y: number;
  width: number;
  height: number;
}

/**
 * Returns a high-res cropped File (standard 400x400 JPEG) ready for Firebase Storage upload.
 */
export async function getCroppedImg(
  imageSrc: string,
  pixelCrop: PixelCrop,
  fileName = 'avatar_cropped.jpg'
): Promise<File> {
  const image = await getLoadedImage(imageSrc);
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');

  if (!ctx) {
    throw new Error('No 2d context available for cropping.');
  }

  // Ensure crop width and height are positive numbers
  const cropWidth = Math.max(10, Math.round(pixelCrop.width || image.naturalWidth || 400));
  const cropHeight = Math.max(10, Math.round(pixelCrop.height || image.naturalHeight || 400));
  const cropX = Math.max(0, Math.round(pixelCrop.x || 0));
  const cropY = Math.max(0, Math.round(pixelCrop.y || 0));

  // Set canvas size to standard 400x400 avatar resolution
  const targetSize = 400;
  canvas.width = targetSize;
  canvas.height = targetSize;

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';

  ctx.drawImage(
    image,
    cropX,
    cropY,
    cropWidth,
    cropHeight,
    0,
    0,
    targetSize,
    targetSize
  );

  return new Promise((resolve, reject) => {
    canvas.toBlob(
      blob => {
        if (!blob) {
          reject(new Error('Canvas is empty'));
          return;
        }
        const file = new File([blob], fileName, { type: 'image/jpeg' });
        resolve(file);
      },
      'image/jpeg',
      0.9
    );
  });
}

/**
 * Returns a quick data URL preview of the cropped area for live UI display.
 */
export async function getCroppedPreviewUrl(
  imageSrc: string,
  pixelCrop: PixelCrop
): Promise<string> {
  if (!pixelCrop || pixelCrop.width <= 0 || pixelCrop.height <= 0) return '';
  const image = await getLoadedImage(imageSrc);
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');

  if (!ctx) return '';

  canvas.width = 160;
  canvas.height = 160;

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';

  ctx.drawImage(
    image,
    Math.max(0, pixelCrop.x),
    Math.max(0, pixelCrop.y),
    pixelCrop.width,
    pixelCrop.height,
    0,
    0,
    160,
    160
  );

  return canvas.toDataURL('image/jpeg', 0.85);
}
