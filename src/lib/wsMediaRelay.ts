/**
 * Real-Time Authenticated WebSocket Media Relay (1:1 Calls & Voice Rooms)
 *
 * Activated as an automatic fallback ONLY when direct P2P WebRTC ICE cannot
 * traverse symmetric/carrier CGNAT firewalls (e.g. cellular mobile <-> laptop Wi-Fi
 * without an external SFU/TURN relay), or while P2P ICE recovers.
 *
 * Uses 16kHz mono Int16 PCM via Web Audio API for 100% cross-browser voice
 * compatibility across iOS Safari, Android Chrome, and Desktop browsers, plus
 * rate-limited JPEG snapshots for Screen Share / Whiteboard / Camera frames.
 */

export function pcmFloat32ToInt16Resampled(
  input: Float32Array,
  inputSampleRate: number,
  targetSampleRate = 16000
): Int16Array {
  if (input.length === 0) return new Int16Array(0);
  if (!inputSampleRate || inputSampleRate === targetSampleRate) {
    const out = new Int16Array(input.length);
    for (let i = 0; i < input.length; i++) {
      const s = Math.max(-1, Math.min(1, input[i]));
      out[i] = s < 0 ? s * 0x8000 : s * 0x7fff;
    }
    return out;
  }

  const ratio = inputSampleRate / targetSampleRate;
  const outLength = Math.max(1, Math.floor(input.length / ratio));
  const out = new Int16Array(outLength);

  for (let i = 0; i < outLength; i++) {
    const srcIdx = i * ratio;
    const idx0 = Math.floor(srcIdx);
    const idx1 = Math.min(input.length - 1, idx0 + 1);
    const frac = srcIdx - idx0;
    const sample = input[idx0] * (1 - frac) + input[idx1] * frac;
    const clamped = Math.max(-1, Math.min(1, sample));
    out[i] = clamped < 0 ? clamped * 0x8000 : clamped * 0x7fff;
  }
  return out;
}

export function int16ToBase64(pcm: Int16Array): string {
  const bytes = new Uint8Array(pcm.buffer, pcm.byteOffset, pcm.byteLength);
  let binary = '';
  const chunkSize = 0x2000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    const sub = bytes.subarray(i, Math.min(bytes.length, i + chunkSize));
    binary += String.fromCharCode.apply(null, Array.from(sub));
  }
  return btoa(binary);
}

