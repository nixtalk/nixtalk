import React, { useState, useEffect } from 'react';
import {
  ChevronRight,
  RotateCcw,
  X,
  Brain,
} from 'lucide-react';
import { Button } from '../common/Button';
import { Badge } from '../common/Badge';
import { FlashcardExercise } from './FlashcardExercise';
import { MultipleChoiceExercise } from './MultipleChoiceExercise';
import { SentenceBuilderExercise } from './SentenceBuilderExercise';
import { FillInTheBlankExercise } from './FillInTheBlankExercise';
import { TranslationExercise } from './TranslationExercise';
import { LessonResults } from './LessonResults';

export interface PracticeItem {
  id: string;
  wordOrPhrase: string;
  meaning: string;
  pronunciation?: string;
  exampleSentence?: string;
  exampleTranslation?: string;
  type: 'flashcard' | 'multiple_choice' | 'sentence_builder' | 'fill_in_the_blank' | 'translation';
  options?: string[]; // For multiple choice
  scrambledWords?: string[]; // For sentence builder
  correctSentence?: string; // For sentence builder
  correctAnswer?: string; // For fill_in_the_blank and translation
  acceptableAnswers?: string[]; // For fill_in_the_blank, sentence_builder, translation
  hint?: string;
  explanation?: string;
}

interface PracticeModeProps {
  items: PracticeItem[];
  targetLanguageCode: string;
  onComplete: (score: number, results: { itemId: string; quality: 0 | 1 | 2 }[]) => void;
  onExit: () => void;
  title?: string;
}

