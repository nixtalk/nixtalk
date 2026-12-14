import React, { useState } from 'react';
import { Brain, CheckCircle2 } from 'lucide-react';
import { Button } from '../common/Button';

import { PronunciationButton } from '../common/PronunciationButton';

interface FlashcardExerciseProps {
  wordOrPhrase: string;
  meaning: string;
  language: string;
  pronunciation?: string;
  exampleSentence?: string;
  exampleTranslation?: string;
  onRate: (quality: 0 | 1 | 2) => void;
}

export const FlashcardExercise: React.FC<FlashcardExerciseProps> = ({
  wordOrPhrase,
  meaning,
  language,
  pronunciation,
  exampleSentence,
  exampleTranslation,
  onRate,
}) => {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div className="flex-1 perspective-1000 cursor-pointer" onClick={() => setIsFlipped(!isFlipped)}>
      <div className={`relative w-full h-full min-h-[300px] transition-all duration-500 transform-style-3d ${isFlipped ? 'rotate-y-180' : ''}`}>
        {/* Front */}
        <div className="absolute inset-0 backface-hidden bg-white dark:bg-[#18143F] rounded-3xl border-2 border-slate-200 dark:border-[#2B2363] shadow-xl flex flex-col items-center justify-center p-8 text-center">
          <Brain className="w-10 h-10 text-[#7958F5] mb-6 opacity-20" />
          <div className="flex items-center gap-3 mb-4">
            <h3 className="text-4xl font-bold text-slate-900 dark:text-white">
              {wordOrPhrase}
            </h3>
            <PronunciationButton text={wordOrPhrase} language={language} size="lg" />
          </div>
          {pronunciation && (
            <p className="text-lg text-slate-400 font-mono">{pronunciation}</p>
          )}
          <p className="mt-8 text-xs font-bold text-[#7958F5] uppercase tracking-widest">Tap to flip</p>
        </div>
        {/* Back */}
        <div className="absolute inset-0 backface-hidden rotate-y-180 bg-[#7958F5] rounded-3xl shadow-xl flex flex-col items-center justify-center p-8 text-center text-white">
          <CheckCircle2 className="w-10 h-10 text-white/40 mb-6" />
          <h3 className="text-3xl font-bold mb-4">
            {meaning}
          </h3>
          {exampleSentence && (
            <div className="mt-6 p-4 bg-white/10 rounded-2xl max-w-md relative group">
              <p className="italic text-lg pr-10">"{exampleSentence}"</p>
              <PronunciationButton 
                text={exampleSentence} 
                language={language} 
                size="sm" 
                className="absolute top-4 right-4 bg-white/20 text-white hover:bg-white/40"
              />
              {exampleTranslation && (
                <p className="text-sm opacity-80 mt-2">{exampleTranslation}</p>
              )}
            </div>
          )}
          
          <div className="mt-8 flex flex-wrap justify-center gap-3" onClick={(e) => e.stopPropagation()}>
            <Button variant="outline" className="min-h-[44px] border-rose-200 text-rose-100 hover:bg-rose-500/20" size="sm" onClick={() => onRate(0)}>
              Forgot
            </Button>
            <Button variant="outline" className="min-h-[44px] border-amber-200 text-amber-100 hover:bg-amber-500/20" size="sm" onClick={() => onRate(1)}>
              Hard
            </Button>
            <Button variant="primary" className="min-h-[44px] bg-emerald-600 hover:bg-emerald-700 border-none" size="sm" onClick={() => onRate(2)}>
              Got It!
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
