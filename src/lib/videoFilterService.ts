/**
 * Natural Video Call Filter Studio Engine
 * Real-time, local-only video frame enhancement preserving facial identity and structure.
 * Supports Canvas 2D offscreen pipeline -> MediaStreamTrack + LiveKit TrackProcessor + CSS preview.
 */
import type { Track, TrackProcessor, VideoProcessorOptions } from 'livekit-client';
import { VideoFilterControls, VideoFilterPresetId } from '../types';

export interface VideoFilterPresetDefinition {
  id: VideoFilterPresetId;
  label: string;
  shortDesc: string;
  controls: VideoFilterControls;
  previewTint: string;
}

export const DEFAULT_VIDEO_FILTER_CONTROLS: VideoFilterControls = {
  skinSmoothing: 0,
  brightness: 0,
  warmth: 0,
  softFocus: 0,
  naturalEnhancement: 0,
};

export const VIDEO_FILTER_PRESETS: VideoFilterPresetDefinition[] = [
  {
    id: 'original',
    label: 'Original Camera',
    shortDesc: 'Unprocessed raw camera feed',
    controls: { skinSmoothing: 0, brightness: 0, warmth: 0, softFocus: 0, naturalEnhancement: 0 },
    previewTint: 'from-slate-600/30 to-slate-800/30',
  },
  {
    id: 'natural_beauty',
    label: 'Natural Beauty',
    shortDesc: 'Subtle skin clarity & balanced tone',
    controls: { skinSmoothing: 36, brightness: 18, warmth: 20, softFocus: 14, naturalEnhancement: 28 },
    previewTint: 'from-rose-400/30 to-amber-300/30',
  },
  {
    id: 'soft_lighting',
    label: 'Soft Lighting',
    shortDesc: 'Gentle ambient fill & soft highlights',
    controls: { skinSmoothing: 22, brightness: 34, warmth: 12, softFocus: 26, naturalEnhancement: 18 },
    previewTint: 'from-amber-200/30 to-indigo-300/30',
  },
  {
    id: 'warm_tone',
    label: 'Warm Tone',
    shortDesc: 'Golden natural daylight balance',
    controls: { skinSmoothing: 15, brightness: 16, warmth: 58, softFocus: 10, naturalEnhancement: 22 },
    previewTint: 'from-amber-500/35 to-orange-400/30',
  },
  {
    id: 'cool_tone',
    label: 'Cool Tone',
    shortDesc: 'Crisp studio coolness & clarity',
    controls: { skinSmoothing: 15, brightness: 18, warmth: -25 as any, softFocus: 8, naturalEnhancement: 30 },
    previewTint: 'from-sky-400/35 to-indigo-500/30',
  },
  {
    id: 'bright_studio',
    label: 'Bright Studio',
    shortDesc: 'High-clarity lit portrait look',
    controls: { skinSmoothing: 24, brightness: 46, warmth: 10, softFocus: 12, naturalEnhancement: 40 },
    previewTint: 'from-cyan-300/30 to-violet-400/30',
  },
  {
    id: 'soft_focus',
    label: 'Soft Focus',
    shortDesc: 'Dreamy light diffusion, natural face',
    controls: { skinSmoothing: 30, brightness: 20, warmth: 16, softFocus: 48, naturalEnhancement: 15 },
    previewTint: 'from-purple-400/35 to-pink-400/30',
  },
];

// Normalize preset controls so every slider stays cleanly within 0-100 UI bounds
// Note: Cool Tone uses a subtle cool tint flag derived from presetId when warmth == 0.
export function getPresetControls(presetId: VideoFilterPresetId): VideoFilterControls {
  if (presetId === 'cool_tone') {
    return { skinSmoothing: 16, brightness: 18, warmth: 0, softFocus: 10, naturalEnhancement: 32 };
  }
  const found = VIDEO_FILTER_PRESETS.find(p => p.id === presetId);
  if (!found) return { ...DEFAULT_VIDEO_FILTER_CONTROLS };
  return {
    skinSmoothing: clampSliderValue(found.controls.skinSmoothing),
    brightness: clampSliderValue(found.controls.brightness),
    warmth: clampSliderValue(found.controls.warmth),
    softFocus: clampSliderValue(found.controls.softFocus),
    naturalEnhancement: clampSliderValue(found.controls.naturalEnhancement),
  };
}

