import React, { useState, useEffect } from 'react';
import { CheckCircle2, HelpCircle, RotateCcw, X } from 'lucide-react';
import { Button } from '../common/Button';
import { PronunciationButton } from '../common/PronunciationButton';
import { checkInteractiveAnswer } from '../../lib/interactivePracticeEngine';

interface SentenceBuilderExerciseProps {
  meaning: string;
  correctSentence: string;
  acceptableAnswers?: string[];
  language: string;
  scrambledWords: string[];
  hint?: string;
  explanation?: string;
  onAnswer: (isCorrect: boolean) => void;
}

interface ChipToken {
  id: string;
  word: string;
}

export const SentenceBuilderExercise: React.FC<SentenceBuilderExerciseProps> = ({
  meaning,
  correctSentence,
  acceptableAnswers = [],
  language,
  scrambledWords,
  hint,
  explanation,
  onAnswer,
}) => {
  const [builtTokens, setBuiltTokens] = useState<ChipToken[]>([]);
  const [availableTokens, setAvailableTokens] = useState<ChipToken[]>([]);
  const [isChecked, setIsChecked] = useState(false);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [showHint, setShowHint] = useState(false);

  const resetTokens = () => {
    setAvailableTokens(scrambledWords.map((word, idx) => ({ id: `${idx}_${word}`, word })));
    setBuiltTokens([]);
    setIsChecked(false);
    setIsCorrect(null);
  };

  useEffect(() => {
    resetTokens();
  }, [scrambledWords]);

  const handleTokenClick = (token: ChipToken, fromAvailable: boolean) => {
    if (isChecked) return;
    if (fromAvailable) {
      setBuiltTokens(prev => [...prev, token]);
      setAvailableTokens(prev => prev.filter(t => t.id !== token.id));
    } else {
      setAvailableTokens(prev => [...prev, token]);
      setBuiltTokens(prev => prev.filter(t => t.id !== token.id));
    }
  };

  const handleCheck = () => {
    const fullSentence = builtTokens.map(t => t.word).join(' ');
    const result = checkInteractiveAnswer(fullSentence, correctSentence, acceptableAnswers);
    setIsCorrect(result.isCorrect);
    setIsChecked(true);
    onAnswer(result.isCorrect);
  };

  return (
    <div className="flex-1 space-y-5">
      <div className="bg-white dark:bg-[#18143F] rounded-3xl border border-slate-200 dark:border-[#2B2363] p-6 sm:p-8 text-center shadow-sm space-y-2">
        <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          Build this sentence
        </p>
        <div className="flex items-center justify-center gap-3">
          <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white italic">
            "{meaning}"
          </h3>
        </div>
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

      <div
        className={`min-h-[84px] p-4 rounded-2xl border-2 border-dashed flex flex-wrap gap-2 items-center transition-colors ${
          isCorrect === true
            ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-500'
            : isCorrect === false
            ? 'bg-rose-50 dark:bg-rose-950/30 border-rose-500'
            : 'bg-slate-50 dark:bg-[#130F35] border-slate-200 dark:border-[#2B2363]'
        }`}
      >
        {builtTokens.map(token => (
          <button
            key={token.id}
            type="button"
            disabled={isChecked}
            onClick={() => handleTokenClick(token, false)}
            className="min-h-[44px] px-4 py-2 bg-[#7958F5] text-white rounded-xl font-bold shadow-xs hover:-translate-y-0.5 transition-transform disabled:opacity-80 cursor-pointer"
          >
            {token.word}
          </button>
        ))}
        {builtTokens.length === 0 && (
          <p className="text-slate-400 text-sm mx-auto">Tap word chips below to build the sentence...</p>
        )}
      </div>

      <div className="flex flex-wrap gap-2 justify-center py-2">
        {availableTokens.map(token => (
          <button
            key={token.id}
            type="button"
            disabled={isChecked}
            onClick={() => handleTokenClick(token, true)}
            className="min-h-[44px] px-4 py-2 bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] text-slate-800 dark:text-slate-100 rounded-xl font-bold shadow-xs hover:border-[#7958F5] transition-colors disabled:opacity-50 cursor-pointer"
          >
            {token.word}
          </button>
        ))}
      </div>
      
      {!isChecked && builtTokens.length > 0 && (
        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="lg"
            className="min-h-[48px] shrink-0"
            onClick={resetTokens}
          >
            Clear
          </Button>
          <Button variant="primary" className="flex-1 min-h-[48px]" size="lg" onClick={handleCheck}>
            Check Sentence
          </Button>
        </div>
      )}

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
                onClick={resetTokens}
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
                Model sentence: <span className="font-bold">{correctSentence}</span>
              </p>
              <PronunciationButton text={correctSentence} language={language} size="sm" />
            </div>
          )}
          {isCorrect && (
            <div className="flex items-center gap-2">
              <p>
                Your sentence: <span className="font-bold">{builtTokens.map(t => t.word).join(' ')}</span>
              </p>
              <PronunciationButton text={builtTokens.map(t => t.word).join(' ')} language={language} size="sm" />
            </div>
          )}
          {explanation && <p className="opacity-90 leading-relaxed">{explanation}</p>}
        </div>
      )}
    </div>
  );
};
