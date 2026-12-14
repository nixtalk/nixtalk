import React, { useMemo, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  Headphones,
  HelpCircle,
  Layers,
  Link2,
  Mic,
  RotateCcw,
  Sparkles,
  Volume2,
  XCircle,
} from 'lucide-react';
import { Button } from '../common/Button';
import { PronunciationButton } from '../common/PronunciationButton';
import {
  buildStructuredFeedback,
  buildWordChipsForSentence,
  checkInteractiveAnswer,
} from '../../lib/interactivePracticeEngine';
import {
  getListeningDrillsForLevel,
  getMatchPairRoundsForLevel,
  getSentenceDrillsForLevel,
  SentenceDrillCategory,
  SentenceGrammarDrill,
} from '../../lib/learnPracticeBank';
import { recordAcademyQuizAttempt } from '../../lib/englishAcademyService';
import { ACADEMY_COURSE_IDS } from '../../lib/englishAcademyCurriculum';
import { UserVocabularyItem } from '../../lib/learningService';
import { SpeakingPracticeWidget } from './SpeakingPracticeWidget';
import { AcademyCourseLevelId } from '../../types/englishAcademy';
import { speak } from '../../lib/pronunciationService';

interface ChipToken {
  uid: string;
  word: string;
}

const DRILL_CATEGORIES: Array<{ id: SentenceDrillCategory | 'all'; label: string }> = [
  { id: 'all', label: 'All Drills' },
  { id: 'word_order', label: 'Word Order' },
  { id: 'identify_svo', label: 'Subject / Verb / Object' },
  { id: 'affirmative_negative', label: 'Affirmative ↔ Negative' },
  { id: 'statement_question', label: 'Statement ↔ Question' },
  { id: 'error_correction', label: 'Error Correction' },
  { id: 'tense_transform', label: 'Tense Transform' },
  { id: 'combine_sentences', label: 'Combine Sentences' },
  { id: 'rewrite_structure', label: 'Rewrite Structure' },
];

type StudioTab = 'drills' | 'pairs' | 'listening' | 'speaking';

interface GrammarDrillStudioProps {
  userId: string;
  level: string;
  targetLanguage: string;
  targetLanguageCode: string;
  nativeLanguage: string;
  initialTab?: StudioTab;
  initialCategory?: SentenceDrillCategory | 'all';
  vocabulary?: UserVocabularyItem[];
  onOpenGrammarTopic?: (topicId: string) => void;
  onAttemptRecorded?: () => void;
  onBack: () => void;
}

function toAcademyLevel(level: string): AcademyCourseLevelId {
  const lower = (level || '').toLowerCase();
  if (lower.includes('advanced') || lower.includes('c1') || lower.includes('c2')) return 'Advanced';
  if (lower.includes('intermediate') || lower.includes('b1') || lower.includes('b2')) return 'Intermediate';
  return 'Beginner';
}

function createInitialChipPool(drill: SentenceGrammarDrill): ChipToken[] {
  const sourceWords = drill.scrambledWords?.length
    ? drill.scrambledWords
    : buildWordChipsForSentence(drill.correctAnswer, drill.id);
  return sourceWords.map((word, idx) => ({
    uid: `${drill.id}_tok_${idx}`,
    word,
  }));
}