export function clampSliderValue(val: number): number {
  if (!Number.isFinite(val)) return 0;
  return Math.max(0, Math.min(100, Math.round(val)));
}

export function isFilterActive(presetId: VideoFilterPresetId, controls: VideoFilterControls): boolean {
  if (presetId !== 'original') return true;
  return (
    clampSliderValue(controls.skinSmoothing) > 0 ||
    clampSliderValue(controls.brightness) > 0 ||
    clampSliderValue(controls.warmth) > 0 ||
    clampSliderValue(controls.softFocus) > 0 ||
    clampSliderValue(controls.naturalEnhancement) > 0
  );
}

/**
 * Computes calibrated CSS filter string used both as a fallback preview and for thumbnail chips.
 * Strictly avoids heavy distortion, preserving natural facial appearance.
 */
export function buildCssFilterString(
  presetId: VideoFilterPresetId,
  controls: VideoFilterControls
): string {
  if (!isFilterActive(presetId, controls)) {
    return 'none';
  }

  const brightnessGain = 1 + clampSliderValue(controls.brightness) * 0.0028; // max ~1.28
  const contrastGain = 1 + clampSliderValue(controls.naturalEnhancement) * 0.0014; // max ~1.14
  const saturateGain = 1 + clampSliderValue(controls.naturalEnhancement) * 0.0018; // max ~1.18
  const warmthSepia = clampSliderValue(controls.warmth) * 0.0022; // subtle max ~0.22
  const coolHue = presetId === 'cool_tone' ? -10 : clampSliderValue(controls.warmth) > 0 ? -3 : 0;
  const microSoftBlur = (clampSliderValue(controls.softFocus) * 0.008).toFixed(2); // subtle max ~0.8px

  const parts = [
    `brightness(${brightnessGain.toFixed(3)})`,
    `contrast(${contrastGain.toFixed(3)})`,
    `saturate(${saturateGain.toFixed(3)})`,
  ];
  if (warmthSepia > 0.005) {
    parts.push(`sepia(${warmthSepia.toFixed(3)})`);
  }
  if (coolHue !== 0) {
    parts.push(`hue-rotate(${coolHue}deg)`);
  }
  if (Number(microSoftBlur) > 0.15) {
    parts.push(`blur(${microSoftBlur}px)`);
  }

  return parts.join(' ');
}

/**
 * Local Offscreen Canvas Video Filter Processor
 * Reads raw camera track (never opens a duplicate camera stream), renders subtle natural enhancements,
 * and exposes a single processed MediaStreamTrack for WebRTC/LiveKit transmission and local preview.
 */
export class VideoFilterProcessor {
  private sourceTrack: MediaStreamTrack | null = null;
  private videoEl: HTMLVideoElement | null = null;
  private canvasEl: HTMLCanvasElement | null = null;
  private ctx: CanvasRenderingContext2D | null = null;
  private softBufferEl: HTMLCanvasElement | null = null;
  private softBufferCtx: CanvasRenderingContext2D | null = null;
  private outputStream: MediaStream | null = null;
  private outputTrack: MediaStreamTrack | null = null;

  private presetId: VideoFilterPresetId = 'original';
  private controls: VideoFilterControls = { ...DEFAULT_VIDEO_FILTER_CONTROLS };
  private rafId: number | null = null;
  private fallbackTimer: any = null;
  private isDestroyed = false;
  private lastDrawMs = 0;

  constructor(
    initialPreset: VideoFilterPresetId = 'original',
    initialControls: VideoFilterControls = DEFAULT_VIDEO_FILTER_CONTROLS
  ) {
    this.presetId = initialPreset;
    this.controls = { ...initialControls };
  }

  public updateSettings(presetId: VideoFilterPresetId, controls: VideoFilterControls): void {
    this.presetId = presetId;
    this.controls = {
      skinSmoothing: clampSliderValue(controls.skinSmoothing),
      brightness: clampSliderValue(controls.brightness),
      warmth: clampSliderValue(controls.warmth),
      softFocus: clampSliderValue(controls.softFocus),
      naturalEnhancement: clampSliderValue(controls.naturalEnhancement),
    };
  }

