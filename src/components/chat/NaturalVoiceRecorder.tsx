import React, { useState, useEffect, useRef } from 'react';
import {
  Mic,
  MicOff,
  Square,
  Pause,
  Play,
  Trash2,
  Send,
  Sparkles,
  Volume2,
  Check,
  RotateCcw,
  AlertCircle,
  Clock,
  Info,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { VoiceMessage } from './VoiceMessage';
import { getMicrophoneStream, parseMediaError } from '../../lib/mediaDeviceService';

interface NaturalVoiceRecorderProps {
  onSendVoice: (voiceFile: File, durationSec: number) => void;
  onCancel: () => void;
}

export const NaturalVoiceRecorder: React.FC<NaturalVoiceRecorderProps> = ({
  onSendVoice,
  onCancel,
}) => {
  // Lifecycle State: 'recording' | 'paused' | 'preview'
  const [recorderState, setRecorderState] = useState<'recording' | 'paused' | 'preview'>('recording');
  const [recordingTime, setRecordingTime] = useState(0);
  const [voiceFile, setVoiceFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [showDiagnostics, setShowDiagnostics] = useState(false);

  // Live Audio Analysis Metrics
  const [rmsLevel, setRmsLevel] = useState<number>(0);
  const [peakLevel, setPeakLevel] = useState<number>(0);
  const [liveSpectrum, setLiveSpectrum] = useState<number[]>(Array(28).fill(10));
  const [mimeTypeUsed, setMimeTypeUsed] = useState<string>('audio/webm;codecs=opus');
  const [sampleRateUsed, setSampleRateUsed] = useState<number>(48000);

  // Media & Web Audio API Refs
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const streamRef = useRef<MediaStream | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const animFrameRef = useRef<number | null>(null);
  const timerRef = useRef<any>(null);

  // 1. Initialize Microphone & Processing Engine
  useEffect(() => {
    let isMounted = true;

    const initEngine = async () => {
      try {
        setErrorMessage(null);
        audioChunksRef.current = [];

        // Request microphone stream with natural voice constraints
        const stream = await getMicrophoneStream();
        if (!isMounted) return;
        streamRef.current = stream;

        // Inspect track settings
        const audioTrack = stream.getAudioTracks()[0];
        if (audioTrack && audioTrack.getSettings) {
          const settings = audioTrack.getSettings();
          if (settings.sampleRate) setSampleRateUsed(settings.sampleRate);
        }

        // Web Audio API setup for live spectrum analysis & gentle peak guarding
        const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
        if (AudioCtx) {
          const ctx = new AudioCtx();
          audioCtxRef.current = ctx;

          const source = ctx.createMediaStreamSource(stream);

          // Gentle 80Hz High-Pass Filter to eliminate low sub-bass rumble
          const highPass = ctx.createBiquadFilter();
          highPass.type = 'highpass';
          highPass.frequency.value = 80;

          const analyser = ctx.createAnalyser();
          analyser.fftSize = 64;
          analyser.smoothingTimeConstant = 0.8;
          analyserRef.current = analyser;

          source.connect(highPass);
          highPass.connect(analyser);

          // Start live frequency analysis loop
          const dataArray = new Uint8Array(analyser.frequencyBinCount);
          const updateSpectrum = () => {
            if (!isMounted) return;
            analyser.getByteFrequencyData(dataArray);

            // Compute RMS loudness and Peak
            let sumSq = 0;
            let maxVal = 0;
            const bars: number[] = [];

            for (let i = 0; i < 28; i++) {
              const val = dataArray[i] || 0;
              if (val > maxVal) maxVal = val;
              sumSq += val * val;
              // Map to bar height percentage (8% to 100%)
              const norm = Math.max(8, Math.min(100, (val / 255) * 100 * 1.4));
              bars.push(norm);
            }

            const rms = Math.sqrt(sumSq / 28);
            setRmsLevel(Math.round(rms));
            setPeakLevel(Math.round(maxVal));
            setLiveSpectrum(bars);

            animFrameRef.current = requestAnimationFrame(updateSpectrum);
          };
          updateSpectrum();
        }

        // Select optimal cross-platform audio MIME type
        let selectedMime = '';
        if (typeof MediaRecorder !== 'undefined' && MediaRecorder.isTypeSupported) {
          if (MediaRecorder.isTypeSupported('audio/webm;codecs=opus')) {
            selectedMime = 'audio/webm;codecs=opus';
          } else if (MediaRecorder.isTypeSupported('audio/mp4')) {
            selectedMime = 'audio/mp4';
          } else if (MediaRecorder.isTypeSupported('audio/webm')) {
            selectedMime = 'audio/webm';
          }
        }

        let recorder: MediaRecorder;
        try {
          recorder = selectedMime
            ? new MediaRecorder(stream, { mimeType: selectedMime, audioBitsPerSecond: 32000 })
            : new MediaRecorder(stream);
        } catch {
          recorder = new MediaRecorder(stream);
        }

        const resolvedMime = recorder.mimeType || selectedMime || 'audio/webm';
        setMimeTypeUsed(resolvedMime);
        mediaRecorderRef.current = recorder;

        recorder.ondataavailable = (e) => {
          if (e.data && e.data.size > 0) {
            audioChunksRef.current.push(e.data);
          }
        };

        recorder.onstop = () => {
          // Immediately release microphone hardware LED / stream upon moving to Preview
          if (streamRef.current) {
            streamRef.current.getTracks().forEach(t => {
              try { t.stop(); } catch {}
            });
            streamRef.current = null;
          }

          if (audioChunksRef.current.length > 0) {
            const ext = resolvedMime.includes('mp4') ? 'mp4' : 'webm';
            const audioBlob = new Blob(audioChunksRef.current, { type: resolvedMime });
            const file = new File([audioBlob], `voice_note_${Date.now()}.${ext}`, { type: resolvedMime });

            setVoiceFile(file);

            if (previewUrl) URL.revokeObjectURL(previewUrl);
            const pUrl = URL.createObjectURL(audioBlob);
            setPreviewUrl(pUrl);
            setRecorderState('preview');
          } else {
            setErrorMessage('Recording was too short. Please try again.');
          }
        };

        recorder.start(100);
        setRecorderState('recording');
        setRecordingTime(0);

        // Recording timer interval
        timerRef.current = setInterval(() => {
          setRecordingTime(prev => prev + 1);
        }, 1000);
      } catch (err: any) {
        console.error('[Natural Voice Recorder Error]:', err);
        const parsed = parseMediaError(err);
        setErrorMessage(parsed.message);
      }
    };

    initEngine();

    return () => {
      isMounted = false;
      cleanupResources();
    };
  }, []);

  const cleanupResources = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);

    if (streamRef.current) {
      streamRef.current.getTracks().forEach(t => {
        try { t.stop(); } catch {}
      });
      streamRef.current = null;
    }

    if (audioCtxRef.current) {
      try {
        if (audioCtxRef.current.state !== 'closed') {
          audioCtxRef.current.close();
        }
      } catch {}
      audioCtxRef.current = null;
    }
  };

  // 2. Pause / Resume Recording
  const handleTogglePause = () => {
    if (!mediaRecorderRef.current) return;

    if (recorderState === 'recording') {
      mediaRecorderRef.current.pause();
      setRecorderState('paused');
      if (timerRef.current) clearInterval(timerRef.current);
    } else if (recorderState === 'paused') {
      mediaRecorderRef.current.resume();
      setRecorderState('recording');
      timerRef.current = setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);
    }
  };

  // 3. Finish Recording and transition to Preview
  const handleFinishRecording = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);

    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      try {
        if (typeof mediaRecorderRef.current.requestData === 'function') {
          mediaRecorderRef.current.requestData();
        }
      } catch {
        // ignore if unsupported in current state
      }
      mediaRecorderRef.current.stop();
    }
  };

  // 4. Cancel & Trash Recording
  const handleCancelRecording = () => {
    cleanupResources();
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    onCancel();
  };

  // 5. Send Voice Note from Preview
  const handleSendVoiceNote = () => {
    if (!voiceFile) return;
    const finalDuration = recordingTime || 1;
    onSendVoice(voiceFile, finalDuration);
  };

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const formatSize = (bytes: number) => {
    if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
    return `${Math.round(bytes / 1024)} KB`;
  };

  return (
    <div className="w-full p-3 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] shadow-md flex flex-col gap-2.5 animate-in fade-in duration-200">
      {/* Error State Banner */}
      {errorMessage && (
        <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-600 dark:text-rose-400 text-xs flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMessage}</span>
          </div>
          <button
            type="button"
            onClick={handleCancelRecording}
            className="px-2 py-1 rounded-lg bg-rose-600 text-white font-bold text-[10px]"
          >
            Close
          </button>
        </div>
      )}

      {/* Mode A: Live Recording View */}
      {recorderState !== 'preview' ? (
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between gap-3">
            {/* Live Timer & Indicator */}
            <div className="flex items-center gap-2 shrink-0">
              <span className={`w-2.5 h-2.5 rounded-full ${recorderState === 'recording' ? 'bg-rose-500 animate-ping' : 'bg-amber-400'}`} />
              <span className="text-xs font-bold font-mono text-slate-900 dark:text-white">
                {formatTime(recordingTime)}
              </span>
              <span className="text-[10px] font-semibold text-slate-400">
                {recorderState === 'recording' ? 'Live Recording' : 'Paused'}
              </span>
            </div>

            {/* Developer Diagnostics Toggle */}
            <button
              type="button"
              onClick={() => setShowDiagnostics(!showDiagnostics)}
              className="px-2 py-0.5 rounded-md text-[10px] font-bold text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 bg-slate-100 dark:bg-slate-800 transition-colors flex items-center gap-1 cursor-pointer"
            >
              <Info className="w-3 h-3 text-[#7958F5]" />
              <span>{showDiagnostics ? 'Hide Audio Engine Info' : 'Audio Metrics'}</span>
            </button>
          </div>

          {/* Real-time Voice Amplitude Waveform Visualizer */}
          <div className="h-10 w-full bg-slate-100 dark:bg-[#130F35] rounded-xl px-3 flex items-center justify-center gap-[3px] overflow-hidden border border-slate-200/60 dark:border-[#2B2363]">
            {recorderState === 'paused' ? (
              <span className="text-xs text-amber-500 font-semibold tracking-tight">
                Recording Paused · Tap Play to Resume
              </span>
            ) : (
              liveSpectrum.map((heightPct, idx) => (
                <div
                  key={idx}
                  className="flex-1 rounded-full bg-[#6D4AFF] transition-all duration-75"
                  style={{ height: `${heightPct}%` }}
                />
              ))
            )}
          </div>

          {/* Controls Dock */}
          <div className="flex items-center justify-between pt-1 gap-2">
            <button
              type="button"
              onClick={handleCancelRecording}
              className="min-h-[44px] px-3 py-2 rounded-xl text-slate-500 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors cursor-pointer flex items-center gap-1.5 text-xs font-semibold"
              title="Cancel & Discard"
            >
              <Trash2 className="w-4 h-4" />
              <span>Discard</span>
            </button>

            <div className="flex items-center gap-2">
              {/* Pause / Resume Button */}
              <button
                type="button"
                onClick={handleTogglePause}
                className="min-h-[44px] px-3 py-2 rounded-xl bg-slate-100 dark:bg-[#221B54] text-slate-700 dark:text-slate-200 hover:bg-slate-200 transition-colors cursor-pointer flex items-center gap-1.5 text-xs font-semibold"
                title={recorderState === 'recording' ? "Pause Recording" : "Resume Recording"}
              >
                {recorderState === 'recording' ? (
                  <>
                    <Pause className="w-4 h-4 text-amber-500" />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 text-emerald-500" />
                    <span>Resume</span>
                  </>
                )}
              </button>

              {/* Finish Recording Button */}
              <button
                type="button"
                onClick={handleFinishRecording}
                className="min-h-[44px] px-4 py-2 rounded-xl bg-[#6D4AFF] hover:bg-[#633ff5] text-white transition-transform active:scale-95 cursor-pointer shadow-xs flex items-center gap-1.5 text-xs font-bold"
                title="Finish and Preview"
              >
                <Check className="w-4 h-4" />
                <span>Stop & Preview</span>
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* Mode B: Voice Note Preview State */
        <div className="flex flex-col gap-3 animate-in fade-in duration-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-slate-900 dark:text-white">
                Voice Note Preview
              </span>
            </div>
            {voiceFile && (
              <span className="text-[11px] font-mono font-medium text-slate-500 dark:text-slate-400 tabular-nums">
                {formatSize(voiceFile.size)} · {formatTime(recordingTime)}
              </span>
            )}
          </div>

          {/* Interactive Seekable Waveform Preview */}
          {previewUrl && (
            <VoiceMessage
              url={previewUrl}
              duration={recordingTime}
              isSender={true}
            />
          )}

          {/* Preview Action Buttons */}
          <div className="flex items-center justify-between border-t border-slate-100 dark:border-[#2B2363] pt-2 gap-2">
            <button
              type="button"
              onClick={handleCancelRecording}
              className="min-h-[44px] px-3 py-2 rounded-xl text-slate-500 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors cursor-pointer flex items-center gap-1.5 text-xs font-semibold"
              title="Discard voice note"
            >
              <Trash2 className="w-4 h-4" />
              <span>Discard</span>
            </button>

            <button
              type="button"
              onClick={handleSendVoiceNote}
              className="min-h-[44px] px-5 py-2 rounded-xl bg-[#6D4AFF] hover:bg-[#633ff5] text-white font-bold text-xs flex items-center gap-2 shadow-xs transition-transform active:scale-95 cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>Send Voice Note</span>
            </button>
          </div>
        </div>
      )}

      {/* Developer Audio Engine Diagnostics Overlay */}
      {showDiagnostics && (
        <div className="p-3 rounded-xl bg-slate-900 text-white text-[11px] font-mono space-y-1.5 border border-slate-800 animate-in fade-in">
          <div className="flex items-center justify-between text-emerald-400 font-bold border-b border-white/10 pb-1">
            <span>Natural Audio Engine Specs</span>
            <span className="text-[9px] text-slate-400">DEV MODE</span>
          </div>
          <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-slate-300">
            <div>MIME: <span className="text-white">{mimeTypeUsed}</span></div>
            <div>Bitrate: <span className="text-white">32 kbps (Speech)</span></div>
            <div>Sample Rate: <span className="text-white">{sampleRateUsed} Hz</span></div>
            <div>RMS Level: <span className="text-emerald-400">{rmsLevel}</span></div>
            <div>Peak Level: <span className={peakLevel > 240 ? "text-rose-400" : "text-emerald-400"}>{peakLevel}</span></div>
            <div>Format: <span className="text-white">Opus High-Pass 80Hz</span></div>
          </div>
        </div>
      )}
    </div>
  );
};
