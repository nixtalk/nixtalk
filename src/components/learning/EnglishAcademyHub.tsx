import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Compass,
  Edit3,
  Globe2,
  GraduationCap,
  Headphones,
  Layers,
  Mic,
  Search,
  Sparkles,
  Target,
  TrendingUp,
} from 'lucide-react';
import {
  AcademyCourseLevelId,
  AcademyDestinationId,
  ExamTrackId,
  GrammarModuleDefinition,
  GrammarTopicDefinition,
  ThirtyDayWritingActivityType,
  UnifiedDashboardSkillSection,
  UnifiedLearningDashboard,
} from '../../types/englishAcademy';
import { Button } from '../common/Button';
import { CoachMemoryProfile, TestAttemptRecord, UserVocabularyItem } from '../../lib/learningService';
import { AdaptiveLearningSnapshot } from '../../lib/adaptiveLearningEngine';
import { SentenceDrillCategory } from '../../lib/learnPracticeBank';
import { getLanguageCode, getSupportedLanguageOptions } from '../../lib/languageUtils';
import { buildUnifiedLearningDashboard } from '../../lib/learningUtils';
import { VocabularyBuilderView } from './VocabularyBuilderView';
import {
  ACADEMY_CEFR_DISCLAIMER,
  ACADEMY_COURSE_IDS,
  ACADEMY_COURSE_LEVELS,
  ACADEMY_DESTINATIONS,
  ACADEMY_SKILL_MODULES,
  ENGLISH_GRAMMAR_MODULES,
  findGrammarTopicById,
  findSkillTopicById,
  findThirtyDayPlanById,
  getAcademyLevelMeta,
  THIRTY_DAY_PHASES,
  THIRTY_DAY_PROGRAM_PLAN,
} from '../../lib/englishAcademyCurriculum';
import {
  buildAcademyProgressDocId,
  computeAcademyProgressSummary,
  saveAcademyItemProgress,
  touchAcademyLastAccessed,
} from '../../lib/englishAcademyService';
import {
  AcademyLessonBlueprintView,
  AcademySelectedDetail,
} from './AcademyLessonBlueprintView';
import { ThirtyDayLessonView } from './ThirtyDayLessonView';

interface EnglishAcademyHubProps {
  userId: string;
  selectedLevel: AcademyCourseLevelId;
  onChangeLevel: (level: AcademyCourseLevelId) => void;
  explanationLanguage: string;
  explanationLanguageCode: string;
  nativeLanguageCode?: string;
  onChangeExplanationLanguage: (languageName: string, languageCode: string) => void;
  courseProgress: Record<string, any>;
  onProgressRecordUpdated: (docId: string, record: Record<string, any>) => void;
  vocabulary: UserVocabularyItem[];
  onVocabularyStateUpdated?: (updater: (prev: UserVocabularyItem[]) => UserVocabularyItem[]) => void;
  coachMemory?: Partial<CoachMemoryProfile> | null;
  testAttempts?: TestAttemptRecord[];
  adaptiveSnapshot?: AdaptiveLearningSnapshot;
  unifiedDashboard?: UnifiedLearningDashboard;
  initialTopicId?: string | null;
  onClearInitialTopic?: () => void;
  initialSkillTopicId?: string | null;
  onClearInitialSkillTopic?: () => void;
  initialThirtyDayId?: string | null;
  onClearInitialThirtyDay?: () => void;
  onQuickSaveVocabWord: (
    word: string,
    meaning: string,
    example?: string,
    initialStatus?: 'learning' | 'reviewed' | 'mastered'
  ) => Promise<boolean | void>;
  onDeleteVocabWord?: (item: UserVocabularyItem) => Promise<void>;
  onEditVocabWord?: (item: UserVocabularyItem) => void;
  onOpenAddWordModal?: () => void;
  onOpenCoachWithTopic: (prompt: string, level: AcademyCourseLevelId) => void;
  onOpenVocabularyTab: () => void;
  onOpenVocabDueReview?: () => void;
  onOpenWritingEvaluator: (
    promptTitle?: string,
    activityType?: ThirtyDayWritingActivityType
  ) => void;
  onOpenDrillStudio?: (category?: SentenceDrillCategory | 'all') => void;
  onOpenProgressTab: () => void;
  onOpenExamPrep?: (trackId?: ExamTrackId) => void;
  onBackToLearn?: () => void;
  activeDestination: AcademyDestinationId | 'overview';
  onChangeDestination: (dest: AcademyDestinationId | 'overview') => void;
}

const DESTINATION_ICON_MAP: Record<AcademyDestinationId, React.ComponentType<any>> = {
  grammar: BookOpen,
  vocabulary: Layers,
  speaking: Mic,
  writing: Edit3,
  listening: Headphones,
  reading: Compass,
  program_30_day: Calendar,
  progress: TrendingUp,
};