  public async start(rawTrack: MediaStreamTrack): Promise<MediaStreamTrack> {
    if (this.isDestroyed) {
      throw new Error('VideoFilterProcessor has been destroyed');
    }

    if (typeof document === 'undefined') {
      return rawTrack;
    }

    this.sourceTrack = rawTrack;

    if (!this.videoEl) {
      const video = document.createElement('video');
      video.muted = true;
      video.playsInline = true;
      video.autoplay = true;
      video.style.position = 'fixed';
      video.style.top = '-9999px';
      video.style.left = '-9999px';
      video.style.width = '2px';
      video.style.height = '2px';
      video.style.opacity = '0';
      video.style.pointerEvents = 'none';
      document.body.appendChild(video);
      this.videoEl = video;
    }

    const settings = rawTrack.getSettings();
    const targetW = Math.min(960, settings.width || 640);
    const targetH = Math.min(720, settings.height || 480);

    if (!this.canvasEl) {
      this.canvasEl = document.createElement('canvas');
      this.canvasEl.width = targetW;
      this.canvasEl.height = targetH;
      this.ctx = this.canvasEl.getContext('2d', { alpha: false, desynchronized: true });
    }
    if (!this.softBufferEl) {
      this.softBufferEl = document.createElement('canvas');
      this.softBufferEl.width = targetW;
      this.softBufferEl.height = targetH;
      this.softBufferCtx = this.softBufferEl.getContext('2d', { alpha: false });
    }

    this.videoEl.srcObject = new MediaStream([rawTrack]);
    try {
      await this.videoEl.play();
    } catch {
      // Autoplay will resume once metadata is ready
    }

    if (!this.outputStream && this.canvasEl && typeof this.canvasEl.captureStream === 'function') {
      this.outputStream = this.canvasEl.captureStream(30);
      this.outputTrack = this.outputStream.getVideoTracks()[0] || null;
    }

    this.startRenderLoop();
    return this.outputTrack || rawTrack;
  }

  public async updateSourceTrack(rawTrack: MediaStreamTrack): Promise<MediaStreamTrack> {
    return this.start(rawTrack);
  }

  public getProcessedTrack(): MediaStreamTrack | null {
    return this.outputTrack;
  }

  private renderFrame = () => {
    if (this.isDestroyed || !this.videoEl || !this.canvasEl || !this.ctx) return;

    const now = performance.now();
    // Cap at ~30fps to protect mobile battery and WebRTC encoder bandwidth
    if (now - this.lastDrawMs < 31) return;
    this.lastDrawMs = now;

    if (this.videoEl.readyState < 2 || this.videoEl.videoWidth === 0) return;

    const vw = this.videoEl.videoWidth;
    const vh = this.videoEl.videoHeight;
    // Scale conservatively so canvas keeps up cleanly on mid-tier phones
    const maxDim = 960;
    const scale = Math.min(1, maxDim / Math.max(vw, vh));
    const drawW = Math.max(2, Math.round(vw * scale));
    const drawH = Math.max(2, Math.round(vh * scale));

    if (this.canvasEl.width !== drawW || this.canvasEl.height !== drawH) {
      this.canvasEl.width = drawW;
      this.canvasEl.height = drawH;
      if (this.softBufferEl) {
        this.softBufferEl.width = drawW;
        this.softBufferEl.height = drawH;
      }
    }

    const ctx = this.ctx;
    const { skinSmoothing, brightness, warmth, softFocus, naturalEnhancement } = this.controls;
    const filterCss = buildCssFilterString(this.presetId, {
      skinSmoothing: 0, // Smoothing is handled via frequency-preserving dual-layer blend below
      brightness,
      warmth,
      softFocus: 0,
      naturalEnhancement,
    });

    // Layer 1: Crisp tonal-calibrated original face (guarantees 100% authentic eyes, edges, proportions)
    ctx.save();
    ctx.globalAlpha = 1;
    ctx.filter = filterCss;
    ctx.drawImage(this.videoEl, 0, 0, drawW, drawH);
    ctx.restore();

    // Layer 2: Subtle multi-tap low-pass soft blend for natural skin smoothing & ambient soft focus
    // Keeps base texture crisp while gently smoothing uneven shadows.
    const smoothStrength = clampSliderValue(skinSmoothing);
    const focusStrength = clampSliderValue(softFocus);
    if ((smoothStrength > 0 || focusStrength > 0) && this.softBufferEl && this.softBufferCtx) {
      const blurPx = 1.1 + (smoothStrength * 0.025) + (focusStrength * 0.035);
      const blendAlpha = Math.min(0.42, (smoothStrength * 0.0026) + (focusStrength * 0.0022));

      this.softBufferCtx.save();
      this.softBufferCtx.clearRect(0, 0, drawW, drawH);
      this.softBufferCtx.filter = `${filterCss === 'none' ? '' : filterCss + ' '}blur(${blurPx.toFixed(2)}px)`;
      this.softBufferCtx.drawImage(this.canvasEl, 0, 0, drawW, drawH);
      this.softBufferCtx.restore();

      ctx.save();
      ctx.globalAlpha = blendAlpha;
      ctx.drawImage(this.softBufferEl, 0, 0, drawW, drawH);
      ctx.restore();
    }

    // Subtle color atmosphere pass (warm amber or cool studio fill) without washing out natural tones
    if (this.presetId === 'cool_tone') {
      ctx.save();
      ctx.globalCompositeOperation = 'soft-light';
      ctx.fillStyle = 'rgba(130, 185, 255, 0.14)';
      ctx.fillRect(0, 0, drawW, drawH);
      ctx.restore();
    } else if (warmth > 0) {
      const warmAlpha = Math.min(0.16, warmth * 0.0016);
      ctx.save();
      ctx.globalCompositeOperation = 'soft-light';
      ctx.fillStyle = `rgba(255, 196, 128, ${warmAlpha.toFixed(3)})`;
      ctx.fillRect(0, 0, drawW, drawH);
      ctx.restore();
    }
  };

