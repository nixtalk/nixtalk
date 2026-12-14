import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Mic,
  MicOff,
  RotateCcw,
  Volume2,
} from 'lucide-react';
import { PronunciationButton } from '../common/PronunciationButton';
import { Button } from '../common/Button';
import { evaluatePronunciation } from '../../lib/learningService';
import { getLocaleForLanguage } from '../../lib/pronunciationService';

interface PronunciationFeedbackData {
  transcript?: string;
  expectedText?: string;
  pronunciationScore?: number;
  clarityScore?: number;
  fluencyScore?: number;
  accuracyScore?: number;
  identifiedIssues?: string[];
  improvementSuggestions?: string[];
  localizedExplanation?: string;
  needsRetry?: boolean;
}

interface SpeakingPracticeWidgetProps {
  targetPhrase: string;
  targetLanguage?: string;
  nativeLanguage?: string;
  userId?: string;
  promptHint?: string;
  onPracticeEvaluated?: (score: number, transcript: string) => void;
}

export const SpeakingPracticeWidget: React.FC<SpeakingPracticeWidgetProps> = ({
  targetPhrase,
  targetLanguage = 'English',
  nativeLanguage = 'English',
  userId,
  promptHint,
  onPracticeEvaluated,
}) => {
  const [isRecording, setIsRecording] = useState(false);
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [recordingSeconds, setRecordingSeconds] = useState(0);
  const [liveTranscript, setLiveTranscript] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [canRetryLastAudio, setCanRetryLastAudio] = useState(false);
  const [feedback, setFeedback] = useState<PronunciationFeedbackData | null>(null);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const chunksRef = useRef<BlobPart[]>([]);
  const lastRecordedBlobRef = useRef<Blob | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const recognitionRef = useRef<any>(null);
  const liveTranscriptRef = useRef<string>('');
  const sessionGenRef = useRef<number>(0);

  const speechSynthesisSupported =
    typeof window !== 'undefined' && 'speechSynthesis' in window;
  const recordingSupported =
    typeof navigator !== 'undefined' &&
    Boolean(navigator.mediaDevices?.getUserMedia) &&
    typeof MediaRecorder !== 'undefined';

  const cleanupMedia = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {}
      recognitionRef.current = null;
    }
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach(track => track.stop());
      mediaStreamRef.current = null;
    }
  };

  useEffect(() => {
    sessionGenRef.current += 1;
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      try {
        mediaRecorderRef.current.stop();
      } catch {}
    }
    mediaRecorderRef.current = null;
    lastRecordedBlobRef.current = null;
    cleanupMedia();
    liveTranscriptRef.current = '';
    setFeedback(null);
    setErrorMsg(null);
    setCanRetryLastAudio(false);
    setLiveTranscript('');
    setIsRecording(false);
    setIsEvaluating(false);
    setRecordingSeconds(0);
    return () => {
      sessionGenRef.current += 1;
      if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
        try {
          mediaRecorderRef.current.stop();
        } catch {}
      }
      mediaRecorderRef.current = null;
      lastRecordedBlobRef.current = null;
      cleanupMedia();
    };
  }, [targetPhrase]);

  const submitAudioForEvaluation = async (blob: Blob, activeGen: number) => {
    if (!userId || userId === 'user_current') {
      setErrorMsg(
        'Sign in with your account to submit recorded audio for AI pronunciation evaluation.'
      );
      setCanRetryLastAudio(false);
      return;
    }

    setErrorMsg(null);
    setCanRetryLastAudio(false);
    setIsEvaluating(true);
    try {
      const res = await evaluatePronunciation(
        blob,
        targetPhrase,
        targetLanguage,
        nativeLanguage
      );

      if (activeGen !== sessionGenRef.current) {
        return;
      }

      if (!res?.configured || !res.data) {
        setErrorMsg(
          res?.error ||
            'Pronunciation analysis service is currently unavailable. Please try again later.'
        );
        setCanRetryLastAudio(true);
        return;
      }

      lastRecordedBlobRef.current = null;
      setCanRetryLastAudio(false);
      setFeedback(res.data);
      if (typeof res.data.pronunciationScore === 'number' && !res.data.needsRetry) {
        onPracticeEvaluated?.(
          res.data.pronunciationScore,
          res.data.transcript || liveTranscriptRef.current
        );
      }
    } catch (err: any) {
      if (activeGen !== sessionGenRef.current) {
        return;
      }
      setErrorMsg(
        err?.message ||
          'Could not evaluate pronunciation right now. Check your connection and try again.'
      );
      setCanRetryLastAudio(true);
    } finally {
      if (activeGen === sessionGenRef.current) {
        setIsEvaluating(false);
      }
    }
  };

  const handleRetryEvaluation = async () => {
    const blob = lastRecordedBlobRef.current;
    if (!blob || isEvaluating || isRecording) return;
    await submitAudioForEvaluation(blob, sessionGenRef.current);
  };

  const handleStartRecording = async () => {
    setErrorMsg(null);
    setCanRetryLastAudio(false);
    setFeedback(null);
    lastRecordedBlobRef.current = null;
    liveTranscriptRef.current = '';
    setLiveTranscript('');

    if (!userId || userId === 'user_current') {
      setErrorMsg(
        'Sign in with your account to submit recorded audio for AI pronunciation evaluation.'
      );
      return;
    }

    if (!recordingSupported) {
      setErrorMsg(
        'Audio recording is not supported in this browser. Listen to the model audio and practice aloud, or switch to a supported browser for pronunciation analysis.'
      );
      return;
    }

    const activeGen = ++sessionGenRef.current;

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (activeGen !== sessionGenRef.current) {
        stream.getTracks().forEach(track => track.stop());
        return;
      }

      mediaStreamRef.current = stream;
      chunksRef.current = [];

      const recorder = new MediaRecorder(stream);
      mediaRecorderRef.current = recorder;

      recorder.ondataavailable = event => {
        if (event.data && event.data.size > 0) {
          chunksRef.current.push(event.data);
        }
      };

      recorder.onstop = async () => {
        cleanupMedia();
        if (activeGen !== sessionGenRef.current) {
          return;
        }
        setIsRecording(false);

        const blob = new Blob(chunksRef.current, {
          type: recorder.mimeType || 'audio/webm',
        });

        if (blob.size < 256) {
          setErrorMsg(
            'No clear audio was captured. Speak closer to the microphone and tap Record to try again.'
          );
          return;
        }

        lastRecordedBlobRef.current = blob;
        await submitAudioForEvaluation(blob, activeGen);
      };

      // Optional live Web Speech transcript preview when available
      const SpeechRec =
        typeof window !== 'undefined'
          ? (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
          : null;

      if (SpeechRec) {
        try {
          const rec = new SpeechRec();
          rec.lang = getLocaleForLanguage(targetLanguage);
          rec.interimResults = true;
          rec.continuous = true;
          rec.onresult = (evt: any) => {
            if (activeGen !== sessionGenRef.current) return;
            let text = '';
            for (let i = 0; i < evt.results.length; i++) {
              text += evt.results[i][0]?.transcript || '';
            }
            if (text.trim()) {
              liveTranscriptRef.current = text.trim();
              setLiveTranscript(text.trim());
            }
          };
          rec.onerror = () => {};
          rec.start();
          recognitionRef.current = rec;
        } catch {
          // Ignore optional SpeechRecognition fallback failure
        }
      }

      recorder.start();
      setIsRecording(true);
      setRecordingSeconds(0);
      timerRef.current = setInterval(() => {
        setRecordingSeconds(s => s + 1);
      }, 1000);
    } catch (err: any) {
      cleanupMedia();
      if (activeGen !== sessionGenRef.current) return;
      setIsRecording(false);
      const isDenied =
        err?.name === 'NotAllowedError' || err?.name === 'PermissionDeniedError';
      setErrorMsg(
        isDenied
          ? 'Microphone access was denied. Enable microphone permission in your browser settings to record.'
          : 'Could not access your microphone. Please check device permissions and try again.'
      );
    }
  };

  const handleStopRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop();
    } else {
      cleanupMedia();
      setIsRecording(false);
    }
  };

  return (
    <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] space-y-3">
      {/* Model Phrase + Audio Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-1 min-w-0">
          <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#7958F5] dark:text-[#b8a5ff]">
            <Volume2 className="w-3.5 h-3.5 shrink-0" />
            <span>Read Aloud & Pronunciation Check</span>
          </div>
          <p className="text-sm sm:text-base font-bold text-slate-900 dark:text-white break-words">
            “{targetPhrase}”
          </p>
          {promptHint && (
            <p className="text-[11px] text-slate-500 dark:text-slate-400">{promptHint}</p>
          )}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {speechSynthesisSupported && (
            <PronunciationButton text={targetPhrase} language={targetLanguage} size="md" />
          )}

          {isRecording ? (
            <Button
              type="button"
              variant="danger"
              size="sm"
              className="min-h-[44px]"
              leftIcon={<MicOff className="w-4 h-4" />}
              onClick={handleStopRecording}
            >
              Stop ({recordingSeconds}s)
            </Button>
          ) : (
            <Button
              type="button"
              variant="primary"
              size="sm"
              className="min-h-[44px]"
              disabled={isEvaluating}
              leftIcon={
                isEvaluating ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Mic className="w-4 h-4" />
                )
              }
              onClick={handleStartRecording}
            >
              {isEvaluating ? 'Analyzing...' : feedback ? 'Record Again' : 'Record Voice'}
            </Button>
          )}
        </div>
      </div>

      {!speechSynthesisSupported && (
        <p className="text-[11px] text-amber-700 dark:text-amber-300">
          Browser speech synthesis is unavailable on this device — read the phrase aloud above to practice.
        </p>
      )}

      {liveTranscript && isRecording && (
        <div className="p-2.5 rounded-xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] text-xs text-slate-600 dark:text-slate-300">
          <span className="font-bold text-[#7958F5] dark:text-[#b8a5ff]">Listening: </span>
          {liveTranscript}
        </div>
      )}

      {errorMsg && (
        <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/50 text-xs text-rose-700 dark:text-rose-200 flex items-start justify-between gap-2">
          <div className="flex items-start gap-2 min-w-0">
            <AlertCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
            <p className="break-words">{errorMsg}</p>
          </div>
          {canRetryLastAudio && !isEvaluating && (
            <button
              type="button"
              onClick={handleRetryEvaluation}
              className="shrink-0 px-2.5 py-1 rounded-lg bg-white dark:bg-[#18143F] border border-rose-200 dark:border-rose-800 text-[11px] font-semibold text-rose-700 dark:text-rose-200 hover:bg-rose-100 cursor-pointer"
            >
              Retry
            </button>
          )}
        </div>
      )}

      {feedback && (
        <div className="p-3.5 rounded-xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] space-y-2.5 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 font-bold text-slate-900 dark:text-white">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>AI Pronunciation Feedback</span>
            </div>
            <button
              type="button"
              onClick={() => {
                setFeedback(null);
                setErrorMsg(null);
                setLiveTranscript('');
              }}
              className="text-[11px] font-semibold text-slate-500 hover:text-[#7958F5] inline-flex items-center gap-1 cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Clear</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold text-slate-700 dark:text-slate-200 tabular-nums">
            {typeof feedback.pronunciationScore === 'number' && (
              <span>Overall: {feedback.pronunciationScore}/100</span>
            )}
            {typeof feedback.clarityScore === 'number' && (
              <>
                <span aria-hidden="true">·</span>
                <span>Clarity: {feedback.clarityScore}/100</span>
              </>
            )}
            {typeof feedback.accuracyScore === 'number' && (
              <>
                <span aria-hidden="true">·</span>
                <span>Accuracy: {feedback.accuracyScore}/100</span>
              </>
            )}
          </div>

          {(feedback.transcript || liveTranscript) && (
            <p className="text-slate-600 dark:text-slate-300">
              <strong className="text-slate-800 dark:text-slate-100">Heard:</strong> “
              {feedback.transcript || liveTranscript}”
            </p>
          )}

          {feedback.localizedExplanation && (
            <p className="text-slate-700 dark:text-slate-200 leading-relaxed">
              {feedback.localizedExplanation}
            </p>
          )}

          {Array.isArray(feedback.identifiedIssues) && feedback.identifiedIssues.length > 0 && (
            <div className="space-y-1">
              <p className="font-bold text-amber-700 dark:text-amber-300">Focus Points</p>
              <ul className="list-disc pl-4 space-y-0.5 text-slate-600 dark:text-slate-300">
                {feedback.identifiedIssues.map((issue, idx) => (
                  <li key={idx}>{issue}</li>
                ))}
              </ul>
            </div>
          )}

          {Array.isArray(feedback.improvementSuggestions) &&
            feedback.improvementSuggestions.length > 0 && (
              <div className="space-y-1">
                <p className="font-bold text-[#7958F5] dark:text-[#b8a5ff]">How to Improve</p>
                <ul className="list-disc pl-4 space-y-0.5 text-slate-600 dark:text-slate-300">
                  {feedback.improvementSuggestions.map((tip, idx) => (
                    <li key={idx}>{tip}</li>
                  ))}
                </ul>
              </div>
            )}
        </div>
      )}
    </div>
  );
};
