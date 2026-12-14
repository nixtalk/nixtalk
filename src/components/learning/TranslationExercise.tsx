import React, { useState } from 'react';
import { CheckCircle2, HelpCircle, RotateCcw, X } from 'lucide-react';
import { Button } from '../common/Button';
import { PronunciationButton } from '../common/PronunciationButton';
import { checkInteractiveAnswer } from '../../lib/interactivePracticeEngine';

interface TranslationExerciseProps {
  phrase: string;
  meaning: string;
  correctAnswer: string;
  language: string;
  acceptableAnswers?: string[];
  hint?: string;
  explanation?: string;
  onAnswer: (isCorrect: boolean) => void;
}

export const TranslationExercise: React.FC<TranslationExerciseProps> = ({
  phrase,
  meaning,
  correctAnswer,
  language,
  acceptableAnswers = [],
  hint,
  explanation,
  onAnswer,
}) => {
  const [userInput, setUserInput] = useState('');
  const [isChecked, setIsChecked] = useState(false);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [showHint, setShowHint] = useState(false);

  const handleCheck = () => {
    const result = checkInteractiveAnswer(userInput, correctAnswer, acceptableAnswers);
    setIsCorrect(result.isCorrect);
    setIsChecked(true);
    onAnswer(result.isCorrect);
  };

  const handleRetry = () => {
    setUserInput('');
    setIsChecked(false);
    setIsCorrect(null);
  };

  return (
    <div className="flex-1 space-y-5">
      <div className="bg-white dark:bg-[#18143F] rounded-3xl border border-slate-200 dark:border-[#2B2363] p-6 sm:p-8 text-center shadow-sm space-y-2">
        <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          Translate to the target language
        </p>
        <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
          {phrase}
        </h3>
        <p className="text-sm text-slate-500 dark:text-slate-400 italic">"{meaning}"</p>

        {hint && !isChecked && (
          <div className="pt-2">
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

      <div className="space-y-4">
        <textarea 
          placeholder="Type the translation here..."
          value={userInput}
          onChange={e => setUserInput(e.target.value)}
          disabled={isChecked}
          rows={3}
          className={`w-full p-4 rounded-2xl border-2 text-lg text-center focus:outline-none transition-all resize-none ${
            isCorrect === true
              ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-500 text-emerald-900 dark:text-emerald-200'
              : isCorrect === false
              ? 'bg-rose-50 dark:bg-rose-950/30 border-rose-500 text-rose-900 dark:text-rose-200'
              : 'bg-white dark:bg-[#130F35] border-slate-200 dark:border-[#2B2363] text-slate-900 dark:text-white focus:border-[#7958F5]'
          }`}
          autoFocus
        />
        
        {!isChecked && (
          <Button 
            variant="primary" 
            className="w-full min-h-[48px]" 
            size="lg" 
            disabled={!userInput.trim()}
            onClick={handleCheck}
          >
            Check Answer
          </Button>
        )}
      </div>

      {isChecked && (
        <div
          className={`p-5 rounded-2xl border text-xs sm:text-sm space-y-2 ${
            isCorrect
              ? 'bg-emerald-50 dark:bg-emerald-950/30 text-emerald-900 dark:text-emerald-200 border-emerald-200 dark:border-emerald-800/60'
              : 'bg-rose-50 dark:bg-rose-950/30 text-rose-900 dark:text-rose-200 border-rose-200 dark:border-rose-800/60'
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              {isCorrect ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
              ) : (
                <X className="w-5 h-5 text-rose-600 dark:text-rose-400" />
              )}
              <span className="font-bold text-base">{isCorrect ? 'Correct!' : 'Needs Correction'}</span>
            </div>
            {!isCorrect && (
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
          {!isCorrect && (
            <div className="flex items-center gap-2">
              <p>
                Model translation: <span className="font-bold">{correctAnswer}</span>
              </p>
              <PronunciationButton text={correctAnswer} language={language} size="sm" />
            </div>
          )}
          {isCorrect && (
            <div className="flex items-center gap-2">
              <p>
                Accepted: <span className="font-bold">{userInput}</span>
              </p>
              <PronunciationButton text={userInput} language={language} size="sm" />
            </div>
          )}
          {explanation && <p className="opacity-90 leading-relaxed">{explanation}</p>}
        </div>
      )}
    </div>
  );
};
