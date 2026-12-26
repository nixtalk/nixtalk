import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, Loader2 } from 'lucide-react';
import { speak, stopPlayback } from '../../lib/pronunciationService';

interface PronunciationButtonProps {
  text: string;
  language: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  onPlayingChange?: (playing: boolean) => void;
}

export const PronunciationButton: React.FC<PronunciationButtonProps> = ({
  text,
  language,
  size = 'md',
  className = '',
  onPlayingChange,
}) => {
  const [status, setStatus] = useState<'idle' | 'loading' | 'playing' | 'error'>('idle');

  useEffect(() => {
    return () => {
      // Stop playback if component unmounts
      if (status === 'playing') {
        stopPlayback();
        onPlayingChange?.(false);
      }
    };
  }, [status, onPlayingChange]);

  const handlePlay = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!text || !language) return;

    setStatus('loading');
    try {
      setStatus('playing');
      onPlayingChange?.(true);
      await speak(text, language);
      setStatus('idle');
      onPlayingChange?.(false);
    } catch (err) {
      console.error('Pronunciation error:', err);
      setStatus('error');
      onPlayingChange?.(false);
      setTimeout(() => setStatus('idle'), 3000);
    }
  };

  const iconSize = size === 'sm' ? 'w-3.5 h-3.5' : size === 'lg' ? 'w-6 h-6' : 'w-4.5 h-4.5';
  const padding = size === 'sm' ? 'p-1' : size === 'lg' ? 'p-2.5' : 'p-1.5';

  return (
    <button
      onClick={handlePlay}
      disabled={status === 'loading'}
      title={`Play pronunciation for "${text}"`}
      aria-label={`Play pronunciation for "${text}"`}
      className={`
        inline-flex items-center justify-center rounded-full transition-all
        focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#7958F5]
        ${padding}
        ${status === 'playing' 
          ? 'bg-[#7958F5] text-white shadow-sm scale-110' 
          : status === 'error'
          ? 'bg-rose-100 text-rose-500'
          : 'bg-slate-100 dark:bg-[#2B2363] text-slate-500 dark:text-slate-400 hover:bg-[#7958F5]/10 hover:text-[#7958F5] dark:hover:bg-[#382b8a] dark:hover:text-[#a085ff]'}
        ${className}
      `}
    >
      {status === 'loading' ? (
        <Loader2 className={`${iconSize} animate-spin`} />
      ) : status === 'playing' ? (
        <Volume2 className={`${iconSize} animate-pulse`} />
      ) : status === 'error' ? (
        <VolumeX className={`${iconSize}`} />
      ) : (
        <Volume2 className={iconSize} />
      )}
    </button>
  );
};