export const PracticeMode: React.FC<PracticeModeProps> = ({
  items,
  targetLanguageCode,
  onComplete,
  onExit,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [isCurrentAnswered, setIsCurrentAnswered] = useState(false);
  const [results, setResults] = useState<{ itemId: string; quality: 0 | 1 | 2 }[]>([]);

  const currentItem = items[currentIndex];

  useEffect(() => {
    setIsCurrentAnswered(false);
  }, [currentIndex]);

  const computeUpdatedStats = (itemId: string, quality: 0 | 1 | 2) => {
    const existingIdx = results.findIndex(r => r.itemId === itemId);
    const updatedResults =
      existingIdx >= 0
        ? results.map((r, idx) => (idx === existingIdx ? { itemId, quality } : r))
        : [...results, { itemId, quality }];
    const updatedScore = updatedResults.filter(r => r.quality >= 1).length;
    return { updatedResults, updatedScore };
  };

  const handleAnswer = (isCorrect: boolean) => {
    if (!currentItem) return;
    setIsCurrentAnswered(true);
    const quality: 0 | 1 | 2 = isCorrect ? 2 : 0;
    const { updatedResults, updatedScore } = computeUpdatedStats(currentItem.id, quality);
    setResults(updatedResults);
    setScore(updatedScore);
  };

  const handleFlashcardRate = (quality: 0 | 1 | 2) => {
    if (!currentItem) return;
    setIsCurrentAnswered(true);
    const { updatedResults, updatedScore } = computeUpdatedStats(currentItem.id, quality);
    setResults(updatedResults);
    setScore(updatedScore);

    if (currentIndex < items.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      setFinished(true);
      onComplete(updatedScore, updatedResults);
    }
  };

  const nextQuestion = () => {
    if (currentIndex < items.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      setFinished(true);
      onComplete(score, results);
    }
  };

  if (!currentItem && !finished) {
    return (
      <div className="max-w-xl mx-auto p-6 rounded-3xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] text-center space-y-3">
        <p className="text-sm font-bold text-slate-900 dark:text-white">No practice items available for this filter.</p>
        <Button variant="outline" size="sm" className="min-h-[44px]" onClick={onExit}>
          Back
        </Button>
      </div>
    );
  }

  if (finished) {
    return (
      <LessonResults 
        score={score}
        totalQuestions={items.length}
        results={results}
        onRetry={() => {
          setCurrentIndex(0);
          setScore(0);
          setFinished(false);
          setResults([]);
          setIsCurrentAnswered(false);
        }}
        onExit={onExit}
      />
    );
  }

  return (
    <div className="max-w-2xl mx-auto w-full space-y-6 sm:space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-300 pb-20">
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          {currentItem.type.replace(/_/g, ' ')}
        </span>
        <div className="flex-1 mx-4 h-1.5 bg-slate-100 dark:bg-[#130F35] rounded-full overflow-hidden">
          <div 
            className="h-full bg-[#7958F5] transition-all duration-300" 
            style={{ width: `${((currentIndex + 1) / items.length) * 100}%` }}
          />
        </div>
        <div className="text-xs font-bold text-[#7958F5] tabular-nums">{currentIndex + 1} / {items.length}</div>
      </div>

      <div className="min-h-[380px] flex flex-col">
        {currentItem.type === 'flashcard' && (
          <FlashcardExercise 
            key={currentItem.id}
            wordOrPhrase={currentItem.wordOrPhrase}
            meaning={currentItem.meaning}
            pronunciation={currentItem.pronunciation}
            exampleSentence={currentItem.exampleSentence}
            exampleTranslation={currentItem.exampleTranslation}
            language={targetLanguageCode}
            onRate={handleFlashcardRate}
          />
        )}

        {currentItem.type === 'multiple_choice' && (
          <MultipleChoiceExercise 
            key={currentItem.id}
            wordOrPhrase={currentItem.wordOrPhrase}
            correctAnswer={currentItem.meaning}
            options={currentItem.options || []}
            language={targetLanguageCode}
            hint={currentItem.hint}
            explanation={currentItem.explanation}
            onAnswer={handleAnswer}
          />
        )}

        {currentItem.type === 'sentence_builder' && (
          <SentenceBuilderExercise 
            key={currentItem.id}
            meaning={currentItem.meaning}
            correctSentence={currentItem.correctSentence || ''}
            acceptableAnswers={currentItem.acceptableAnswers}
            scrambledWords={currentItem.scrambledWords || []}
            language={targetLanguageCode}
            hint={currentItem.hint}
            explanation={currentItem.explanation}
            onAnswer={handleAnswer}
          />
        )}

        {currentItem.type === 'fill_in_the_blank' && (
          <FillInTheBlankExercise 
            key={currentItem.id}
            prompt={currentItem.wordOrPhrase}
            meaning={currentItem.meaning}
            correctAnswer={currentItem.correctAnswer || ''}
            acceptableAnswers={currentItem.acceptableAnswers}
            language={targetLanguageCode}
            hint={currentItem.hint}
            explanation={currentItem.explanation}
            onAnswer={handleAnswer}
          />
        )}

        {currentItem.type === 'translation' && (
          <TranslationExercise 
            key={currentItem.id}
            phrase={currentItem.wordOrPhrase}
            meaning={currentItem.meaning}
            correctAnswer={currentItem.correctAnswer || ''}
            acceptableAnswers={currentItem.acceptableAnswers}
            language={targetLanguageCode}
            hint={currentItem.hint}
            explanation={currentItem.explanation}
            onAnswer={handleAnswer}
          />
        )}
      </div>

      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white dark:bg-[#100D2B] border-t border-slate-200 dark:border-[#2B2363] lg:relative lg:bg-transparent lg:border-none lg:p-0 z-10">
        <div className="max-w-2xl mx-auto flex justify-between items-center">
          <Button variant="ghost" size="sm" className="min-h-[44px]" onClick={onExit}>Quit Practice</Button>
          
          {isCurrentAnswered && currentItem.type !== 'flashcard' && (
            <Button 
              variant="primary" 
              className="min-h-[44px]"
              rightIcon={<ChevronRight className="w-4 h-4" />} 
              onClick={nextQuestion}
            >
              {currentIndex < items.length - 1 ? 'Next Question' : 'View Results'}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};