export function base64ToFloat32(b64: string): Float32Array {
  const binary = atob(b64);
  const byteLen = binary.length;
  const alignedLen = byteLen - (byteLen % 2);
  const bytes = new Uint8Array(alignedLen);
  for (let i = 0; i < alignedLen; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  const int16 = new Int16Array(bytes.buffer);
  const out = new Float32Array(int16.length);
  for (let i = 0; i < int16.length; i++) {
    out[i] = int16[i] / 0x8000;
  }
  return out;
}

export class PcmAudioStreamer {
  private ctx: AudioContext | null = null;
  private sourceNode: MediaStreamAudioSourceNode | null = null;
  private processorNode: ScriptProcessorNode | null = null;
  private silentGain: GainNode | null = null;
  private isMuted = false;
  private destroyed = false;
  private streamId: string | null = null;
  private onCaptureBlocked?: (blocked: boolean) => void;
  private gestureListenersBound = false;

  constructor(onCaptureBlocked?: (blocked: boolean) => void) {
    this.onCaptureBlocked = onCaptureBlocked;
  }

  private boundGestureUnlock = () => {
    this.unlock();
  };

  private bindGestureUnlock(): void {
    if (typeof document === 'undefined' || this.gestureListenersBound) return;
    this.gestureListenersBound = true;
    for (const evt of ['pointerdown', 'touchstart', 'click', 'keydown'] as const) {
      document.addEventListener(evt, this.boundGestureUnlock, { capture: true, passive: true });
    }
  }

  private unbindGestureUnlock(): void {
    if (typeof document === 'undefined' || !this.gestureListenersBound) return;
    this.gestureListenersBound = false;
    for (const evt of ['pointerdown', 'touchstart', 'click', 'keydown'] as const) {
      document.removeEventListener(evt, this.boundGestureUnlock, { capture: true } as any);
    }
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx || this.ctx.state === 'closed') {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.bindGestureUnlock();
      this.ctx.resume()
        .then(() => {
          this.onCaptureBlocked?.(false);
          this.unbindGestureUnlock();
        })
        .catch(() => {
          this.onCaptureBlocked?.(true);
        });
    } else {
      this.onCaptureBlocked?.(false);
    }
    return this.ctx;
  }

  public prepare(): void {
    const ctx = this.ensureContext();
    if (ctx && ctx.state === 'suspended') {
      void ctx.resume().then(() => this.onCaptureBlocked?.(false)).catch(() => {});
    }
  }

  private stopStreamNodesOnly(): void {
    this.streamId = null;
    try { this.processorNode?.disconnect(); } catch {}
    try { this.sourceNode?.disconnect(); } catch {}
    try { this.silentGain?.disconnect(); } catch {}
    this.processorNode = null;
    this.sourceNode = null;
    this.silentGain = null;
  }

  public start(
    stream: MediaStream,
    onChunk: (base64Pcm16: string, sampleRate: number, rms: number) => void
  ): boolean {
    if (typeof window === 'undefined') return false;
    const audioTracks = stream.getAudioTracks().filter(t => t.readyState === 'live');
    if (audioTracks.length === 0) return false;

    const currentSig = audioTracks.map(t => t.id).join(',');
    if (this.ctx && this.processorNode && this.streamId === currentSig) return true;

    this.stopStreamNodesOnly();
    this.destroyed = false;
    this.streamId = currentSig;

    try {
      const ctx = this.ensureContext();
      if (!ctx) return false;

      if (ctx.state === 'suspended') {
        this.bindGestureUnlock();
        void ctx.resume()
          .then(() => {
            this.onCaptureBlocked?.(false);
            this.unbindGestureUnlock();
          })
          .catch(() => {
            this.onCaptureBlocked?.(true);
          });
      }

      const audioOnlyStream = new MediaStream(audioTracks);
      const source = ctx.createMediaStreamSource(audioOnlyStream);
      const bufferSize = ctx.sampleRate >= 40000 ? 4096 : 2048;
      const processor = ctx.createScriptProcessor(bufferSize, 1, 1);
      const silentGain = ctx.createGain();
      silentGain.gain.value = 0;

      let pendingSamples: number[] = [];
      const targetSr = 16000;
      const frameTargetLen = 1600; // 100ms at 16kHz

      processor.onaudioprocess = (ev) => {
        if (this.destroyed || this.isMuted) return;
        const activeTracks = audioOnlyStream.getAudioTracks();
        if (activeTracks.length === 0 || activeTracks.every(t => !t.enabled || t.readyState !== 'live')) {
          return;
        }
        const channel = ev.inputBuffer.getChannelData(0);
        const resampled = pcmFloat32ToInt16Resampled(channel, ctx.sampleRate, targetSr);
        for (let i = 0; i < resampled.length; i++) {
          pendingSamples.push(resampled[i]);
        }

        while (pendingSamples.length >= frameTargetLen) {
          const slice = new Int16Array(pendingSamples.splice(0, frameTargetLen));
          let sumSq = 0;
          for (let i = 0; i < slice.length; i++) {
            const norm = slice[i] / 0x8000;
            sumSq += norm * norm;
          }
          const rms = Math.sqrt(sumSq / slice.length);
          if (rms >= 0.0001) {
            onChunk(int16ToBase64(slice), targetSr, rms);
          }
        }
      };

      source.connect(processor);
      processor.connect(silentGain);
      silentGain.connect(ctx.destination);

      this.sourceNode = source;
      this.processorNode = processor;
      this.silentGain = silentGain;
      return true;
    } catch {
      this.stopStreamNodesOnly();
      return false;
    }
  }

  public setMuted(muted: boolean): void {
    this.isMuted = muted;
  }

  public unlock(): void {
    if (this.ctx && this.ctx.state === 'suspended') {
      void this.ctx.resume()
        .then(() => {
          this.onCaptureBlocked?.(false);
          this.unbindGestureUnlock();
        })
        .catch(() => {
          this.onCaptureBlocked?.(true);
        });
    } else if (!this.ctx) {
      this.prepare();
    }
  }

  public stop(): void {
    this.destroyed = true;
    this.unbindGestureUnlock();
    this.stopStreamNodesOnly();
    if (this.ctx && this.ctx.state !== 'closed') {
      this.ctx.close().catch(() => {});
    }
    this.ctx = null;
  }
}

