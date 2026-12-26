import React from 'react';
import {
  Target,
  Plus,
  Trash2,
  ShieldCheck,
  Mic,
  Keyboard,
  ArrowRight,
  ChevronDown,
  AlignLeft,
  PenTool,
  MessagesSquare,
  Languages,
  ClipboardCheck,
  BookMarked,
} from 'lucide-react';
import { Button } from '../common/Button';
import { LANGUAGES } from '../../data/languages';
import { getSupportedLanguageOptions } from '../../lib/languageUtils';
import {
  COACH_PERSONALITY_OPTIONS,
  CoachPersonalityId,
  DEFAULT_TEACHING_PREFERENCE_OPTIONS,
  DefaultTeachingPreference,
  normalizeCoachPersonality,
  normalizeDefaultTeachingPreference,
} from '../../lib/companionMemory';
import type { RobotPersonality } from './AnimatedNixRobot';

interface NixCoachSettingsViewProps {
  targetLanguage: string;
  explanationLanguage?: string;
  level: string;
  levelOptions: Array<{ value: string; label: string }>;
  topic: string;
  coachPersonality?: CoachPersonalityId | RobotPersonality;
  defaultTeachingPreference?: DefaultTeachingPreference;
  robotPersonality?: RobotPersonality;
  hasMessages: boolean;
  onChangeLanguage: (lang: string) => void;
  onChangeExplanationLanguage?: (lang: string) => void;
  onChangeLevel: (lvl: string) => void;
  onChangeTopic: (topic: string) => void;
  onSelectCoachPersonality?: (p: CoachPersonalityId) => void;
  onSelectDefaultTeachingPreference?: (pref: DefaultTeachingPreference) => void;
  onSelectPersonality?: (p: RobotPersonality) => void;
  onOpenLanguageSettings?: () => void;
  onUpdateGoals: () => void;
  onStartNewChat: () => void;
  onClearCurrentChat: () => void;
}

