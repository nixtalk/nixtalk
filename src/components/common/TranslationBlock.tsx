import React, { useState } from 'react';
import {
  Languages,
  Copy,
  Check,
  EyeOff,
  RotateCw,
  AlertCircle,
  Loader2,
  X,
} from 'lucide-react';
import { getLanguageDirection } from '../../lib/languageUtils';
import { MessageTranslationUiEntry } from '../../types';

export interface TranslationBlockProps {
  entry?: MessageTranslationUiEntry | null;
  variant?: 'bubble-mine' | 'bubble-other' | 'card';
  onRetry?: () => void;
  onForceTranslate?: () => void;
  onToggleVisibility?: () => void;
  onDismissError?: () => void;
}

export const TranslationBlock: React.FC<TranslationBlockProps> = ({
  entry,
  variant = 'card',
  onRetry,
  onForceTranslate,
  onToggleVisibility,
  onDismissError,
}) => {
  const [copied, setCopied] = useState(false);

  if (!entry || !entry.visible || entry.status === 'idle') {
    return null;
  }

  const isMine = variant === 'bubble-mine';
  const containerStyles = isMine
    ? 'mt-2 pt-2 border-t border-white/20 text-white/95'
    : variant === 'bubble-other'
    ? 'mt-2 pt-2 border-t border-violet-200/80 dark:border-[#342B78] text-[#1E1B4B] dark:text-slate-100'
    : 'mt-2 pt-2 border-t border-slate-200/90 dark:border-[#2B2363] text-slate-800 dark:text-slate-100';

  const mutedTextClass = isMine
    ? 'text-white/75'
    : 'text-slate-500 dark:text-slate-400';

  const actionBtnClass = isMine
    ? 'inline-flex items-center gap-1 px-2 py-1 min-h-[32px] sm:min-h-[26px] rounded-lg text-[11px] font-semibold bg-white/12 hover:bg-white/22 text-white transition-colors cursor-pointer'
    : 'inline-flex items-center gap-1 px-2 py-1 min-h-[32px] sm:min-h-[26px] rounded-lg text-[11px] font-semibold bg-slate-100 hover:bg-slate-200 dark:bg-[#2A2264] dark:hover:bg-[#342A78] text-slate-700 dark:text-slate-200 transition-colors cursor-pointer';

  if (entry.status === 'loading') {
    return (
      <div
        className={containerStyles}
        data-testid="translation-loading"
        aria-live="polite"
      >
        <div className={`flex items-center gap-1.5 text-[11px] font-semibold ${mutedTextClass}`}>
          <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" />
          <span>Translating to {entry.targetLanguage}...</span>
        </div>
      </div>
    );
  }

  if (entry.status === 'error') {
    return (
      <div
        className={`${containerStyles}`}
        data-testid="translation-error"
        role="alert"
      >
        <div
          className={`p-2 rounded-xl text-[11px] flex flex-col gap-1.5 ${
            isMine
              ? 'bg-rose-950/35 border border-rose-300/30 text-rose-100'
              : 'bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/50 text-rose-700 dark:text-rose-200'
          }`}
        >
          <div className="flex items-start gap-1.5">
            <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
            <span className="flex-1 leading-snug">
              {entry.error || 'Could not translate this message right now.'}
            </span>
          </div>
          <div className="flex items-center gap-1.5 justify-end">
            {onDismissError && (
              <button
                type="button"
                onClick={e => {
                  e.stopPropagation();
                  onDismissError();
                }}
                className={actionBtnClass}
              >
                <X className="w-3 h-3" />
                <span>Dismiss</span>
              </button>
            )}
            {onRetry && (
              <button
                type="button"
                onClick={e => {
                  e.stopPropagation();
                  onRetry();
                }}
                className={actionBtnClass}
              >
                <RotateCw className="w-3 h-3" />
                <span>Retry</span>
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  const result = entry.result;
  if (!result) return null;

  const targetDir = getLanguageDirection(
    result.targetLanguageCode || result.targetLanguage
  );

  const handleCopy = async (e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(result.translatedText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard blocked in restricted frame
    }
  };

  return (
    <div
      className={containerStyles}
      data-testid="translation-result"
    >
      <div className="flex items-center justify-between gap-2 flex-wrap mb-1">
        <div className={`inline-flex items-center gap-1 text-[10.5px] font-semibold ${mutedTextClass}`}>
          <Languages className="w-3 h-3 shrink-0" />
          <span>
            {result.alreadyInTargetLanguage
              ? `Already in ${result.targetLanguage}`
              : `${result.detectedSourceLanguage} → ${result.targetLanguage}`}
          </span>
        </div>

        <div className="flex items-center gap-1">
          {result.alreadyInTargetLanguage && onForceTranslate && (
            <button
              type="button"
              onClick={e => {
                e.stopPropagation();
                onForceTranslate();
              }}
              className={actionBtnClass}
              title={`Refine or force translate to ${result.targetLanguage}`}
            >
              <RotateCw className="w-3 h-3" />
              <span>Translate</span>
            </button>
          )}
          <button
            type="button"
            onClick={handleCopy}
            className={actionBtnClass}
            aria-label="Copy translation"
          >
            {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </button>
          {onToggleVisibility && (
            <button
              type="button"
              onClick={e => {
                e.stopPropagation();
                onToggleVisibility();
              }}
              className={actionBtnClass}
              aria-label="Hide translation"
            >
              <EyeOff className="w-3 h-3" />
              <span>Hide</span>
            </button>
          )}
        </div>
      </div>

      {!result.alreadyInTargetLanguage && (
        <p
          dir={targetDir}
          className={`text-[13px] sm:text-[13.5px] leading-relaxed whitespace-pre-wrap break-words ${
            targetDir === 'rtl' ? 'text-right font-normal' : 'text-left'
          }`}
        >
          {result.translatedText}
        </p>
      )}
    </div>
  );
};