export class PcmAudioPlayer {
  private ctx: AudioContext | null = null;
  private gainNode: GainNode | null = null;
  private nextPlayByPeer = new Map<string, number>();
  private speakerMuted = false;
  private onPlaybackBlocked?: (blocked: boolean) => void;
  private gestureListenersBound = false;

  constructor(onPlaybackBlocked?: (blocked: boolean) => void) {
    this.onPlaybackBlocked = onPlaybackBlocked;
  }

  private boundGestureUnlock = () => {
    void this.unlock();
  };

  private bindGestureUnlock(): void {
    if (typeof document === 'undefined' || this.gestureListenersBound) return;
    this.gestureListenersBound = true;
    for (const evt of ['pointerdown', 'touchstart', 'click', 'keydown'] as const) {
      document.addEventListener(evt, this.boundGestureUnlock, { capture: true, passive: true });
    }
  }

  private unbindGestureUnlock(): void {
    if (typeof document === 'undefined' || !this.gestureListenersBound) return;
    this.gestureListenersBound = false;
    for (const evt of ['pointerdown', 'touchstart', 'click', 'keydown'] as const) {
      document.removeEventListener(evt, this.boundGestureUnlock, { capture: true } as any);
    }
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx || this.ctx.state === 'closed') {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.gainNode = this.ctx.createGain();
      this.gainNode.gain.value = this.speakerMuted ? 0 : 1;
      this.gainNode.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.bindGestureUnlock();
      this.ctx.resume()
        .then(() => {
          this.onPlaybackBlocked?.(false);
          this.unbindGestureUnlock();
        })
        .catch(() => this.onPlaybackBlocked?.(true));
    } else {
      this.onPlaybackBlocked?.(false);
    }
    return this.ctx;
  }

  public async unlock(): Promise<boolean> {
    const ctx = this.ensureContext();
    if (!ctx) return false;
    if (ctx.state === 'suspended') {
      try {
        await ctx.resume();
        this.onPlaybackBlocked?.(false);
        this.unbindGestureUnlock();
        return true;
      } catch {
        this.bindGestureUnlock();
        this.onPlaybackBlocked?.(true);
        return false;
      }
    }
    this.onPlaybackBlocked?.(false);
    this.unbindGestureUnlock();
    return true;
  }

  public setMuted(muted: boolean): void {
    this.speakerMuted = muted;
    if (this.gainNode) {
      this.gainNode.gain.value = muted ? 0 : 1;
    }
  }

  public playChunk(peerKey: string, base64Pcm16: string, sampleRate = 16000): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.gainNode) return;
    if (ctx.state === 'suspended') {
      this.bindGestureUnlock();
      this.onPlaybackBlocked?.(true);
    }

    try {
      const floatSamples = base64ToFloat32(base64Pcm16);
      if (floatSamples.length === 0) return;
      const sr = sampleRate >= 8000 && sampleRate <= 48000 ? sampleRate : 16000;
      const buffer = ctx.createBuffer(1, floatSamples.length, sr);
      buffer.copyToChannel(new Float32Array(floatSamples), 0);

      const src = ctx.createBufferSource();
      src.buffer = buffer;
      src.connect(this.gainNode);

      const now = ctx.currentTime;
      let startAt = this.nextPlayByPeer.get(peerKey) ?? now + 0.04;
      if (startAt < now + 0.005) {
        startAt = now + 0.03;
      } else if (startAt - now > 0.45) {
        // Clamp excess jitter buffer buildup
        startAt = now + 0.05;
      }
      src.start(startAt);
      this.nextPlayByPeer.set(peerKey, startAt + buffer.duration);
    } catch {
      // Ignore malformed chunk
    }
  }

  public destroy(): void {
    this.unbindGestureUnlock();
    this.nextPlayByPeer.clear();
    try { this.gainNode?.disconnect(); } catch {}
    this.gainNode = null;
    if (this.ctx && this.ctx.state !== 'closed') {
      this.ctx.close().catch(() => {});
    }
    this.ctx = null;
  }
}

