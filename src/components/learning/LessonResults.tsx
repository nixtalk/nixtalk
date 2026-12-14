import React from 'react';
import { Trophy, Sparkles, RotateCcw, CheckCircle2 } from 'lucide-react';
import { Button } from '../common/Button';

interface LessonResultsProps {
  score: number;
  totalQuestions: number;
  results: { itemId: string; quality: 0 | 1 | 2 }[];
  onRetry: () => void;
  onExit: () => void;
}

export const LessonResults: React.FC<LessonResultsProps> = ({
  score,
  totalQuestions,
  results,
  onRetry,
  onExit,
}) => {
  const percentage = Math.round((score / totalQuestions) * 100);

  return (
    <div className="flex flex-col items-center justify-center space-y-6 py-12 animate-in fade-in zoom-in-95 duration-300">
      <div className="relative">
        <div className="w-24 h-24 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center">
          <Trophy className="w-12 h-12 text-emerald-600 dark:text-emerald-400" />
        </div>
        <div className="absolute -top-2 -right-2">
          <Sparkles className="w-8 h-8 text-amber-500 animate-pulse" />
        </div>
      </div>
      
      <div className="text-center">
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Lesson Complete!</h2>
        <p className="text-slate-500 dark:text-slate-400 mt-2 text-lg">
          You scored <span className="font-bold text-[#7958F5]">{score}</span> out of {totalQuestions} ({percentage}%)
        </p>
      </div>

      <div className="w-full max-w-md space-y-4 mt-4">
        <div className="bg-white dark:bg-[#18143F] rounded-2xl p-6 border border-slate-100 dark:border-[#2B2363] shadow-sm">
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Performance Breakdown</h4>
          <div className="grid grid-cols-5 gap-2">
            {results.map((r, i) => (
              <div 
                key={i} 
                className={`h-2 rounded-full ${r.quality === 2 ? 'bg-emerald-500' : r.quality === 1 ? 'bg-amber-500' : 'bg-rose-500'}`} 
                title={`Item ${i+1}: ${r.quality === 2 ? 'Perfect' : r.quality === 1 ? 'Correct' : 'Needs Review'}`}
              />
            ))}
          </div>
          <div className="flex justify-between mt-4 text-[10px] font-bold text-slate-400 uppercase">
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-500" /> Mastered</span>
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-amber-500" /> Correct</span>
            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-rose-500" /> Review</span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-4 pt-4">
        <Button 
          variant="outline" 
          leftIcon={<RotateCcw className="w-4 h-4" />} 
          onClick={onRetry}
        >
          Retry Lesson
        </Button>
        <Button 
          variant="primary" 
          size="lg"
          onClick={onExit}
        >
          Finish & Save Progress
        </Button>
      </div>
    </div>
  );
};
