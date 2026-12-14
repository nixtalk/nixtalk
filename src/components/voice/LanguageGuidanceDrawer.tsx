import React, { useState } from 'react';
import { Sparkles, BookOpen, MessageCircle, HelpCircle, X, ChevronRight } from 'lucide-react';
import { LANGUAGE_GUIDANCE_DATA, LanguageGuidance } from '../../data/roomGuidance';

interface LanguageGuidanceDrawerProps {
  language: string;
  isOpen: boolean;
  onClose: () => void;
  onInsertChatPhrase?: (phrase: string) => void;
}

export const LanguageGuidanceDrawer: React.FC<LanguageGuidanceDrawerProps> = ({
  language,
  isOpen,
  onClose,
  onInsertChatPhrase,
}) => {
  const [activeTab, setActiveTab] = useState<'icebreakers' | 'phrases' | 'idioms' | 'topics'>('icebreakers');

  const guidance: LanguageGuidance = LANGUAGE_GUIDANCE_DATA[language] || LANGUAGE_GUIDANCE_DATA['English'];

  if (!isOpen) return null;

  return (
    <div className="border-t border-slate-200 dark:border-[#2B2363] bg-slate-50/90 dark:bg-[#130F35]/95 backdrop-blur-md p-4 animate-in slide-in-from-bottom duration-200 rounded-b-3xl">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="p-1 rounded-lg bg-[#7958F5]/10 text-[#7958F5] dark:text-[#a085ff]">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
              {guidance.flag} {guidance.language} Speaking & Practice Guide
            </h4>
            <p className="text-[11px] text-slate-400">
              Curated conversation prompts, idioms, and phrases for this room.
            </p>
          </div>
        </div>

        <button
          onClick={onClose}
          className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-200 dark:hover:bg-[#2B2363]"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-1.5 mb-3 border-b border-slate-200/80 dark:border-[#2B2363]/80 pb-2 overflow-x-auto">
        <button
          onClick={() => setActiveTab('icebreakers')}
          className={`px-3 py-1 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
            activeTab === 'icebreakers'
              ? 'bg-[#7958F5] text-white font-semibold'
              : 'text-slate-600 dark:text-slate-400 hover:bg-slate-200/70 dark:hover:bg-[#2B2363]/60'
          }`}
        >
          Icebreakers ({guidance.icebreakers.length})
        </button>
        <button
          onClick={() => setActiveTab('phrases')}
          className={`px-3 py-1 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
            activeTab === 'phrases'
              ? 'bg-[#7958F5] text-white font-semibold'
              : 'text-slate-600 dark:text-slate-400 hover:bg-slate-200/70 dark:hover:bg-[#2B2363]/60'
          }`}
        >
          Useful Phrases
        </button>
        <button
          onClick={() => setActiveTab('idioms')}
          className={`px-3 py-1 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
            activeTab === 'idioms'
              ? 'bg-[#7958F5] text-white font-semibold'
              : 'text-slate-600 dark:text-slate-400 hover:bg-slate-200/70 dark:hover:bg-[#2B2363]/60'
          }`}
        >
          Cultural Idioms
        </button>
        <button
          onClick={() => setActiveTab('topics')}
          className={`px-3 py-1 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
            activeTab === 'topics'
              ? 'bg-[#7958F5] text-white font-semibold'
              : 'text-slate-600 dark:text-slate-400 hover:bg-slate-200/70 dark:hover:bg-[#2B2363]/60'
          }`}
        >
          Discussion Topics
        </button>
      </div>

      {/* Content Area */}
      <div className="max-h-52 overflow-y-auto pr-1 space-y-2.5">
        {activeTab === 'icebreakers' && (
          <div className="space-y-2">
            {guidance.icebreakers.map((question, i) => (
              <div
                key={i}
                className="p-3 rounded-xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] text-xs flex items-start justify-between gap-3 group"
              >
                <div className="flex items-start gap-2">
                  <span className="font-bold text-[#7958F5] dark:text-[#a085ff] mt-0.5">Q{i + 1}.</span>
                  <span className="text-slate-800 dark:text-slate-200 font-medium leading-relaxed">
                    {question}
                  </span>
                </div>
                {onInsertChatPhrase && (
                  <button
                    onClick={() => onInsertChatPhrase(question)}
                    className="shrink-0 text-[11px] text-[#7958F5] dark:text-[#a085ff] hover:underline font-semibold"
                  >
                    Send to Chat
                  </button>
                )}
              </div>
            ))}
          </div>
        )}

        {activeTab === 'phrases' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {guidance.usefulPhrases.map((item, i) => (
              <div
                key={i}
                className="p-3 rounded-xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] text-xs space-y-1"
              >
                <div className="font-bold text-slate-900 dark:text-white flex items-center justify-between">
                  <span>{item.phrase}</span>
                  {onInsertChatPhrase && (
                    <button
                      onClick={() => onInsertChatPhrase(item.phrase)}
                      className="text-[10px] text-[#7958F5] dark:text-[#a085ff] hover:underline font-semibold"
                    >
                      Use
                    </button>
                  )}
                </div>
                <div className="text-slate-500 dark:text-slate-400 text-[11px]">{item.translation}</div>
                <div className="text-[10px] text-amber-600 dark:text-amber-400 font-medium">
                  Note: {item.usageNote}
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'idioms' && (
          <div className="space-y-2">
            {guidance.idioms.map((idiom, i) => (
              <div
                key={i}
                className="p-3 rounded-xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] text-xs space-y-1.5"
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-[#7958F5] dark:text-[#a085ff] text-sm">
                    {idiom.expression}
                  </span>
                  <span className="text-[10px] text-slate-400">Literal: "{idiom.literal}"</span>
                </div>
                <p className="text-slate-700 dark:text-slate-300 font-medium">
                  Meaning: {idiom.meaning}
                </p>
                <div className="p-2 rounded-lg bg-slate-100 dark:bg-[#100D2B] text-slate-600 dark:text-slate-400 text-[11px] italic">
                  Example: "{idiom.example}"
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'topics' && (
          <div className="space-y-2.5">
            {guidance.suggestedTopics.map((topic, i) => (
              <div
                key={i}
                className="p-3 rounded-xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] text-xs space-y-2"
              >
                <div className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                  <MessageCircle className="w-3.5 h-3.5 text-[#3878F6]" />
                  <span>{topic.title}</span>
                </div>
                <p className="text-slate-500 dark:text-slate-400 text-[11px]">{topic.description}</p>
                <div className="space-y-1 pl-2 border-l-2 border-[#7958F5]/30">
                  {topic.prompts.map((p, idx) => (
                    <div key={idx} className="text-slate-700 dark:text-slate-300 text-[11px]">
                      • {p}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
