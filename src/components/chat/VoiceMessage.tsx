import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, Volume2, Clock, AlertCircle, FastForward } from 'lucide-react';
import { motion } from 'motion/react';

interface VoiceMessageProps {
  url: string;
  duration?: number;
  isSender?: boolean;
}

// In-memory cache to prevent re-decoding or re-fetching same audio URLs
const waveformCache = new Map<string, { duration: number; peaks: number[] }>();

export const VoiceMessage: React.FC<VoiceMessageProps> = ({ url, duration: initialDuration, isSender }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(initialDuration || 0);
  const [progress, setProgress] = useState(0);
  const [peaks, setPeaks] = useState<number[]>([]);
  const [playbackRate, setPlaybackRate] = useState<number>(1.0);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isBuffering, setIsBuffering] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Load / Decode Waveform with memory caching
  useEffect(() => {
    let isMounted = true;

    if (!url) {
      setIsLoading(false);
      setError('Audio file unavailable.');
      return;
    }

    // 1. Check cache first
    if (waveformCache.has(url)) {
      const cached = waveformCache.get(url)!;
      setPeaks(cached.peaks);
      if (cached.duration > 0) setDuration(cached.duration);
      setIsLoading(false);
      return;
    }

    const generateWaveform = async () => {
      try {
        setIsLoading(true);
        setError(null);

        let arrayBuffer: ArrayBuffer;

        if (url.startsWith('data:')) {
          const base64Parts = url.split(',');
          const base64Data = base64Parts[1] || '';
          const binaryString = atob(base64Data);
          const bytes = new Uint8Array(binaryString.length);
          for (let i = 0; i < binaryString.length; i++) {
            bytes[i] = binaryString.charCodeAt(i);
          }
          arrayBuffer = bytes.buffer;
        } else {
          const response = await fetch(url);
          if (!response.ok) throw new Error('Failed to fetch audio stream');
          arrayBuffer = await response.arrayBuffer();
        }

        const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
        if (!AudioCtx) {
          const fallbackPeaks = Array.from({ length: 32 }, (_, idx) => 0.25 + ((idx * 19) % 7) * 0.08);
          setPeaks(fallbackPeaks);
          setIsLoading(false);
          return;
        }

        const audioCtx = new AudioCtx();
        const audioBuffer = await audioCtx.decodeAudioData(arrayBuffer);

        if (!isMounted) return;

        const calculatedDuration = audioBuffer.duration || initialDuration || 0;
        setDuration(calculatedDuration);

        const samples = 36;
        const data = audioBuffer.getChannelData(0);
        const step = Math.max(1, Math.floor(data.length / samples));
        const result: number[] = [];

        for (let i = 0; i < samples; i++) {
          let max = 0;
          for (let j = 0; j < step; j++) {
            const sampleIdx = i * step + j;
            if (sampleIdx < data.length) {
              const val = Math.abs(data[sampleIdx]);
              if (val > max) max = val;
            }
          }
          result.push(Math.max(0.14, Math.min(1.0, max * 1.8)));
        }

        waveformCache.set(url, { duration: calculatedDuration, peaks: result });
        setPeaks(result);
        setIsLoading(false);

        try {
          if (audioCtx.state !== 'closed') {
            audioCtx.close();
          }
        } catch {}
      } catch (err: any) {
        console.warn('[Voice Message]: Waveform processing notice:', err?.message || err);
        if (isMounted) {
          const defaultPeaks = [0.22, 0.4, 0.7, 0.5, 0.8, 0.9, 0.6, 0.3, 0.5, 0.7, 0.9, 0.4, 0.25, 0.6, 0.8, 0.5, 0.3, 0.7, 0.9, 0.6, 0.4, 0.25, 0.5, 0.7, 0.8, 0.4, 0.3, 0.6, 0.8, 0.5, 0.3, 0.25];
          setPeaks(defaultPeaks);
          setIsLoading(false);
        }
      }
    };

    generateWaveform();

    return () => { isMounted = false; };
  }, [url, initialDuration]);

  const togglePlay = async () => {
    if (!audioRef.current || !url) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      setError(null);
      const allAudio = document.querySelectorAll('audio');
      allAudio.forEach(a => {
        if (a !== audioRef.current) a.pause();
      });
      audioRef.current.playbackRate = playbackRate;
      try {
        if (error) {
          audioRef.current.load();
        }
        await audioRef.current.play();
        setIsPlaying(true);
      } catch (e: any) {
        console.warn('[VoiceMessage]: Play failed:', e);
        setError('Could not play audio. Tap to retry.');
        setIsPlaying(false);
      }
    }
  };

  const handleCycleSpeed = (e: React.MouseEvent) => {
    e.stopPropagation();
    const speeds = [1.0, 1.5, 2.0];
    const nextIdx = (speeds.indexOf(playbackRate) + 1) % speeds.length;
    const nextSpeed = speeds[nextIdx];
    setPlaybackRate(nextSpeed);
    if (audioRef.current) {
      audioRef.current.playbackRate = nextSpeed;
    }
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!audioRef.current || !duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const pct = Math.max(0, Math.min(1, clickX / rect.width));
    const targetTime = pct * duration;
    audioRef.current.currentTime = targetTime;
    setCurrentTime(targetTime);
    setProgress(pct * 100);
  };

  const handleTimeUpdate = () => {
    if (!audioRef.current) return;
    const current = audioRef.current.currentTime;
    const total = audioRef.current.duration || duration || 1;
    setCurrentTime(current);
    setProgress((current / total) * 100);
  };

  const handleLoadedMetadata = () => {
    if (audioRef.current && audioRef.current.duration && Number.isFinite(audioRef.current.duration)) {
      setDuration(audioRef.current.duration);
    }
    setIsBuffering(false);
  };

  const handleEnded = () => {
    setIsPlaying(false);
    setIsBuffering(false);
    setCurrentTime(0);
    setProgress(0);
  };

  const formatTime = (time: number) => {
    if (isNaN(time) || !Number.isFinite(time) || time < 0) return '0:00';
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className={`flex flex-col gap-1 min-w-[230px] sm:min-w-[268px] max-w-full ${isSender ? 'items-end' : 'items-start'}`}>
      <div className={`flex items-center gap-2.5 w-full px-2.5 py-2 rounded-xl transition-colors ${
        isSender
          ? 'bg-white/12 text-white border border-white/15'
          : 'bg-white dark:bg-[#191342] text-slate-900 dark:text-white border border-slate-200/80 dark:border-[#2E256D]'
      }`}>
        {/* Play/Pause Trigger (44px accessible touch target) */}
        <button
          type="button"
          onClick={togglePlay}
          aria-label={isPlaying ? 'Pause voice message' : 'Play voice message'}
          className={`min-w-[44px] min-h-[44px] w-11 h-11 rounded-full flex items-center justify-center shrink-0 transition-transform active:scale-95 cursor-pointer shadow-xs ${
            isSender
              ? 'bg-white text-[#5141A8] hover:bg-slate-100'
              : 'bg-[#6D4AFF] text-white hover:bg-[#5E3BF0]'
          }`}
          title={isPlaying ? 'Pause voice message' : 'Play voice message'}
        >
          {isBuffering ? (
            <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
          ) : isPlaying ? (
            <Pause className="w-4 h-4 fill-current" />
          ) : (
            <Play className="w-4 h-4 fill-current ml-0.5" />
          )}
        </button>

        <div className="flex-1 flex flex-col gap-1 min-w-0">
          {/* Seekable Waveform */}
          <div
            onClick={handleSeek}
            role="slider"
            aria-label="Audio playback progress"
            aria-valuemin={0}
            aria-valuemax={Math.round(duration || 0)}
            aria-valuenow={Math.round(currentTime)}
            className="flex items-end gap-[2px] h-7 w-full overflow-hidden cursor-pointer py-1"
            title="Tap to seek"
          >
            {isLoading ? (
              <div className="w-full flex items-center justify-center gap-1">
                {[0, 1, 2].map(i => (
                  <motion.span
                    key={i}
                    animate={{ opacity: [0.3, 1, 0.3] }}
                    transition={{ repeat: Infinity, duration: 0.8, delay: i * 0.2 }}
                    className="w-1.5 h-1.5 rounded-full bg-current"
                  />
                ))}
              </div>
            ) : (
              peaks.map((peak, i) => {
                const barProgress = (i / peaks.length) * 100;
                const isActive = barProgress <= progress;
                return (
                  <div
                    key={i}
                    className={`flex-1 rounded-full transition-colors duration-150 ${
                      isActive
                        ? (isSender ? 'bg-white' : 'bg-[#6D4AFF]')
                        : (isSender ? 'bg-white/35' : 'bg-slate-300 dark:bg-slate-600')
                    }`}
                    style={{ height: `${Math.max(4, peak * 22)}px` }}
                  />
                );
              })
            )}
          </div>

          {/* Time Display & Speed Toggle */}
          <div className="flex items-center justify-between text-[10px] opacity-85 font-medium font-mono tabular-nums">
            <span>{formatTime(isPlaying || currentTime > 0 ? currentTime : duration)}</span>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handleCycleSpeed}
                className={`px-1.5 py-0.5 rounded-md text-[10px] font-bold tracking-tight transition-colors cursor-pointer ${
                  isSender
                    ? 'bg-white/20 hover:bg-white/30 text-white'
                    : 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-300'
                }`}
                title="Change playback speed"
              >
                {playbackRate}x
              </button>
              {duration > 0 && (
                <span className="flex items-center gap-0.5 opacity-80">
                  <Clock className="w-2.5 h-2.5" />
                  {formatTime(duration)}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Offscreen unthrottled audio element (never display:none so mobile browsers play reliably) */}
        <audio
          ref={audioRef}
          src={url}
          preload="metadata"
          onTimeUpdate={handleTimeUpdate}
          onLoadedMetadata={handleLoadedMetadata}
          onWaiting={() => setIsBuffering(true)}
          onCanPlay={() => setIsBuffering(false)}
          onEnded={handleEnded}
          onError={() => {
            setIsBuffering(false);
            setIsPlaying(false);
            setError('Failed to load audio. Tap play to retry.');
          }}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          className="absolute -top-[9999px] -left-[9999px] w-1 h-1 opacity-0 pointer-events-none"
        />
      </div>

      {error && (
        <button
          type="button"
          onClick={togglePlay}
          className={`text-[10px] flex items-center gap-1 mt-0.5 cursor-pointer underline ${
            isSender ? 'text-rose-200' : 'text-rose-500'
          }`}
        >
          <AlertCircle className="w-3 h-3 shrink-0" />
          <span>{error}</span>
        </button>
      )}
    </div>
  );
};
