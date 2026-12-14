import React from 'react';
import { AlertCircle, CheckCircle2, Info, Lightbulb } from 'lucide-react';

interface GrammarCorrectionCardProps {
  correction: string;
  nativeLanguage: string;
}

export const GrammarCorrectionCard: React.FC<GrammarCorrectionCardProps> = ({ correction, nativeLanguage }) => {
  if (!correction || !correction.includes('|')) return null;

  // Expected format: "Original: [mistake] | Correct: [correction] | Explanation: [Short explanation]"
  const parts = correction.split('|').map(p => p.trim());
  const original = parts.find(p => p.startsWith('Original:'))?.replace('Original:', '').trim();
  const correct = parts.find(p => p.startsWith('Correct:'))?.replace('Correct:', '').trim();
  const explanation = parts.find(p => p.startsWith('Explanation:'))?.replace('Explanation:', '').trim();

  if (!original && !correct && !explanation) {
    // Fallback if formatting is slightly different
    return (
      <div className="bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/50 rounded-xl p-4 mt-2">
        <div className="flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-amber-500 mt-0.5 flex-shrink-0" />
          <p className="text-sm text-amber-800 dark:text-amber-200 leading-relaxed">
            {correction}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] rounded-2xl overflow-hidden shadow-sm mt-3 animate-in fade-in slide-in-from-bottom-2">
      <div className="bg-amber-50/50 dark:bg-amber-950/10 px-4 py-2 border-b border-slate-100 dark:border-[#2B2363] flex items-center gap-2">
        <Lightbulb className="w-4 h-4 text-amber-500" />
        <span className="text-[10px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
          Smart Grammar Tip
        </span>
      </div>
      
      <div className="p-4 space-y-4">
        {original && (
          <div className="space-y-1">
            <div className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
              <AlertCircle className="w-3.5 h-3.5" />
              <span className="text-[11px] font-medium uppercase tracking-tight">You said</span>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-300 line-through decoration-slate-300 dark:decoration-slate-700 decoration-2">
              {original}
            </p>
          </div>
        )}

        {correct && (
          <div className="space-y-1">
            <div className="flex items-center gap-1.5 text-emerald-500 dark:text-emerald-400">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span className="text-[11px] font-medium uppercase tracking-tight">Better way</span>
            </div>
            <p className="text-sm font-medium text-slate-900 dark:text-white bg-emerald-50/50 dark:bg-emerald-500/5 p-2 rounded-lg border border-emerald-100/50 dark:border-emerald-500/10">
              {correct}
            </p>
          </div>
        )}

        {explanation && (
          <div className="space-y-1 pt-1">
            <div className="flex items-center gap-1.5 text-[#7958F5] dark:text-[#9D85FF]">
              <Info className="w-3.5 h-3.5" />
              <span className="text-[11px] font-medium uppercase tracking-tight">Why? ({nativeLanguage})</span>
            </div>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed italic">
              {explanation}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