export const GrammarDrillStudio: React.FC<GrammarDrillStudioProps> = ({
  userId,
  level,
  targetLanguage,
  nativeLanguage,
  initialTab = 'drills',
  initialCategory = 'all',
  vocabulary = [],
  onOpenGrammarTopic,
  onAttemptRecorded,
  onBack,
}) => {
  const [activeTab, setActiveTab] = useState<StudioTab>(initialTab);
  const [selectedCategory, setSelectedCategory] = useState<SentenceDrillCategory | 'all'>(
    initialCategory
  );

  const academyLevel = toAcademyLevel(level);

  // ==========================
  // 1. SENTENCE DRILLS STATE
  // ==========================
  const drills = useMemo(
    () => getSentenceDrillsForLevel(level, selectedCategory),
    [level, selectedCategory]
  );
  const [drillIdx, setDrillIdx] = useState(0);
  const [typedInput, setTypedInput] = useState('');
  const [pickedOption, setPickedOption] = useState<string | null>(null);
  const [availableChips, setAvailableChips] = useState<ChipToken[]>(() =>
    drills[0] ? createInitialChipPool(drills[0]) : []
  );
  const [chosenChips, setChosenChips] = useState<ChipToken[]>([]);
  const [showHint, setShowHint] = useState(false);
  const [showAnswer, setShowAnswer] = useState(false);
  const [checkResult, setCheckResult] = useState<{
    checked: boolean;
    isCorrect: boolean;
  } | null>(null);
  const [drillResultsMap, setDrillResultsMap] = useState<
    Record<string, { isCorrect: boolean; category: string; topicId?: string }>
  >({});
  const [drillsFinished, setDrillsFinished] = useState(false);

  const currentDrill = drills[drillIdx];

  const syncDrillInputsForIndex = (list: SentenceGrammarDrill[], idx: number) => {
    const next = list[idx];
    setTypedInput('');
    setPickedOption(null);
    setChosenChips([]);
    setAvailableChips(next ? createInitialChipPool(next) : []);
    setShowHint(false);
    setShowAnswer(false);
    setCheckResult(null);
  };

  const handleSelectCategory = (cat: SentenceDrillCategory | 'all') => {
    setSelectedCategory(cat);
    const nextList = getSentenceDrillsForLevel(level, cat);
    setDrillIdx(0);
    setDrillResultsMap({});
    setDrillsFinished(false);
    syncDrillInputsForIndex(nextList, 0);
  };

  const handleCheckCurrentDrill = (overrideAnswer?: string) => {
    if (!currentDrill) return;
    const rawAnswer =
      overrideAnswer !== undefined
        ? overrideAnswer
        : currentDrill.options?.length
        ? pickedOption || ''
        : currentDrill.scrambledWords?.length
        ? chosenChips.map(c => c.word).join(' ')
        : typedInput;

    const result = checkInteractiveAnswer(
      rawAnswer,
      currentDrill.correctAnswer,
      currentDrill.acceptableAnswers || []
    );

    setCheckResult({ checked: true, isCorrect: result.isCorrect });
    setDrillResultsMap(prev => ({
      ...prev,
      [currentDrill.id]: {
        isCorrect: result.isCorrect,
        category: currentDrill.category,
        topicId: currentDrill.relatedTopicId,
      },
    }));
  };

  const handleRetryCurrentDrill = () => {
    if (!currentDrill) return;
    syncDrillInputsForIndex(drills, drillIdx);
  };

  const handleAdvanceDrill = async () => {
    if (drillIdx < drills.length - 1) {
      const nextIdx = drillIdx + 1;
      setDrillIdx(nextIdx);
      syncDrillInputsForIndex(drills, nextIdx);
      return;
    }

    setDrillsFinished(true);
    const entries = Object.entries(drillResultsMap);
    const totalQuestions = drills.length;
    const correctCount = entries.filter(([, r]) => r.isCorrect).length;
    const missedQuestionIds = entries.filter(([, r]) => !r.isCorrect).map(([id]) => id);
    const missedTopicIds = Array.from(
      new Set(
        entries
          .filter(([, r]) => !r.isCorrect && r.topicId)
          .map(([, r]) => r.topicId!)
      )
    );
    const exerciseTypeStats: Record<string, { attempts: number; incorrect: number }> = {};
    for (const [, r] of entries) {
      if (!exerciseTypeStats[r.category]) {
        exerciseTypeStats[r.category] = { attempts: 0, incorrect: 0 };
      }
      exerciseTypeStats[r.category].attempts += 1;
      if (!r.isCorrect) exerciseTypeStats[r.category].incorrect += 1;
    }

    await recordAcademyQuizAttempt({
      userId,
      courseId: ACADEMY_COURSE_IDS.grammar,
      lessonId: `drill_${selectedCategory}`,
      topicTitle: `Sentence & Grammar Drills (${selectedCategory === 'all' ? 'Mixed' : selectedCategory})`,
      quizScope: 'drill',
      difficulty: academyLevel,
      nativeLanguageCode: 'en',
      totalQuestions,
      correctCount,
      questionIds: drills.map(d => d.id),
      missedQuestionIds,
      missedTopicIds,
      exerciseTypeStats,
      durationSeconds: Math.max(30, totalQuestions * 25),
    }).catch(() => {});
    onAttemptRecorded?.();
  };

  // ==========================
  // 2. MATCH PAIRS STATE
  // ==========================
  const matchRounds = useMemo(() => getMatchPairRoundsForLevel(level), [level]);
  const [matchRoundIdx, setMatchRoundIdx] = useState(0);
  const currentMatchRound = matchRounds[matchRoundIdx];
  const shuffledRights = useMemo(() => {
    if (!currentMatchRound) return [];
    const rights = currentMatchRound.pairs.map(p => p.right);
    const order = buildWordChipsForSentence(
      rights.map((_, i) => String(i)).join(' '),
      currentMatchRound.id
    );
    return order
      .map(idxStr => Number(idxStr))
      .filter(n => !Number.isNaN(n) && currentMatchRound.pairs[n])
      .map(n => currentMatchRound.pairs[n]);
  }, [currentMatchRound]);

  const [selectedLeftId, setSelectedLeftId] = useState<string | null>(null);
  const [userMatches, setUserMatches] = useState<Record<string, string>>({});
  const [matchChecked, setMatchChecked] = useState(false);

  const handleSelectRightForMatch = (rightPairId: string) => {
    if (matchChecked || !selectedLeftId) return;
    setUserMatches(prev => ({
      ...prev,
      [selectedLeftId]: rightPairId,
    }));
    setSelectedLeftId(null);
  };

  const handleCheckMatches = async () => {
    if (!currentMatchRound) return;
    setMatchChecked(true);
    const total = currentMatchRound.pairs.length;
    const correct = currentMatchRound.pairs.filter(p => userMatches[p.id] === p.id).length;
    const missedIds = currentMatchRound.pairs
      .filter(p => userMatches[p.id] !== p.id)
      .map(p => p.id);

    await recordAcademyQuizAttempt({
      userId,
      courseId: ACADEMY_COURSE_IDS.grammar,
      lessonId: currentMatchRound.id,
      topicTitle: `Match Pairs: ${currentMatchRound.title}`,
      quizScope: 'drill',
      difficulty: academyLevel,
      totalQuestions: total,
      correctCount: correct,
      questionIds: currentMatchRound.pairs.map(p => p.id),
      missedQuestionIds: missedIds,
      missedTopicIds: [],
      exerciseTypeStats: { match_pairs: { attempts: total, incorrect: total - correct } },
      durationSeconds: 45,
    }).catch(() => {});
    onAttemptRecorded?.();
  };

  // ==========================
  // 3. LISTENING DRILLS STATE
  // ==========================
  const listeningItems = useMemo(() => getListeningDrillsForLevel(level), [level]);
  const [listenIdx, setListenIdx] = useState(0);
  const [listenSelectedOpt, setListenSelectedOpt] = useState<number | null>(null);
  const [listenScore, setListenScore] = useState(0);
  const [listenScriptVisible, setListenScriptVisible] = useState(false);
  const [listenDone, setListenDone] = useState(false);
  const [listenAudioNotice, setListenAudioNotice] = useState<string | null>(null);

  const currentListenItem = listeningItems[listenIdx];

  const handlePlayListeningPrompt = async () => {
    if (!currentListenItem) return;
    setListenAudioNotice(null);
    try {
      await speak(currentListenItem.spokenScript, 'English', { rate: 0.92 });
    } catch {
      setListenAudioNotice(
        'Audio playback is unavailable on this browser. Tap "Show Audio Script" below to practice reading comprehension.'
      );
      setListenScriptVisible(true);
    }
  };

  // ==========================
  // 4. SPEAKING LAB PHRASES
  // ==========================
  const speakingDeck = useMemo(() => {
    const drillSentences = drills.slice(0, 6).map(d => ({
      id: d.id,
      phrase: d.correctAnswer,
      hint: `${d.categoryLabel} (${academyLevel})`,
    }));
    const vocabPhrases = vocabulary
      .filter(v => v.exampleSentence || v.wordOrPhrase)
      .slice(0, 4)
      .map(v => ({
        id: v.id,
        phrase: v.exampleSentence || v.wordOrPhrase,
        hint: `Saved Vocabulary: ${v.wordOrPhrase} — ${v.meaning}`,
      }));
    return [...drillSentences, ...vocabPhrases];
  }, [drills, vocabulary, academyLevel]);

  const [speakIdx, setSpeakIdx] = useState(0);
  const activeSpeakCard = speakingDeck[speakIdx % Math.max(1, speakingDeck.length)];

  const feedbackObj =
    currentDrill && checkResult?.checked
      ? buildStructuredFeedback({
          exercise: {
            type: currentDrill.options?.length
              ? 'multiple_choice'
              : currentDrill.scrambledWords?.length
              ? 'reorder_words'
              : 'sentence_correction',
            prompt: currentDrill.prompt,
            correctAnswer: currentDrill.correctAnswer,
            acceptableAnswers: currentDrill.acceptableAnswers,
            hint: currentDrill.hint,
            explanation: currentDrill.ruleExplanation,
          },
          isCorrect: checkResult.isCorrect,
          level: academyLevel,
        })
      : null;

  return (
    <div className="space-y-5 max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-200 dark:border-[#2B2363]">
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={onBack}
            className="min-h-[44px] min-w-[44px] px-3 rounded-xl bg-slate-100 dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] text-slate-700 dark:text-slate-200 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer hover:border-[#7958F5]/60 shrink-0"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Practice</span>
          </button>
          <div className="min-w-0">
            <h2 className="text-base sm:text-lg font-black text-slate-900 dark:text-white truncate">
              Interactive English Practice Studio
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {targetLanguage} · {academyLevel} Level
            </p>
          </div>
        </div>
      </div>

      {/* Studio Mode Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {([
          { id: 'drills', label: 'Sentence & Grammar Drills', icon: Layers },
          { id: 'pairs', label: 'Match Correct Pairs', icon: Link2 },
          { id: 'listening', label: 'Listening Check', icon: Headphones },
          { id: 'speaking', label: 'Speaking Lab', icon: Mic },
        ] as const).map(tab => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`min-h-[44px] px-3 py-2 rounded-xl border text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                isActive
                  ? 'bg-[#7958F5] text-white border-[#7958F5]'
                  : 'bg-white dark:bg-[#18143F] border-slate-200 dark:border-[#2B2363] text-slate-700 dark:text-slate-200 hover:border-[#7958F5]/60'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span className="truncate">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* ================================================================= */}
      {/* TAB 1: SENTENCE BUILDER & 8 GRAMMAR DRILL CATEGORIES              */}
      {/* ================================================================= */}
      {activeTab === 'drills' && (
        <div className="space-y-4">
          {/* Category Filter Bar */}
          <div className="flex flex-wrap gap-1.5">
            {DRILL_CATEGORIES.map(cat => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleSelectCategory(cat.id)}
                  className={`min-h-[38px] px-3 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer transition-colors ${
                    active
                      ? 'bg-[#7958F5] text-white border-[#7958F5]'
                      : 'bg-white dark:bg-[#18143F] border-slate-200 dark:border-[#2B2363] text-slate-700 dark:text-slate-200 hover:border-[#7958F5]/60'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          {drillsFinished ? (
            <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] text-center space-y-4">
              <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto" />
              <div className="space-y-1">
                <h3 className="text-xl font-black text-slate-900 dark:text-white">
                  Drill Set Complete
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 tabular-nums">
                  Score:{' '}
                  <strong>
                    {Object.values(drillResultsMap).filter(r => r.isCorrect).length}
                  </strong>{' '}
                  of <strong>{drills.length}</strong> (
                  {drills.length > 0
                    ? Math.round(
                        (Object.values(drillResultsMap).filter(r => r.isCorrect).length /
                          drills.length) *
                          100
                      )
                    : 0}
                  %)
                </p>
              </div>
              <div className="flex flex-wrap justify-center gap-2">
                <Button
                  variant="outline"
                  size="md"
                  className="min-h-[44px]"
                  onClick={() => handleSelectCategory(selectedCategory)}
                >
                  Practice Again
                </Button>
                <Button
                  variant="primary"
                  size="md"
                  className="min-h-[44px]"
                  onClick={() => handleSelectCategory('all')}
                >
                  Practice All Categories
                </Button>
              </div>
            </div>
          ) : currentDrill ? (
            <div className="p-5 sm:p-6 rounded-3xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
                <span className="text-[#7958F5] dark:text-[#b8a5ff] uppercase tracking-wider font-bold">
                  {currentDrill.categoryLabel} · {academyLevel}
                </span>
                <span className="tabular-nums">
                  Drill {drillIdx + 1} of {drills.length}
                </span>
              </div>

              <div className="space-y-1.5">
                <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                  {currentDrill.instruction}
                </p>
                <div className="flex items-start justify-between gap-2">
                  <p className="text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-snug">
                    {currentDrill.prompt}
                  </p>
                  <PronunciationButton text={currentDrill.correctAnswer} language="English" size="sm" />
                </div>
              </div>

              {/* Interactive Control by Drill Format */}
              {currentDrill.options?.length ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {currentDrill.options.map(opt => {
                    const isPicked = pickedOption === opt;
                    const isRight =
                      checkResult?.checked &&
                      checkInteractiveAnswer(opt, currentDrill.correctAnswer).isCorrect;
                    const isWrongPicked =
                      checkResult?.checked && isPicked && !checkResult.isCorrect;

                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => {
                          setPickedOption(opt);
                          handleCheckCurrentDrill(opt);
                        }}
                        className={`min-h-[48px] px-4 py-2.5 rounded-2xl border-2 text-left text-sm font-semibold flex items-center justify-between gap-2 cursor-pointer transition-colors ${
                          checkResult?.checked
                            ? isRight
                              ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-500 text-emerald-800 dark:text-emerald-200'
                              : isWrongPicked
                              ? 'bg-rose-50 dark:bg-rose-950/30 border-rose-500 text-rose-800 dark:text-rose-200'
                              : 'bg-slate-50 dark:bg-[#130F35] border-slate-200 dark:border-[#2B2363] text-slate-400'
                            : isPicked
                            ? 'bg-[#7958F5]/10 border-[#7958F5] text-slate-900 dark:text-white'
                            : 'bg-slate-50 dark:bg-[#130F35] border-slate-200 dark:border-[#2B2363] text-slate-800 dark:text-slate-100 hover:border-[#7958F5]'
                        }`}
                      >
                        <span>{opt}</span>
                        {isRight && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />}
                        {isWrongPicked && <XCircle className="w-4 h-4 text-rose-600 shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              ) : currentDrill.scrambledWords?.length ? (
                <div className="space-y-3">
                  <div className="min-h-[60px] p-3 rounded-2xl bg-slate-50 dark:bg-[#130F35] border-2 border-dashed border-slate-200 dark:border-[#2B2363] flex flex-wrap gap-2 items-center">
                    {chosenChips.length === 0 ? (
                      <span className="text-xs text-slate-400">
                        Tap the word tiles below in order to build the sentence...
                      </span>
                    ) : (
                      chosenChips.map(tok => (
                        <button
                          key={tok.uid}
                          type="button"
                          onClick={() => {
                            if (checkResult?.checked) setCheckResult(null);
                            setChosenChips(prev => prev.filter(c => c.uid !== tok.uid));
                            setAvailableChips(prev => [...prev, tok]);
                          }}
                          className="min-h-[38px] px-3 py-1.5 rounded-xl bg-[#7958F5] text-white text-xs sm:text-sm font-bold cursor-pointer hover:bg-[#6746e3]"
                        >
                          {tok.word}
                        </button>
                      ))
                    )}
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {availableChips.map(tok => (
                      <button
                        key={tok.uid}
                        type="button"
                        onClick={() => {
                          if (checkResult?.checked) setCheckResult(null);
                          setAvailableChips(prev => prev.filter(c => c.uid !== tok.uid));
                          setChosenChips(prev => [...prev, tok]);
                        }}
                        className="min-h-[40px] px-3.5 py-2 rounded-xl bg-white dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] hover:border-[#7958F5] text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-100 cursor-pointer"
                      >
                        {tok.word}
                      </button>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <Button
                      variant="primary"
                      size="sm"
                      className="min-h-[44px]"
                      disabled={chosenChips.length === 0}
                      onClick={() => handleCheckCurrentDrill()}
                    >
                      Check Sentence
                    </Button>
                    {chosenChips.length > 0 && (
                      <Button
                        variant="ghost"
                        size="sm"
                        className="min-h-[44px]"
                        onClick={handleRetryCurrentDrill}
                      >
                        Clear Tiles
                      </Button>
                    )}
                  </div>
                </div>
              ) : (
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                  <input
                    type="text"
                    value={typedInput}
                    onChange={e => {
                      setTypedInput(e.target.value);
                      if (checkResult?.checked) setCheckResult(null);
                    }}
                    onKeyDown={e => {
                      if (e.key === 'Enter' && typedInput.trim()) {
                        handleCheckCurrentDrill();
                      }
                    }}
                    placeholder="Type the complete rewritten English sentence..."
                    className="flex-1 min-h-[44px] px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#7958F5]"
                  />
                  <Button
                    variant="primary"
                    size="sm"
                    className="min-h-[44px] shrink-0"
                    disabled={!typedInput.trim()}
                    onClick={() => handleCheckCurrentDrill()}
                  >
                    Check Answer
                  </Button>
                </div>
              )}

              {/* Hint / Show Answer / Related Lesson Controls */}
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setShowHint(prev => !prev)}
                  className="min-h-[38px] px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] text-xs font-semibold text-slate-700 dark:text-slate-200 inline-flex items-center gap-1.5 cursor-pointer hover:border-[#7958F5]"
                >
                  <HelpCircle className="w-3.5 h-3.5 text-[#7958F5]" />
                  <span>{showHint ? 'Hide Hint' : 'Show Hint'}</span>
                </button>

                {!currentDrill.options?.length && (
                  <button
                    type="button"
                    onClick={() => setShowAnswer(prev => !prev)}
                    className="min-h-[38px] px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] text-xs font-semibold text-slate-700 dark:text-slate-200 inline-flex items-center gap-1.5 cursor-pointer hover:border-[#7958F5]"
                  >
                    {showAnswer ? (
                      <>
                        <EyeOff className="w-3.5 h-3.5" />
                        <span>Hide Model Answer</span>
                      </>
                    ) : (
                      <>
                        <Eye className="w-3.5 h-3.5" />
                        <span>Reveal Answer</span>
                      </>
                    )}
                  </button>
                )}

                {currentDrill.relatedTopicId && onOpenGrammarTopic && (
                  <button
                    type="button"
                    onClick={() => onOpenGrammarTopic(currentDrill.relatedTopicId!)}
                    className="min-h-[38px] px-3 py-1.5 rounded-xl bg-[#7958F5]/10 text-[#7958F5] dark:text-[#b8a5ff] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer hover:bg-[#7958F5]/15"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Review Grammar Lesson</span>
                  </button>
                )}
              </div>

              {showHint && (
                <p className="text-xs text-[#7958F5] dark:text-[#b8a5ff] font-medium">
                  Hint: {currentDrill.hint}
                </p>
              )}

              {(feedbackObj || showAnswer) && (
                <div
                  className={`p-4 rounded-2xl border text-xs space-y-2 ${
                    feedbackObj?.isCorrect || showAnswer
                      ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800/60 text-emerald-900 dark:text-emerald-100'
                      : 'bg-rose-50 dark:bg-rose-950/30 border-rose-200 dark:border-rose-800/60 text-rose-900 dark:text-rose-100'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold">
                      {showAnswer && !feedbackObj
                        ? 'Model Answer'
                        : feedbackObj?.statusLabel}
                    </span>
                    {feedbackObj && !feedbackObj.isCorrect && (
                      <button
                        type="button"
                        onClick={handleRetryCurrentDrill}
                        className="inline-flex items-center gap-1 text-xs font-bold underline cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>Try Again</span>
                      </button>
                    )}
                  </div>

                  {(feedbackObj?.isCorrect || showAnswer) && (
                    <p className="font-bold">Answer: {currentDrill.correctAnswer}</p>
                  )}

                  {feedbackObj && !feedbackObj.isCorrect && !showAnswer && (
                    <p>{feedbackObj.correctionNotice}</p>
                  )}

                  <p className="text-slate-700 dark:text-slate-200 leading-relaxed">
                    {feedbackObj ? feedbackObj.ruleExplanation : currentDrill.ruleExplanation}
                  </p>

                  {feedbackObj &&
                    feedbackObj.acceptableAlternatives.length > 0 &&
                    (feedbackObj.isCorrect || showAnswer) && (
                      <p className="text-[11px] text-slate-600 dark:text-slate-300">
                        Also accepted: {feedbackObj.acceptableAlternatives.join(' · ')}
                      </p>
                    )}

                  <div className="pt-2">
                    <Button
                      variant="primary"
                      size="sm"
                      className="min-h-[44px]"
                      rightIcon={<ChevronRight className="w-4 h-4" />}
                      onClick={handleAdvanceDrill}
                    >
                      {drillIdx < drills.length - 1 ? 'Next Drill' : 'Complete Drill Set'}
                    </Button>
                  </div>
                </div>
              )}
            </div>
          ) : null}
        </div>
      )}

      {/* ================================================================= */}
      {/* TAB 2: MATCH CORRECT PAIRS                                        */}
      {/* ================================================================= */}
      {activeTab === 'pairs' && currentMatchRound && (
        <div className="p-5 sm:p-6 rounded-3xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#7958F5] dark:text-[#b8a5ff]">
                {currentMatchRound.level}
              </span>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                {currentMatchRound.title}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {currentMatchRound.instruction}
              </p>
            </div>
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 tabular-nums">
              {Object.keys(userMatches).length}/{currentMatchRound.pairs.length} paired
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Left items */}
            <div className="space-y-2">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                1. Pick an opener
              </p>
              {currentMatchRound.pairs.map(pair => {
                const isSelected = selectedLeftId === pair.id;
                const matchedRightId = userMatches[pair.id];
                const matchedText = currentMatchRound.pairs.find(p => p.id === matchedRightId)?.right;
                const isRight = matchChecked && matchedRightId === pair.id;
                const isWrong = matchChecked && matchedRightId !== pair.id;

                return (
                  <button
                    key={pair.id}
                    type="button"
                    disabled={matchChecked}
                    onClick={() => setSelectedLeftId(pair.id)}
                    className={`w-full min-h-[52px] p-3 rounded-xl border text-left text-xs sm:text-sm font-semibold cursor-pointer transition-colors space-y-1 ${
                      matchChecked
                        ? isRight
                          ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-500 text-emerald-900 dark:text-emerald-100'
                          : isWrong
                          ? 'bg-rose-50 dark:bg-rose-950/30 border-rose-500 text-rose-900 dark:text-rose-100'
                          : ''
                        : isSelected
                        ? 'bg-[#7958F5]/10 border-[#7958F5] text-slate-900 dark:text-white'
                        : 'bg-slate-50 dark:bg-[#130F35] border-slate-200 dark:border-[#2B2363] text-slate-800 dark:text-slate-100 hover:border-[#7958F5]'
                    }`}
                  >
                    <div>{pair.left}</div>
                    {matchedText && (
                      <div className="text-[11px] text-[#7958F5] dark:text-[#b8a5ff]">
                        → {matchedText}
                      </div>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Right items */}
            <div className="space-y-2">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                2. Match with continuation
              </p>
              {shuffledRights.map(pair => {
                const alreadyUsed = Object.values(userMatches).includes(pair.id);
                return (
                  <button
                    key={`r_${pair.id}`}
                    type="button"
                    disabled={matchChecked || !selectedLeftId}
                    onClick={() => handleSelectRightForMatch(pair.id)}
                    className={`w-full min-h-[52px] p-3 rounded-xl border text-left text-xs sm:text-sm font-semibold cursor-pointer transition-colors ${
                      alreadyUsed
                        ? 'bg-[#7958F5]/10 border-[#7958F5]/50 text-slate-900 dark:text-white'
                        : selectedLeftId
                        ? 'bg-white dark:bg-[#18143F] border-[#7958F5]/60 text-slate-900 dark:text-white hover:bg-[#7958F5]/10'
                        : 'bg-slate-50 dark:bg-[#130F35] border-slate-200 dark:border-[#2B2363] text-slate-600 dark:text-slate-300 opacity-80'
                    }`}
                  >
                    {pair.right}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-2">
            {!matchChecked ? (
              <>
                <Button
                  variant="primary"
                  size="sm"
                  className="min-h-[44px]"
                  disabled={Object.keys(userMatches).length < currentMatchRound.pairs.length}
                  onClick={handleCheckMatches}
                >
                  Check Matches
                </Button>
                {Object.keys(userMatches).length > 0 && (
                  <Button
                    variant="ghost"
                    size="sm"
                    className="min-h-[44px]"
                    onClick={() => {
                      setUserMatches({});
                      setSelectedLeftId(null);
                    }}
                  >
                    Reset Pairs
                  </Button>
                )}
              </>
            ) : (
              <div className="w-full space-y-3">
                <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] space-y-2 text-xs">
                  <p className="font-bold text-slate-900 dark:text-white">
                    Score:{' '}
                    {currentMatchRound.pairs.filter(p => userMatches[p.id] === p.id).length}/
                    {currentMatchRound.pairs.length} matched correctly
                  </p>
                  {currentMatchRound.pairs.map(p => (
                    <p key={p.id} className="text-slate-600 dark:text-slate-300">
                      <strong className="text-slate-900 dark:text-white">
                        {p.left} {p.right}:
                      </strong>{' '}
                      {p.explanation}
                    </p>
                  ))}
                </div>
                <div className="flex flex-wrap gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="min-h-[44px]"
                    leftIcon={<RotateCcw className="w-4 h-4" />}
                    onClick={() => {
                      setUserMatches({});
                      setSelectedLeftId(null);
                      setMatchChecked(false);
                    }}
                  >
                    Retry Round
                  </Button>
                  {matchRounds.length > 1 && (
                    <Button
                      variant="primary"
                      size="sm"
                      className="min-h-[44px]"
                      onClick={() => {
                        setMatchRoundIdx(i => (i + 1) % matchRounds.length);
                        setUserMatches({});
                        setSelectedLeftId(null);
                        setMatchChecked(false);
                      }}
                    >
                      Next Round
                    </Button>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* TAB 3: LISTENING COMPREHENSION CHECK                              */}
      {/* ================================================================= */}
      {activeTab === 'listening' && (
        <div className="p-5 sm:p-6 rounded-3xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] space-y-4">
          {listenDone ? (
            <div className="text-center py-6 space-y-4">
              <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto" />
              <div className="space-y-1">
                <h3 className="text-xl font-black text-slate-900 dark:text-white">
                  Listening Check Complete
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 tabular-nums">
                  You answered <strong>{listenScore}</strong> of{' '}
                  <strong>{listeningItems.length}</strong> accurately.
                </p>
              </div>
              <Button
                variant="primary"
                size="md"
                className="min-h-[44px]"
                onClick={() => {
                  setListenIdx(0);
                  setListenScore(0);
                  setListenSelectedOpt(null);
                  setListenScriptVisible(false);
                  setListenDone(false);
                }}
              >
                Practice Listening Again
              </Button>
            </div>
          ) : currentListenItem ? (
            <>
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                <span className="font-bold uppercase tracking-wider text-[#7958F5] dark:text-[#b8a5ff]">
                  {currentListenItem.title} · {currentListenItem.level}
                </span>
                <span className="tabular-nums">
                  Clip {listenIdx + 1} of {listeningItems.length}
                </span>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-0.5">
                  <p className="text-xs font-bold text-slate-900 dark:text-white">
                    Listen to the spoken English clip
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Tap Play Audio, listen carefully, and answer the question below.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    variant="primary"
                    size="sm"
                    className="min-h-[44px]"
                    leftIcon={<Volume2 className="w-4 h-4" />}
                    onClick={handlePlayListeningPrompt}
                  >
                    Play Audio
                  </Button>
                  <button
                    type="button"
                    onClick={() => setListenScriptVisible(v => !v)}
                    className="min-h-[44px] px-3 rounded-xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] text-xs font-semibold text-slate-700 dark:text-slate-200 cursor-pointer hover:border-[#7958F5]"
                  >
                    {listenScriptVisible ? 'Hide Script' : 'Show Audio Script'}
                  </button>
                </div>
              </div>

              {listenAudioNotice && (
                <p className="text-xs text-amber-700 dark:text-amber-300">{listenAudioNotice}</p>
              )}

              {listenScriptVisible && (
                <div className="p-3.5 rounded-xl bg-slate-100 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] text-xs sm:text-sm text-slate-800 dark:text-slate-100 italic">
                  “{currentListenItem.spokenScript}”
                </div>
              )}

              <p className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                {currentListenItem.question}
              </p>

              <div className="space-y-2">
                {currentListenItem.options.map((opt, idx) => {
                  const answered = listenSelectedOpt !== null;
                  const isPicked = listenSelectedOpt === idx;
                  const isRight = idx === currentListenItem.correctIndex;
                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={answered}
                      onClick={() => {
                        setListenSelectedOpt(idx);
                        if (isRight) setListenScore(s => s + 1);
                      }}
                      className={`w-full min-h-[48px] px-4 py-2.5 rounded-2xl border-2 text-left text-xs sm:text-sm font-semibold flex items-center justify-between gap-2 cursor-pointer transition-colors ${
                        answered
                          ? isRight
                            ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-500 text-emerald-800 dark:text-emerald-200'
                            : isPicked
                            ? 'bg-rose-50 dark:bg-rose-950/30 border-rose-500 text-rose-800 dark:text-rose-200'
                            : 'bg-slate-50 dark:bg-[#130F35] border-slate-200 dark:border-[#2B2363] text-slate-400'
                          : 'bg-slate-50 dark:bg-[#130F35] border-slate-200 dark:border-[#2B2363] text-slate-800 dark:text-slate-100 hover:border-[#7958F5]'
                      }`}
                    >
                      <span>{opt}</span>
                      {answered && isRight && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />}
                      {answered && isPicked && !isRight && <XCircle className="w-4 h-4 text-rose-600 shrink-0" />}
                    </button>
                  );
                })}
              </div>

              {listenSelectedOpt !== null && (
                <div className="p-4 rounded-2xl bg-slate-100 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] space-y-3 text-xs">
                  <p className="text-slate-700 dark:text-slate-200 leading-relaxed">
                    <strong>Explanation:</strong> {currentListenItem.explanation}
                  </p>
                  <Button
                    variant="primary"
                    size="sm"
                    className="min-h-[44px]"
                    rightIcon={<ChevronRight className="w-4 h-4" />}
                    onClick={async () => {
                      if (listenIdx < listeningItems.length - 1) {
                        setListenIdx(i => i + 1);
                        setListenSelectedOpt(null);
                        setListenScriptVisible(false);
                      } else {
                        setListenDone(true);
                        await recordAcademyQuizAttempt({
                          userId,
                          courseId: ACADEMY_COURSE_IDS.listening,
                          lessonId: `listening_studio_${academyLevel}`,
                          topicTitle: `Listening Check (${academyLevel})`,
                          quizScope: 'drill',
                          difficulty: academyLevel,
                          totalQuestions: listeningItems.length,
                          correctCount: listenScore,
                          questionIds: listeningItems.map(i => i.id),
                          missedQuestionIds: [],
                          missedTopicIds: [],
                          exerciseTypeStats: {
                            listening_comprehension: {
                              attempts: listeningItems.length,
                              incorrect: Math.max(0, listeningItems.length - listenScore),
                            },
                          },
                          durationSeconds: listeningItems.length * 30,
                        }).catch(() => {});
                        onAttemptRecorded?.();
                      }
                    }}
                  >
                    {listenIdx < listeningItems.length - 1 ? 'Next Listening Clip' : 'Finish Listening Check'}
                  </Button>
                </div>
              )}
            </>
          ) : null}
        </div>
      )}

      {/* ================================================================= */}
      {/* TAB 4: SPEAKING & READ-ALOUD LAB                                  */}
      {/* ================================================================= */}
      {activeTab === 'speaking' && activeSpeakCard && (
        <div className="p-5 sm:p-6 rounded-3xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="space-y-0.5">
              <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#7958F5] dark:text-[#b8a5ff]">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Speaking & Pronunciation Practice</span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Phrase {(speakIdx % speakingDeck.length) + 1} of {speakingDeck.length}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                className="min-h-[40px]"
                onClick={() =>
                  setSpeakIdx(i => (i - 1 + speakingDeck.length) % speakingDeck.length)
                }
              >
                Previous
              </Button>
              <Button
                variant="primary"
                size="sm"
                className="min-h-[40px]"
                onClick={() => setSpeakIdx(i => (i + 1) % speakingDeck.length)}
              >
                Next Phrase
              </Button>
            </div>
          </div>

          <SpeakingPracticeWidget
            key={activeSpeakCard.id}
            targetPhrase={activeSpeakCard.phrase}
            targetLanguage="English"
            nativeLanguage={nativeLanguage}
            userId={userId}
            promptHint={activeSpeakCard.hint}
          />
        </div>
      )}
    </div>
  );
};
