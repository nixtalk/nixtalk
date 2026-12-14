import React, { useState, useEffect } from 'react';
import { Sparkles, BookOpen, BookmarkPlus, CheckCircle2, AlertCircle, RefreshCw } from 'lucide-react';
import { Modal } from '../common/Modal';
import { Button } from '../common/Button';
import { requestAIExplanation, AIExplainData, saveUserVocabulary } from '../../lib/learningService';
import { getLanguageCode } from '../../lib/languageUtils';

interface ConversationFeedbackModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedText: string;
  targetLanguage: string;
  nativeLanguage: string;
  userId: string;
  onSavedToVocab?: () => void;
}

export const ConversationFeedbackModal: React.FC<ConversationFeedbackModalProps> = ({
  isOpen,
  onClose,
  selectedText,
  targetLanguage,
  nativeLanguage,
  userId,
  onSavedToVocab,
}) => {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<AIExplainData | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Practice exercise state
  const [selectedExerciseOption, setSelectedExerciseOption] = useState<number | null>(null);
  const [exerciseChecked, setExerciseChecked] = useState(false);

  // Save to vocabulary state
  const [isSaved, setIsSaved] = useState(false);
  const [savingVocab, setSavingVocab] = useState(false);
  const [vocabMeaning, setVocabMeaning] = useState('');
  const [vocabNote, setVocabNote] = useState('');

  useEffect(() => {
    if (isOpen && selectedText) {
      loadExplanation();
    } else {
      setData(null);
      setError(null);
      setIsSaved(false);
      setSelectedExerciseOption(null);
      setExerciseChecked(false);
    }
  }, [isOpen, selectedText]);

  const loadExplanation = async () => {
    setLoading(true);
    setError(null);
    setSelectedExerciseOption(null);
    setExerciseChecked(false);

    try {
      const res = await requestAIExplanation({
        text: selectedText,
        targetLanguage,
        nativeLanguage,
        type: 'explain',
      });

      if (!res.configured) {
        setError(res.error || 'Gemini AI API key is not configured.');
      } else if (res.data) {
        setData(res.data);
        setVocabMeaning(res.data.explanation || '');
      }
    } catch (err: any) {
      setError(err?.message || 'Failed to analyze text.');
    } finally {
      setLoading(false);
    }
  };

  const handleSaveToVocabulary = async () => {
    if (!userId) return;
    setSavingVocab(true);

    try {
      await saveUserVocabulary(userId, {
        wordOrPhrase: selectedText,
        meaning: vocabMeaning || data?.explanation || 'Saved phrase',
        targetLanguageCode: getLanguageCode(targetLanguage),
        nativeLanguageCode: getLanguageCode(nativeLanguage),
        exampleSentence: selectedText,
        personalNote: vocabNote || 'Saved from chat feedback',
        source: 'message_save',
      });
      setIsSaved(true);
      if (onSavedToVocab) onSavedToVocab();
    } catch (err: any) {
      setError(`Could not save vocabulary: ${err?.message || 'Unexpected error'}`);
    } finally {
      setSavingVocab(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="AI Language Feedback & Analysis"
      description={`Contextual explanation for "${selectedText.length > 40 ? selectedText.substring(0, 40) + '...' : selectedText}"`}
      maxWidth="lg"
    >
      <div className="space-y-4 py-1">
        {loading ? (
          <div className="py-12 text-center text-xs text-slate-500">
            <div className="w-7 h-7 border-2 border-[#7958F5] border-t-transparent rounded-full animate-spin mx-auto mb-3" />
            <p className="font-semibold text-slate-800 dark:text-slate-200">
              Analyzing expression with NixTalk Coach...
            </p>
            <p className="text-slate-400 mt-0.5">Examining grammar, register, and natural alternatives.</p>
          </div>
        ) : error ? (
          <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-700 dark:text-amber-300 flex items-start gap-3">
            <AlertCircle className="w-5 h-5 shrink-0 text-amber-500 mt-0.5" />
            <div>
              <p className="font-bold">AI Analysis Notice</p>
              <p className="mt-0.5">{error}</p>
              <Button variant="outline" size="sm" onClick={loadExplanation} className="mt-2 text-xs" leftIcon={<RefreshCw className="w-3 h-3" />}>
                Retry
              </Button>
            </div>
          </div>
        ) : data ? (
          <div className="space-y-4 max-h-[70vh] overflow-y-auto pr-1">
            {/* Selected Phrase Display */}
            <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363]">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#7958F5] dark:text-[#a085ff] block mb-1">
                Selected Phrase ({targetLanguage})
              </span>
              <p className="text-base font-bold text-slate-900 dark:text-white">
                "{selectedText}"
              </p>
            </div>

            {/* Meaning & Explanation */}
            <div className="p-4 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                <BookOpen className="w-4 h-4 text-[#7958F5]" />
                <span>Meaning & Cultural Nuance</span>
              </div>
              <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                {data.explanation}
              </p>
            </div>

            {/* Grammar Breakdown */}
            {data.grammarBreakdown && (
              <div className="p-4 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] space-y-2">
                <span className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block">
                  Grammar & Structure Breakdown
                </span>
                <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  {data.grammarBreakdown}
                </p>
              </div>
            )}

            {/* Natural Alternatives */}
            {data.alternatives && data.alternatives.length > 0 && (
              <div className="p-4 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] space-y-2.5">
                <span className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider block">
                  Natural Alternative Expressions
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {data.alternatives.map((alt, idx) => (
                    <div
                      key={idx}
                      className="p-2.5 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200/60 dark:border-[#2B2363]/60 text-xs space-y-1"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-slate-900 dark:text-white">
                          {alt.expression}
                        </span>
                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                          {alt.register}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">
                        {alt.nuance}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Reinforcement Exercise */}
            {data.exercise && data.exercise.options && (
              <div className="p-4 rounded-2xl bg-[#7958F5]/5 border border-[#7958F5]/20 space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold text-[#7958F5] dark:text-[#a085ff] uppercase tracking-wider">
                  <Sparkles className="w-4 h-4" />
                  <span>Quick Recall Check</span>
                </div>
                <p className="text-xs font-semibold text-slate-900 dark:text-white">
                  {data.exercise.question}
                </p>
                <div className="space-y-1.5">
                  {data.exercise.options.map((opt, i) => {
                    const isSelected = selectedExerciseOption === i;
                    const isCorrect = i === data.exercise.correctIndex;
                    let style = 'bg-white dark:bg-[#18143F] border-slate-200 dark:border-[#2B2363] text-slate-800 dark:text-slate-200';
                    if (exerciseChecked) {
                      if (isCorrect) style = 'bg-emerald-500/10 border-emerald-500 text-emerald-600 font-semibold';
                      else if (isSelected) style = 'bg-rose-500/10 border-rose-500 text-rose-600';
                    } else if (isSelected) {
                      style = 'bg-[#7958F5]/10 border-[#7958F5] text-[#7958F5] font-semibold';
                    }

                    return (
                      <button
                        key={i}
                        onClick={() => !exerciseChecked && setSelectedExerciseOption(i)}
                        className={`w-full text-left p-2.5 rounded-xl border text-xs transition-all cursor-pointer ${style}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {!exerciseChecked ? (
                  <Button
                    variant="primary"
                    size="sm"
                    disabled={selectedExerciseOption === null}
                    onClick={() => setExerciseChecked(true)}
                  >
                    Check
                  </Button>
                ) : (
                  <p className="text-[11px] text-slate-600 dark:text-slate-400 italic">
                    {data.exercise.explanation}
                  </p>
                )}
              </div>
            )}

            {/* Save to Personal Vocabulary Action */}
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <h5 className="text-xs font-bold text-slate-900 dark:text-white">
                    Save to Personal Vocabulary Deck
                  </h5>
                  <p className="text-[11px] text-slate-400">
                    Includes automatic spaced-repetition scheduling for daily review.
                  </p>
                </div>
                {isSaved ? (
                  <span className="flex items-center gap-1 text-xs font-bold text-emerald-500 bg-emerald-500/10 px-2.5 py-1 rounded-full">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Saved!
                  </span>
                ) : (
                  <Button
                    variant="primary"
                    size="sm"
                    leftIcon={<BookmarkPlus className="w-4 h-4" />}
                    onClick={handleSaveToVocabulary}
                    disabled={savingVocab}
                  >
                    {savingVocab ? 'Saving...' : 'Save to Learning'}
                  </Button>
                )}
              </div>
            </div>
          </div>
        ) : null}

        <div className="pt-2 flex justify-end">
          <Button variant="ghost" size="sm" onClick={onClose}>
            Close
          </Button>
        </div>
      </div>
    </Modal>
  );
};