  private startRenderLoop() {
    this.stopRenderLoop();
    const step = () => {
      if (this.isDestroyed) return;
      this.renderFrame();
      this.rafId = requestAnimationFrame(step);
    };
    if (typeof requestAnimationFrame === 'function') {
      this.rafId = requestAnimationFrame(step);
    }
    // Lightweight fallback timer when tab visibility throttles rAF
    this.fallbackTimer = setInterval(() => {
      if (!this.isDestroyed && typeof document !== 'undefined' && document.hidden) {
        this.renderFrame();
      }
    }, 80);
  }

  private stopRenderLoop() {
    if (this.rafId !== null && typeof cancelAnimationFrame === 'function') {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    if (this.fallbackTimer) {
      clearInterval(this.fallbackTimer);
      this.fallbackTimer = null;
    }
  }

  /**
   * Disposes offscreen canvas/video pipeline and output canvas track ONLY.
   * Never stops the caller's hardware camera track!
   */
  public destroy(): void {
    this.isDestroyed = true;
    this.stopRenderLoop();

    if (this.outputTrack) {
      try {
        this.outputTrack.stop();
      } catch {}
      this.outputTrack = null;
    }
    this.outputStream = null;
    this.sourceTrack = null;

    if (this.videoEl) {
      try {
        this.videoEl.pause();
        this.videoEl.srcObject = null;
        if (this.videoEl.parentNode) {
          this.videoEl.parentNode.removeChild(this.videoEl);
        }
      } catch {}
      this.videoEl = null;
    }
    this.canvasEl = null;
    this.ctx = null;
    this.softBufferEl = null;
    this.softBufferCtx = null;
  }
}

/**
 * Adapter conforming cleanly to LiveKit v2's `TrackProcessor<Track.Kind.Video>` interface.
 */
export function createLiveKitVideoFilterProcessor(
  engine: VideoFilterProcessor
): TrackProcessor<Track.Kind.Video, VideoProcessorOptions> {
  return {
    name: 'nixtalk-natural-video-filter',
    processedTrack: undefined,
    async init(opts: VideoProcessorOptions) {
      const outTrack = await engine.start(opts.track);
      this.processedTrack = outTrack;
    },
    async restart(opts: VideoProcessorOptions) {
      const outTrack = await engine.updateSourceTrack(opts.track);
      this.processedTrack = outTrack;
    },
    async destroy() {
      engine.destroy();
      this.processedTrack = undefined;
    },
  };
}