export const NixCoachSettingsView: React.FC<NixCoachSettingsViewProps> = ({
  targetLanguage,
  explanationLanguage = 'English',
  level,
  levelOptions,
  topic,
  coachPersonality,
  defaultTeachingPreference = 'smart_auto',
  robotPersonality,
  hasMessages,
  onChangeLanguage,
  onChangeExplanationLanguage,
  onChangeLevel,
  onChangeTopic,
  onSelectCoachPersonality,
  onSelectDefaultTeachingPreference,
  onSelectPersonality,
  onOpenLanguageSettings,
  onUpdateGoals,
  onStartNewChat,
  onClearCurrentChat,
}) => {
  const activePersonality = normalizeCoachPersonality(coachPersonality ?? robotPersonality);
  const activeTeachingPref = normalizeDefaultTeachingPreference(defaultTeachingPreference);
  const explanationOptions = getSupportedLanguageOptions();

  const handlePickPersonality = (next: CoachPersonalityId) => {
    if (onSelectCoachPersonality) {
      onSelectCoachPersonality(next);
    } else if (onSelectPersonality) {
      onSelectPersonality(
        next === 'playful' ? 'playful' : next === 'teacher' || next === 'direct' ? 'calm' : 'enthusiastic'
      );
    }
  };

  return (
    <div className="flex-1 min-h-0 overflow-y-auto scroll-touch px-4 sm:px-6 lg:px-8 py-6">
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="space-y-1">
          <h2 className="text-[20px] font-semibold tracking-tight text-[#1B1636] dark:text-white">
            NixCoach Settings
          </h2>
          <p className="text-[13.5px] text-slate-500 dark:text-slate-400">
            Personalize your languages, AI personality, teaching preference, and learning focus.
          </p>
        </div>

        {/* 1. Language */}
        <section className="rounded-xl bg-white dark:bg-[#141033] border border-slate-200/80 dark:border-[#251E54] p-5 space-y-4">
          <div className="space-y-0.5">
            <h3 className="text-[14px] font-semibold text-[#1B1636] dark:text-white">
              Language
            </h3>
            <p className="text-[12.5px] text-slate-500 dark:text-slate-400">
              Keep what you are learning separate from the language used for explanations and translations.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="block text-[12px] font-medium text-slate-600 dark:text-slate-300">
                Learning Language
              </label>
              <div className="relative">
                <select
                  aria-label="Learning Language"
                  value={targetLanguage}
                  onChange={e => onChangeLanguage(e.target.value)}
                  className="w-full h-10 pl-3 pr-9 appearance-none rounded-lg bg-[#F7F6FC] dark:bg-[#0F0B29] border border-slate-200 dark:border-[#2B2361] text-[13.5px] font-medium text-[#1B1636] dark:text-white focus:border-[#7551E8] focus:outline-none cursor-pointer"
                >
                  {LANGUAGES.map(l => (
                    <option key={l.id} value={l.name}>
                      {l.name}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-4 h-4 text-slate-400 pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block text-[12px] font-medium text-slate-600 dark:text-slate-300">
                Explanation Language
              </label>
              <div className="relative">
                <select
                  aria-label="Explanation Language"
                  value={explanationLanguage}
                  onChange={e => {
                    if (onChangeExplanationLanguage) {
                      onChangeExplanationLanguage(e.target.value);
                    } else if (onOpenLanguageSettings) {
                      onOpenLanguageSettings();
                    }
                  }}
                  className="w-full h-10 pl-3 pr-9 appearance-none rounded-lg bg-[#F7F6FC] dark:bg-[#0F0B29] border border-slate-200 dark:border-[#2B2361] text-[13.5px] font-medium text-[#1B1636] dark:text-white focus:border-[#7551E8] focus:outline-none cursor-pointer"
                >
                  {explanationOptions.map(l => (
                    <option key={l.id} value={l.name}>
                      {l.flag} {l.name}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-4 h-4 text-slate-400 pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" />
              </div>
              <p className="text-[11.5px] text-slate-500 dark:text-slate-400">
                Shared default for NixCoach explanations and message translations in Chats and Voice Rooms.
              </p>
            </div>

            <div className="space-y-1.5 sm:col-span-2">
              <label className="block text-[12px] font-medium text-slate-600 dark:text-slate-300">
                Learning Level
              </label>
              <div className="relative">
                <select
                  aria-label="Learning Level"
                  value={level}
                  onChange={e => onChangeLevel(e.target.value)}
                  className="w-full h-10 pl-3 pr-9 appearance-none rounded-lg bg-[#F7F6FC] dark:bg-[#0F0B29] border border-slate-200 dark:border-[#2B2361] text-[13.5px] font-medium text-[#1B1636] dark:text-white focus:border-[#7551E8] focus:outline-none cursor-pointer"
                >
                  {levelOptions.map(lvl => (
                    <option key={lvl.value} value={lvl.value}>
                      {lvl.label}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-4 h-4 text-slate-400 pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" />
              </div>
            </div>
          </div>
        </section>

        {/* 2. AI Personality */}
        <section className="rounded-xl bg-white dark:bg-[#141033] border border-slate-200/80 dark:border-[#251E54] p-5 space-y-3.5">
          <div className="space-y-0.5">
            <h3 className="text-[14px] font-semibold text-[#1B1636] dark:text-white">
              AI Personality
            </h3>
            <p className="text-[12.5px] text-slate-500 dark:text-slate-400">
              Choose the communication tone NixCoach uses. Accuracy and respect always stay consistent.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {COACH_PERSONALITY_OPTIONS.map(opt => {
              const isSelected = activePersonality === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handlePickPersonality(opt.id)}
                  className={`p-3.5 rounded-xl text-left border transition-colors cursor-pointer space-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7551E8] ${
                    isSelected
                      ? 'bg-[#7551E8]/[0.07] dark:bg-[#7551E8]/18 border-[#7551E8]'
                      : 'bg-[#F7F6FC] dark:bg-[#0F0B29] border-slate-200 dark:border-[#2B2361] hover:border-[#7551E8]/50'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-[13.5px] font-semibold ${
                        isSelected ? 'text-[#5B36D6] dark:text-[#C8B9FF]' : 'text-[#1B1636] dark:text-white'
                      }`}
                    >
                      {opt.label}
                    </span>
                    {opt.recommended && (
                      <span className="text-[11px] font-medium text-[#7551E8] dark:text-[#C8B9FF]">
                        Default
                      </span>
                    )}
                  </div>
                  <p className="text-[12px] text-slate-500 dark:text-slate-400 leading-snug">
                    {opt.description}
                  </p>
                </button>
              );
            })}
          </div>
        </section>

        {/* 3. Teaching Preferences */}
        <section className="rounded-xl bg-white dark:bg-[#141033] border border-slate-200/80 dark:border-[#251E54] p-5 space-y-3.5">
          <div className="space-y-0.5">
            <h3 className="text-[14px] font-semibold text-[#1B1636] dark:text-white">
              Teaching Preferences
            </h3>
            <p className="text-[12.5px] text-slate-500 dark:text-slate-400">
              Guides open-ended replies only. Whenever you ask for something specific, NixCoach follows your request directly.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {DEFAULT_TEACHING_PREFERENCE_OPTIONS.map(opt => {
              const isSelected = activeTeachingPref === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onSelectDefaultTeachingPreference?.(opt.id)}
                  className={`p-3.5 rounded-xl text-left border transition-colors cursor-pointer space-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7551E8] ${
                    isSelected
                      ? 'bg-[#7551E8]/[0.07] dark:bg-[#7551E8]/18 border-[#7551E8]'
                      : 'bg-[#F7F6FC] dark:bg-[#0F0B29] border-slate-200 dark:border-[#2B2361] hover:border-[#7551E8]/50'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-[13px] font-semibold ${
                        isSelected ? 'text-[#5B36D6] dark:text-[#C8B9FF]' : 'text-[#1B1636] dark:text-white'
                      }`}
                    >
                      {opt.label}
                    </span>
                    {opt.recommended && (
                      <span className="text-[11px] font-medium text-[#7551E8] dark:text-[#C8B9FF]">
                        Default
                      </span>
                    )}
                  </div>
                  <p className="text-[12px] text-slate-500 dark:text-slate-400 leading-snug">
                    {opt.description}
                  </p>
                </button>
              );
            })}
          </div>
        </section>

        {/* 4. Learning Preferences & Session Actions */}
        <section className="rounded-xl bg-white dark:bg-[#141033] border border-slate-200/80 dark:border-[#251E54] divide-y divide-slate-200/80 dark:divide-[#251E54]">
          <div className="p-5 space-y-4">
            <h3 className="text-[14px] font-semibold text-[#1B1636] dark:text-white">
              Learning Preferences
            </h3>
            <div className="space-y-1.5">
              <label className="block text-[12px] font-medium text-slate-600 dark:text-slate-300">
                Default practice topic
              </label>
              <div className="relative">
                <select
                  aria-label="Default practice topic"
                  value={topic}
                  onChange={e => onChangeTopic(e.target.value)}
                  className="w-full h-10 pl-3 pr-9 appearance-none rounded-lg bg-[#F7F6FC] dark:bg-[#0F0B29] border border-slate-200 dark:border-[#2B2361] text-[13.5px] font-medium text-[#1B1636] dark:text-white focus:border-[#7551E8] focus:outline-none cursor-pointer"
                >
                  <option value="Everyday conversation">Everyday Conversation</option>
                  <option value="Travel & Airport">Travel &amp; Airport</option>
                  <option value="Cafe & Food Ordering">Café &amp; Food Ordering</option>
                  <option value="Job Interview">Job Interview &amp; Work</option>
                  <option value="Cultural Traditions">Cultural Traditions</option>
                </select>
                <ChevronDown className="w-4 h-4 text-slate-400 pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <Button
                variant="outline"
                size="sm"
                leftIcon={<Target className="w-4 h-4" />}
                onClick={onUpdateGoals}
              >
                Update Learning Goals
              </Button>
            </div>
          </div>

          <div className="p-5 flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-0.5">
              <h4 className="text-[13.5px] font-semibold text-[#1B1636] dark:text-white">
                Current conversation
              </h4>
              <p className="text-[12.5px] text-slate-500 dark:text-slate-400">
                Start fresh or clear messages in this chat. Saved Items remain intact.
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              {hasMessages && (
                <Button
                  variant="outline"
                  size="sm"
                  leftIcon={<Trash2 className="w-3.5 h-3.5" />}
                  onClick={onClearCurrentChat}
                  className="text-rose-600 border-rose-200 hover:bg-rose-50 dark:border-rose-900/60 dark:text-rose-400"
                >
                  Clear Messages
                </Button>
              )}
              <Button
                variant="primary"
                size="sm"
                leftIcon={<Plus className="w-3.5 h-3.5" />}
                onClick={onStartNewChat}
              >
                Start New Chat
              </Button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

interface NixCoachHelpViewProps {
  onAskCoach: (prompt: string) => void;
}

const HELP_EXAMPLES = [
  {
    title: 'Grammar corrections',
    prompt: 'Correct my grammar: "I have went to the market yesterday."',
    icon: AlignLeft,
  },
  {
    title: 'Writing feedback',
    prompt: 'Check this SMS before I send it: "Sorry boss I am late today traffic very bad."',
    icon: PenTool,
  },
  {
    title: 'Conversation & speaking',
    prompt: 'Let\'s practice a realistic job interview conversation.',
    icon: MessagesSquare,
  },
  {
    title: 'Translation & nuance',
    prompt: 'How do you say this politely and explain the difference?',
    icon: Languages,
  },
  {
    title: 'Vocabulary learning',
    prompt: 'Teach me 6 natural everyday expressions with examples.',
    icon: BookMarked,
  },
  {
    title: 'Quizzes & exam prep',
    prompt: 'Give me a short vocabulary quiz or help me prepare for IELTS.',
    icon: ClipboardCheck,
  },
];

export const NixCoachHelpView: React.FC<NixCoachHelpViewProps> = ({ onAskCoach }) => {
  return (
    <div className="flex-1 min-h-0 overflow-y-auto scroll-touch px-4 sm:px-6 lg:px-8 py-6">
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="space-y-1">
          <h2 className="text-[20px] font-semibold tracking-tight text-[#1B1636] dark:text-white">
            Help &amp; Support
          </h2>
          <p className="text-[13.5px] text-slate-500 dark:text-slate-400">
            Just type what you want to learn in your own words — NixCoach adapts automatically.
          </p>
        </div>

        {/* Natural-language examples */}
        <section className="rounded-xl bg-white dark:bg-[#141033] border border-slate-200/80 dark:border-[#251E54] divide-y divide-slate-200/80 dark:divide-[#251E54]">
          <div className="px-5 py-3.5">
            <h3 className="text-[14px] font-semibold text-[#1B1636] dark:text-white">
              What you can ask anytime
            </h3>
            <p className="text-[12.5px] text-slate-500 dark:text-slate-400 mt-0.5">
              No modes to switch. Click any example below to try it in chat.
            </p>
          </div>
          {HELP_EXAMPLES.map(item => {
            const Icon = item.icon;
            return (
              <button
                key={item.title}
                type="button"
                onClick={() => onAskCoach(item.prompt)}
                className="w-full px-5 py-3 flex items-center justify-between gap-3 text-left hover:bg-[#FAF9FF] dark:hover:bg-[#1A1540] transition-colors cursor-pointer"
              >
                <div className="flex items-start gap-3 min-w-0">
                  <Icon className="w-4 h-4 text-[#7551E8] dark:text-[#C8B9FF] shrink-0 mt-0.5" />
                  <div className="min-w-0">
                    <div className="text-[13.5px] font-semibold text-[#1B1636] dark:text-white">
                      {item.title}
                    </div>
                    <p className="text-[12.5px] text-slate-500 dark:text-slate-400 mt-0.5">
                      &ldquo;{item.prompt}&rdquo;
                    </p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
              </button>
            );
          })}
        </section>

        {/* Practical Tips */}
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="p-4 rounded-xl bg-white dark:bg-[#141033] border border-slate-200/80 dark:border-[#251E54] space-y-1.5">
            <Keyboard className="w-4 h-4 text-[#7551E8]" />
            <div className="text-[13px] font-semibold text-[#1B1636] dark:text-white">Shortcuts</div>
            <p className="text-[12px] text-slate-500 dark:text-slate-400 leading-relaxed">
              Press Enter to send your message and Shift + Enter to add a new line.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-white dark:bg-[#141033] border border-slate-200/80 dark:border-[#251E54] space-y-1.5">
            <Mic className="w-4 h-4 text-[#7551E8]" />
            <div className="text-[13px] font-semibold text-[#1B1636] dark:text-white">Voice Input</div>
            <p className="text-[12px] text-slate-500 dark:text-slate-400 leading-relaxed">
              Tap the microphone button to dictate messages where supported by your browser.
            </p>
          </div>
          <div className="p-4 rounded-xl bg-white dark:bg-[#141033] border border-slate-200/80 dark:border-[#251E54] space-y-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <div className="text-[13px] font-semibold text-[#1B1636] dark:text-white">Privacy</div>
            <p className="text-[12px] text-slate-500 dark:text-slate-400 leading-relaxed">
              My Chats and Saved Items are private to your account and never overwritten silently.
            </p>
          </div>
        </section>

        {/* Quick Help Action */}
        <div className="p-5 rounded-xl bg-[#7551E8]/[0.05] dark:bg-[#7551E8]/12 border border-[#7551E8]/20 flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-0.5">
            <div className="text-[13.5px] font-semibold text-[#1B1636] dark:text-white">
              Not sure where to start?
            </div>
            <p className="text-[12.5px] text-slate-500 dark:text-slate-400">
              Tell NixCoach your goal and let it guide your very next step.
            </p>
          </div>
          <Button
            variant="primary"
            size="sm"
            rightIcon={<ArrowRight className="w-4 h-4" />}
            onClick={() => onAskCoach('Help me figure out the best thing to practice today.')}
          >
            Ask NixCoach
          </Button>
        </div>
      </div>
    </div>
  );
};