export class VideoFrameSampler {
  private timer: number | null = null;
  private helperVideo: HTMLVideoElement | null = null;
  private canvas: HTMLCanvasElement | null = null;
  private activeSourceSig: string | null = null;

  public start(options: {
    stream?: MediaStream | null;
    sourceCanvas?: HTMLCanvasElement | null;
    maxWidth: number;
    maxHeight: number;
    intervalMs: number;
    quality: number;
    onFrame: (dataUrl: string) => void;
  }): void {
    if (typeof document === 'undefined') return;

    const vidTracks = !options.sourceCanvas && options.stream
      ? options.stream.getVideoTracks().filter(t => t.readyState === 'live')
      : [];
    const nextSig = options.sourceCanvas
      ? `canvas:${options.maxWidth}x${options.maxHeight}:${options.intervalMs}`
      : `tracks:${vidTracks.map(t => t.id).join(',')}:${options.maxWidth}x${options.maxHeight}:${options.intervalMs}`;

    if (this.timer !== null && this.activeSourceSig === nextSig) {
      return;
    }

    this.stop();
    if (!options.sourceCanvas && vidTracks.length === 0) return;

    this.activeSourceSig = nextSig;
    const canvas = document.createElement('canvas');
    this.canvas = canvas;

    let videoEl: HTMLVideoElement | null = null;
    if (!options.sourceCanvas && vidTracks.length > 0) {
      videoEl = document.createElement('video');
      videoEl.muted = true;
      videoEl.defaultMuted = true;
      videoEl.playsInline = true;
      videoEl.setAttribute('muted', '');
      videoEl.setAttribute('playsinline', '');
      videoEl.setAttribute('aria-hidden', 'true');
      videoEl.style.position = 'fixed';
      videoEl.style.top = '0';
      videoEl.style.left = '0';
      videoEl.style.width = '2px';
      videoEl.style.height = '2px';
      videoEl.style.opacity = '0.01';
      videoEl.style.pointerEvents = 'none';
      document.body?.appendChild(videoEl);
      videoEl.srcObject = new MediaStream(vidTracks);
      videoEl.play().catch(() => {});
      this.helperVideo = videoEl;
    }

    this.timer = window.setInterval(() => {
      const srcEl = options.sourceCanvas || videoEl;
      if (!srcEl) return;

      const srcW = options.sourceCanvas
        ? options.sourceCanvas.width
        : (videoEl?.videoWidth || 0);
      const srcH = options.sourceCanvas
        ? options.sourceCanvas.height
        : (videoEl?.videoHeight || 0);

      if (!srcW || !srcH) return;

      const scale = Math.min(1, options.maxWidth / srcW, options.maxHeight / srcH);
      const targetW = Math.max(2, Math.round(srcW * scale));
      const targetH = Math.max(2, Math.round(srcH * scale));

      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }

      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      try {
        ctx.drawImage(srcEl, 0, 0, targetW, targetH);
        let dataUrl = canvas.toDataURL('image/jpeg', options.quality);
        if (dataUrl && dataUrl.length >= 240_000) {
          dataUrl = canvas.toDataURL('image/jpeg', 0.42);
        }
        if (dataUrl && dataUrl.length >= 240_000) {
          dataUrl = canvas.toDataURL('image/jpeg', 0.28);
        }
        if (dataUrl && dataUrl.length < 240_000) {
          options.onFrame(dataUrl);
        }
      } catch {
        // Ignore cross-origin or transient draw error
      }
    }, options.intervalMs);
  }

  public stop(): void {
    this.activeSourceSig = null;
    if (this.timer !== null) {
      window.clearInterval(this.timer);
      this.timer = null;
    }
    if (this.helperVideo) {
      try {
        this.helperVideo.pause();
        this.helperVideo.srcObject = null;
        this.helperVideo.parentNode?.removeChild(this.helperVideo);
      } catch {}
      this.helperVideo = null;
    }
    this.canvas = null;
  }
}