export const EnglishAcademyHub: React.FC<EnglishAcademyHubProps> = ({
  userId,
  selectedLevel,
  onChangeLevel,
  explanationLanguage,
  explanationLanguageCode,
  nativeLanguageCode,
  onChangeExplanationLanguage,
  courseProgress,
  onProgressRecordUpdated,
  vocabulary,
  onVocabularyStateUpdated,
  coachMemory,
  testAttempts = [],
  adaptiveSnapshot,
  unifiedDashboard,
  initialTopicId,
  onClearInitialTopic,
  initialSkillTopicId,
  onClearInitialSkillTopic,
  initialThirtyDayId,
  onClearInitialThirtyDay,
  onQuickSaveVocabWord,
  onDeleteVocabWord,
  onEditVocabWord,
  onOpenAddWordModal,
  onOpenCoachWithTopic,
  onOpenVocabularyTab,
  onOpenVocabDueReview,
  onOpenWritingEvaluator,
  onOpenDrillStudio,
  onOpenProgressTab,
  onOpenExamPrep,
  onBackToLearn,
  activeDestination,
  onChangeDestination,
}) => {
  const [selectedDetail, setSelectedDetail] = useState<AcademySelectedDetail | null>(null);
  const [grammarSearch, setGrammarSearch] = useState('');
  const [grammarLevelFilter, setGrammarLevelFilter] = useState<'All' | AcademyCourseLevelId>('All');
  const [expandedModuleIds, setExpandedModuleIds] = useState<Record<string, boolean>>({
    en_gram_m01: true,
    en_gram_m02: true,
    en_gram_m12: true,
  });

  const progressSummary = useMemo(
    () => computeAcademyProgressSummary(courseProgress),
    [courseProgress]
  );

  const canonicalDashboard = useMemo(
    () =>
      unifiedDashboard ||
      buildUnifiedLearningDashboard({
        testAttempts,
        vocabulary,
        courseProgress,
        adaptiveSnapshot,
        selectedLevel,
      }),
    [unifiedDashboard, testAttempts, vocabulary, courseProgress, adaptiveSnapshot, selectedLevel]
  );

  const activeLevelMeta = getAcademyLevelMeta(selectedLevel);
  const supportedLanguageOptions = useMemo(() => getSupportedLanguageOptions(), []);

  const getStatusForItem = (
    courseId: string,
    lessonId: string
  ): 'not_started' | 'in_progress' | 'completed' => {
    const entry = courseProgress[buildAcademyProgressDocId(courseId, lessonId)];
    if (entry?.status === 'completed') return 'completed';
    if (entry?.status === 'in_progress') return 'in_progress';
    return 'not_started';
  };

  const handleOpenGrammarTopic = (module: GrammarModuleDefinition, topic: GrammarTopicDefinition) => {
    const existingStatus = getStatusForItem(ACADEMY_COURSE_IDS.grammar, topic.id);
    setSelectedDetail({ kind: 'grammar', module, topic });
    onChangeDestination('grammar');
    if (userId && userId !== 'user_current') {
      const nextStatus = existingStatus === 'completed' ? 'completed' : 'in_progress';
      const docId = buildAcademyProgressDocId(ACADEMY_COURSE_IDS.grammar, topic.id);
      onProgressRecordUpdated(docId, {
        courseId: ACADEMY_COURSE_IDS.grammar,
        lessonId: topic.id,
        moduleId: module.id,
        skillArea: 'grammar',
        level: topic.level,
        status: nextStatus,
        lastAccessedAt: new Date().toISOString(),
      });
      touchAcademyLastAccessed({
        userId,
        courseId: ACADEMY_COURSE_IDS.grammar,
        lessonId: topic.id,
        moduleId: module.id,
        skillArea: 'grammar',
        level: topic.level,
        nativeLanguageCode: explanationLanguageCode,
        existingStatus,
      }).catch(() => {});
    }
  };

  useEffect(() => {
    if (!initialTopicId) return;
    const match = findGrammarTopicById(initialTopicId);
    if (match) {
      setSelectedDetail({ kind: 'grammar', module: match.module, topic: match.topic });
      setExpandedModuleIds(prev => ({ ...prev, [match.module.id]: true }));
      onChangeDestination('grammar');
    }
    onClearInitialTopic?.();
  }, [initialTopicId]);

  useEffect(() => {
    if (!initialSkillTopicId) return;
    const sk = findSkillTopicById(initialSkillTopicId);
    if (sk) {
      setSelectedDetail({
        kind: 'skill',
        skillTitle: sk.module.title,
        courseId: sk.module.courseId,
        topic: sk.topic,
      });
      onChangeDestination(sk.module.id);
    }
    onClearInitialSkillTopic?.();
  }, [initialSkillTopicId]);

  useEffect(() => {
    if (!initialThirtyDayId) return;
    const dayPlan = findThirtyDayPlanById(initialThirtyDayId);
    if (dayPlan) {
      const linkedGrammarTopics = dayPlan.grammarTopicIds
        .map(id => findGrammarTopicById(id)?.topic)
        .filter((t): t is GrammarTopicDefinition => Boolean(t));
      setSelectedDetail({
        kind: 'thirty_day',
        day: dayPlan,
        linkedGrammarTopics,
      });
      onChangeDestination('program_30_day');
    }
    onClearInitialThirtyDay?.();
  }, [initialThirtyDayId]);

  const handleOpenSkillTopic = (
    skillKey: 'speaking' | 'writing' | 'listening' | 'reading',
    topicId: string
  ) => {
    const mod = ACADEMY_SKILL_MODULES[skillKey];
    const topic = mod.topics.find(t => t.id === topicId);
    if (!topic) return;
    const existingStatus = getStatusForItem(mod.courseId, topic.id);
    setSelectedDetail({
      kind: 'skill',
      skillTitle: mod.title,
      courseId: mod.courseId,
      topic,
    });
    onChangeDestination(skillKey);
    if (userId && userId !== 'user_current') {
      const nextStatus = existingStatus === 'completed' ? 'completed' : 'in_progress';
      const docId = buildAcademyProgressDocId(mod.courseId, topic.id);
      onProgressRecordUpdated(docId, {
        courseId: mod.courseId,
        lessonId: topic.id,
        skillArea: skillKey,
        level: topic.level,
        status: nextStatus,
        lastAccessedAt: new Date().toISOString(),
      });
      touchAcademyLastAccessed({
        userId,
        courseId: mod.courseId,
        lessonId: topic.id,
        skillArea: skillKey,
        level: topic.level,
        nativeLanguageCode: explanationLanguageCode,
        existingStatus,
      }).catch(() => {});
    }
  };

  const handleOpenThirtyDayPlan = (dayId: string) => {
    const day = THIRTY_DAY_PROGRAM_PLAN.find(d => d.id === dayId);
    if (!day) return;
    const linkedGrammarTopics = day.grammarTopicIds
      .map(id => findGrammarTopicById(id)?.topic)
      .filter((t): t is GrammarTopicDefinition => Boolean(t));
    const existingStatus = getStatusForItem(ACADEMY_COURSE_IDS.program30Day, day.id);

    setSelectedDetail({
      kind: 'thirty_day',
      day,
      linkedGrammarTopics,
    });
    onChangeDestination('program_30_day');

    if (userId && userId !== 'user_current') {
      const nextStatus = existingStatus === 'completed' ? 'completed' : 'in_progress';
      const docId = buildAcademyProgressDocId(ACADEMY_COURSE_IDS.program30Day, day.id);
      onProgressRecordUpdated(docId, {
        courseId: ACADEMY_COURSE_IDS.program30Day,
        lessonId: day.id,
        moduleId: day.phaseId,
        skillArea: 'program_30_day',
        level: day.levelFocus,
        status: nextStatus,
        lastAccessedAt: new Date().toISOString(),
      });
      touchAcademyLastAccessed({
        userId,
        courseId: ACADEMY_COURSE_IDS.program30Day,
        lessonId: day.id,
        moduleId: day.phaseId,
        skillArea: 'program_30_day',
        level: day.levelFocus,
        nativeLanguageCode: explanationLanguageCode,
        existingStatus,
      }).catch(() => {});
    }
  };

  const handleToggleItemCompletion = async (
    courseId: string,
    lessonId: string,
    skillArea: 'grammar' | 'speaking' | 'writing' | 'listening' | 'reading' | 'program_30_day',
    level: AcademyCourseLevelId,
    nextStatus: 'completed' | 'in_progress',
    title: string,
    moduleId?: string
  ) => {
    const docId = buildAcademyProgressDocId(courseId, lessonId);
    const nowIso = new Date().toISOString();
    onProgressRecordUpdated(docId, {
      courseId,
      lessonId,
      moduleId,
      skillArea,
      level,
      status: nextStatus,
      lastAccessedAt: nowIso,
      ...(nextStatus === 'completed' ? { completedAt: nowIso } : {}),
    });

    if (userId && userId !== 'user_current') {
      await saveAcademyItemProgress({
        userId,
        courseId,
        lessonId,
        status: nextStatus,
        moduleId,
        skillArea,
        level,
        targetLanguageCode: 'en',
        nativeLanguageCode: explanationLanguageCode,
        topicTitle: title,
        logSessionOnComplete: nextStatus === 'completed',
      });
    }
  };

  const filteredGrammarModules = useMemo(() => {
    const q = grammarSearch.trim().toLowerCase();
    return ENGLISH_GRAMMAR_MODULES.map(mod => {
      const matchingTopics = mod.topics.filter(t => {
        if (grammarLevelFilter !== 'All' && t.level !== grammarLevelFilter) return false;
        if (!q) return true;
        return (
          t.title.toLowerCase().includes(q) ||
          t.objectiveSummary.toLowerCase().includes(q) ||
          mod.title.toLowerCase().includes(q)
        );
      });
      return {
        module: mod,
        topics: matchingTopics,
      };
    }).filter(group => group.topics.length > 0);
  }, [grammarSearch, grammarLevelFilter]);

  // If inspecting an individual Grammar Topic / Skill Topic / 30-Day Plan
  if (selectedDetail) {
    const detailCourseId =
      selectedDetail.kind === 'grammar'
        ? ACADEMY_COURSE_IDS.grammar
        : selectedDetail.kind === 'skill'
        ? selectedDetail.courseId
        : ACADEMY_COURSE_IDS.program30Day;

    const detailLessonId =
      selectedDetail.kind === 'grammar'
        ? selectedDetail.topic.id
        : selectedDetail.kind === 'skill'
        ? selectedDetail.topic.id
        : selectedDetail.day.id;

    const detailSkillArea =
      selectedDetail.kind === 'grammar'
        ? 'grammar'
        : selectedDetail.kind === 'skill'
        ? selectedDetail.topic.skillArea
        : 'program_30_day';

    const detailLevel =
      selectedDetail.kind === 'grammar'
        ? selectedDetail.topic.level
        : selectedDetail.kind === 'skill'
        ? selectedDetail.topic.level
        : selectedDetail.day.levelFocus;

    const detailTitle =
      selectedDetail.kind === 'grammar'
        ? selectedDetail.topic.title
        : selectedDetail.kind === 'skill'
        ? selectedDetail.topic.title
        : selectedDetail.day.title;

    const detailModuleId =
      selectedDetail.kind === 'grammar'
        ? selectedDetail.module.id
        : selectedDetail.kind === 'thirty_day'
        ? selectedDetail.day.phaseId
        : undefined;

    if (selectedDetail.kind === 'thirty_day') {
      const sortedDays = [...THIRTY_DAY_PROGRAM_PLAN].sort((a, b) => a.dayNumber - b.dayNumber);
      const dayIdx = sortedDays.findIndex(d => d.id === selectedDetail.day.id);
      const prevDay = dayIdx > 0 ? sortedDays[dayIdx - 1] : null;
      const nextDay = dayIdx >= 0 && dayIdx < sortedDays.length - 1 ? sortedDays[dayIdx + 1] : null;

      return (
        <div className="max-w-6xl mx-auto w-full">
          <ThirtyDayLessonView
            key={detailLessonId}
            day={selectedDetail.day}
            linkedGrammarTopics={selectedDetail.linkedGrammarTopics}
            userId={userId}
            selectedLevel={selectedLevel}
            explanationLanguage={explanationLanguage}
            explanationLanguageCode={explanationLanguageCode}
            completionStatus={getStatusForItem(detailCourseId, detailLessonId)}
            testAttempts={testAttempts}
            courseProgressEntry={courseProgress[buildAcademyProgressDocId(detailCourseId, detailLessonId)]}
            onBack={() => setSelectedDetail(null)}
            onToggleCompleted={nextStatus =>
              handleToggleItemCompletion(
                detailCourseId,
                detailLessonId,
                detailSkillArea,
                detailLevel,
                nextStatus,
                detailTitle,
                detailModuleId
              )
            }
            onAskCoach={onOpenCoachWithTopic}
            onOpenWritingEvaluator={(promptTitle, activityType) => {
              setSelectedDetail(null);
              onOpenWritingEvaluator(promptTitle, activityType);
            }}
            onOpenGrammarTopic={topicId => {
              const match = findGrammarTopicById(topicId);
              if (match) {
                handleOpenGrammarTopic(match.module, match.topic);
              }
            }}
            onQuickSaveVocabWord={async (word, meaning, example) => {
              await onQuickSaveVocabWord(word, meaning, example);
            }}
            onQuizRecorded={(docId, patch) => onProgressRecordUpdated(docId, patch)}
            previousLesson={prevDay ? { id: prevDay.id, title: `Day ${prevDay.dayNumber}: ${prevDay.title}` } : null}
            nextLesson={nextDay ? { id: nextDay.id, title: `Day ${nextDay.dayNumber}: ${nextDay.title}` } : null}
            onSelectLesson={lessonId => handleOpenThirtyDayPlan(lessonId)}
          />
        </div>
      );
    }

    let previousLesson: { id: string; title: string } | null = null;
    let nextLesson: { id: string; title: string } | null = null;
    let handleSelectSiblingLesson: ((lessonId: string) => void) | undefined;

    if (selectedDetail.kind === 'grammar') {
      const flatTopics: Array<{ mod: GrammarModuleDefinition; topic: GrammarTopicDefinition }> = [];
      for (const mod of ENGLISH_GRAMMAR_MODULES) {
        for (const t of mod.topics) {
          flatTopics.push({ mod, topic: t });
        }
      }
      const idx = flatTopics.findIndex(item => item.topic.id === selectedDetail.topic.id);
      if (idx > 0) {
        const p = flatTopics[idx - 1];
        previousLesson = { id: p.topic.id, title: `M${String(p.mod.moduleNumber).padStart(2, '0')} · ${p.topic.title}` };
      }
      if (idx >= 0 && idx < flatTopics.length - 1) {
        const n = flatTopics[idx + 1];
        nextLesson = { id: n.topic.id, title: `M${String(n.mod.moduleNumber).padStart(2, '0')} · ${n.topic.title}` };
      }
      handleSelectSiblingLesson = (lessonId: string) => {
        const match = findGrammarTopicById(lessonId);
        if (match) handleOpenGrammarTopic(match.module, match.topic);
      };
    } else if (selectedDetail.kind === 'skill') {
      const skillMod = ACADEMY_SKILL_MODULES[selectedDetail.topic.skillArea];
      if (skillMod) {
        const idx = skillMod.topics.findIndex(t => t.id === selectedDetail.topic.id);
        if (idx > 0) {
          previousLesson = { id: skillMod.topics[idx - 1].id, title: skillMod.topics[idx - 1].title };
        }
        if (idx >= 0 && idx < skillMod.topics.length - 1) {
          nextLesson = { id: skillMod.topics[idx + 1].id, title: skillMod.topics[idx + 1].title };
        }
        handleSelectSiblingLesson = (lessonId: string) => {
          handleOpenSkillTopic(selectedDetail.topic.skillArea, lessonId);
        };
      }
    }

    return (
      <div className="max-w-6xl mx-auto w-full">
        <AcademyLessonBlueprintView
          key={detailLessonId}
          detail={selectedDetail}
          userId={userId}
          selectedLevel={selectedLevel}
          explanationLanguage={explanationLanguage}
          explanationLanguageCode={explanationLanguageCode}
          completionStatus={getStatusForItem(detailCourseId, detailLessonId)}
          testAttempts={testAttempts}
          courseProgressEntry={courseProgress[buildAcademyProgressDocId(detailCourseId, detailLessonId)]}
          previouslyMissedQuestionIds={adaptiveSnapshot?.previouslyMissedQuestionIds || []}
          weakTopicIds={adaptiveSnapshot?.weakTopics.map(w => w.topicId) || []}
          onBack={() => setSelectedDetail(null)}
          onToggleCompleted={nextStatus =>
            handleToggleItemCompletion(
              detailCourseId,
              detailLessonId,
              detailSkillArea,
              detailLevel,
              nextStatus,
              detailTitle,
              detailModuleId
            )
          }
          onAskCoach={onOpenCoachWithTopic}
          onOpenWritingEvaluator={promptTitle => {
            setSelectedDetail(null);
            onOpenWritingEvaluator(promptTitle);
          }}
          onOpenGrammarTopic={topicId => {
            const match = findGrammarTopicById(topicId);
            if (match) {
              handleOpenGrammarTopic(match.module, match.topic);
            }
          }}
          onQuickSaveVocabWord={async (word, meaning, example) => {
            await onQuickSaveVocabWord(word, meaning, example);
          }}
          onQuizRecorded={(docId, patch) => onProgressRecordUpdated(docId, patch)}
          previousLesson={previousLesson}
          nextLesson={nextLesson}
          onSelectLesson={handleSelectSiblingLesson}
        />
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto w-full space-y-5 pb-10">
      {/* Academy Header Card: Course Title, Level Switcher & Separate Language Preferences */}
      <div className="p-4 sm:p-6 rounded-3xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] shadow-xs space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#7958F5] dark:text-[#b8a5ff]">
              <GraduationCap className="w-4 h-4 shrink-0" />
              <span>English Learning Academy</span>
              <span aria-hidden="true">·</span>
              <span>Target Language: English</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight">
              Structured English Course Architecture
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
              {activeLevelMeta.shortDescription}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {onBackToLearn && (
              <Button
                variant="ghost"
                size="sm"
                className="min-h-[44px]"
                onClick={onBackToLearn}
              >
                ← Back to Learn
              </Button>
            )}
            <Button
              variant="outline"
              size="sm"
              className="min-h-[44px]"
              leftIcon={<Sparkles className="w-4 h-4 text-[#7958F5]" />}
              onClick={() =>
                onOpenCoachWithTopic(
                  `Let's practice ${selectedLevel} English (${activeLevelMeta.cefrDisplay}). Suggest a helpful topic for today.`,
                  selectedLevel
                )
              }
            >
              Ask AI Coach
            </Button>
            {activeDestination !== 'overview' && (
              <Button
                variant="ghost"
                size="sm"
                className="min-h-[44px]"
                onClick={() => onChangeDestination('overview')}
              >
                Academy Overview
              </Button>
            )}
          </div>
        </div>

        {/* Level Selector + Explanation Language Control (Strictly Separate from Target English) */}
        <div className="pt-3 border-t border-slate-200/80 dark:border-[#2B2363] grid grid-cols-1 lg:grid-cols-12 gap-3 items-start lg:items-end">
          <div className="lg:col-span-7 space-y-1.5">
            <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Course Level (Switch anytime — keeps all progress)
            </span>
            <div className="grid grid-cols-3 gap-2">
              {ACADEMY_COURSE_LEVELS.map(lvl => {
                const isSelected = selectedLevel === lvl.id;
                return (
                  <button
                    key={lvl.id}
                    type="button"
                    onClick={() => onChangeLevel(lvl.id)}
                    className={`min-h-[44px] px-2.5 sm:px-3 py-2 rounded-xl border text-left transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#7958F5] text-white border-[#7958F5]'
                        : 'bg-slate-50 dark:bg-[#130F35] border-slate-200 dark:border-[#2B2363] text-slate-800 dark:text-slate-200 hover:border-[#7958F5]/60'
                    }`}
                  >
                    <div className="text-xs sm:text-sm font-bold truncate">{lvl.title}</div>
                    <div
                      className={`text-[11px] ${
                        isSelected ? 'text-white/85' : 'text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      CEFR ref {lvl.cefrDisplay}
                    </div>
                  </button>
                );
              })}
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              {ACADEMY_CEFR_DISCLAIMER}
            </p>
          </div>

          <div className="lg:col-span-5 space-y-1.5">
            <label
              htmlFor="academy-explanation-lang"
              className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400"
            >
              Explanation & Translation Language
            </label>
            <div className="flex items-center gap-2">
              <Globe2 className="w-4 h-4 text-[#7958F5] shrink-0" />
              <select
                id="academy-explanation-lang"
                value={explanationLanguage}
                onChange={e => {
                  const nextLang = e.target.value;
                  onChangeExplanationLanguage(nextLang, getLanguageCode(nextLang));
                }}
                className="w-full min-h-[44px] px-3 py-2 text-xs sm:text-sm font-semibold rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] text-slate-900 dark:text-white focus:outline-none focus:border-[#7958F5]"
              >
                {supportedLanguageOptions.map(lang => (
                  <option key={lang.id} value={lang.name}>
                    {lang.flag} {lang.name} ({lang.nativeName})
                  </option>
                ))}
              </select>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Learning language stays <strong>English</strong>; toggle inline explanations in {explanationLanguage}.
            </p>
          </div>
        </div>
      </div>

      {/* Continue Where You Left Off (Only shown when real progress exists) */}
      {progressSummary.lastAccessedItem && activeDestination === 'overview' && (
        <div className="p-4 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="min-w-0">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#7958F5] dark:text-[#b8a5ff]">
              Continue Where You Left Off
            </span>
            <p className="text-sm font-bold text-slate-900 dark:text-white truncate">
              {progressSummary.lastAccessedItem.title}
            </p>
          </div>
          <Button
            variant="primary"
            size="sm"
            className="min-h-[44px] shrink-0"
            rightIcon={<ArrowRight className="w-4 h-4" />}
            onClick={() => {
              const item = progressSummary.lastAccessedItem!;
              if (item.destination === 'grammar') {
                const match = findGrammarTopicById(item.lessonId);
                if (match) handleOpenGrammarTopic(match.module, match.topic);
              } else if (item.destination === 'program_30_day') {
                handleOpenThirtyDayPlan(item.lessonId);
              } else if (
                item.destination === 'speaking' ||
                item.destination === 'writing' ||
                item.destination === 'listening' ||
                item.destination === 'reading'
              ) {
                handleOpenSkillTopic(item.destination, item.lessonId);
              }
            }}
          >
            Resume Topic
          </Button>
        </div>
      )}

      {/* Horizontal Sub-Navigation Strip for the 8 Main Academy Destinations */}
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
        <button
          type="button"
          onClick={() => onChangeDestination('overview')}
          className={`min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap border cursor-pointer transition-colors shrink-0 ${
            activeDestination === 'overview'
              ? 'bg-[#7958F5] text-white border-[#7958F5]'
              : 'bg-white dark:bg-[#18143F] border-slate-200 dark:border-[#2B2363] text-slate-700 dark:text-slate-200 hover:border-[#7958F5]/60'
          }`}
        >
          Academy Home
        </button>
        {ACADEMY_DESTINATIONS.filter(d => d.id !== 'progress').map(dest => {
          const Icon = DESTINATION_ICON_MAP[dest.id];
          const isActive = activeDestination === dest.id;
          return (
            <button
              key={dest.id}
              type="button"
              onClick={() => onChangeDestination(dest.id)}
              className={`min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap border cursor-pointer transition-colors shrink-0 ${
                isActive
                  ? 'bg-[#7958F5] text-white border-[#7958F5]'
                  : 'bg-white dark:bg-[#18143F] border-slate-200 dark:border-[#2B2363] text-slate-700 dark:text-slate-200 hover:border-[#7958F5]/60'
              }`}
            >
              <Icon className="w-3.5 h-3.5 shrink-0" />
              <span>{dest.title}</span>
            </button>
          );
        })}
      </div>

      {/* ================================================================ */}
      {/* OVERVIEW: GUIDED ACADEMY SUMMARY + NON-DUPLICATIVE SYLLABUS INDEX */}
      {/* ================================================================ */}
      {activeDestination === 'overview' && (
        <div className="space-y-5">
          {/* Guided Academy Next Step & Honest Overview */}
          <div className="p-5 rounded-2xl bg-white dark:bg-[#18143F] border border-[#E5E1FA] dark:border-[#2B2363] flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1.5 min-w-0">
              <div className="text-xs font-bold text-[#7655F6] dark:text-[#b8a5ff]">
                Your General English Path · {activeLevelMeta.title} ({activeLevelMeta.cefrDisplay})
              </div>
              <h2 className="text-base sm:text-lg font-bold text-[#25213D] dark:text-white">
                {progressSummary.lastAccessedItem
                  ? `Next up: ${progressSummary.lastAccessedItem.title}`
                  : 'Recommended starting module: Sentence Structure & Foundations'}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 tabular-nums">
                Grammar: {progressSummary.grammarCompleted}/{progressSummary.grammarTotal} · Word Bank:{' '}
                {vocabulary.length} saved · 30-Day: {progressSummary.thirtyDayCompleted}/30
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <Button
                variant="primary"
                size="sm"
                className="min-h-[44px] bg-[#7655F6] hover:bg-[#6443E5] px-4"
                rightIcon={<ArrowRight className="w-4 h-4" />}
                onClick={() => {
                  const firstMod = ENGLISH_GRAMMAR_MODULES[0];
                  if (progressSummary.lastAccessedItem) {
                    const item = progressSummary.lastAccessedItem;
                    if (item.destination === 'grammar') {
                      const match = findGrammarTopicById(item.lessonId);
                      if (match) {
                        handleOpenGrammarTopic(match.module, match.topic);
                        return;
                      }
                    } else if (item.destination === 'program_30_day') {
                      handleOpenThirtyDayPlan(item.lessonId);
                      return;
                    } else if (
                      item.destination === 'speaking' ||
                      item.destination === 'writing' ||
                      item.destination === 'listening' ||
                      item.destination === 'reading'
                    ) {
                      handleOpenSkillTopic(item.destination, item.lessonId);
                      return;
                    }
                  }
                  if (firstMod?.topics[0]) {
                    handleOpenGrammarTopic(firstMod, firstMod.topics[0]);
                  } else {
                    onChangeDestination('grammar');
                  }
                }}
              >
                {progressSummary.lastAccessedItem ? 'Continue Lesson' : 'Start Module 01'}
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="min-h-[44px]"
                onClick={() => onChangeDestination('vocabulary')}
              >
                Open Vocabulary Builder
              </Button>
            </div>
          </div>

          {adaptiveSnapshot && adaptiveSnapshot.recommendations.length > 0 && (
            <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Target className="w-4 h-4 text-[#7655F6]" />
                  <h2 className="text-sm font-bold text-[#25213D] dark:text-white">
                    Adaptive Revision Queue (Based on Recorded Practice)
                  </h2>
                </div>
                {onOpenDrillStudio && (
                  <Button
                    variant="outline"
                    size="sm"
                    className="min-h-[44px] sm:min-h-[38px] text-xs self-start sm:self-auto"
                    onClick={() => onOpenDrillStudio('all')}
                  >
                    Open Interactive Drill Studio
                  </Button>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                {adaptiveSnapshot.recommendations.slice(0, 4).map(rec => (
                  <div
                    key={rec.id}
                    className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200/80 dark:border-[#2B2363] flex flex-col justify-between gap-2"
                  >
                    <div className="space-y-1">
                      <h3 className="text-xs sm:text-sm font-bold text-[#25213D] dark:text-white">
                        {rec.title}
                      </h3>
                      <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
                        {rec.reason}
                      </p>
                    </div>
                    <div className="flex items-center justify-end">
                      {rec.primaryTopicId ? (
                        <button
                          type="button"
                          onClick={() => {
                            const match = findGrammarTopicById(rec.primaryTopicId!);
                            if (match) handleOpenGrammarTopic(match.module, match.topic);
                          }}
                          className="min-h-[44px] sm:min-h-[36px] text-xs font-bold text-[#7655F6] dark:text-[#b8a5ff] hover:underline cursor-pointer"
                        >
                          Revise Topic →
                        </button>
                      ) : rec.kind === 'vocabulary_review' ? (
                        <button
                          type="button"
                          onClick={() => onChangeDestination('vocabulary')}
                          className="min-h-[44px] sm:min-h-[36px] text-xs font-bold text-[#7655F6] dark:text-[#b8a5ff] hover:underline cursor-pointer"
                        >
                          Review Words →
                        </button>
                      ) : onOpenDrillStudio ? (
                        <button
                          type="button"
                          onClick={() => onOpenDrillStudio('all')}
                          className="min-h-[44px] sm:min-h-[36px] text-xs font-bold text-[#7655F6] dark:text-[#b8a5ff] hover:underline cursor-pointer"
                        >
                          Practice Drills →
                        </button>
                      ) : null}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Structured Curriculum Directory (Compact Progress Index, Not Cloned Tab Cards) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Core Foundations & Vocabulary */}
            <div className="p-5 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] space-y-3">
              <h3 className="text-sm font-bold text-[#25213D] dark:text-white">
                Core Curriculum &amp; Daily Track
              </h3>
              <div className="divide-y divide-slate-100 dark:divide-[#2B2363]">
                {(
                  [
                    {
                      id: 'grammar' as const,
                      title: 'English Grammar',
                      detail: `20 Modules · ${progressSummary.grammarCompleted}/${progressSummary.grammarTotal} topics completed`,
                    },
                    {
                      id: 'vocabulary' as const,
                      title: 'Vocabulary Builder',
                      detail: `${vocabulary.length} saved · Word-to-Speaking & SM-2 review`,
                    },
                    {
                      id: 'program_30_day' as const,
                      title: '30-Day English Programme',
                      detail: `Open access · ${progressSummary.thirtyDayCompleted}/30 days completed`,
                    },
                  ]
                ).map(row => {
                  const Icon = DESTINATION_ICON_MAP[row.id];
                  return (
                    <button
                      key={row.id}
                      type="button"
                      onClick={() => onChangeDestination(row.id)}
                      className="w-full py-3 first:pt-1 last:pb-1 flex items-center justify-between gap-3 text-left group cursor-pointer"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-9 h-9 rounded-lg bg-[#F5F3FF] dark:bg-[#221B54] text-[#7655F6] dark:text-[#b8a5ff] flex items-center justify-center shrink-0">
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs sm:text-sm font-bold text-[#25213D] dark:text-white group-hover:text-[#7655F6]">
                            {row.title}
                          </div>
                          <div className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums truncate">
                            {row.detail}
                          </div>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-[#7655F6] shrink-0" />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Four Communication Skills */}
            <div className="p-5 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] space-y-3">
              <h3 className="text-sm font-bold text-[#25213D] dark:text-white">
                Communication Skills
              </h3>
              <div className="divide-y divide-slate-100 dark:divide-[#2B2363]">
                {(
                  [
                    {
                      id: 'speaking' as const,
                      title: 'Speaking Skills',
                      detail: `${progressSummary.speakingCompleted}/${progressSummary.speakingTotal} topics completed · Fluency & pronunciation`,
                    },
                    {
                      id: 'listening' as const,
                      title: 'Listening Skills',
                      detail: `${progressSummary.listeningCompleted}/${progressSummary.listeningTotal} topics completed · Audio comprehension`,
                    },
                    {
                      id: 'reading' as const,
                      title: 'Reading Skills',
                      detail: `${progressSummary.readingCompleted}/${progressSummary.readingTotal} topics completed · Structured passages`,
                    },
                    {
                      id: 'writing' as const,
                      title: 'Writing Skills',
                      detail: `${progressSummary.writingCompleted}/${progressSummary.writingTotal} topics completed · Composition & AI review`,
                    },
                  ]
                ).map(row => {
                  const Icon = DESTINATION_ICON_MAP[row.id];
                  return (
                    <button
                      key={row.id}
                      type="button"
                      onClick={() => onChangeDestination(row.id)}
                      className="w-full py-2.5 first:pt-1 last:pb-1 flex items-center justify-between gap-3 text-left group cursor-pointer"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-9 h-9 rounded-lg bg-[#F5F3FF] dark:bg-[#221B54] text-[#7655F6] dark:text-[#b8a5ff] flex items-center justify-center shrink-0">
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs sm:text-sm font-bold text-[#25213D] dark:text-white group-hover:text-[#7655F6]">
                            {row.title}
                          </div>
                          <div className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums truncate">
                            {row.detail}
                          </div>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-[#7655F6] shrink-0" />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Separate Exam Prep Notice (Strictly Kept Separate from General English) */}
          {onOpenExamPrep && (
            <div className="px-4 py-3 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200/80 dark:border-[#2B2363] flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="text-slate-600 dark:text-slate-300">
                Preparing for <strong>IELTS Academic</strong>, <strong>IELTS General Training</strong>, or <strong>PTE Academic</strong>? Exam prep lives in its own dedicated track.
              </span>
              <button
                type="button"
                onClick={() => onOpenExamPrep()}
                className="min-h-[44px] sm:min-h-[36px] font-semibold text-[#7655F6] dark:text-[#b8a5ff] hover:underline inline-flex items-center gap-1 cursor-pointer"
              >
                <span>Open Exam Prep</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      )}

      {/* ================================================================ */}
      {/* DESTINATION 1: ENGLISH GRAMMAR (MODULES 01–20)                   */}
      {/* ================================================================ */}
      {activeDestination === 'grammar' && (
        <div className="space-y-4">
          <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h2 className="text-lg font-black text-slate-900 dark:text-white">
                  English Grammar Curriculum (Modules 01–20)
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {progressSummary.grammarCompleted} of {progressSummary.grammarTotal} topics completed · Filter by level or search any rule
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                {(['All', 'Beginner', 'Intermediate', 'Advanced'] as const).map(lvl => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setGrammarLevelFilter(lvl)}
                    className={`min-h-[44px] sm:min-h-[38px] px-3 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer ${
                      grammarLevelFilter === lvl
                        ? 'bg-[#7655F6] text-white border-[#7655F6]'
                        : 'bg-slate-50 dark:bg-[#130F35] border-slate-200 dark:border-[#2B2363] text-slate-700 dark:text-slate-200'
                    }`}
                  >
                    {lvl}
                  </button>
                ))}
              </div>
            </div>

            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={grammarSearch}
                onChange={e => setGrammarSearch(e.target.value)}
                placeholder="Search 232 grammar topics (e.g. Present Simple, Noun, Conditionals, Passive Voice)..."
                className="w-full min-h-[44px] pl-9 pr-3 py-2 text-xs sm:text-sm rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] text-slate-900 dark:text-white focus:outline-none focus:border-[#7958F5]"
              />
            </div>
          </div>

          <div className="space-y-3">
            {filteredGrammarModules.map(({ module: mod, topics }) => {
              const isExpanded = Boolean(expandedModuleIds[mod.id] || grammarSearch.trim().length > 0);
              const modStats = progressSummary.grammarModules.find(m => m.moduleId === mod.id);
              const completedInMod = modStats?.completedCount || 0;

              return (
                <div
                  key={mod.id}
                  className="rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedModuleIds(prev => ({
                        ...prev,
                        [mod.id]: !isExpanded,
                      }))
                    }
                    className="w-full min-h-[56px] p-4 sm:p-5 text-left flex items-center justify-between gap-3 cursor-pointer hover:bg-slate-50/70 dark:hover:bg-[#130F35]/60 transition-colors"
                  >
                    <div className="space-y-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                        <span className="text-[#7958F5] dark:text-[#b8a5ff]">
                          CEFR {mod.cefrSpan}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{mod.recommendedLevels.join(' / ')}</span>
                        <span aria-hidden="true">·</span>
                        <span>
                          {completedInMod}/{mod.topics.length} completed
                        </span>
                      </div>
                      <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                        {mod.title}
                      </h3>
                      <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2">
                        {mod.description}
                      </p>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 text-slate-400 shrink-0 transition-transform ${
                        isExpanded ? 'rotate-180 text-[#7958F5]' : ''
                      }`}
                    />
                  </button>

                  {isExpanded && (
                    <div className="px-4 sm:px-5 pb-4 pt-1 border-t border-slate-100 dark:border-[#2B2363] grid grid-cols-1 md:grid-cols-2 gap-2.5">
                      {topics.map(topic => {
                        const status = getStatusForItem(ACADEMY_COURSE_IDS.grammar, topic.id);
                        const progressEntry = courseProgress[buildAcademyProgressDocId(ACADEMY_COURSE_IDS.grammar, topic.id)];
                        const bestScore = typeof progressEntry?.bestScore === 'number'
                          ? progressEntry.bestScore
                          : typeof progressEntry?.score === 'number'
                          ? progressEntry.score
                          : null;
                        const latestScore = typeof progressEntry?.latestScore === 'number' ? progressEntry.latestScore : null;
                        return (
                          <button
                            key={topic.id}
                            type="button"
                            onClick={() => handleOpenGrammarTopic(mod, topic)}
                            className="min-h-[56px] p-3.5 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200/80 dark:border-[#2B2363] hover:border-[#7958F5] text-left flex items-start justify-between gap-2.5 cursor-pointer transition-colors"
                          >
                            <div className="min-w-0 space-y-0.5">
                              <div className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                                {status === 'completed' && (
                                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                                )}
                                <span className="truncate">
                                  {topic.order}. {topic.title}
                                </span>
                              </div>
                              <div className="text-[11px] text-slate-500 dark:text-slate-400">
                                {topic.level} · {topic.cefrReference.replace('-', '–')} · {topic.estimatedMinutes} min
                                {bestScore !== null && (
                                  <span className="text-[#7958F5] dark:text-[#b8a5ff] font-semibold tabular-nums">
                                    {' '}· Best {bestScore}%{latestScore !== null && latestScore !== bestScore ? ` / Latest ${latestScore}%` : ''}
                                  </span>
                                )}
                              </div>
                            </div>
                            <ChevronRight className="w-4 h-4 text-slate-400 shrink-0 mt-1" />
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ================================================================ */}
      {/* DESTINATION 2: UNIFIED VOCABULARY BUILDER STUDIO                 */}
      {/* ================================================================ */}
      {activeDestination === 'vocabulary' && (
        <VocabularyBuilderView
          userId={userId}
          academyLevel={selectedLevel}
          targetLanguage="English"
          targetLanguageCode="en"
          explanationLanguage={explanationLanguage}
          explanationLanguageCode={explanationLanguageCode}
          nativeLanguageCode={nativeLanguageCode}
          vocabulary={vocabulary}
          coachMemory={coachMemory}
          adaptiveSnapshot={adaptiveSnapshot}
          onQuickSaveVocabWord={onQuickSaveVocabWord}
          onDeleteVocabWord={onDeleteVocabWord}
          onEditVocabWord={onEditVocabWord}
          onOpenAddWordModal={onOpenAddWordModal}
          onVocabularyStateUpdated={onVocabularyStateUpdated}
          onAskAITeacher={prompt => onOpenCoachWithTopic(prompt, selectedLevel)}
        />
      )}

      {/* ================================================================ */}
      {/* DESTINATIONS 3–6: SPEAKING, WRITING, LISTENING, READING          */}
      {/* ================================================================ */}
      {(activeDestination === 'speaking' ||
        activeDestination === 'writing' ||
        activeDestination === 'listening' ||
        activeDestination === 'reading') && (
        <div className="space-y-4">
          {(() => {
            const mod = ACADEMY_SKILL_MODULES[activeDestination];
            return (
              <>
                <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-1">
                    <h2 className="text-lg font-black text-slate-900 dark:text-white">
                      {mod.title} ({mod.topics.length} Topics)
                    </h2>
                    <p className="text-xs text-slate-600 dark:text-slate-300">
                      {mod.description}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    {activeDestination === 'writing' && (
                      <Button
                        variant="primary"
                        size="sm"
                        className="min-h-[44px]"
                        leftIcon={<Edit3 className="w-4 h-4" />}
                        onClick={() => onOpenWritingEvaluator()}
                      >
                        Open AI Writing Evaluator
                      </Button>
                    )}
                    {activeDestination === 'speaking' && (
                      <Button
                        variant="primary"
                        size="sm"
                        className="min-h-[44px]"
                        leftIcon={<Sparkles className="w-4 h-4" />}
                        onClick={() =>
                          onOpenCoachWithTopic(
                            `Let's do a ${selectedLevel} English speaking practice session with gentle pronunciation tips.`,
                            selectedLevel
                          )
                        }
                      >
                        Practice Speaking with Coach
                      </Button>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {mod.topics.map(topic => {
                    const status = getStatusForItem(mod.courseId, topic.id);
                    return (
                      <button
                        key={topic.id}
                        type="button"
                        onClick={() => handleOpenSkillTopic(mod.id, topic.id)}
                        className="p-4 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] hover:border-[#7958F5] text-left flex items-start justify-between gap-3 cursor-pointer transition-colors"
                      >
                        <div className="space-y-1 min-w-0">
                          <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                            Topic {String(topic.order).padStart(2, '0')} · {topic.level} ({topic.cefrReference.replace('-', '–')}) · {topic.estimatedMinutes} min
                          </div>
                          <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                            {status === 'completed' && (
                              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                            )}
                            <span>{topic.title}</span>
                          </h3>
                          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                            {topic.objectiveSummary}
                          </p>
                          <p className="text-[11px] text-[#7958F5] dark:text-[#b8a5ff]">
                            Focus: {topic.practicalFocus}
                          </p>
                        </div>
                        <ChevronRight className="w-4 h-4 text-slate-400 shrink-0 mt-1" />
                      </button>
                    );
                  })}
                </div>
              </>
            );
          })()}
        </div>
      )}

      {/* ================================================================ */}
      {/* DESTINATION 7: 30-DAY ENGLISH PROGRAMME (OPEN ACCESS, NO LOCKS)  */}
      {/* ================================================================ */}
      {activeDestination === 'program_30_day' && (
        <div className="space-y-4">
          <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-1">
              <h2 className="text-lg font-black text-slate-900 dark:text-white">
                30-Day English Programme
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                All 30 days are immediately accessible — jump to any day, mark completion individually, and revisit anytime ({progressSummary.thirtyDayCompleted}/30 completed).
              </p>
            </div>
            <div className="text-xs font-bold text-[#7958F5] dark:text-[#b8a5ff] tabular-nums shrink-0">
              {progressSummary.thirtyDayPercent}% complete
            </div>
          </div>

          <div className="space-y-4">
            {THIRTY_DAY_PHASES.map(phase => {
              const phaseDays = THIRTY_DAY_PROGRAM_PLAN.filter(d => d.phaseId === phase.id);
              const phaseCompletedCount = phaseDays.filter(
                d => getStatusForItem(ACADEMY_COURSE_IDS.program30Day, d.id) === 'completed'
              ).length;

              return (
                <div
                  key={phase.id}
                  className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] space-y-3"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#7958F5] dark:text-[#b8a5ff]">
                        {phase.label} · {phaseCompletedCount}/{phaseDays.length} completed
                      </span>
                      <h3 className="text-base font-bold text-slate-900 dark:text-white">
                        {phase.title}
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {phase.description}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                    {phaseDays.map(day => {
                      const progressEntry =
                        courseProgress[buildAcademyProgressDocId(ACADEMY_COURSE_IDS.program30Day, day.id)];
                      const status = getStatusForItem(ACADEMY_COURSE_IDS.program30Day, day.id);
                      const bestScore =
                        typeof progressEntry?.bestScore === 'number'
                          ? progressEntry.bestScore
                          : typeof progressEntry?.score === 'number'
                          ? progressEntry.score
                          : null;
                      return (
                        <div
                          key={day.id}
                          className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200/80 dark:border-[#2B2363] flex flex-col justify-between gap-2.5"
                        >
                          <button
                            type="button"
                            onClick={() => handleOpenThirtyDayPlan(day.id)}
                            className="text-left cursor-pointer space-y-1"
                          >
                            <div className="flex items-center justify-between gap-2 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                              <span>
                                {day.levelFocus} · {day.skillTags.join(', ')}
                              </span>
                              {status === 'completed' && (
                                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                              )}
                            </div>
                            <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white hover:text-[#7958F5]">
                              {day.title}
                            </h4>
                            <p className="text-[11px] text-slate-600 dark:text-slate-300 line-clamp-2">
                              {day.learningObjective}
                            </p>
                            {bestScore !== null && (
                              <p className="text-[11px] font-bold text-emerald-700 dark:text-emerald-300 tabular-nums">
                                Best Quiz: {bestScore}%
                              </p>
                            )}
                          </button>

                          <div className="flex items-center justify-between gap-2 pt-1.5 border-t border-slate-200/70 dark:border-[#2B2363]">
                            <button
                              type="button"
                              onClick={() => handleOpenThirtyDayPlan(day.id)}
                              className="min-h-[36px] text-xs font-semibold text-[#7958F5] dark:text-[#b8a5ff] hover:underline cursor-pointer"
                            >
                              Open Day {day.dayNumber}
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                handleToggleItemCompletion(
                                  ACADEMY_COURSE_IDS.program30Day,
                                  day.id,
                                  'program_30_day',
                                  day.levelFocus,
                                  status === 'completed' ? 'in_progress' : 'completed',
                                  day.title,
                                  day.phaseId
                                )
                              }
                              className="min-h-[36px] px-2.5 py-1 rounded-lg bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] text-[11px] font-semibold text-slate-700 dark:text-slate-200 hover:border-[#7958F5] cursor-pointer"
                            >
                              {status === 'completed' ? 'Revisit / Unmark' : 'Mark Complete'}
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ================================================================ */}
      {/* DESTINATION 8: MY LEARNING PROGRESS (CANONICAL UNIFIED METRICS)  */}
      {/* ================================================================ */}
      {activeDestination === 'progress' && (
        <div className="space-y-4">
          <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-1">
              <h2 className="text-lg font-black text-slate-900 dark:text-white">
                Academy Progress Overview
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Real completion counts saved privately to your account across all 9 skill &amp; programme tracks (level: {canonicalDashboard.overall.selectedLevel}).
              </p>
            </div>
            <Button
              variant="primary"
              size="sm"
              className="min-h-[44px] shrink-0"
              rightIcon={<ArrowRight className="w-4 h-4" />}
              onClick={onOpenProgressTab}
            >
              Open Full Activity Analytics
            </Button>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="p-4 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363]">
              <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">Grammar Modules</div>
              <div className="text-2xl font-black text-slate-900 dark:text-white tabular-nums mt-1">
                {canonicalDashboard.overall.grammarTopicsCompleted}
                <span className="text-xs font-normal text-slate-400">/{canonicalDashboard.overall.grammarTopicsTotal}</span>
              </div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                {canonicalDashboard.overall.grammarModulesCompleted}/{canonicalDashboard.overall.grammarModulesTotal} modules complete
              </div>
            </div>
            <div className="p-4 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363]">
              <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">30-Day Programme</div>
              <div className="text-2xl font-black text-slate-900 dark:text-white tabular-nums mt-1">
                {canonicalDashboard.overall.thirtyDayCompleted}
                <span className="text-xs font-normal text-slate-400">/{canonicalDashboard.overall.thirtyDayTotal}</span>
              </div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                {canonicalDashboard.overall.lessonsCompleted} total lessons complete
              </div>
            </div>
            <div className="p-4 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363]">
              <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">Quizzes & Streak</div>
              <div className="text-2xl font-black text-slate-900 dark:text-white tabular-nums mt-1">
                {canonicalDashboard.overall.averageQuizScore !== null
                  ? `${canonicalDashboard.overall.averageQuizScore}%`
                  : '—'}
                <span className="text-xs font-normal text-slate-400"> avg</span>
              </div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                {canonicalDashboard.overall.quizAttemptsCount} quizzes · {canonicalDashboard.overall.activeStreakDays}d streak
              </div>
            </div>
            <div className="p-4 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363]">
              <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">Saved Vocabulary</div>
              <div className="text-2xl font-black text-slate-900 dark:text-white tabular-nums mt-1">
                {canonicalDashboard.overall.vocabTotal}
                <span className="text-xs font-normal text-slate-400"> ({canonicalDashboard.overall.vocabMastered} mastered)</span>
              </div>
              <div className="text-[11px] text-amber-600 dark:text-amber-400 tabular-nums">
                {canonicalDashboard.overall.vocabDueCount} due for review
              </div>
            </div>
          </div>

          {/* 9 Skill / Programme Sections */}
          <div className="p-5 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] space-y-3">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              Skill & Programme Breakdown
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {canonicalDashboard.skillSections.map((sec: UnifiedDashboardSkillSection) => (
                <div
                  key={sec.id}
                  className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200/80 dark:border-[#2B2363] flex flex-col justify-between gap-2"
                >
                  <div className="space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-slate-900 dark:text-white">
                        {sec.title}
                      </span>
                      <span className="text-xs font-black text-[#7958F5] dark:text-[#b8a5ff] tabular-nums">
                        {sec.totalCount !== null ? `${sec.completedCount}/${sec.totalCount}` : sec.completedCount}
                      </span>
                    </div>
                    <p className="text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                      {sec.recentPerformanceLabel}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      const d = sec.recommendedDestination;
                      if (
                        d === 'grammar' ||
                        d === 'vocabulary' ||
                        d === 'speaking' ||
                        d === 'listening' ||
                        d === 'reading' ||
                        d === 'writing' ||
                        d === 'program_30_day'
                      ) {
                        onChangeDestination(d);
                      } else if (d === 'interactive_practice') {
                        onOpenDrillStudio?.('all');
                      } else if (d === 'ai_teacher') {
                        onOpenCoachWithTopic(
                          `Let's review my ${selectedLevel} English progress and practice weak areas.`,
                          selectedLevel
                        );
                      }
                    }}
                    className="self-start text-[11px] font-bold text-[#7958F5] dark:text-[#b8a5ff] hover:underline cursor-pointer"
                  >
                    {sec.recommendedActionLabel} →
                  </button>
                </div>
              ))}
            </div>
          </div>

          {adaptiveSnapshot && adaptiveSnapshot.recommendations.length > 0 && (
            <div className="p-5 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] space-y-3">
              <div className="flex items-center gap-2">
                <Target className="w-4 h-4 text-[#7958F5]" />
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  Recommended Revision Areas
                </h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                {adaptiveSnapshot.recommendations.map(rec => (
                  <div
                    key={rec.id}
                    className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200/80 dark:border-[#2B2363] flex flex-col justify-between gap-2"
                  >
                    <div className="space-y-1">
                      <div className="text-xs font-bold text-slate-900 dark:text-white">{rec.title}</div>
                      <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">{rec.reason}</p>
                    </div>
                    {rec.primaryTopicId && (
                      <button
                        type="button"
                        onClick={() => {
                          const match = findGrammarTopicById(rec.primaryTopicId!);
                          if (match) handleOpenGrammarTopic(match.module, match.topic);
                        }}
                        className="self-end text-xs font-bold text-[#7958F5] dark:text-[#b8a5ff] hover:underline cursor-pointer"
                      >
                        Open Grammar Lesson →
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Separate Exam Prep Summary Card */}
          <div className="p-5 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                Exam Prep Progress (Separate from General English)
              </h3>
              {onOpenExamPrep && (
                <Button variant="outline" size="sm" onClick={() => onOpenExamPrep()}>
                  Open Exam Prep
                </Button>
              )}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {canonicalDashboard.examPrep.tracks.map(tr => (
                <div
                  key={tr.trackId}
                  className="p-3 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200/80 dark:border-[#2B2363] text-xs space-y-1"
                >
                  <div className="font-bold text-slate-900 dark:text-white">
                    {tr.title}: {tr.tasksCompleted}/{tr.totalTasks} tasks
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    {tr.practiceAttempts > 0
                      ? `${tr.practiceAttempts} practice check(s)${
                          tr.bestPracticeScore !== null ? ` · Best ${tr.bestPracticeScore}%` : ''
                        }`
                      : 'Not enough learning data yet'}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] space-y-3">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              Grammar Module Completion (01–20)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {progressSummary.grammarModules.map(m => (
                <button
                  key={m.moduleId}
                  type="button"
                  onClick={() => {
                    setExpandedModuleIds(prev => ({ ...prev, [m.moduleId]: true }));
                    onChangeDestination('grammar');
                  }}
                  className="p-3 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200/80 dark:border-[#2B2363] hover:border-[#7958F5] text-left flex items-center justify-between gap-2 cursor-pointer"
                >
                  <span className="text-xs font-semibold text-slate-800 dark:text-slate-100 truncate">
                    M{String(m.moduleNumber).padStart(2, '0')}: {m.title}
                  </span>
                  <span className="text-xs font-bold text-[#7958F5] dark:text-[#b8a5ff] tabular-nums shrink-0">
                    {m.completedCount}/{m.totalCount}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
