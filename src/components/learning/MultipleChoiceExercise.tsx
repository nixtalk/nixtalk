import React, { useState } from 'react';
import { Check, HelpCircle, RotateCcw, X } from 'lucide-react';
import { PronunciationButton } from '../common/PronunciationButton';

interface MultipleChoiceExerciseProps {
  wordOrPhrase: string;
  correctAnswer: string;
  language: string;
  options: string[];
  hint?: string;
  explanation?: string;
  onAnswer: (isCorrect: boolean) => void;
}

export const MultipleChoiceExercise: React.FC<MultipleChoiceExerciseProps> = ({
  wordOrPhrase,
  correctAnswer,
  language,
  options,
  hint,
  explanation,
  onAnswer,
}) => {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [isChecked, setIsChecked] = useState(false);
  const [showHint, setShowHint] = useState(false);

  const handleSelect = (idx: number) => {
    if (isChecked) return;
    setSelectedIdx(idx);
    setIsChecked(true);
    onAnswer(options[idx] === correctAnswer);
  };

  const handleRetry = () => {
    setSelectedIdx(null);
    setIsChecked(false);
  };

  const pickedCorrect = selectedIdx !== null && options[selectedIdx] === correctAnswer;

  return (
    <div className="flex-1 space-y-5">
      <div className="bg-white dark:bg-[#18143F] rounded-3xl border border-slate-200 dark:border-[#2B2363] p-6 sm:p-8 text-center shadow-sm">
        <div className="flex items-center justify-center gap-3 mb-2">
          <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
            {wordOrPhrase}
          </h3>
          <PronunciationButton text={wordOrPhrase} language={language} size="md" />
        </div>
        <p className="text-sm text-slate-500 dark:text-slate-400">Select the correct meaning:</p>

        {hint && !isChecked && (
          <div className="mt-4">
            <button
              type="button"
              onClick={() => setShowHint(prev => !prev)}
              className="min-h-[36px] px-3 py-1 rounded-xl bg-slate-100 dark:bg-[#130F35] text-xs font-semibold text-[#7958F5] dark:text-[#b8a5ff] inline-flex items-center gap-1.5 cursor-pointer"
            >
              <HelpCircle className="w-3.5 h-3.5" />
              <span>{showHint ? 'Hide Hint' : 'Show Hint'}</span>
            </button>
            {showHint && (
              <p className="mt-2 text-xs text-slate-600 dark:text-slate-300">{hint}</p>
            )}
          </div>
        )}
      </div>
      
      <div className="grid grid-cols-1 gap-3">
        {options.map((option, idx) => {
          const isSelected = selectedIdx === idx;
          const isCorrect = option === correctAnswer;
          
          let stateStyles = 'bg-white dark:bg-[#130F35] border-slate-200 dark:border-[#2B2363] text-slate-800 dark:text-slate-100 hover:border-[#7958F5]';
          if (isChecked) {
            if (isSelected) {
              stateStyles = isCorrect 
                ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-500 text-emerald-900 dark:text-emerald-200' 
                : 'bg-rose-50 dark:bg-rose-950/40 border-rose-500 text-rose-900 dark:text-rose-200';
            } else if (isCorrect) {
              stateStyles = 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-500 text-emerald-900 dark:text-emerald-200';
            } else {
              stateStyles = 'bg-slate-50 dark:bg-[#110D2D] border-slate-100 dark:border-[#1E194D] text-slate-400 opacity-60';
            }
          }

          return (
            <button
              key={idx}
              type="button"
              disabled={isChecked}
              onClick={() => handleSelect(idx)}
              className={`w-full min-h-[52px] px-5 py-3.5 rounded-2xl border-2 text-left transition-all flex items-center justify-between cursor-pointer ${stateStyles}`}
            >
              <span className="font-bold text-sm sm:text-base">{option}</span>
              {isChecked && isSelected && (
                isCorrect ? <Check className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" /> : <X className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0" />
              )}
              {isChecked && isCorrect && !isSelected && (
                <Check className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
              )}
            </button>
          );
        })}
      </div>

      {isChecked && (
        <div
          className={`p-4 sm:p-5 rounded-2xl border text-xs sm:text-sm space-y-2 ${
            pickedCorrect
              ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800/60 text-emerald-900 dark:text-emerald-200'
              : 'bg-rose-50 dark:bg-rose-950/30 border-rose-200 dark:border-rose-800/60 text-rose-900 dark:text-rose-200'
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <span className="font-bold">
              {pickedCorrect ? 'Correct!' : `Needs Correction · Correct answer: ${correctAnswer}`}
            </span>
            {!pickedCorrect && (
              <button
                type="button"
                onClick={handleRetry}
                className="min-h-[36px] px-3 py-1 rounded-xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] text-xs font-semibold text-slate-700 dark:text-slate-200 inline-flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Try Again</span>
              </button>
            )}
          </div>
          {explanation && <p className="opacity-90 leading-relaxed">{explanation}</p>}
        </div>
      )}
    </div>
  );
};
