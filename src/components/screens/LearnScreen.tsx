import React, { useState, useEffect, useRef } from 'react';
import { MobileShellOverride } from '../layout/MobileTopBar';
import {
  Sparkles,
  BookOpen,
  Globe2,
  Check,
  X,
  Plus,
  Search,
  BookmarkPlus,
  Send,
  Edit2,
  Trash2,
  AlertCircle,
  CheckCircle2,
  History,
  Brain,
  RefreshCw,
  SlidersHorizontal,
  Mic,
  MicOff,
  TrendingUp,
  Layers,
  Target,
  GraduationCap,
  Calendar,
  ArrowRight,
  PenTool,
  HelpCircle,
  Award,
  Loader2,
  Home,
  Trophy,
  Flame,
  Clock,
  Copy,
  ChevronDown,
} from 'lucide-react';
import { UserProfile } from '../../types';
import { Button } from '../common/Button';
import { Modal } from '../common/Modal';
import {
  UserVocabularyItem,
  QuizResultItem,
  LearningSessionItem,
  WritingEvaluationRecord,
  CoachConversationItem,
  CoachMemoryProfile,
  LearnerAnalyticsData,
  subscribeToUserVocabulary,
  saveUserVocabulary,
  updateUserVocabulary,
  deleteUserVocabulary,
  doesVocabItemMatchTargetLanguage,
  subscribeToQuizResults,
  recordLearningSession,
  subscribeToLearningSessions,
  subscribeToWritingEvaluations,
  sendAICoachMessageStream,
  createCoachConversation,
  subscribeToCoachConversations,
  deleteCoachConversation,
  saveCoachMessage,
  subscribeToCoachMessages,
  renameCoachConversation,
  clearCoachConversation,
  subscribeToCoachMemory,
  saveCoachMemory,
  addOrUpdateCompanionMemoryEntry,
  editCompanionMemoryEntry,
  removeCompanionMemoryEntry,
  clearCoachMemory,
  MemoryCategory,
  AICoachRequestError,
  getCourses,
  subscribeToCourseProgress,
  getLearnerAnalytics,
  subscribeToTestAttempts,
  TestAttemptRecord,
  TeachingModeId,
  CoachSessionContext,
  CoachPendingExercise,
  updateCoachConversationSessionContext,
  subscribeToLatestDailyPlan,
} from '../../lib/learningService';
import {
  COACH_PERSONALITY_OPTIONS,
  CoachPersonalityId,
  DefaultTeachingPreference,
  buildConversationRecapSummary,
  LearnLevelTier,
  normalizeCoachPersonality,
  normalizeCoachSessionContext,
  normalizeCompanionMemory,
  normalizeDefaultTeachingPreference,
  normalizeLearnLevel,
  recordMistakeEvidence,
  recordSuccessEvidence,
  toRobotVisualPersonality,
  upsertCompanionMemoryItem,
} from '../../lib/companionMemory';
import {
  TEACHING_MODE_DEFINITIONS,
  CoachRecommendedAction,
  CoachWritingReview,
  PersonalLearningPlan,
  PersonalPlanActivity,
  buildPersonalLearningContext,
} from '../../lib/personalTeacherEngine';
import { checkInteractiveAnswer } from '../../lib/interactivePracticeEngine';
import { auth } from '../../lib/firebase';
import { useAuth } from '../../context/AuthContext';
import { ConversationFeedbackModal } from '../learning/ConversationFeedbackModal';
import { CompanionMemoryModal, CompanionMemoryPanel } from '../learning/CompanionMemoryModal';
import { DailyPlanView } from '../learning/DailyPlanView';
import { SpeakingPracticeWidget } from '../learning/SpeakingPracticeWidget';
import { AnimatedNixRobot, RobotState, RobotPersonality } from '../learning/AnimatedNixRobot';
import { TutorScenario, TUTOR_SCENARIOS } from '../learning/TutorScenarioSelector';
import { LearnOnboarding, LearnOnboardingResult } from '../learning/LearnOnboarding';
import { LearnProgressView } from '../learning/LearnProgressView';
import { LearningHomeView } from '../learning/LearningHomeView';
import {
  NixCoachSidebar,
  NixCoachView,
  NIX_COACH_MODE_ITEMS,
} from '../learning/NixCoachSidebar';
import { NixCoachTopBar } from '../learning/NixCoachTopBar';
import { NixCoachStudyPanel } from '../learning/NixCoachStudyPanel';
import { NixCoachMyChatsView } from '../learning/NixCoachMyChatsView';
import { NixCoachDashboardView } from '../learning/NixCoachDashboardView';
import { NixCoachIntroPopover } from '../learning/NixCoachIntroPopover';
import { NixCoachSettingsView, NixCoachHelpView } from '../learning/NixCoachMetaViews';
import {
  findSkillTopicById,
  getAcademyLevelMeta,
  mapLearnLevelToAcademyLevel,
  THIRTY_DAY_PROGRAM_PLAN,
} from '../../lib/englishAcademyCurriculum';
import { computeAcademyProgressSummary } from '../../lib/englishAcademyService';
import {
  AcademyDestinationId,
  ExamTeacherContext,
  ExamTrackId,
  ThirtyDayWritingActivityType,
  UnifiedDashboardSkillSection,
  UnifiedQuizHistoryItem,
} from '../../types/englishAcademy';
import { getCoursesForTargetLanguage } from '../../lib/courseCatalogData';
import { detectTextDirection, getLanguageCode, getSupportedLanguageOptions, resolveSupportedLanguage } from '../../lib/languageUtils';
import { getVoiceRecognitionErrorFeedback } from '../../lib/voiceErrors';
import { resolveEffectiveTranslationLanguage } from '../../lib/translationService';
import { LANGUAGES, getLanguageByName } from '../../data/languages';
import { seedCoursesAndLessons } from '../../lib/seedVocabulary';
import { updateUserProfile } from '../../lib/userService';
import {
  buildUnifiedLearningDashboard,
  calculateGenuineProgressMetrics,
} from '../../lib/learningUtils';
import {
  computeAdaptiveLearningSnapshot,
} from '../../lib/adaptiveLearningEngine';
import { SentenceDrillCategory } from '../../lib/learnPracticeBank';
import { getLocaleForLanguage } from '../../lib/pronunciationService';
import { PronunciationButton } from '../common/PronunciationButton';
import { sendActivityHeartbeat } from '../../lib/rewardService';
import { fetchDiscoverLeaderboard, WeeklyLeaderboardItem } from '../../lib/discoverService';
import { Avatar } from '../common/Avatar';

const EnglishAcademyHub = React.lazy(() =>
  import('../learning/EnglishAcademyHub').then(m => ({ default: m.EnglishAcademyHub }))
);
const LearnPracticeHub = React.lazy(() =>
  import('../learning/LearnPracticeHub').then(m => ({ default: m.LearnPracticeHub }))
);
const ExamPrepHub = React.lazy(() =>
  import('../learning/ExamPrepHub').then(m => ({ default: m.ExamPrepHub }))
);
const VocabularyBuilderView = React.lazy(() =>
  import('../learning/VocabularyBuilderView').then(m => ({ default: m.VocabularyBuilderView }))
);

interface LearnScreenProps {
  currentUser?: UserProfile;
  isActiveView?: boolean;
  externalTabRequest?: { tab: 'home' | 'progress' | 'coach'; nonce: number } | null;
  onLearningMetricsChange?: (summary: {
    todayMinutes: number;
    totalMinutes: number;
    streakDays: number;
  }) => void;
  onMobileShellStateChange?: (state: MobileShellOverride | null) => void;
  onNixCoachActiveChange?: (active: boolean) => void;
  onRequestEnterCoach?: () => void;
  onRequestExitCoach?: () => void;
  unreadNotificationsCount?: number;
  shouldShakeBell?: boolean;
  onOpenNotifications?: () => void;
  onOpenProfile?: () => void;
}

type LearnPrimaryTab =
  | 'home'
  | 'academy'
  | 'exam_prep'
  | 'practice'
  | 'progress'
  | 'leaderboard'
  | 'coach'
  | 'vocabulary';

const LEARN_LEVEL_OPTIONS: Array<{ value: LearnLevelTier; label: string }> = [
  { value: 'Beginner (A1-A2)', label: 'Beginner (A1–A2)' },
  { value: 'Intermediate (B1-B2)', label: 'Intermediate (B1–B2)' },
  { value: 'Advanced (C1-C2)', label: 'Advanced (C1–C2)' },
];

function formatLevelLabel(level: string): string {
  if (level === 'Beginner (A1-A2)') return 'Beginner (A1–A2)';
  if (level === 'Intermediate (B1-B2)') return 'Intermediate (B1–B2)';
  if (level === 'Advanced (C1-C2)') return 'Advanced (C1–C2)';
  return level;
}

function getPreferredLangKey(uid?: string): string {
  return `nixtalk_preferred_target_lang_${uid && uid !== 'user_current' ? uid : 'guest'}`;
}

function getOnboardingStorageKey(uid?: string): string {
  return `nixtalk_learn_onboarding_${uid && uid !== 'user_current' ? uid : 'guest'}`;
}

export const LearnScreen: React.FC<LearnScreenProps> = ({
  currentUser,
  isActiveView = true,
  externalTabRequest = null,
  onLearningMetricsChange,
  onMobileShellStateChange,
  onNixCoachActiveChange,
  onRequestEnterCoach,
  onRequestExitCoach,
  unreadNotificationsCount = 0,
  shouldShakeBell,
  onOpenNotifications,
  onOpenProfile,
}) => {
  const { user, userProfile, updateProfileData } = useAuth();
  const userId = auth.currentUser?.uid || user?.uid || currentUser?.uid || '';

  // Native explanation language
  const [nativeLanguage, setNativeLanguage] = useState(() => {
    return userProfile?.nativeLanguages?.[0] || currentUser?.nativeLanguages?.[0] || 'English';
  });
  const [nativeLanguageCode, setNativeLanguageCode] = useState(() => {
    return (
      userProfile?.nativeLanguageCode ||
      currentUser?.nativeLanguageCode ||
      getLanguageCode(nativeLanguage)
    );
  });

  // Target learning language — defaults to English for fresh Learn users, preserves existing user choice
  const [coachLanguage, setCoachLanguage] = useState(() => {
    try {
      const savedUid = localStorage.getItem(getPreferredLangKey(userId));
      if (savedUid) return savedUid;
      if (!userId || userId === 'user_current') {
        const legacy = localStorage.getItem('nixtalk_preferred_target_lang');
        if (legacy) return legacy;
      }
    } catch {}
    const active = userProfile || currentUser;
    if (active?.targetLanguageCode) {
      const matched = LANGUAGES.find(
        l =>
          l.id.toLowerCase() === active.targetLanguageCode?.toLowerCase() ||
          l.name.toLowerCase() === active.targetLanguageCode?.toLowerCase()
      );
      if (matched) return matched.name;
    }
    const list = active?.learningLanguages;
    if (list && list.length > 0) {
      const first = list[0];
      return typeof first === 'string' ? first : (first as any).language || 'English';
    }
    return 'English';
  });

  const [targetLanguageCode, setTargetLanguageCode] = useState(() => {
    return (
      userProfile?.targetLanguageCode ||
      currentUser?.targetLanguageCode ||
      getLanguageCode(coachLanguage)
    );
  });

  // Learning level — normalized to Beginner (A1-A2), Intermediate (B1-B2), Advanced (C1-C2) (or JLPT for Japanese)
  const [coachLevel, setCoachLevel] = useState(() => {
    const active = userProfile || currentUser;
    if (active?.learnEnglishLevel && coachLanguage.toLowerCase() === 'english') {
      return normalizeLearnLevel(active.learnEnglishLevel, coachLanguage);
    }
    const levels = active?.proficiencyLevels;
    if (levels && levels[coachLanguage]) {
      return normalizeLearnLevel(levels[coachLanguage], coachLanguage);
    }
    return coachLanguage.toLowerCase() === 'japanese' ? 'JLPT N5' : 'Beginner (A1-A2)';
  });

  // Primary Learn destinations: Learning Home (default), Academy, Exam Prep, Practice, My Progress, AI Teacher
  const [activeTab, setActiveTab] = useState<LearnPrimaryTab>(
    () => externalTabRequest?.tab || 'home'
  );

  // Dedicated NixCoach workspace state
  const [nixCoachView, setNixCoachView] = useState<NixCoachView>('chat');
  const [nixSidebarCollapsed, setNixSidebarCollapsed] = useState(false);
  const [nixMobileSidebarOpen, setNixMobileSidebarOpen] = useState(false);
  const [nixStudyPanelOpen, setNixStudyPanelOpen] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1280 : true
  );
  const [copiedMsgId, setCopiedMsgId] = useState<string | null>(null);
  const coachTextareaRef = useRef<HTMLTextAreaElement | null>(null);

  // Close the right study panel automatically when crossing below xl (1280px)
  // so resizing desktop -> tablet never pops up a blocking modal overlay.
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(min-width: 1280px)');
    const handleViewportChange = (e: MediaQueryListEvent) => {
      if (!e.matches) {
        setNixStudyPanelOpen(false);
      }
    };
    mq.addEventListener('change', handleViewportChange);
    return () => mq.removeEventListener('change', handleViewportChange);
  }, []);

  const handleCopyCoachMessage = (msgId: string, content: string) => {
    try {
      navigator.clipboard?.writeText(content).catch(() => {});
      setCopiedMsgId(msgId);
      setTimeout(() => {
        setCopiedMsgId(prev => (prev === msgId ? null : prev));
      }, 1800);
    } catch {}
  };

  const lastExternalTabNonceRef = useRef<number | null>(null);
  useEffect(() => {
    if (!externalTabRequest) return;
    if (lastExternalTabNonceRef.current === externalTabRequest.nonce) return;
    lastExternalTabNonceRef.current = externalTabRequest.nonce;
    setActiveTab(externalTabRequest.tab);
    if (externalTabRequest.tab === 'coach') {
      setNixMobileSidebarOpen(false);
    }
  }, [externalTabRequest]);

  const onRequestEnterCoachRef = useRef(onRequestEnterCoach);
  const onRequestExitCoachRef = useRef(onRequestExitCoach);
  useEffect(() => {
    onRequestEnterCoachRef.current = onRequestEnterCoach;
    onRequestExitCoachRef.current = onRequestExitCoach;
  }, [onRequestEnterCoach, onRequestExitCoach]);

  const prevInternalTabRef = useRef<LearnPrimaryTab>(activeTab);
  useEffect(() => {
    const prev = prevInternalTabRef.current;
    prevInternalTabRef.current = activeTab;
    if (!isActiveView) return;
    if (onNixCoachActiveChange) {
      onNixCoachActiveChange(activeTab === 'coach');
    }
    if (activeTab === 'coach' && prev !== 'coach' && onRequestEnterCoachRef.current) {
      onRequestEnterCoachRef.current();
    }
  }, [activeTab, isActiveView, onNixCoachActiveChange]);

  useEffect(() => {
    if (!onMobileShellStateChange || !isActiveView) return;
    const deepViewMap: Partial<Record<LearnPrimaryTab, { title: string; hideBottomNav: boolean; hideUtilityActions: boolean }>> = {
      coach: { title: 'Nix AI Coach', hideBottomNav: true, hideUtilityActions: true },
      academy: { title: 'English Academy', hideBottomNav: false, hideUtilityActions: false },
      vocabulary: { title: 'Vocabulary Builder', hideBottomNav: false, hideUtilityActions: false },
    };
    const deep = deepViewMap[activeTab];
    if (deep) {
      onMobileShellStateChange({
        title: deep.title,
        showBack: true,
        hideBottomNav: deep.hideBottomNav,
        hideUtilityActions: deep.hideUtilityActions,
        onBack: () => {
          setShowHistoryDrawer(false);
          setShowCoachSettingsDrawer(false);
          setNixMobileSidebarOpen(false);
          if (activeTab === 'coach' && onRequestExitCoachRef.current) {
            onRequestExitCoachRef.current();
          } else {
            setActiveTab('home');
          }
        },
      });
    } else {
      onMobileShellStateChange(null);
    }
    return () => onMobileShellStateChange(null);
  }, [activeTab, isActiveView, onMobileShellStateChange]);
  const [academyDestination, setAcademyDestination] = useState<AcademyDestinationId | 'overview'>('overview');
  const [academyInitialTopicId, setAcademyInitialTopicId] = useState<string | null>(null);
  const [academySkillTopicId, setAcademySkillTopicId] = useState<string | null>(null);
  const [academyThirtyDayId, setAcademyThirtyDayId] = useState<string | null>(null);
  const [initialExamTrackId, setInitialExamTrackId] = useState<ExamTrackId>('ielts_academic');
  const [examCoachContext, setExamCoachContext] = useState<ExamTeacherContext | null>(null);
  const [progressRefreshNonce, setProgressRefreshNonce] = useState(0);
  const [progressLoadError, setProgressLoadError] = useState<string | null>(null);
  const [practiceInitialMode, setPracticeInitialMode] = useState<'hub' | 'writing' | 'drills' | 'vocab_quiz'>('hub');
  const [practiceInitialCategory, setPracticeInitialCategory] = useState<SentenceDrillCategory | 'all'>('all');
  const [initialWritingPrompt, setInitialWritingPrompt] = useState<string | undefined>(undefined);
  const [initialWritingActivityType, setInitialWritingActivityType] = useState<
    ThirtyDayWritingActivityType | undefined
  >(undefined);

  // Onboarding state (resolved cleanly after Firestore initial snapshots)
  const [hasLoadedMemory, setHasLoadedMemory] = useState(false);
  const [hasLoadedConversations, setHasLoadedConversations] = useState(false);
  const [localOnboardingDone, setLocalOnboardingDone] = useState(() => {
    try {
      return localStorage.getItem(getOnboardingStorageKey(userId)) === '1';
    } catch {
      return false;
    }
  });
  const [editingOnboarding, setEditingOnboarding] = useState(false);

  // UI Banners & Toasts
  const [languageBanner, setLanguageBanner] = useState<string | null>(null);
  const [memoryUnavailable, setMemoryUnavailable] = useState(false);
  const [learnToast, setLearnToast] = useState<{ type: 'info' | 'error'; text: string } | null>(null);
  const [confirmDeleteConvId, setConfirmDeleteConvId] = useState<string | null>(null);
  const [confirmDeleteVocabItem, setConfirmDeleteVocabItem] = useState<UserVocabularyItem | null>(null);

  const showLearnToast = (text: string, type: 'info' | 'error' = 'info') => {
    setLearnToast({ text, type });
    setTimeout(() => {
      setLearnToast(prev => (prev?.text === text ? null : prev));
    }, 4500);
  };

  // Race-free refs
  const coachLanguageRef = useRef(coachLanguage);
  coachLanguageRef.current = coachLanguage;
  const hasUserExplicitlySelectedLangRef = useRef(false);
  const coachAbortControllerRef = useRef<AbortController | null>(null);
  const coachRequestSeqRef = useRef(0);
  const coachSessionStartRef = useRef<number | null>(null);
  const recognitionRef = useRef<any>(null);

  // Sync native language once profile resolves
  useEffect(() => {
    const active = userProfile || currentUser;
    if (!active) return;
    if (active.nativeLanguages?.[0]) {
      setNativeLanguage(active.nativeLanguages[0]);
    }
    if (active.nativeLanguageCode) {
      setNativeLanguageCode(active.nativeLanguageCode);
    }
  }, [userProfile?.nativeLanguageCode, currentUser?.nativeLanguageCode]);

  // Hydrate target language & normalized level without overwriting user's explicit switch
  useEffect(() => {
    if (hasUserExplicitlySelectedLangRef.current) return;
    try {
      if (userId && userId !== 'user_current') {
        const uidSaved = localStorage.getItem(getPreferredLangKey(userId));
        if (uidSaved) {
          setCoachLanguage(uidSaved);
          setTargetLanguageCode(getLanguageCode(uidSaved));
          return;
        }
      }
    } catch {}

    const active = userProfile || currentUser;
    if (!active) return;
    if (active.targetLanguageCode) {
      const matched = LANGUAGES.find(
        l =>
          l.id.toLowerCase() === active.targetLanguageCode?.toLowerCase() ||
          l.name.toLowerCase() === active.targetLanguageCode?.toLowerCase()
      );
      if (matched) {
        setCoachLanguage(matched.name);
        setTargetLanguageCode(matched.id);
        return;
      }
    }
    const list = active.learningLanguages;
    if (list && list.length > 0) {
      const first = list[0];
      const profileLang = typeof first === 'string' ? first : (first as any)?.language;
      if (profileLang) {
        setCoachLanguage(profileLang);
        setTargetLanguageCode(getLanguageCode(profileLang));
      }
    }
  }, [userId, userProfile?.targetLanguageCode, userProfile?.learningLanguages?.[0]]);

  // Companion, Conversations & Modals State
  const [showLanguageSettings, setShowLanguageSettings] = useState(false);
  const [conversations, setConversations] = useState<CoachConversationItem[]>([]);
  const [activeConversationId, setActiveConversationId] = useState<string | null>(null);
  const activeConversationIdRef = useRef<string | null>(null);
  activeConversationIdRef.current = activeConversationId;
  const [activeScenario, setActiveScenario] = useState<TutorScenario | null>(null);
  const [learnerAnalytics, setLearnerAnalytics] = useState<LearnerAnalyticsData | null>(null);
  const [coachPersonality, setCoachPersonality] = useState<CoachPersonalityId>(() =>
    normalizeCoachPersonality(userProfile?.coachPersonality || currentUser?.coachPersonality || 'teacher')
  );
  const [defaultTeachingPreference, setDefaultTeachingPreference] = useState<DefaultTeachingPreference>(() =>
    normalizeDefaultTeachingPreference(
      userProfile?.defaultTeachingPreference || currentUser?.defaultTeachingPreference || 'smart_auto'
    )
  );
  const [robotPersonality, setRobotPersonality] = useState<RobotPersonality>(() =>
    toRobotVisualPersonality(userProfile?.coachPersonality || currentUser?.coachPersonality || 'teacher')
  );
  const [pendingPrefSuggestion, setPendingPrefSuggestion] = useState<{
    learningLanguage?: string;
    explanationLanguage?: string;
    reason: string;
  } | null>(null);
  const [robotState, setRobotState] = useState<RobotState>('idle');
  const [robotBubble, setRobotBubble] = useState<string | null>(null);
  const [showNixIntroPopover, setShowNixIntroPopover] = useState(false);
  const [speakingMessageId, setSpeakingMessageId] = useState<string | null>(null);
  const [coachMemory, setCoachMemory] = useState<CoachMemoryProfile | null>(null);
  const [showHistoryDrawer, setShowHistoryDrawer] = useState(false);
  const [historySearch, setHistorySearch] = useState('');
  const [showCoachSettingsDrawer, setShowCoachSettingsDrawer] = useState(false);
  const [showResetMemoryConfirm, setShowResetMemoryConfirm] = useState(false);
  const [showClearConversationConfirm, setShowClearConversationConfirm] = useState(false);
  const [showMemoryModal, setShowMemoryModal] = useState(false);
  const [renamingConvId, setRenamingConvId] = useState<string | null>(null);
  const [renameConvDraft, setRenameConvDraft] = useState('');

  const emotionTimerRef = useRef<any>(null);
  const typingTimerRef = useRef<any>(null);
  const [coachTopic, setCoachTopic] = useState('Everyday conversation');
  const [teachingMode, setTeachingMode] = useState<TeachingModeId>('auto');
  const [sessionContext, setSessionContext] = useState<CoachSessionContext>({ teachingMode: 'auto' });
  const [latestDailyPlan, setLatestDailyPlan] = useState<PersonalLearningPlan | null>(null);
  const [showDailyPlanModal, setShowDailyPlanModal] = useState(false);
  const [speakingPracticeTarget, setSpeakingPracticeTarget] = useState<{
    phrase: string;
    hint?: string;
  } | null>(null);
  const [exerciseAnswers, setExerciseAnswers] = useState<Record<string, string>>({});
  const [exerciseResults, setExerciseResults] = useState<
    Record<string, { checked: boolean; isCorrect: boolean; feedback: string }>
  >({});
  const [revealedHints, setRevealedHints] = useState<Record<string, boolean>>({});
  const [coachMessages, setCoachMessages] = useState<
    {
      id: string;
      role: 'user' | 'model';
      content: string;
      timestamp: string;
      teachingMode?: string;
      correction?: string;
      grammarTip?: string;
      suggestedNextPhrases?: string[];
      keyVocabulary?: {
        word: string;
        pronunciation?: string;
        partOfSpeech?: string;
        meaning: string;
        example: string;
        exampleTranslation?: string;
      }[];
      practiceExercise?: CoachPendingExercise | null;
      writingReview?: CoachWritingReview | null;
      recommendedActions?: CoachRecommendedAction[];
      adaptationReason?: string;
      sessionSummaryNote?: string;
    }[]
  >([]);
  const [coachInput, setCoachInput] = useState('');
  const [isListeningVoice, setIsListeningVoice] = useState(false);
  const [isCoachThinking, setIsCoachThinking] = useState(false);
  const [streamingReply, setStreamingReply] = useState('');
  const [aiStatusNotice, setAiStatusNotice] = useState<string | null>(null);
  const [stoppedNotice, setStoppedNotice] = useState<string | null>(null);
  const [sessionActive, setSessionActive] = useState(false);
  const [sessionSummary, setSessionSummary] = useState<string | null>(null);
  const [coachError, setCoachError] = useState<string | null>(null);
  const [lastFailedPrompt, setLastFailedPrompt] = useState<string | null>(null);
  const [savingVocabStatus, setSavingVocabStatus] = useState<Record<string, 'idle' | 'saving' | 'saved' | 'error'>>({});
  const [vocabErrors, setVocabErrors] = useState<Record<string, string>>({});
  const [recentGeneratedWords, setRecentGeneratedWords] = useState<string[]>([]);
  const isSubmittingRef = useRef(false);

  // Vocabulary State
  const [vocabulary, setVocabulary] = useState<UserVocabularyItem[]>([]);
  const [courses, setCourses] = useState<any[]>([]);
  const [isAddVocabModalOpen, setIsAddVocabModalOpen] = useState(false);
  const [editingVocabItem, setEditingVocabItem] = useState<UserVocabularyItem | null>(null);
  const [newWord, setNewWord] = useState('');
  const [newPartOfSpeech, setNewPartOfSpeech] = useState('');
  const [newMeaning, setNewMeaning] = useState('');
  const [newLang, setNewLang] = useState(() => coachLanguage || 'English');
  const [newExample, setNewExample] = useState('');
  const [newNote, setNewNote] = useState('');
  const [formSubmitting, setFormSubmitting] = useState(false);

  // Progress / Activity History State
  const [quizHistory, setQuizHistory] = useState<QuizResultItem[]>([]);
  const [testAttempts, setTestAttempts] = useState<TestAttemptRecord[]>([]);
  const [learningSessions, setLearningSessions] = useState<LearningSessionItem[]>([]);
  const [writingEvaluations, setWritingEvaluations] = useState<WritingEvaluationRecord[]>([]);
  const [courseProgress, setCourseProgress] = useState<Record<string, any>>({});

  // Deep Phrase Explanation Modal
  const [inspectText, setInspectText] = useState<string | null>(null);

  const coachEndRef = useRef<HTMLDivElement>(null);

  // Cleanup active streams, timers, and speech recognition on unmount
  useEffect(() => {
    return () => {
      if (coachAbortControllerRef.current) {
        coachAbortControllerRef.current.abort();
        coachAbortControllerRef.current = null;
      }
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {}
        recognitionRef.current = null;
      }
      if (emotionTimerRef.current) clearTimeout(emotionTimerRef.current);
      if (typingTimerRef.current) clearTimeout(typingTimerRef.current);
    };
  }, []);

  // Server-verified foreground learning session heartbeat (daily / weekly / monthly reward activity)
  useEffect(() => {
    if (!userId || userId === 'user_current') return;
    let sessionId: string | null = null;
    let timer: ReturnType<typeof setInterval> | null = null;
    let cancelled = false;
    let heartbeatUnavailable = false;

    const startForegroundSession = async () => {
      if (cancelled || heartbeatUnavailable || document.visibilityState !== 'visible' || sessionId) return;
      const newId = `learn_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
      sessionId = newId;
      const startRes = await sendActivityHeartbeat('start', newId, 'learning').catch(() => null);
      if (startRes?.unavailable) {
        heartbeatUnavailable = true;
        sessionId = null;
        return;
      }
      if (cancelled) return;
      timer = setInterval(() => {
        if (document.visibilityState === 'visible' && sessionId && !heartbeatUnavailable) {
          void sendActivityHeartbeat('heartbeat', sessionId, 'learning').then(res => {
            if (res?.unavailable) {
              heartbeatUnavailable = true;
              if (timer) {
                clearInterval(timer);
                timer = null;
              }
              sessionId = null;
            }
          });
        }
      }, 60_000);
    };

    const stopForegroundSession = () => {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
      if (sessionId) {
        const sid = sessionId;
        sessionId = null;
        if (!heartbeatUnavailable) {
          void sendActivityHeartbeat('stop', sid, 'learning');
        }
      }
    };

    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        void startForegroundSession();
      } else {
        stopForegroundSession();
      }
    };

    if (typeof document !== 'undefined' && document.visibilityState === 'visible') {
      void startForegroundSession();
    }
    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', handleVisibility);
    }

    return () => {
      cancelled = true;
      if (typeof document !== 'undefined') {
        document.removeEventListener('visibilitychange', handleVisibility);
      }
      stopForegroundSession();
    };
  }, [userId]);

  const triggerRobotEmotion = (state: RobotState, bubble: string | null = null, durationMs = 3500) => {
    if (emotionTimerRef.current) clearTimeout(emotionTimerRef.current);
    setRobotState(state);
    if (bubble) setRobotBubble(bubble);
    emotionTimerRef.current = setTimeout(() => {
      setRobotState('idle');
      setRobotBubble(null);
    }, durationMs);
  };

  // Account-level real-time Firestore subscriptions (strictly scoped to authenticated userId)
  useEffect(() => {
    setVocabulary([]);
    setQuizHistory([]);
    setTestAttempts([]);
    setLearningSessions([]);
    setWritingEvaluations([]);
    setConversations([]);
    setCoachMessages([]);
    setActiveConversationId(null);
    setCoachMemory(null);
    setCourseProgress({});
    setMemoryUnavailable(false);

    if (!userId || userId === 'user_current') {
      setHasLoadedMemory(true);
      setHasLoadedConversations(true);
      return;
    }

    try {
      setLocalOnboardingDone(localStorage.getItem(getOnboardingStorageKey(userId)) === '1');
    } catch {}

    setHasLoadedMemory(false);
    setHasLoadedConversations(false);

    const unsubQuizzes = subscribeToQuizResults(userId, setQuizHistory);
    const unsubTestAttempts = subscribeToTestAttempts(userId, setTestAttempts);
    const unsubSessions = subscribeToLearningSessions(userId, setLearningSessions);
    const unsubWriting = subscribeToWritingEvaluations(userId, setWritingEvaluations);
    const unsubProgress = subscribeToCourseProgress(
      userId,
      data => {
        setCourseProgress(data);
        setProgressLoadError(null);
      },
      err => {
        setProgressLoadError(err?.message || 'Could not sync Academy progress right now.');
      }
    );
    const unsubDailyPlan = subscribeToLatestDailyPlan(userId, setLatestDailyPlan);

    const unsubMemory = subscribeToCoachMemory(
      userId,
      mem => {
        setHasLoadedMemory(true);
        setMemoryUnavailable(false);
        if (mem) {
          setCoachMemory(mem);
          if (mem.personality) {
            const normP = normalizeCoachPersonality(mem.personality);
            setCoachPersonality(normP);
            setRobotPersonality(toRobotVisualPersonality(normP));
          }
          if (mem.defaultTeachingPreference) {
            setDefaultTeachingPreference(
              normalizeDefaultTeachingPreference(mem.defaultTeachingPreference)
            );
          }
          if (mem.currentLevel) {
            setCoachLevel(normalizeLearnLevel(mem.currentLevel, coachLanguageRef.current));
          }
        } else {
          setCoachMemory(null);
        }
      },
      () => {
        setHasLoadedMemory(true);
        setMemoryUnavailable(true);
      }
    );

    const unsubConversations = subscribeToCoachConversations(userId, convs => {
      setHasLoadedConversations(true);
      setConversations(convs);
      if (convs.length > 0 && !activeConversationIdRef.current) {
        const activeTarget = (coachLanguageRef.current || 'English').toLowerCase();
        const matching = convs.find(c => (c.targetLanguage || '').toLowerCase() === activeTarget);
        if (matching) {
          setActiveConversationId(matching.id);
          setCoachLevel(normalizeLearnLevel(matching.level, matching.targetLanguage));
          setCoachTopic(matching.topic || 'Everyday conversation');
          if (matching.personality) {
            const normP = normalizeCoachPersonality(matching.personality);
            setCoachPersonality(normP);
            setRobotPersonality(toRobotVisualPersonality(normP));
          }
          if (matching.sessionContext) {
            const normCtx = normalizeCoachSessionContext(matching.sessionContext);
            setSessionContext(normCtx);
            setTeachingMode(normCtx.teachingMode);
          }

          if (matching.scenarioId) {
            const found = TUTOR_SCENARIOS.find(s => s.id === matching.scenarioId);
            if (found) setActiveScenario(found);
          } else if (matching.topic?.startsWith('Scenario: ')) {
            const title = matching.topic.replace('Scenario: ', '').trim();
            const found = TUTOR_SCENARIOS.find(s => s.title.toLowerCase() === title.toLowerCase());
            if (found) setActiveScenario(found);
          }
        }
      }
    });

    getCourses().then(data => {
      if (data.length === 0) {
        seedCoursesAndLessons().then(() => getCourses().then(setCourses));
      } else {
        setCourses(data);
      }
    });

    return () => {
      unsubQuizzes();
      unsubTestAttempts();
      unsubSessions();
      unsubWriting();
      unsubProgress();
      unsubDailyPlan();
      unsubMemory();
      unsubConversations();
    };
  }, [userId, progressRefreshNonce]);

  // Language-scoped subscriptions (vocabulary + curriculum + learner analytics)
  useEffect(() => {
    if (!userId || userId === 'user_current') return;

    let primaryItems: UserVocabularyItem[] = [];
    let englishItems: UserVocabularyItem[] = [];

    const emitMerged = () => {
      const merged = new Map<string, UserVocabularyItem>();
      for (const item of [...primaryItems, ...englishItems]) {
        merged.set(item.id, item);
      }
      const combined = Array.from(merged.values());
      combined.sort((a, b) => {
        const tA = a.createdAt?.toMillis ? a.createdAt.toMillis() : (a.createdAt ? new Date(a.createdAt).getTime() : 0);
        const tB = b.createdAt?.toMillis ? b.createdAt.toMillis() : (b.createdAt ? new Date(b.createdAt).getTime() : 0);
        return tB - tA;
      });
      setVocabulary(combined);
    };

    const unsubPrimaryVocab = subscribeToUserVocabulary(
      userId,
      targetLanguageCode,
      nativeLanguageCode,
      items => {
        primaryItems = items;
        emitMerged();
      }
    );

    const needsEnglishSub = targetLanguageCode.toLowerCase() !== 'en';
    const unsubEnglishVocab = needsEnglishSub
      ? subscribeToUserVocabulary(userId, 'en', nativeLanguageCode, items => {
          englishItems = items;
          emitMerged();
        })
      : null;

    getLearnerAnalytics(userId, coachLanguage).then(setLearnerAnalytics);

    return () => {
      unsubPrimaryVocab();
      if (unsubEnglishVocab) unsubEnglishVocab();
    };
  }, [userId, coachLanguage, targetLanguageCode, nativeLanguageCode]);

  // Active conversation messages listener
  useEffect(() => {
    if (!userId || userId === 'user_current' || !activeConversationId) return;

    const unsubMessages = subscribeToCoachMessages(userId, activeConversationId, msgs => {
      const formatted = msgs.map(m => {
        let timeStr = 'Just now';
        if (m.timestamp?.toDate) {
          timeStr = m.timestamp.toDate().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        } else if (m.timestamp instanceof Date) {
          timeStr = m.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        }
        return {
          id: m.id,
          role: m.role,
          content: m.content,
          timestamp: timeStr,
          teachingMode: m.teachingMode,
          correction: m.correction,
          grammarTip: m.grammarTip,
          suggestedNextPhrases: m.suggestedNextPhrases,
          keyVocabulary: m.keyVocabulary,
          practiceExercise: m.practiceExercise || null,
          writingReview: m.writingReview || null,
          recommendedActions: m.recommendedActions || [],
          adaptationReason: m.adaptationReason,
          sessionSummaryNote: m.sessionSummaryNote,
        };
      });
      setCoachMessages(formatted);
      if (formatted.length > 0) {
        setSessionActive(true);
      }
    });

    return () => {
      unsubMessages();
    };
  }, [userId, activeConversationId]);

  // Auto-scroll messages (use instant scroll during token streaming to prevent animation lag)
  useEffect(() => {
    coachEndRef.current?.scrollIntoView({ behavior: streamingReply ? 'auto' : 'smooth' });
  }, [coachMessages, isCoachThinking, streamingReply]);

  // Onboarding completion handler
  const handleCompleteOnboarding = async (result: LearnOnboardingResult) => {
    hasUserExplicitlySelectedLangRef.current = true;
    const chosenLang = 'English';
    const chosenCode = 'en';

    setCoachLanguage(chosenLang);
    setTargetLanguageCode(chosenCode);
    setCoachLevel(result.level);
    setLocalOnboardingDone(true);
    setEditingOnboarding(false);
    setActiveTab('coach');

    try {
      localStorage.setItem(getOnboardingStorageKey(userId), '1');
      localStorage.setItem(getPreferredLangKey(userId), chosenLang);
    } catch {}

    const profilePatch = {
      learnOnboardingCompleted: true,
      learnEnglishLevel: result.level,
      learnGoals: result.goals,
      learningLanguages: [chosenLang],
      targetLanguageCode: chosenCode,
      proficiencyLevels: {
        ...(userProfile?.proficiencyLevels || currentUser?.proficiencyLevels),
        [chosenLang]: result.level as any,
      },
    };

    if (updateProfileData) {
      await updateProfileData(profilePatch).catch(() => {});
    }
    if (userId && userId !== 'user_current') {
      await updateUserProfile(userId, profilePatch).catch(() => {});

      let nextMem = normalizeCompanionMemory(coachMemory || {}, userId);
      nextMem.learnOnboardingCompleted = true;
      nextMem.learnGoals = result.goals;
      nextMem.currentLevel = result.level;
      nextMem.lastActiveLanguage = chosenLang;
      for (const g of result.goals) {
        nextMem = upsertCompanionMemoryItem(nextMem, 'goal', g, 'user');
      }
      await saveCoachMemory(userId, nextMem).catch(() => setMemoryUnavailable(true));
    }

    const goalText = result.goals.length > 0 ? ` Focus: ${result.goals.slice(0, 2).join(', ')}.` : '';
    setLanguageBanner(`Your English coach is ready at ${formatLevelLabel(result.level)}.${goalText}`);
    triggerRobotEmotion('speaking', `Ready for ${formatLevelLabel(result.level)} English!`, 4000);
  };

  // Persistent Target Language Switch
  const handleUpdateTargetLanguage = async (newLang: string) => {
    hasUserExplicitlySelectedLangRef.current = true;
    if (coachAbortControllerRef.current) {
      coachAbortControllerRef.current.abort();
      coachAbortControllerRef.current = null;
    }
    coachRequestSeqRef.current += 1;
    isSubmittingRef.current = false;
    setIsCoachThinking(false);
    setStreamingReply('');
    setCoachError(null);
    setLastFailedPrompt(null);

    const newCode = getLanguageCode(newLang);
    setCoachLanguage(newLang);
    setTargetLanguageCode(newCode);
    setNewLang(newLang);
    try {
      localStorage.setItem(getPreferredLangKey(userId), newLang);
    } catch {}

    const defaultLevel =
      newLang.toLowerCase() === 'japanese'
        ? 'JLPT N5'
        : normalizeLearnLevel(
            userProfile?.proficiencyLevels?.[newLang] || currentUser?.proficiencyLevels?.[newLang] || coachLevel,
            newLang
          );
    setCoachLevel(defaultLevel);

    const matchingConv = conversations.find(
      c => (c.targetLanguage || '').toLowerCase() === newLang.toLowerCase()
    );
    if (matchingConv) {
      setActiveConversationId(matchingConv.id);
      setCoachTopic(matchingConv.topic || 'Everyday conversation');
    } else {
      setActiveConversationId(null);
      setCoachMessages([]);
      setSessionActive(false);
    }

    setLanguageBanner(`Your learning language is ${newLang}.`);
    setTimeout(() => {
      setLanguageBanner(prev => (prev === `Your learning language is ${newLang}.` ? null : prev));
    }, 5000);
    triggerRobotEmotion('speaking', `Switched to ${newLang}. Ready when you are!`, 3500);

    const patch = {
      learningLanguages: [newLang],
      targetLanguageCode: newCode,
      proficiencyLevels: {
        ...(userProfile?.proficiencyLevels || currentUser?.proficiencyLevels),
        [newLang]: defaultLevel as any,
      },
    };
    if (updateProfileData) await updateProfileData(patch).catch(() => {});
    if (userId && userId !== 'user_current') {
      await updateUserProfile(userId, patch).catch(() => {});
    }
  };

  const handleLevelChange = async (newLevel: string) => {
    const normalized = normalizeLearnLevel(newLevel, coachLanguage);
    setCoachLevel(normalized);
    const patch: any = {
      proficiencyLevels: {
        ...(userProfile?.proficiencyLevels || currentUser?.proficiencyLevels),
        [coachLanguage]: normalized,
      },
    };
    if (
      coachLanguage.toLowerCase() === 'english' &&
      (normalized === 'Beginner (A1-A2)' ||
        normalized === 'Intermediate (B1-B2)' ||
        normalized === 'Advanced (C1-C2)')
    ) {
      patch.learnEnglishLevel = normalized;
    }
    if (updateProfileData) await updateProfileData(patch).catch(() => {});
    if (userId && userId !== 'user_current') {
      await updateUserProfile(userId, patch).catch(() => {});
      await saveCoachMemory(userId, { currentLevel: normalized }).catch(() => {});
    }
  };

  const handleStartNewConversation = async (customTopic?: string) => {
    if (coachAbortControllerRef.current) {
      coachAbortControllerRef.current.abort();
      coachAbortControllerRef.current = null;
    }
    coachRequestSeqRef.current += 1;
    isSubmittingRef.current = false;
    setIsCoachThinking(false);
    setStreamingReply('');
    setStoppedNotice(null);

    setActiveScenario(null);
    const newTopic = customTopic || 'Everyday conversation';
    setCoachTopic(newTopic);
    const freshCtx: CoachSessionContext = { teachingMode, currentTopic: newTopic };
    setSessionContext(freshCtx);
    setCoachMessages([]);
    setSessionActive(true);
    setSessionSummary(null);
    setCoachError(null);
    coachSessionStartRef.current = Date.now();
    triggerRobotEmotion('speaking', `Ready for ${coachLanguage} practice!`);

    if (!userId || userId === 'user_current') return;

    try {
      const convId = await createCoachConversation(userId, {
        targetLanguage: coachLanguage,
        level: coachLevel,
        topic: newTopic,
        personality: robotPersonality,
        sessionContext: freshCtx,
      });
      if (convId) setActiveConversationId(convId);
    } catch {
      setCoachError('Could not start new conversation. Please try again.');
    }
  };

  const handleStartScenario = async (scenario: TutorScenario) => {
    if (coachAbortControllerRef.current) {
      coachAbortControllerRef.current.abort();
    }
    const controller = new AbortController();
    coachAbortControllerRef.current = controller;
    const reqSeq = ++coachRequestSeqRef.current;

    setActiveScenario(scenario);
    const scenarioTopic = `Scenario: ${scenario.title}`;
    setCoachTopic(scenarioTopic);
    coachSessionStartRef.current = Date.now();
    setCoachMessages([]);
    setCoachError(null);
    setStoppedNotice(null);
    setLastFailedPrompt(null);
    setStreamingReply('');
    setSessionSummary(null);
    setSessionActive(true);
    setNixCoachView('chat');
    setActiveTab('coach');

    triggerRobotEmotion('speaking', `Starting "${scenario.title}" as ${scenario.role}.`, 4000);
    setIsCoachThinking(true);

    try {
      const activeUid = auth.currentUser?.uid || user?.uid || currentUser?.uid;
      const convPromise: Promise<string | null> =
        activeUid && activeUid !== 'user_current'
          ? createCoachConversation(activeUid, {
              targetLanguage: coachLanguage,
              level: coachLevel,
              topic: scenarioTopic,
              personality: robotPersonality,
              scenarioId: scenario.id,
              scenarioTitle: scenario.title,
              scenarioRole: scenario.role,
              scenarioDescription: scenario.description,
            }).catch(() => null)
          : Promise.resolve(null);

      const res = await sendAICoachMessageStream(
        {
          messages: [{ role: 'user', content: '[START_SCENARIO]' }],
          targetLanguage: coachLanguage,
          level: coachLevel,
          topic: scenarioTopic,
          nativeLanguage: effectiveExplanationLang.name,
          explanationLanguage: effectiveExplanationLang.name,
          coachPersonality,
          defaultTeachingPreference,
          learnGoals: coachMemory?.learnGoals || userProfile?.learnGoals || [],
          companionMemory: coachMemory,
          scenario: {
            id: scenario.id,
            title: scenario.title,
            description: scenario.description,
            role: scenario.role,
            objective: scenario.objective,
          },
          teachingMode: 'conversation',
          sessionContext,
          personalContext: personalLearningContext,
          knownMistakes: coachMemory?.frequentMistakes || [],
          savedVocabulary: vocabulary.slice(0, 8).map(v => ({
            word: v.wordOrPhrase,
            meaning: v.meaning,
            status: v.status,
          })),
          recentGeneratedWords: recentGeneratedWords.slice(0, 10),
          analytics: learnerAnalytics
            ? {
                weakGrammarTopics: learnerAnalytics.weakGrammarTopics,
                weakVocabulary: learnerAnalytics.weakVocabulary,
              }
            : undefined,
        },
        {
          signal: controller.signal,
          onDelta: (_delta, fullReply) => {
            if (reqSeq === coachRequestSeqRef.current) {
              setStreamingReply(fullReply);
              setRobotState('speaking');
            }
          },
        }
      );

      if (reqSeq !== coachRequestSeqRef.current) return;

      if (res?.data?.reply) {
        setCoachMessages([
          {
            id: `ai_start_${Date.now()}`,
            role: 'model',
            content: res.data.reply,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            teachingMode: res.data.teachingMode,
            correction: res.data.correction,
            grammarTip: res.data.grammarTip,
            suggestedNextPhrases: res.data.suggestedNextPhrases,
            keyVocabulary: res.data.keyVocabulary,
            practiceExercise: res.data.practiceExercise || null,
            writingReview: res.data.writingReview || null,
            recommendedActions: res.data.recommendedActions || [],
            adaptationReason: res.data.adaptationReason,
            sessionSummaryNote: res.data.sessionSummaryNote,
          },
        ]);
        setStreamingReply('');
        setCoachError(null);
        setIsCoachThinking(false);

        void convPromise
          .then(async convId => {
            if (convId && activeUid && activeUid !== 'user_current') {
              await saveCoachMessage(activeUid, convId, {
                role: 'model',
                content: res.data!.reply,
                teachingMode: res.data!.teachingMode,
                correction: res.data!.correction,
                grammarTip: res.data!.grammarTip,
                suggestedNextPhrases: res.data!.suggestedNextPhrases,
                keyVocabulary: res.data!.keyVocabulary,
                practiceExercise: res.data!.practiceExercise || null,
                writingReview: res.data!.writingReview || null,
                recommendedActions: res.data!.recommendedActions || [],
                adaptationReason: res.data!.adaptationReason,
                sessionSummaryNote: res.data!.sessionSummaryNote,
              }).catch(() => {});
              if (reqSeq === coachRequestSeqRef.current) {
                setActiveConversationId(convId);
              }
            }
          })
          .catch(() => {});
      } else {
        throw new Error('Your AI Coach is temporarily unavailable. Please try again.');
      }
    } catch (err: any) {
      if (err?.name === 'AbortError' || reqSeq !== coachRequestSeqRef.current) return;
      setStreamingReply('');
      const isOffline =
        (typeof navigator !== 'undefined' && navigator.onLine === false) ||
        err instanceof TypeError ||
        /failed to fetch|networkerror|load failed/i.test(String(err?.message || ''));
      setCoachError(
        isOffline
          ? "Connection lost. Your message hasn't been confirmed as sent."
          : 'Your AI Coach is temporarily unavailable. Please try again.'
      );
      setLastFailedPrompt('[START_SCENARIO]');
      triggerRobotEmotion('error', 'Tap Retry to try again.');
    } finally {
      if (reqSeq === coachRequestSeqRef.current) {
        setIsCoachThinking(false);
        setStreamingReply('');
      }
    }
  };

  const handleEndScenarioReview = async () => {
    if (!activeScenario) return;
    const userTurns = coachMessages.filter(m => m.role === 'user').length;
    const tipsCount = coachMessages.filter(m => Boolean(m.correction || m.grammarTip)).length;
    const summary = `Completed "${activeScenario.title}" in ${coachLanguage} (${userTurns} turns, ${tipsCount} feedback notes).`;
    const durationSeconds = coachSessionStartRef.current
      ? Math.max(10, Math.min(7200, Math.round((Date.now() - coachSessionStartRef.current) / 1000)))
      : 0;

    const activeUid = auth.currentUser?.uid || user?.uid || currentUser?.uid;
    if (activeUid && activeUid !== 'user_current' && userTurns > 0) {
      await recordLearningSession(activeUid, {
        language: coachLanguage,
        level: coachLevel,
        topic: `Scenario: ${activeScenario.title}`,
        activityType: 'roleplay',
        durationSeconds,
        messageCount: userTurns,
        summary,
      }).catch(() => {});
    }

    coachSessionStartRef.current = null;
    setSessionSummary(summary);
    setActiveScenario(null);
    setSessionActive(false);
    triggerRobotEmotion('success', 'Scenario saved!', 4000);
  };

  const handleSelectConversation = (conv: CoachConversationItem) => {
    if (coachAbortControllerRef.current) {
      coachAbortControllerRef.current.abort();
      coachAbortControllerRef.current = null;
    }
    coachRequestSeqRef.current += 1;
    isSubmittingRef.current = false;
    setIsCoachThinking(false);
    setStreamingReply('');
    setStoppedNotice(null);

    setActiveConversationId(conv.id);
    setCoachLanguage(conv.targetLanguage);
    setCoachLevel(normalizeLearnLevel(conv.level, conv.targetLanguage));
    setCoachTopic(conv.topic);
    if (conv.personality) {
      const normP = normalizeCoachPersonality(conv.personality);
      setCoachPersonality(normP);
      setRobotPersonality(toRobotVisualPersonality(normP));
    }
    if (conv.sessionContext) {
      const normCtx = normalizeCoachSessionContext(conv.sessionContext);
      setSessionContext(normCtx);
      setTeachingMode(normCtx.teachingMode);
    } else {
      setSessionContext({ teachingMode: 'auto', currentTopic: conv.topic });
      setTeachingMode('auto');
    }

    if (conv.scenarioId) {
      const found = TUTOR_SCENARIOS.find(s => s.id === conv.scenarioId);
      setActiveScenario(
        found ||
          (conv.scenarioTitle
            ? {
                id: conv.scenarioId,
                title: conv.scenarioTitle,
                description: conv.scenarioDescription || '',
                icon: <Sparkles className="w-5 h-5" />,
                role: conv.scenarioRole || 'Partner',
                level: conv.level,
              }
            : null)
      );
    } else {
      setActiveScenario(null);
    }

    setShowHistoryDrawer(false);
    triggerRobotEmotion('idle', `Opened "${conv.topic}"`);
  };

  const confirmDeleteConversation = async () => {
    const convId = confirmDeleteConvId;
    setConfirmDeleteConvId(null);
    if (!convId || !userId || userId === 'user_current') return;

    try {
      await deleteCoachConversation(userId, convId);
      if (activeConversationId === convId) {
        const remaining = conversations.filter(
          c => c.id !== convId && (c.targetLanguage || '').toLowerCase() === coachLanguage.toLowerCase()
        );
        if (remaining.length > 0) {
          setActiveConversationId(remaining[0].id);
        } else {
          setActiveConversationId(null);
          setCoachMessages([]);
          setSessionActive(false);
        }
      }
    } catch (err: any) {
      showLearnToast(`Failed to delete conversation: ${err?.message}`, 'error');
    }
  };

  const handleRenameConversation = async (convId: string) => {
    const clean = renameConvDraft.trim();
    setRenamingConvId(null);
    setRenameConvDraft('');
    if (!clean || !userId || userId === 'user_current') return;
    try {
      await renameCoachConversation(userId, convId, clean);
      if (activeConversationId === convId) setCoachTopic(clean);
    } catch (err: any) {
      showLearnToast(`Could not rename conversation: ${err?.message}`, 'error');
    }
  };

  const confirmClearCurrentConversation = async () => {
    setShowClearConversationConfirm(false);
    if (!activeConversationId || !userId || userId === 'user_current') {
      setCoachMessages([]);
      setStreamingReply('');
      setCoachError(null);
      return;
    }
    try {
      await clearCoachConversation(userId, activeConversationId);
      setCoachMessages([]);
      setStreamingReply('');
      setCoachError(null);
      triggerRobotEmotion('idle', 'Conversation cleared. Ready whenever you are!');
    } catch (err: any) {
      showLearnToast(`Failed to clear conversation: ${err?.message}`, 'error');
    }
  };

  const handleSelectCoachPersonality = async (next: CoachPersonalityId) => {
    const visual = toRobotVisualPersonality(next);
    setCoachPersonality(next);
    setRobotPersonality(visual);
    if (updateProfileData) {
      updateProfileData({ coachPersonality: next }).catch(() => {});
    }
    if (userId && userId !== 'user_current') {
      saveCoachMemory(userId, { personality: next }).catch(() => {});
      updateUserProfile(userId, { coachPersonality: next }).catch(() => {});
    }
    const vibes: Record<CoachPersonalityId, string> = {
      teacher: 'Structured, patient guidance ready when you are.',
      friendly: 'Relaxed, warm, and ready to practice together!',
      motivational: 'Focused on your goals — let us build momentum!',
      direct: 'Crisp, clear feedback with zero extra fluff.',
      playful: 'Learning should feel engaging and enjoyable!',
    };
    triggerRobotEmotion('speaking', vibes[next], 3000);
  };

  const handleSelectDefaultTeachingPreference = async (next: DefaultTeachingPreference) => {
    setDefaultTeachingPreference(next);
    if (updateProfileData) {
      updateProfileData({ defaultTeachingPreference: next }).catch(() => {});
    }
    if (userId && userId !== 'user_current') {
      saveCoachMemory(userId, { defaultTeachingPreference: next }).catch(() => {});
      updateUserProfile(userId, { defaultTeachingPreference: next }).catch(() => {});
    }
  };

  const handleChangeExplanationLanguage = async (rawLang: string) => {
    const resolved = resolveSupportedLanguage(rawLang);
    const nextName = resolved?.name || rawLang;
    const nextCode = resolved?.code || getLanguageCode(nextName);
    setNativeLanguage(nextName);
    setNativeLanguageCode(nextCode);
    const patch = {
      explanationLanguage: nextName,
      explanationLanguageCode: nextCode,
      preferredTranslationLanguage: nextName,
      preferredTranslationLanguageCode: nextCode,
    };
    if (updateProfileData) {
      await updateProfileData(patch).catch(() => {});
    }
    if (userId && userId !== 'user_current') {
      await updateUserProfile(userId, patch).catch(() => {});
      saveCoachMemory(userId, { preferredExplanationLanguage: nextName }).catch(() => {});
    }
  };

  const handleSelectPersonality = async (p: RobotPersonality) => {
    await handleSelectCoachPersonality(normalizeCoachPersonality(p));
  };

  // Memory CRUD handlers
  const handleAddMemoryItem = async (category: MemoryCategory, text: string) => {
    if (!userId || userId === 'user_current') {
      showLearnToast('Please sign in to save personal companion memory.', 'error');
      return;
    }
    try {
      const updated = await addOrUpdateCompanionMemoryEntry(userId, coachMemory, category, text, 'user');
      setCoachMemory(updated);
      triggerRobotEmotion('success', 'Saved to your private companion memory!', 2800);
    } catch (err: any) {
      showLearnToast(`Could not save memory: ${err?.message}`, 'error');
    }
  };

  const handleEditMemoryItem = async (category: MemoryCategory, idOrValue: string, newText: string) => {
    if (!userId || userId === 'user_current') return;
    try {
      const updated = await editCompanionMemoryEntry(userId, coachMemory, category, idOrValue, newText);
      setCoachMemory(updated);
    } catch (err: any) {
      showLearnToast(`Could not update memory: ${err?.message}`, 'error');
    }
  };

  const handleDeleteMemoryItem = async (category: MemoryCategory, idOrValue: string) => {
    if (!userId || userId === 'user_current') return;
    try {
      const updated = await removeCompanionMemoryEntry(userId, coachMemory, category, idOrValue);
      setCoachMemory(updated);
    } catch (err: any) {
      showLearnToast(`Could not remove memory item: ${err?.message}`, 'error');
    }
  };

  const handleUpdatePreferredStyle = async (preferredStyle: string) => {
    if (!userId || userId === 'user_current') return;
    try {
      await saveCoachMemory(userId, { preferredStyle });
      setCoachMemory(prev =>
        normalizeCompanionMemory({ ...(prev || {}), preferredStyle }, userId) as CoachMemoryProfile
      );
    } catch (err: any) {
      showLearnToast(`Could not update style: ${err?.message}`, 'error');
    }
  };

  const handleClearMemory = async () => {
    if (!userId || userId === 'user_current') return;
    try {
      await clearCoachMemory(userId);
      setCoachMemory(null);
      setShowResetMemoryConfirm(false);
      triggerRobotEmotion('success', 'Personal memory cleared.', 3500);
    } catch (err: any) {
      showLearnToast(`Could not clear memory: ${err?.message}`, 'error');
    }
  };

  // Voice Speech-to-Text Toggle (Web Speech API where supported)
  const handleToggleVoiceInput = () => {
    if (isListeningVoice && recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {}
      setIsListeningVoice(false);
      setRobotState('idle');
      return;
    }

    const SpeechRecognition =
      typeof window !== 'undefined' &&
      ((window as any).SpeechRecognition || (window as any).webkitSpeechRecognition);

    if (!SpeechRecognition) {
      showLearnToast('Voice input is not supported in this browser. Type your message instead.', 'info');
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.lang = getLocaleForLanguage(coachLanguage);
      recognition.interimResults = true;
      recognition.continuous = false;

      recognition.onstart = () => {
        setIsListeningVoice(true);
        setRobotState('listening');
        setRobotBubble('Listening...');
      };
      recognition.onresult = (event: any) => {
        let transcript = '';
        for (let i = 0; i < event.results.length; i++) {
          transcript += event.results[i][0]?.transcript || '';
        }
        if (transcript.trim()) {
          setCoachInput(transcript.trim());
        }
      };
      recognition.onerror = (event: any) => {
        recognitionRef.current = null;
        setIsListeningVoice(false);
        setRobotState(prev => (prev === 'listening' ? 'idle' : prev));
        setRobotBubble(prev => (prev === 'Listening...' ? null : prev));
        const feedback = getVoiceRecognitionErrorFeedback(event?.error);
        if (feedback.shouldNotify) {
          showLearnToast(feedback.message, feedback.severity);
        }
      };
      recognition.onend = () => {
        setIsListeningVoice(false);
        setRobotState(prev => (prev === 'listening' ? 'idle' : prev));
        setRobotBubble(prev => (prev === 'Listening...' ? null : prev));
        recognitionRef.current = null;
      };

      recognitionRef.current = recognition;
      recognition.start();
    } catch {
      recognitionRef.current = null;
      setIsListeningVoice(false);
      setRobotState(prev => (prev === 'listening' ? 'idle' : prev));
      setRobotBubble(prev => (prev === 'Listening...' ? null : prev));
      showLearnToast('Could not access microphone for voice input. Allow microphone permission or type your message instead.', 'error');
    }
  };

  // Cancel active AI Coach stream cleanly
  const handleCancelCoachRequest = () => {
    if (coachAbortControllerRef.current) {
      coachAbortControllerRef.current.abort();
      coachAbortControllerRef.current = null;
    }
    coachRequestSeqRef.current += 1;
    isSubmittingRef.current = false;
    setIsCoachThinking(false);
    setStreamingReply('');
    setAiStatusNotice(null);
    setStoppedNotice('Response stopped.');
    setRobotState('idle');
    setRobotBubble('Response stopped.');
  };

  const handleCoachInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setCoachInput(e.target.value);
    if (robotState !== 'listening' && robotState !== 'thinking') {
      setRobotState('listening');
    }
    if (typingTimerRef.current) clearTimeout(typingTimerRef.current);
    typingTimerRef.current = setTimeout(() => {
      setRobotState(prev => (prev === 'listening' ? 'idle' : prev));
    }, 2000);
  };

  const isVocabAlreadySaved = (word: string, lang: string) => {
    const cleanW = word.trim().toLowerCase();
    return vocabulary.some(
      v =>
        (v.wordOrPhrase || '').trim().toLowerCase() === cleanW &&
        doesVocabItemMatchTargetLanguage(v, lang)
    );
  };

  const getSavedVocabDoc = (word: string, lang: string) => {
    const cleanW = word.trim().toLowerCase();
    return vocabulary.find(
      v =>
        (v.wordOrPhrase || '').trim().toLowerCase() === cleanW &&
        doesVocabItemMatchTargetLanguage(v, lang)
    );
  };

  // Send message to AI Coach with offline check, retry without duplicates, and personal memory integration
  const handleSendCoachMessage = async (
    textToSend?: string,
    isRetry = false,
    overrideExamContext?: ExamTeacherContext | null
  ) => {
    const text = (textToSend ?? coachInput).trim();
    if (!text || isCoachThinking || isSubmittingRef.current) return;

    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {}
      setIsListeningVoice(false);
    }

    if (text.length > 2500) {
      setCoachError('Message exceeds maximum length of 2500 characters.');
      return;
    }

    // Immediate offline check with exact Part 13 confirmation text
    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      setLastFailedPrompt(text);
      setCoachError("Connection lost. Your message hasn't been confirmed as sent.");
      setRobotState('error');
      return;
    }

    isSubmittingRef.current = true;
    if (!coachSessionStartRef.current) {
      coachSessionStartRef.current = Date.now();
    }

    if (coachAbortControllerRef.current) {
      coachAbortControllerRef.current.abort();
    }
    const controller = new AbortController();
    coachAbortControllerRef.current = controller;
    const reqSeq = ++coachRequestSeqRef.current;

    if (!sessionActive) setSessionActive(true);
    setCoachError(null);
    setStoppedNotice(null);
    setLastFailedPrompt(null);
    setStreamingReply('');
    setAiStatusNotice(null);
    setIsCoachThinking(true);
    setRobotState('thinking');
    setRobotBubble(`Thinking in ${coachLanguage}...`);

    const lastExistingMsg = coachMessages[coachMessages.length - 1];
    const alreadyHasSameTrailingUser =
      isRetry && lastExistingMsg?.role === 'user' && lastExistingMsg?.content === text;

    const tempUserMsgId = `usr_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`;

    if (!alreadyHasSameTrailingUser) {
      const tempTimestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      setCoachMessages(prev => [
        ...prev,
        { id: tempUserMsgId, role: 'user', content: text, timestamp: tempTimestamp },
      ]);
      setCoachInput('');
    }

    try {
      const existingConvId = activeConversationId;
      const activeUid = auth.currentUser?.uid || user?.uid || currentUser?.uid;

      const convPromise: Promise<string | null> =
        existingConvId
          ? Promise.resolve(existingConvId)
          : activeUid && activeUid !== 'user_current'
          ? createCoachConversation(activeUid, {
              targetLanguage: coachLanguage,
              level: coachLevel,
              topic: coachTopic,
              personality: robotPersonality,
            }).catch(() => null)
          : Promise.resolve(null);

      const currentMessages = (
        alreadyHasSameTrailingUser
          ? coachMessages.map(m => ({ role: m.role, content: m.content }))
          : [...coachMessages.map(m => ({ role: m.role, content: m.content })), { role: 'user' as const, content: text }]
      ).slice(-18);

      const existingConvSummary =
        existingConvId && coachMemory?.conversationSummaries?.[existingConvId]
          ? coachMemory.conversationSummaries[existingConvId]
          : undefined;

      const res = await sendAICoachMessageStream(
        {
          messages: currentMessages,
          targetLanguage: coachLanguage,
          level: coachLevel,
          topic: coachTopic,
          nativeLanguage: effectiveExplanationLang.name,
          explanationLanguage: effectiveExplanationLang.name,
          coachPersonality,
          defaultTeachingPreference,
          knownMistakes: (coachMemory?.frequentMistakes || []).slice(0, 6),
          savedVocabulary: vocabulary.slice(0, 8).map(v => ({
            word: v.wordOrPhrase,
            meaning: v.meaning,
            status: v.status,
          })),
          recentGeneratedWords: recentGeneratedWords.slice(0, 10),
          learnGoals: coachMemory?.learnGoals || userProfile?.learnGoals || [],
          companionMemory: coachMemory,
          conversationId: existingConvId || undefined,
          conversationSummary: existingConvSummary,
          userDisplayName: userProfile?.displayName || currentUser?.displayName,
          teachingMode,
          sessionContext,
          personalContext: personalLearningContext,
          scenario: activeScenario
            ? {
                id: activeScenario.id,
                title: activeScenario.title,
                description: activeScenario.description,
                role: activeScenario.role,
              }
            : undefined,
          analytics: learnerAnalytics
            ? {
                weakGrammarTopics: learnerAnalytics.weakGrammarTopics,
                weakVocabulary: learnerAnalytics.weakVocabulary,
              }
            : undefined,
          examContext:
            overrideExamContext !== undefined ? overrideExamContext : examCoachContext || undefined,
        },
        {
          signal: controller.signal,
          onStatus: statusText => {
            if (reqSeq === coachRequestSeqRef.current) {
              setAiStatusNotice(statusText);
              setRobotBubble(statusText);
            }
          },
          onDelta: (_delta, fullReply) => {
            if (reqSeq === coachRequestSeqRef.current) {
              setAiStatusNotice(null);
              setStreamingReply(fullReply);
              setRobotState('speaking');
            }
          },
        }
      );

      if (reqSeq !== coachRequestSeqRef.current) return;

      if (res?.data?.reply) {
        if (res.data.keyVocabulary?.length) {
          const newWords = res.data.keyVocabulary.map(v => v.word.trim());
          setRecentGeneratedWords(prev => Array.from(new Set([...newWords, ...prev])).slice(0, 30));
        }

        // Update UI immediately without blocking behind Firestore writes
        setCoachMessages(prev => [
          ...prev,
          {
            id: `ai_${Date.now()}`,
            role: 'model',
            content: res.data!.reply,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            teachingMode: res.data!.teachingMode,
            correction: res.data!.correction,
            grammarTip: res.data!.grammarTip,
            suggestedNextPhrases: res.data!.suggestedNextPhrases,
            keyVocabulary: res.data!.keyVocabulary,
            practiceExercise: res.data!.practiceExercise || null,
            writingReview: res.data!.writingReview || null,
            recommendedActions: res.data!.recommendedActions || [],
            adaptationReason: res.data!.adaptationReason,
            sessionSummaryNote: res.data!.sessionSummaryNote,
          },
        ]);

        // Update session short-term continuity context
        const nextSessionCtx: CoachSessionContext = normalizeCoachSessionContext({
          ...sessionContext,
          teachingMode,
          currentTopic: res.data.recommendedActions?.[0]?.label || coachTopic,
          lastExplainedConcept: res.data.sessionSummaryNote || sessionContext.lastExplainedConcept,
          pendingExercise: res.data.practiceExercise || null,
        });
        setSessionContext(nextSessionCtx);
        setPendingPrefSuggestion(res.data.preferenceSuggestion || null);
        setStreamingReply('');
        setAiStatusNotice(null);
        setIsCoachThinking(false);
        isSubmittingRef.current = false;

        if (activeUid && activeUid !== 'user_current') {
          const replyData = res.data;
          void convPromise
            .then(async resolvedConvId => {
              const currentConvId = resolvedConvId || existingConvId;
              if (currentConvId) {
                if (!alreadyHasSameTrailingUser) {
                  await saveCoachMessage(activeUid, currentConvId, { role: 'user', content: text }).catch(() => {});
                }
                await saveCoachMessage(activeUid, currentConvId, {
                  role: 'model',
                  content: replyData.reply,
                  teachingMode: replyData.teachingMode,
                  correction: replyData.correction,
                  grammarTip: replyData.grammarTip,
                  suggestedNextPhrases: replyData.suggestedNextPhrases,
                  keyVocabulary: replyData.keyVocabulary,
                  practiceExercise: replyData.practiceExercise || null,
                  writingReview: replyData.writingReview || null,
                  recommendedActions: replyData.recommendedActions || [],
                  adaptationReason: replyData.adaptationReason,
                  sessionSummaryNote: replyData.sessionSummaryNote,
                }).catch(() => {});
                if (!existingConvId && reqSeq === coachRequestSeqRef.current) {
                  setActiveConversationId(currentConvId);
                }
                updateCoachConversationSessionContext(activeUid, currentConvId, nextSessionCtx).catch(() => {});
              }

              let nextMem = normalizeCompanionMemory(coachMemory || {}, activeUid);
              let memChanged = false;

              if (replyData.correction) {
                nextMem = recordMistakeEvidence(nextMem, coachTopic || 'Grammar usage');
                memChanged = true;
              }
              if (replyData.memoryNote?.text) {
                nextMem = upsertCompanionMemoryItem(
                  nextMem,
                  replyData.memoryNote.category,
                  replyData.memoryNote.text,
                  'companion'
                );
                memChanged = true;
              }
              if (coachTopic && coachTopic !== 'Everyday conversation') {
                nextMem = upsertCompanionMemoryItem(nextMem, 'topic', coachTopic, 'companion');
                memChanged = true;
              }
              if (currentConvId && currentMessages.length >= 10) {
                const olderSlice = currentMessages.slice(0, -8);
                const recap = buildConversationRecapSummary(olderSlice, existingConvSummary);
                if (recap) {
                  nextMem.conversationSummaries = {
                    ...(nextMem.conversationSummaries || {}),
                    [currentConvId]: recap,
                  };
                  memChanged = true;
                }
              }
              if (memChanged || nextMem.lastActiveLanguage !== coachLanguage) {
                nextMem.lastActiveLanguage = coachLanguage;
                nextMem.lastActiveTopic = coachTopic;
                nextMem.currentLevel = coachLevel;
                saveCoachMemory(activeUid, nextMem).catch(() => {});
              }
            })
            .catch(() => {});
        }

        if (res.data.correction) {
          triggerRobotEmotion('encouraging', 'Nice effort! Added a quick tip on that sentence.', 4500);
        } else if (
          res.data.detectedMood === 'frustrated' ||
          res.data.detectedMood === 'confused' ||
          res.data.detectedMood === 'anxious' ||
          res.data.detectedMood === 'sad'
        ) {
          triggerRobotEmotion('encouraging', 'No rush — we will take this one step at a time.', 3600);
        } else {
          triggerRobotEmotion('speaking', null, 3200);
        }
        setCoachError(null);
      } else {
        throw new Error('Your AI Coach is temporarily unavailable. Please try again.');
      }
    } catch (err: any) {
      if (err?.name === 'AbortError' || reqSeq !== coachRequestSeqRef.current) return;
      setStreamingReply('');
      setAiStatusNotice(null);

      // Remove unconfirmed optimistic bubble and restore user draft so user can edit or tap Retry
      if (!alreadyHasSameTrailingUser) {
        setCoachMessages(prev => prev.filter(m => m.id !== tempUserMsgId));
      }
      setCoachInput(prev => (prev.trim() ? prev : text));

      setLastFailedPrompt(text);
      const isNetworkFailure =
        (typeof navigator !== 'undefined' && navigator.onLine === false) ||
        err instanceof TypeError ||
        /failed to fetch|networkerror|load failed/i.test(String(err?.message || ''));

      const isTempUnavailable =
        err instanceof AICoachRequestError &&
        (err.statusCode === 503 || err.statusCode === 502 || err.statusCode === 504 || err.statusCode === 429);

      const exactErrorMsg = isNetworkFailure
        ? "Connection lost. Your message hasn't been confirmed as sent."
        : isTempUnavailable || err?.statusCode >= 500
        ? 'Your AI Coach is temporarily unavailable. Please try again.'
        : err?.message || 'Your AI Coach is temporarily unavailable. Please try again.';

      setCoachError(exactErrorMsg);
      setRobotState('error');
      setRobotBubble(isNetworkFailure ? 'Connection lost — tap Retry.' : 'Temporarily unavailable — tap Retry.');
    } finally {
      if (reqSeq === coachRequestSeqRef.current) {
        setIsCoachThinking(false);
        setStreamingReply('');
        setAiStatusNotice(null);
        isSubmittingRef.current = false;
      }
    }
  };

  // End & Save active conversation session with real elapsed duration
  const handleEndCoachSession = async () => {
    const userCount = coachMessages.filter(m => m.role === 'user').length;
    if (userCount > 0 && userId && userId !== 'user_current') {
      const durationSeconds = coachSessionStartRef.current
        ? Math.max(10, Math.min(7200, Math.round((Date.now() - coachSessionStartRef.current) / 1000)))
        : 0;
      const summary = `Practiced ${coachLanguage} (${formatLevelLabel(coachLevel)}) on "${coachTopic}". Exchanged ${userCount} messages.`;
      try {
        await recordLearningSession(userId, {
          language: coachLanguage,
          level: coachLevel,
          topic: coachTopic,
          activityType: activeScenario ? 'roleplay' : 'coach',
          durationSeconds,
          messageCount: userCount,
          summary,
        });
        setSessionSummary(summary);
      } catch (err) {
        console.warn('Failed to record session:', err);
      }
    }
    coachSessionStartRef.current = null;
    setSessionActive(false);
    triggerRobotEmotion('success', 'Practice session saved!', 3500);
  };

  // Quick Save Vocabulary from Coach / Master Library / Vocabulary Builder
  const handleQuickSaveVocab = async (vocab: {
    word?: string;
    wordOrPhrase?: string;
    pronunciation?: string;
    partOfSpeech?: string;
    meaning: string;
    example?: string;
    exampleSentence?: string;
    exampleTranslation?: string;
    targetLanguage?: string;
    initialStatus?: 'learning' | 'reviewed' | 'mastered';
  }): Promise<boolean> => {
    const wordText = (vocab.word || vocab.wordOrPhrase || '').trim();
    const exampleText = (vocab.example || vocab.exampleSentence || '').trim();
    if (!wordText) return false;

    const activeUid = auth.currentUser?.uid || user?.uid || currentUser?.uid;
    if (!activeUid || activeUid === 'user_current') {
      showLearnToast('Please sign in to save vocabulary to your personal notebook.', 'error');
      return false;
    }

    const saveLanguageName = vocab.targetLanguage || coachLanguage;
    const saveLangCode = getLanguageCode(saveLanguageName);
    const saveNativeCode = nativeLanguageCode || getLanguageCode(nativeLanguage);

    const existingDoc = getSavedVocabDoc(wordText, saveLanguageName);
    if (existingDoc) {
      if (vocab.initialStatus && existingDoc.status !== vocab.initialStatus) {
        try {
          await updateUserVocabulary(activeUid, existingDoc.id, {
            status: vocab.initialStatus,
          });
          setVocabulary(prev =>
            prev.map(item =>
              item.id === existingDoc.id ? { ...item, status: vocab.initialStatus! } : item
            )
          );
          triggerRobotEmotion(
            'success',
            `Marked "${wordText}" as ${vocab.initialStatus}!`,
            2500
          );
          return true;
        } catch (err: any) {
          showLearnToast(err?.message || `Could not update "${wordText}".`, 'error');
          return false;
        }
      } else {
        triggerRobotEmotion('speaking', `"${wordText}" is already in your Saved Vocabulary!`);
        return true;
      }
    }

    setSavingVocabStatus(prev => ({ ...prev, [wordText]: 'saving' }));
    setVocabErrors(prev => {
      const next = { ...prev };
      delete next[wordText];
      return next;
    });

    const targetStatus = vocab.initialStatus || 'learning';

    try {
      const savedId = await saveUserVocabulary(activeUid, {
        wordOrPhrase: wordText,
        pronunciation: vocab.pronunciation,
        partOfSpeech: vocab.partOfSpeech,
        meaning: vocab.meaning,
        targetLanguageCode: saveLangCode,
        nativeLanguageCode: saveNativeCode,
        level: coachLevel,
        context: saveLanguageName === 'English' ? 'General English Academy' : `AI Coach: ${coachTopic}`,
        exampleSentence: exampleText,
        exampleTranslation: vocab.exampleTranslation,
        source: saveLanguageName === 'English' ? 'academy_lesson' : 'ai_coach',
        initialStatus: targetStatus,
      });

      setSavingVocabStatus(prev => ({ ...prev, [wordText]: 'saved' }));
      triggerRobotEmotion(
        'success',
        targetStatus === 'mastered'
          ? `Marked "${wordText}" as learned!`
          : `Saved "${wordText}" to Vocabulary!`,
        3000
      );

      setVocabulary(prev => {
        if (
          prev.some(
            item =>
              item.id === savedId ||
              ((item.wordOrPhrase || '').toLowerCase() === wordText.toLowerCase() &&
                doesVocabItemMatchTargetLanguage(item, saveLangCode))
          )
        ) {
          return prev;
        }
        return [
          {
            id: savedId,
            userId: activeUid,
            wordOrPhrase: wordText,
            pronunciation: vocab.pronunciation,
            partOfSpeech: vocab.partOfSpeech,
            meaning: vocab.meaning.trim(),
            targetLanguageCode: saveLangCode,
            nativeLanguageCode: saveNativeCode,
            level: coachLevel,
            context: saveLanguageName === 'English' ? 'General English Academy' : `AI Coach: ${coachTopic}`,
            exampleSentence: exampleText,
            exampleTranslation: vocab.exampleTranslation,
            source: saveLanguageName === 'English' ? 'academy_lesson' : 'ai_coach',
            status: targetStatus,
            reviewCount: 0,
            intervalDays: 1,
            easeFactor: 2.5,
            createdAt: new Date(),
          },
          ...prev,
        ];
      });
      return true;
    } catch (err: any) {
      setSavingVocabStatus(prev => ({ ...prev, [wordText]: 'error' }));
      setVocabErrors(prev => ({ ...prev, [wordText]: err?.message || 'Save failed' }));
      triggerRobotEmotion('error', `Could not save "${wordText}".`);
      return false;
    }
  };

  const handleUnsaveVocab = async (word: string, lang: string) => {
    const activeUid = auth.currentUser?.uid || currentUser?.uid;
    if (!activeUid || activeUid === 'user_current') return;
    const docItem = getSavedVocabDoc(word, lang);
    if (!docItem) return;

    try {
      await deleteUserVocabulary(activeUid, docItem.id);
      setSavingVocabStatus(prev => {
        const next = { ...prev };
        delete next[word];
        return next;
      });
      setVocabulary(prev => prev.filter(v => v.id !== docItem.id));
    } catch (err: any) {
      showLearnToast(`Could not remove word: ${err?.message}`, 'error');
    }
  };

  const handleSaveVocabForm = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newWord.trim() || !newMeaning.trim()) {
      showLearnToast('Please enter both word and definition.', 'error');
      return;
    }

    const activeUid = auth.currentUser?.uid || user?.uid || currentUser?.uid;
    if (!activeUid || activeUid === 'user_current') {
      showLearnToast('Please sign in to save words to your personal Word Bank.', 'error');
      return;
    }

    const saveNativeCode = nativeLanguageCode || getLanguageCode(nativeLanguage);

    setFormSubmitting(true);
    try {
      if (editingVocabItem) {
        await updateUserVocabulary(activeUid, editingVocabItem.id, {
          wordOrPhrase: newWord.trim(),
          partOfSpeech: newPartOfSpeech.trim(),
          meaning: newMeaning.trim(),
          targetLanguageCode: getLanguageCode(newLang),
          nativeLanguageCode: editingVocabItem.nativeLanguageCode || saveNativeCode,
          exampleSentence: newExample.trim(),
          personalNote: newNote.trim(),
        });
      } else {
        await saveUserVocabulary(activeUid, {
          wordOrPhrase: newWord.trim(),
          partOfSpeech: newPartOfSpeech.trim(),
          meaning: newMeaning.trim(),
          targetLanguageCode: getLanguageCode(newLang),
          nativeLanguageCode: saveNativeCode,
          level: coachLevel,
          exampleSentence: newExample.trim(),
          personalNote: newNote.trim(),
          source: 'manual',
        });
      }

      setIsAddVocabModalOpen(false);
      setEditingVocabItem(null);
      setNewWord('');
      setNewPartOfSpeech('');
      setNewMeaning('');
      setNewExample('');
      setNewNote('');
    } catch (err: any) {
      showLearnToast(`Failed to save vocabulary: ${err?.message}`, 'error');
    } finally {
      setFormSubmitting(false);
    }
  };

  const handleOpenEditVocab = (item: UserVocabularyItem) => {
    setEditingVocabItem(item);
    setNewWord(item.wordOrPhrase);
    setNewPartOfSpeech(item.partOfSpeech || '');
    setNewMeaning(item.meaning);
    const matchedLang =
      resolveSupportedLanguage(item.targetLanguageCode)?.name ||
      LANGUAGES.find(l => l.id === item.targetLanguageCode)?.name ||
      coachLanguage;
    setNewLang(matchedLang);
    setNewExample(item.exampleSentence || '');
    setNewNote(item.personalNote || '');
    setIsAddVocabModalOpen(true);
  };

  const confirmDeleteVocab = async () => {
    const item = confirmDeleteVocabItem;
    setConfirmDeleteVocabItem(null);
    if (!item) return;
    const activeUid = auth.currentUser?.uid || user?.uid || currentUser?.uid;
    if (!activeUid || activeUid === 'user_current') {
      showLearnToast('Please sign in to remove words from your personal Word Bank.', 'error');
      return;
    }
    try {
      await deleteUserVocabulary(activeUid, item.id);
      setVocabulary(prev => prev.filter(v => v.id !== item.id));
    } catch (err: any) {
      showLearnToast(`Failed to delete: ${err?.message}`, 'error');
    }
  };

  // Filtered conversation history
  const filteredConversations = conversations.filter(c => {
    const q = historySearch.trim().toLowerCase();
    if (!q) return true;
    return (
      (c.topic || '').toLowerCase().includes(q) ||
      (c.targetLanguage || '').toLowerCase().includes(q) ||
      (c.level || '').toLowerCase().includes(q) ||
      (c.lastMessageSnippet || '').toLowerCase().includes(q)
    );
  });

  // Filtered structured courses for active language
  const filteredCourses = React.useMemo(() => {
    const targetCode = (targetLanguageCode || getLanguageCode(coachLanguage)).toLowerCase();
    const targetNorm = (coachLanguage || '').toLowerCase();
    const curatedForTarget = getCoursesForTargetLanguage(targetCode);
    const pool = courses.length > 0 ? courses : curatedForTarget;
    const matched = pool.filter((c: any) => {
      const cLangCode = (c.targetLanguageCode || c.languageCode || getLanguageCode(c.language || '')).toLowerCase();
      const cLangName = (c.language || '').toLowerCase();
      return cLangCode === targetCode || cLangName === targetNorm;
    });
    return matched.length > 0 ? matched : curatedForTarget;
  }, [courses, targetLanguageCode, coachLanguage]);

  // Adaptive analytics snapshot (strict >= 2 repeated errors threshold, zero fabrication)
  const adaptiveSnapshot = React.useMemo(
    () =>
      computeAdaptiveLearningSnapshot({
        testAttempts,
        quizResults: quizHistory,
        writingEvaluations,
        vocabulary,
        courseProgress,
        coachMemory,
        learnerAnalytics,
      }),
    [testAttempts, quizHistory, writingEvaluations, vocabulary, courseProgress, coachMemory, learnerAnalytics]
  );

  // Genuine progress metrics (strict zero fabrication)
  const genuineProgress = React.useMemo(
    () =>
      calculateGenuineProgressMetrics({
        sessions: learningSessions,
        quizResults: quizHistory,
        testAttempts,
        writingEvaluations,
        vocabulary,
        companionMemory: coachMemory,
        learnerAnalytics,
        courseProgress,
        totalActiveTimeMillis: currentUser?.totalActiveTimeMillis || userProfile?.totalActiveTimeMillis,
        profileHoursSpoken: currentUser?.hoursSpoken || userProfile?.hoursSpoken,
      }),
    [
      learningSessions,
      quizHistory,
      testAttempts,
      writingEvaluations,
      vocabulary,
      coachMemory,
      learnerAnalytics,
      courseProgress,
      currentUser?.totalActiveTimeMillis,
      userProfile?.totalActiveTimeMillis,
      currentUser?.hoursSpoken,
      userProfile?.hoursSpoken,
    ]
  );

  React.useEffect(() => {
    if (!onLearningMetricsChange) return;
    const todayPoint =
      genuineProgress.dailyActivity7d[genuineProgress.dailyActivity7d.length - 1];
    onLearningMetricsChange({
      todayMinutes: todayPoint?.minutes || 0,
      totalMinutes: genuineProgress.measuredMinutes,
      streakDays: Math.max(
        genuineProgress.activeStreakDays,
        typeof currentUser?.streakDays === 'number' ? currentUser.streakDays : 0
      ),
    });
  }, [
    onLearningMetricsChange,
    genuineProgress.dailyActivity7d,
    genuineProgress.measuredMinutes,
    genuineProgress.activeStreakDays,
    currentUser?.streakDays,
  ]);

  // Single canonical unified dashboard powering BOTH LearnProgressView and EnglishAcademyHub Destination 8
  const unifiedDashboard = React.useMemo(
    () =>
      buildUnifiedLearningDashboard({
        sessions: learningSessions,
        quizResults: quizHistory,
        testAttempts,
        writingEvaluations,
        vocabulary,
        courseProgress,
        companionMemory: coachMemory,
        learnerAnalytics,
        adaptiveSnapshot,
        selectedLevel: formatLevelLabel(coachLevel),
        totalActiveTimeMillis: currentUser?.totalActiveTimeMillis || userProfile?.totalActiveTimeMillis,
        profileHoursSpoken: currentUser?.hoursSpoken || userProfile?.hoursSpoken,
      }),
    [
      learningSessions,
      quizHistory,
      testAttempts,
      writingEvaluations,
      vocabulary,
      courseProgress,
      coachMemory,
      learnerAnalytics,
      adaptiveSnapshot,
      coachLevel,
      currentUser?.totalActiveTimeMillis,
      userProfile?.totalActiveTimeMillis,
      currentUser?.hoursSpoken,
      userProfile?.hoursSpoken,
    ]
  );

  // Unified grounded Personal Learning Context (strict zero fabrication)
  const personalLearningContext = React.useMemo(
    () =>
      buildPersonalLearningContext({
        targetLanguage: coachLanguage,
        level: coachLevel,
        explanationLanguage: nativeLanguage,
        courseProgress,
        testAttempts,
        quizResults: quizHistory,
        vocabulary,
        writingEvaluations,
        learningSessions,
        coachMemory,
        learnerAnalytics,
        adaptiveSnapshot,
      }),
    [
      coachLanguage,
      coachLevel,
      nativeLanguage,
      courseProgress,
      testAttempts,
      quizHistory,
      vocabulary,
      writingEvaluations,
      learningSessions,
      coachMemory,
      learnerAnalytics,
      adaptiveSnapshot,
    ]
  );

  // Academy completion & last-accessed summary (shared between Learning Home and Academy)
  const academyProgressSummary = React.useMemo(
    () => computeAcademyProgressSummary(courseProgress),
    [courseProgress]
  );

  const handleAskCoachFromExamPrep = (promptText: string, ctx: ExamTeacherContext) => {
    setExamCoachContext(ctx);
    setNixCoachView('chat');
    setActiveTab('coach');
    handleSendCoachMessage(promptText, false, ctx);
  };

  const handleResumeLastAccessed = () => {
    const item = academyProgressSummary.lastAccessedItem;
    if (!item) {
      setAcademyDestination('overview');
      setActiveTab('academy');
      return;
    }
    if (item.destination === 'grammar') {
      setAcademyInitialTopicId(item.lessonId);
      setAcademyDestination('grammar');
      setActiveTab('academy');
      return;
    }
    if (item.destination === 'program_30_day') {
      setAcademyThirtyDayId(item.lessonId);
      setAcademyDestination('program_30_day');
      setActiveTab('academy');
      return;
    }
    if (
      item.destination === 'speaking' ||
      item.destination === 'writing' ||
      item.destination === 'listening' ||
      item.destination === 'reading'
    ) {
      setAcademySkillTopicId(item.lessonId);
      setAcademyDestination(item.destination);
      setActiveTab('academy');
      return;
    }
    setAcademyDestination(item.destination);
    setActiveTab('academy');
  };

  const handleSelectTeachingMode = (mode: TeachingModeId) => {
    setTeachingMode(mode);
    const nextCtx = normalizeCoachSessionContext({ ...sessionContext, teachingMode: mode });
    setSessionContext(nextCtx);
    if (activeConversationId && userId && userId !== 'user_current') {
      updateCoachConversationSessionContext(userId, activeConversationId, nextCtx).catch(() => {});
    }
    if (userId && userId !== 'user_current') {
      saveCoachMemory(userId, { preferredTeachingMode: mode }).catch(() => {});
    }
  };

  const handleCheckInlineExercise = (msgId: string, exercise: CoachPendingExercise) => {
    const userAnswer = (exerciseAnswers[msgId] || '').trim();
    if (!userAnswer) return;

    if (!exercise.correctAnswer || exercise.exerciseType === 'open_response') {
      handleSendCoachMessage(`My answer to "${exercise.question}": ${userAnswer}`);
      return;
    }

    const checked = checkInteractiveAnswer(
      userAnswer,
      exercise.correctAnswer,
      exercise.acceptableAnswers || []
    );

    const feedbackText = checked.isCorrect
      ? exercise.explanation || `Well done! "${checked.matchedAnswer || exercise.correctAnswer}" is correct.`
      : `${exercise.explanation || `Expected: "${exercise.correctAnswer}".`} Review and try again or ask Nix to explain why.`;

    setExerciseResults(prev => ({
      ...prev,
      [msgId]: {
        checked: true,
        isCorrect: checked.isCorrect,
        feedback: feedbackText,
      },
    }));

    const topicLabel = exercise.grammarTopicId || coachTopic || 'Practice exercise';
    const nextCtx = normalizeCoachSessionContext({
      ...sessionContext,
      pendingExercise: {
        ...exercise,
        answeredCorrectly: checked.isCorrect,
        learnerResponse: userAnswer,
      },
      inSessionMistakes: checked.isCorrect
        ? sessionContext.inSessionMistakes
        : Array.from(new Set([...(sessionContext.inSessionMistakes || []), topicLabel])).slice(0, 8),
      inSessionCorrectTopics: checked.isCorrect
        ? Array.from(new Set([...(sessionContext.inSessionCorrectTopics || []), topicLabel])).slice(0, 8)
        : sessionContext.inSessionCorrectTopics,
    });
    setSessionContext(nextCtx);
    if (activeConversationId && userId && userId !== 'user_current') {
      updateCoachConversationSessionContext(userId, activeConversationId, nextCtx).catch(() => {});
    }

    if (userId && userId !== 'user_current') {
      const baseMem = normalizeCompanionMemory(coachMemory || {}, userId);
      const updatedMem = checked.isCorrect
        ? recordSuccessEvidence(baseMem, topicLabel)
        : recordMistakeEvidence(baseMem, topicLabel);
      setCoachMemory(updatedMem as CoachMemoryProfile);
      saveCoachMemory(userId, updatedMem).catch(() => {});
    }
  };

  const handleNavigateCoachAction = (action: CoachRecommendedAction | PersonalPlanActivity) => {
    setShowDailyPlanModal(false);
    switch (action.destination) {
      case 'grammar_topic':
        if (action.topicId) {
          setAcademyInitialTopicId(action.topicId);
        }
        setAcademyDestination('grammar');
        setActiveTab('academy');
        break;
      case 'skill_topic':
        if ('skillTopicId' in action && action.skillTopicId) {
          const found = findSkillTopicById(action.skillTopicId);
          setAcademySkillTopicId(action.skillTopicId);
          setAcademyDestination(found ? found.module.id : 'speaking');
        } else {
          setAcademyDestination('speaking');
        }
        setActiveTab('academy');
        break;
      case 'vocabulary_builder':
        setAcademyDestination('vocabulary');
        setActiveTab('academy');
        break;
      case 'exam_prep':
        if ('examTrackId' in action && action.examTrackId) {
          setInitialExamTrackId(action.examTrackId);
        }
        setActiveTab('exam_prep');
        break;
      case 'thirty_day': {
        if (action.dayNumber) {
          const dayObj = THIRTY_DAY_PROGRAM_PLAN.find(d => d.dayNumber === action.dayNumber);
          if (dayObj) setAcademyThirtyDayId(dayObj.id);
        }
        setAcademyDestination('program_30_day');
        setActiveTab('academy');
        break;
      }
      case 'practice_drills':
        setPracticeInitialCategory((action.drillCategory as SentenceDrillCategory) || 'all');
        setPracticeInitialMode('drills');
        setActiveTab('practice');
        break;
      case 'writing_evaluator':
        setInitialWritingPrompt(action.writingPrompt);
        setInitialWritingActivityType(action.writingActivityType);
        setPracticeInitialMode('writing');
        setActiveTab('practice');
        break;
      case 'vocabulary_review':
        setPracticeInitialMode('vocab_quiz');
        setActiveTab('practice');
        break;
      case 'speaking_practice':
        setSpeakingPracticeTarget({
          phrase:
            'speakingPhrase' in action && action.speakingPhrase
              ? action.speakingPhrase
              : 'Could you tell me more about your daily routine?',
          hint: action.reason,
        });
        break;
      case 'progress':
      default:
        setActiveTab('progress');
        break;
    }
  };

  const handleOpenDashboardDestination = (
    dest: UnifiedDashboardSkillSection['recommendedDestination'],
    topicId?: string
  ) => {
    if (dest === 'ai_teacher') {
      setActiveTab('coach');
      return;
    }
    if (dest === 'interactive_practice') {
      setPracticeInitialMode('drills');
      setPracticeInitialCategory('all');
      setActiveTab('practice');
      return;
    }
    if (dest === 'grammar') {
      if (topicId) setAcademyInitialTopicId(topicId);
      setAcademyDestination('grammar');
      setActiveTab('academy');
      return;
    }
    if (dest === 'program_30_day') {
      if (topicId) setAcademyThirtyDayId(topicId);
      setAcademyDestination('program_30_day');
      setActiveTab('academy');
      return;
    }
    if (dest === 'speaking' || dest === 'writing' || dest === 'listening' || dest === 'reading') {
      if (topicId) setAcademySkillTopicId(topicId);
      setAcademyDestination(dest);
      setActiveTab('academy');
      return;
    }
    if (dest === 'vocabulary') {
      setAcademyDestination('vocabulary');
      setActiveTab('academy');
    }
  };

  const handleOpenQuizHistoryAction = (action: NonNullable<UnifiedQuizHistoryItem['action']>) => {
    if (action.destination === 'exam_prep') {
      if (action.examTrackId) setInitialExamTrackId(action.examTrackId);
      setActiveTab('exam_prep');
      return;
    }
    if (action.destination === 'interactive_practice') {
      setPracticeInitialMode('drills');
      setPracticeInitialCategory('all');
      setActiveTab('practice');
      return;
    }
    if (action.destination === 'program_30_day') {
      if (action.dayNumber) {
        const dObj = THIRTY_DAY_PROGRAM_PLAN.find(d => d.dayNumber === action.dayNumber);
        if (dObj) setAcademyThirtyDayId(dObj.id);
      }
      setAcademyDestination('program_30_day');
      setActiveTab('academy');
      return;
    }
    if (action.destination === 'grammar') {
      if (action.topicId) setAcademyInitialTopicId(action.topicId);
      setAcademyDestination('grammar');
      setActiveTab('academy');
      return;
    }
    if (action.topicId) setAcademySkillTopicId(action.topicId);
    setAcademyDestination(action.destination);
    setActiveTab('academy');
  };

  // Onboarding visibility gate: only show to first-time Learn users without prior conversations/completion
  const isLearnOnboarded = Boolean(
    localOnboardingDone ||
      userProfile?.learnOnboardingCompleted ||
      currentUser?.learnOnboardingCompleted ||
      coachMemory?.learnOnboardingCompleted ||
      (hasLoadedConversations && conversations.length > 0)
  );

  const shouldShowOnboarding =
    editingOnboarding ||
    (Boolean(userId && userId !== 'user_current') &&
      hasLoadedMemory &&
      hasLoadedConversations &&
      !isLearnOnboarded);

  if (shouldShowOnboarding) {
    return (
      <LearnOnboarding
        initialLevel={
          (normalizeLearnLevel(coachLevel, 'English') as LearnLevelTier) || 'Beginner (A1-A2)'
        }
        initialGoals={coachMemory?.learnGoals || userProfile?.learnGoals || []}
        displayName={userProfile?.displayName || currentUser?.displayName}
        onComplete={handleCompleteOnboarding}
      />
    );
  }

  const activeGoals = coachMemory?.learnGoals?.length
    ? coachMemory.learnGoals
    : userProfile?.learnGoals || [];

  const levelOptions = React.useMemo(() => {
    const base =
      coachLanguage.toLowerCase() === 'japanese'
        ? ['JLPT N5', 'JLPT N4', 'JLPT N3', 'JLPT N2', 'JLPT N1'].map(l => ({ value: l, label: l }))
        : LEARN_LEVEL_OPTIONS;
    if (coachLevel && !base.some(o => o.value === coachLevel)) {
      return [{ value: coachLevel, label: formatLevelLabel(coachLevel) }, ...base];
    }
    return base;
  }, [coachLanguage, coachLevel]);

  // Auto-resize NixCoach composer textarea smoothly so multi-line text never clips
  useEffect(() => {
    const el = coachTextareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    const nextHeight = Math.min(Math.max(el.scrollHeight, 40), 128);
    el.style.height = `${nextHeight}px`;
  }, [coachInput, activeTab, nixCoachView]);

  const [leaderboardItems, setLeaderboardItems] = useState<WeeklyLeaderboardItem[]>([]);
  const [loadingLeaderboard, setLoadingLeaderboard] = useState(false);
  const [leaderboardError, setLeaderboardError] = useState<string | null>(null);

  useEffect(() => {
    if (activeTab !== 'leaderboard') return;
    if (!userId || userId === 'user_current') {
      setLeaderboardItems([]);
      return;
    }
    const controller = new AbortController();
    setLoadingLeaderboard(true);
    setLeaderboardError(null);
    fetchDiscoverLeaderboard(controller.signal)
      .then(items => setLeaderboardItems(items))
      .catch(err => {
        if (err?.name !== 'AbortError') {
          setLeaderboardError(err?.message || 'Unable to load practice standings right now.');
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoadingLeaderboard(false);
      });
    return () => controller.abort();
  }, [activeTab, userId]);

  const primaryTabs: Array<{
    id: LearnPrimaryTab;
    label: string;
    icon: React.ComponentType<any>;
    matches: LearnPrimaryTab[];
  }> = [
    { id: 'home', label: 'Learn', icon: Home, matches: ['home', 'academy', 'vocabulary'] },
    { id: 'exam_prep', label: 'Exam Prep', icon: Award, matches: ['exam_prep'] },
    { id: 'practice', label: 'Practice', icon: Layers, matches: ['practice'] },
    { id: 'progress', label: 'My Progress', icon: TrendingUp, matches: ['progress'] },
    { id: 'leaderboard', label: 'Standings', icon: Trophy, matches: ['leaderboard'] },
  ];

  const effectiveExplanationLang = resolveEffectiveTranslationLanguage(
    userProfile ||
      currentUser || {
        nativeLanguages: [nativeLanguage],
        nativeLanguageCode,
      }
  );

  const emptyChatSuggestions = [
    `Help me practice ${coachLanguage} for ${activeGoals[0] || coachTopic}`,
    `Give me 8 useful ${formatLevelLabel(coachLevel)} ${coachLanguage} phrases`,
    vocabulary.length > 0
      ? `Quiz me on my saved ${coachLanguage} words`
      : `Let's have a short friendly chat in ${coachLanguage}`,
  ];

  const isDeepLearnMobileView = activeTab === 'coach' || activeTab === 'academy' || activeTab === 'vocabulary';

  return (
    <div className="flex-1 flex flex-col h-full min-h-0 overflow-hidden bg-[#F8FAFC] dark:bg-[#100D2B]">
      {/* Unified Learn Section Header (hidden inside dedicated NixCoach workspace) */}
      <div
        className={`shrink-0 bg-white dark:bg-[#161238] border-b border-slate-200/80 dark:border-[#2A225E] px-3 sm:px-6 lg:px-8 ${
          activeTab === 'coach'
            ? 'hidden'
            : activeTab === 'academy' || activeTab === 'vocabulary'
            ? 'hidden md:block'
            : 'block'
        }`}
      >
        <div className="max-w-6xl mx-auto w-full min-h-[60px] py-2 flex items-center justify-between gap-3">
          {/* Primary Learn Destinations */}
          <nav
            aria-label="Learn sections"
            className={`${
              isDeepLearnMobileView ? 'hidden md:flex' : 'flex'
            } min-w-0 max-w-full items-center gap-0.5 bg-slate-100/90 dark:bg-[#0E0B26] p-1 rounded-lg overflow-x-auto no-scrollbar`}
          >
            {primaryTabs.map(tab => {
              const Icon = tab.icon;
              const isActive = tab.matches.includes(activeTab);
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => {
                    if (tab.id === 'practice') {
                      setPracticeInitialMode('hub');
                      setPracticeInitialCategory('all');
                      setInitialWritingPrompt(undefined);
                    }
                    setActiveTab(tab.id);
                    setShowHistoryDrawer(false);
                    setShowCoachSettingsDrawer(false);
                  }}
                  className={`h-9 px-3 rounded-md text-[13px] font-medium inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7655F6] ${
                    isActive
                      ? 'bg-white dark:bg-[#1D1847] text-[#1F1B35] dark:text-white shadow-xs font-semibold'
                      : 'text-slate-600 dark:text-slate-400 hover:text-[#1F1B35] dark:hover:text-white'
                  }`}
                >
                  <Icon
                    className={`w-[15px] h-[15px] shrink-0 ${
                      isActive ? 'text-[#7655F6] dark:text-[#b8a5ff]' : 'text-slate-400 dark:text-slate-500'
                    }`}
                    strokeWidth={isActive ? 2.2 : 1.9}
                  />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Action Cluster: AI Teacher + Language Context */}
          <div className={`flex items-center gap-2 shrink-0 ${isDeepLearnMobileView ? 'hidden md:flex' : 'flex'}`}>
            {activeTab !== 'home' && (
              <button
                type="button"
                onClick={() => setShowLanguageSettings(true)}
                aria-label="Language and level settings"
                className="hidden lg:inline-flex items-center gap-1.5 h-9 px-3 rounded-lg text-[12.5px] font-medium bg-transparent border border-slate-200 dark:border-[#2A225E] text-slate-600 dark:text-slate-300 hover:border-[#7655F6]/50 hover:text-[#1F1B35] dark:hover:text-white cursor-pointer whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7655F6]"
              >
                <span>{coachLanguage}</span>
                <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">·</span>
                <span className="font-semibold text-[#7655F6] dark:text-[#b8a5ff]">{formatLevelLabel(coachLevel)}</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                setNixCoachView('chat');
                setActiveTab('coach');
                setShowHistoryDrawer(false);
                setShowCoachSettingsDrawer(false);
              }}
              aria-current={activeTab === 'coach' ? 'page' : undefined}
              className={`h-9 px-3.5 rounded-lg text-[13px] font-semibold inline-flex items-center gap-1.5 whitespace-nowrap border transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7551E8] ${
                activeTab === 'coach'
                  ? 'bg-[#7551E8] text-white border-[#7551E8]'
                  : 'bg-[#7551E8]/10 dark:bg-[#7551E8]/18 border-[#7551E8]/25 text-[#5B36D6] dark:text-[#C8B9FF] hover:bg-[#7551E8]/15'
              }`}
            >
              <Sparkles className="w-[15px] h-[15px] shrink-0" strokeWidth={2} />
              <span>Nix AI Coach</span>
            </button>
          </div>
        </div>
      </div>

      {/* Language & Level Configuration Modal */}
      <Modal
        isOpen={showLanguageSettings}
        onClose={() => setShowLanguageSettings(false)}
        title="Learning Settings"
        description="Choose your learning language, level, and explanation language."
      >
        <div className="space-y-4 py-2">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Learning Language
            </label>
            <select
              value={coachLanguage}
              onChange={e => handleUpdateTargetLanguage(e.target.value)}
              className="w-full min-h-[44px] px-3.5 py-2 text-sm rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] text-slate-900 dark:text-white focus:border-[#7958F5] focus:outline-none"
            >
              {LANGUAGES.map(l => (
                <option key={l.id} value={l.name}>
                  {l.flag} {l.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Current Level
            </label>
            <select
              value={coachLevel}
              onChange={e => handleLevelChange(e.target.value)}
              className="w-full min-h-[44px] px-3.5 py-2 text-sm rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] text-slate-900 dark:text-white focus:border-[#7958F5] focus:outline-none"
            >
              {levelOptions.map(lvl => (
                <option key={lvl.value} value={lvl.value}>
                  {lvl.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Explanation &amp; Translation Language
            </label>
            <select
              aria-label="Explanation and Translation Language"
              value={effectiveExplanationLang.name}
              onChange={async e => {
                await handleChangeExplanationLanguage(e.target.value);
              }}
              className="w-full min-h-[44px] px-3.5 py-2 text-sm rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] text-slate-900 dark:text-white focus:border-[#7958F5] focus:outline-none"
            >
              {getSupportedLanguageOptions().map(l => (
                <option key={l.id} value={l.name}>
                  {l.flag} {l.name}
                </option>
              ))}
            </select>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
              Used for NixCoach explanations and translating messages in Chats and Voice Rooms — separate from your learning language.
            </p>
          </div>

          <div className="pt-2 flex flex-wrap gap-2">
            <Button
              variant="outline"
              size="md"
              className="min-h-[44px]"
              onClick={() => {
                setShowLanguageSettings(false);
                setEditingOnboarding(true);
              }}
            >
              Edit Learning Goals
            </Button>
            <Button
              variant="primary"
              size="md"
              className="flex-1 min-h-[44px]"
              onClick={() => setShowLanguageSettings(false)}
            >
              Done
            </Button>
          </div>
        </div>
      </Modal>

      {/* ==================================================== */}
      {/* TAB 0: LEARNING HOME (DEFAULT LANDING WORKSPACE)     */}
      {/* ==================================================== */}
      {activeTab === 'home' && (
        <LearningHomeView
          displayName={userProfile?.displayName || currentUser?.displayName}
          coachLanguage={coachLanguage}
          coachLevelLabel={formatLevelLabel(coachLevel)}
          academyLevel={mapLearnLevelToAcademyLevel(coachLevel)}
          explanationLanguage={effectiveExplanationLang.name}
          progressSummary={academyProgressSummary}
          unifiedDashboard={unifiedDashboard}
          adaptiveSnapshot={adaptiveSnapshot}
          latestDailyPlan={latestDailyPlan}
          savedVocabCount={vocabulary.length}
          onOpenLanguageSettings={() => setShowLanguageSettings(true)}
          onAskAITeacher={promptText => {
            setExamCoachContext(null);
            setNixCoachView('chat');
            setActiveTab('coach');
            if (promptText) {
              handleSendCoachMessage(promptText);
            }
          }}
          onOpenTodayPlan={() => setShowDailyPlanModal(true)}
          onResumeLastAccessed={handleResumeLastAccessed}
          onOpenAcademyDestination={dest => {
            setAcademyDestination(dest);
            setActiveTab('academy');
          }}
          onOpenExamTrack={trackId => {
            setInitialExamTrackId(trackId);
            setActiveTab('exam_prep');
          }}
          onOpenWritingPractice={() => {
            setPracticeInitialMode('writing');
            setActiveTab('practice');
          }}
          onOpenVocabularyNotebook={() => setActiveTab('vocabulary')}
          onOpenSentenceDrills={() => {
            setPracticeInitialCategory('all');
            setPracticeInitialMode('drills');
            setActiveTab('practice');
          }}
          onOpenVocabRevision={() => {
            setPracticeInitialMode('vocab_quiz');
            setActiveTab('practice');
          }}
          onOpenProgressDashboard={() => setActiveTab('progress')}
          onOpenWeakTopic={topicId => {
            setAcademyInitialTopicId(topicId);
            setAcademyDestination('grammar');
            setActiveTab('academy');
          }}
        />
      )}

      {/* ==================================================== */}
      {/* TAB 1: AI COACH                                      */}
      {/* ==================================================== */}
      {activeTab === 'coach' && (() => {
        const activeModeMeta =
          NIX_COACH_MODE_ITEMS.find(m => m.id === teachingMode) || NIX_COACH_MODE_ITEMS[0];
        const ActiveModeIcon = activeModeMeta.icon;
        const memoryTotalCount =
          (coachMemory?.learningGoals?.length || 0) +
          (coachMemory?.approvedPreferences?.length || 0) +
          (coachMemory?.answeredFacts?.length || 0) +
          (coachMemory?.frequentMistakes?.length || 0) +
          (coachMemory?.studiedTopics?.length || 0) +
          (coachMemory?.masteredConcepts?.length || 0);
        const todayActivity =
          genuineProgress.dailyActivity7d[genuineProgress.dailyActivity7d.length - 1];
        const todayMinutesCount = todayActivity?.minutes ?? 0;
        const currentStreakDays = Math.max(
          genuineProgress.activeStreakDays,
          typeof currentUser?.streakDays === 'number' ? currentUser.streakDays : 0
        );
        const canSaveActiveSession =
          Boolean(activeScenario) || (sessionActive && coachMessages.some(m => m.role === 'user'));

        const viewTitleMap: Record<NixCoachView, string> = {
          dashboard: 'Nix AI Coach',
          chat: 'Chat',
          courses: 'Courses',
          study_plan: 'Study Plan',
          my_chats: 'My Chats',
          saved_items: 'Saved Items',
          progress: 'My Progress',
          exam_prep: 'Exam Preparation',
          assessments: 'Tests & Assessments',
          settings: 'Coach Settings',
          help: 'Help & Support',
        };

        const handleSelectNixMode = (mode: TeachingModeId) => {
          handleSelectTeachingMode(mode);
          setNixCoachView('chat');
        };

        const handleSaveCurrentNixSession = () => {
          if (activeScenario) {
            handleEndScenarioReview();
          } else {
            handleEndCoachSession();
          }
        };

        const handleExitNixCoach = () => {
          setNixMobileSidebarOpen(false);
          setShowHistoryDrawer(false);
          setShowCoachSettingsDrawer(false);
          if (onRequestExitCoach) {
            onRequestExitCoach();
          } else {
            setActiveTab('home');
          }
        };

        const handleSelectNixView = (view: NixCoachView) => {
          if (view === 'assessments') {
            setPracticeInitialMode('hub');
            setPracticeInitialCategory('all');
          }
          setNixCoachView(view);
        };

        const studyObjectives: string[] =
          activeGoals.length > 0
            ? activeGoals.slice(0, 3)
            : (latestDailyPlan?.activities || [])
                .filter(a => a.status !== 'completed')
                .slice(0, 3)
                .map(a => a.title);

        const weakTopicFirst = adaptiveSnapshot.weakTopics[0];
        const grammarFocusTitle =
          weakTopicFirst?.topicTitle || learnerAnalytics?.weakGrammarTopics?.[0] || null;
        const grammarFocusMeta = weakTopicFirst
          ? `${weakTopicFirst.accuracyPercent}% accuracy`
          : null;

        const nextPendingPlanActivity = (latestDailyPlan?.activities || []).find(
          a => a.status !== 'completed'
        );
        const suggestedExercises: Array<{
          id: string;
          label: string;
          meta?: string;
          onClick: () => void;
        }> = [
          ...(nextPendingPlanActivity
            ? [
                {
                  id: 'next_plan',
                  label: nextPendingPlanActivity.title,
                  meta: `${nextPendingPlanActivity.estimatedMinutes} min`,
                  onClick: () => handleNavigateCoachAction(nextPendingPlanActivity),
                },
              ]
            : []),
          {
            id: 'practice_mode',
            label: 'Practice Mode',
            meta: 'Exercises',
            onClick: () => handleSelectNixMode('practice'),
          },
          {
            id: 'vocab_quiz',
            label: 'Vocabulary Review',
            meta:
              unifiedDashboard.overall.vocabDueCount > 0
                ? `${unifiedDashboard.overall.vocabDueCount} due`
                : 'Quiz',
            onClick: () => {
              setPracticeInitialMode('vocab_quiz');
              setNixCoachView('assessments');
            },
          },
          {
            id: 'assessments',
            label: 'Tests & Assessments',
            meta: 'Drills',
            onClick: () => {
              setPracticeInitialMode('drills');
              setPracticeInitialCategory('all');
              setNixCoachView('assessments');
            },
          },
        ].slice(0, 3);

        return (
          <div className="flex-1 min-h-0 flex h-full w-full overflow-hidden bg-[#F7F6FC] dark:bg-[#0D0A24]">
            {/* Dedicated Collapsible NixCoach Left Sidebar */}
            <NixCoachSidebar
              activeView={nixCoachView}
              activeMode={teachingMode}
              collapsed={nixSidebarCollapsed}
              mobileOpen={nixMobileSidebarOpen}
              chatsCount={conversations.length}
              memoryCount={memoryTotalCount}
              onToggleCollapse={() => setNixSidebarCollapsed(prev => !prev)}
              onCloseMobile={() => setNixMobileSidebarOpen(false)}
              onSelectView={handleSelectNixView}
              onSelectMode={handleSelectNixMode}
              onNewChat={() => {
                handleStartNewConversation();
                setNixCoachView('chat');
              }}
              onOpenLanguageAndLevel={() => setShowLanguageSettings(true)}
              onExitNixCoach={handleExitNixCoach}
            />

            {/* Center Column: Minimal Top Bar + Active View */}
            <div className="flex-1 min-w-0 min-h-0 flex flex-col overflow-hidden">
              <NixCoachTopBar
                currentUser={userProfile || currentUser}
                pageTitle={viewTitleMap[nixCoachView]}
                showInlineBrand={nixSidebarCollapsed}
                targetLanguage={coachLanguage}
                level={coachLevel}
                levelOptions={levelOptions}
                studyPanelOpen={nixStudyPanelOpen}
                unreadNotificationsCount={unreadNotificationsCount}
                shouldShakeBell={shouldShakeBell}
                onBack={handleExitNixCoach}
                onOpenMobileMenu={() => setNixMobileSidebarOpen(true)}
                onToggleStudyPanel={() => setNixStudyPanelOpen(prev => !prev)}
                onChangeLanguage={handleUpdateTargetLanguage}
                onChangeLevel={handleLevelChange}
                onOpenNotifications={onOpenNotifications}
                onOpenProfile={onOpenProfile}
              />

              {/* DASHBOARD VIEW */}
              {nixCoachView === 'dashboard' && (
                <NixCoachDashboardView
                  displayName={userProfile?.displayName || currentUser?.displayName}
                  targetLanguage={coachLanguage}
                  explanationLanguage={effectiveExplanationLang.name}
                  levelLabel={formatLevelLabel(coachLevel)}
                  activeMode={teachingMode}
                  activeGoal={activeGoals[0]}
                  courseCompletedLessons={academyProgressSummary.totalAcademyCompleted}
                  courseTotalLessons={academyProgressSummary.totalAcademyItems}
                  streakDays={currentStreakDays}
                  todayMinutes={todayMinutesCount}
                  recentConversations={conversations}
                  formatLevelLabel={formatLevelLabel}
                  onStartPrompt={prompt => {
                    setNixCoachView('chat');
                    handleSendCoachMessage(prompt);
                  }}
                  onOpenView={setNixCoachView}
                  onResumeConversation={conv => {
                    handleSelectConversation(conv);
                    setNixCoachView('chat');
                  }}
                  onOpenIntro={() => setShowNixIntroPopover(true)}
                />
              )}

              {/* STUDY PLAN VIEW */}
              {nixCoachView === 'study_plan' && (
                <div className="flex-1 min-h-0 overflow-y-auto scroll-touch px-4 sm:px-6 lg:px-8 py-6">
                  <div className="max-w-4xl mx-auto">
                    <DailyPlanView
                      userId={userId}
                      nativeLanguage={nativeLanguage}
                      targetLanguage={coachLanguage}
                      level={coachLevel}
                      personalContext={personalLearningContext}
                      savedPlan={latestDailyPlan}
                      onStartActivity={activity => handleNavigateCoachAction(activity)}
                    />
                  </div>
                </div>
              )}

              {/* MY CHATS VIEW (strictly separate from Saved Items / Memory) */}
              {nixCoachView === 'my_chats' && (
                <NixCoachMyChatsView
                  conversations={conversations}
                  activeConversationId={activeConversationId}
                  canSaveActiveSession={canSaveActiveSession}
                  searchQuery={historySearch}
                  renamingConvId={renamingConvId}
                  renameDraft={renameConvDraft}
                  formatLevelLabel={formatLevelLabel}
                  onSearchChange={setHistorySearch}
                  onStartNewChat={() => {
                    handleStartNewConversation();
                    setNixCoachView('chat');
                  }}
                  onSelectConversation={conv => {
                    handleSelectConversation(conv);
                    setNixCoachView('chat');
                  }}
                  onStartRename={conv => {
                    setRenamingConvId(conv.id);
                    setRenameConvDraft(conv.topic || '');
                  }}
                  onRenameDraftChange={setRenameConvDraft}
                  onConfirmRename={handleRenameConversation}
                  onCancelRename={() => setRenamingConvId(null)}
                  onRequestDelete={convId => setConfirmDeleteConvId(convId)}
                  onSaveActiveSession={handleSaveCurrentNixSession}
                />
              )}

              {/* SAVED ITEMS (MEMORY) VIEW */}
              {nixCoachView === 'saved_items' && (
                <div className="flex-1 min-h-0 overflow-y-auto scroll-touch px-4 sm:px-6 lg:px-8 py-6">
                  <div className="max-w-3xl mx-auto space-y-5">
                    <div className="space-y-1">
                      <h2 className="text-[20px] font-semibold tracking-tight text-[#1B1636] dark:text-white">
                        Saved Items (Memory)
                      </h2>
                      <p className="text-[13.5px] text-slate-500 dark:text-slate-400">
                        Manage the goals, preferences, context, and focus notes NixCoach remembers across your sessions.
                      </p>
                    </div>
                    <CompanionMemoryPanel
                      memory={coachMemory}
                      onAddItem={handleAddMemoryItem}
                      onEditItem={handleEditMemoryItem}
                      onDeleteItem={handleDeleteMemoryItem}
                      onUpdateStyle={handleUpdatePreferredStyle}
                      onClearAll={handleClearMemory}
                    />
                  </div>
                </div>
              )}

              {/* MY PROGRESS VIEW */}
              {nixCoachView === 'progress' && (
                <div className="flex-1 min-h-0 overflow-y-auto scroll-touch px-4 sm:px-6 lg:px-8 py-6">
                  <div className="max-w-5xl mx-auto w-full">
                    <LearnProgressView
                      metrics={genuineProgress}
                      targetLanguage={coachLanguage}
                      level={formatLevelLabel(coachLevel)}
                      unifiedDashboard={unifiedDashboard}
                      adaptiveSnapshot={adaptiveSnapshot}
                      testAttempts={testAttempts}
                      progressError={progressLoadError}
                      onRefreshProgress={() => setProgressRefreshNonce(n => n + 1)}
                      onStartCoach={() => setNixCoachView('chat')}
                      onOpenPractice={() => {
                        setPracticeInitialMode('hub');
                        setNixCoachView('assessments');
                      }}
                      onOpenAdaptiveTopic={topicId => {
                        setAcademyInitialTopicId(topicId);
                        setAcademyDestination('grammar');
                        setNixCoachView('courses');
                      }}
                      onOpenDrills={() => {
                        setPracticeInitialMode('drills');
                        setPracticeInitialCategory('all');
                        setNixCoachView('assessments');
                      }}
                      onOpenDestination={handleOpenDashboardDestination}
                      onOpenExamPrep={trackId => {
                        if (trackId) setInitialExamTrackId(trackId);
                        setNixCoachView('exam_prep');
                      }}
                      onOpenQuizHistoryAction={handleOpenQuizHistoryAction}
                    />
                  </div>
                </div>
              )}

              {/* SETTINGS VIEW */}
              {nixCoachView === 'settings' && (
                <NixCoachSettingsView
                  targetLanguage={coachLanguage}
                  explanationLanguage={effectiveExplanationLang.name}
                  level={coachLevel}
                  levelOptions={levelOptions}
                  topic={coachTopic}
                  coachPersonality={coachPersonality}
                  defaultTeachingPreference={defaultTeachingPreference}
                  robotPersonality={robotPersonality}
                  hasMessages={coachMessages.length > 0}
                  onChangeLanguage={handleUpdateTargetLanguage}
                  onChangeExplanationLanguage={handleChangeExplanationLanguage}
                  onChangeLevel={handleLevelChange}
                  onChangeTopic={setCoachTopic}
                  onSelectCoachPersonality={handleSelectCoachPersonality}
                  onSelectDefaultTeachingPreference={handleSelectDefaultTeachingPreference}
                  onSelectPersonality={handleSelectPersonality}
                  onOpenLanguageSettings={() => setShowLanguageSettings(true)}
                  onUpdateGoals={() => setEditingOnboarding(true)}
                  onStartNewChat={() => {
                    handleStartNewConversation();
                    setNixCoachView('chat');
                  }}
                  onClearCurrentChat={() => setShowClearConversationConfirm(true)}
                />
              )}

              {/* HELP & SUPPORT VIEW */}
              {nixCoachView === 'help' && (
                <NixCoachHelpView
                  onAskCoach={prompt => {
                    setNixCoachView('chat');
                    handleSendCoachMessage(prompt);
                  }}
                />
              )}

              {/* COURSES VIEW (English Academy inside NixCoach) */}
              {nixCoachView === 'courses' && (
                <div className="flex-1 min-h-0 overflow-y-auto scroll-touch px-3 sm:px-6 lg:px-8 py-5">
                  <React.Suspense
                    fallback={
                      <div className="py-16 flex flex-col items-center justify-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                        <Loader2 className="w-6 h-6 animate-spin text-[#7551E8]" />
                        <span>Loading Courses...</span>
                      </div>
                    }
                  >
                    <EnglishAcademyHub
                      userId={userId}
                      selectedLevel={mapLearnLevelToAcademyLevel(coachLevel)}
                      onChangeLevel={nextAcademyLevel => {
                        const meta = getAcademyLevelMeta(nextAcademyLevel);
                        handleLevelChange(meta.legacyLearnLevel);
                      }}
                      explanationLanguage={effectiveExplanationLang.name}
                      explanationLanguageCode={effectiveExplanationLang.code}
                      nativeLanguageCode={nativeLanguageCode}
                      onChangeExplanationLanguage={async (langName, langCode) => {
                        setNativeLanguage(langName);
                        setNativeLanguageCode(langCode);
                        const patch = {
                          preferredTranslationLanguage: langName,
                          preferredTranslationLanguageCode: langCode,
                          nativeLanguages: [langName],
                          nativeLanguageCode: langCode,
                        };
                        if (updateProfileData) {
                          await updateProfileData(patch).catch(() => {});
                        }
                        if (userId && userId !== 'user_current') {
                          await updateUserProfile(userId, patch).catch(() => {});
                        }
                      }}
                      courseProgress={courseProgress}
                      onProgressRecordUpdated={(docId, record) => {
                        setCourseProgress(prev => ({
                          ...prev,
                          [docId]: {
                            ...(prev[docId] || {}),
                            ...record,
                          },
                        }));
                      }}
                      vocabulary={vocabulary}
                      testAttempts={testAttempts}
                      adaptiveSnapshot={adaptiveSnapshot}
                      unifiedDashboard={unifiedDashboard}
                      coachMemory={coachMemory}
                      onVocabularyStateUpdated={setVocabulary}
                      initialTopicId={academyInitialTopicId}
                      onClearInitialTopic={() => setAcademyInitialTopicId(null)}
                      initialSkillTopicId={academySkillTopicId}
                      onClearInitialSkillTopic={() => setAcademySkillTopicId(null)}
                      initialThirtyDayId={academyThirtyDayId}
                      onClearInitialThirtyDay={() => setAcademyThirtyDayId(null)}
                      onQuickSaveVocabWord={async (word, meaning, example, initialStatus) => {
                        return await handleQuickSaveVocab({
                          word,
                          meaning,
                          example,
                          targetLanguage: 'English',
                          initialStatus,
                        });
                      }}
                      onDeleteVocabWord={async item => {
                        setConfirmDeleteVocabItem(item);
                      }}
                      onEditVocabWord={handleOpenEditVocab}
                      onOpenAddWordModal={() => {
                        setEditingVocabItem(null);
                        setNewWord('');
                        setNewPartOfSpeech('');
                        setNewMeaning('');
                        setNewLang('English');
                        setNewExample('');
                        setNewNote('');
                        setIsAddVocabModalOpen(true);
                      }}
                      onOpenCoachWithTopic={(promptText, level) => {
                        const meta = getAcademyLevelMeta(level);
                        if (coachLanguage.toLowerCase() === 'english') {
                          handleLevelChange(meta.legacyLearnLevel);
                        }
                        setNixCoachView('chat');
                        handleSendCoachMessage(promptText);
                      }}
                      onOpenVocabularyTab={() => setActiveTab('vocabulary')}
                      onOpenVocabDueReview={() => {
                        setPracticeInitialMode('vocab_quiz');
                        setNixCoachView('assessments');
                      }}
                      onOpenWritingEvaluator={(promptTitle, activityType) => {
                        setInitialWritingPrompt(promptTitle);
                        setInitialWritingActivityType(activityType);
                        setPracticeInitialMode('writing');
                        setNixCoachView('assessments');
                      }}
                      onOpenDrillStudio={cat => {
                        setPracticeInitialCategory(cat || 'all');
                        setPracticeInitialMode('drills');
                        setNixCoachView('assessments');
                      }}
                      onOpenProgressTab={() => setNixCoachView('progress')}
                      onOpenExamPrep={trackId => {
                        if (trackId) setInitialExamTrackId(trackId);
                        setNixCoachView('exam_prep');
                      }}
                      onBackToLearn={() => setNixCoachView('dashboard')}
                      activeDestination={academyDestination}
                      onChangeDestination={setAcademyDestination}
                    />
                  </React.Suspense>
                </div>
              )}

              {/* EXAM PREPARATION VIEW (IELTS & PTE inside NixCoach) */}
              {nixCoachView === 'exam_prep' && (
                <div className="flex-1 min-h-0 overflow-y-auto scroll-touch px-3 sm:px-6 lg:px-8 py-5">
                  <React.Suspense
                    fallback={
                      <div className="py-16 flex flex-col items-center justify-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                        <Loader2 className="w-6 h-6 animate-spin text-[#7551E8]" />
                        <span>Loading Exam Preparation...</span>
                      </div>
                    }
                  >
                    <ExamPrepHub
                      userId={userId}
                      courseProgress={courseProgress}
                      initialTrackId={initialExamTrackId}
                      learnerLevel={mapLearnLevelToAcademyLevel(coachLevel)}
                      explanationLanguage={effectiveExplanationLang.name}
                      explanationLanguageCode={effectiveExplanationLang.code}
                      adaptiveSnapshot={adaptiveSnapshot}
                      testAttempts={testAttempts}
                      vocabulary={vocabulary}
                      writingEvaluations={writingEvaluations}
                      onProgressRecordUpdated={(docId, record) => {
                        setCourseProgress(prev => ({
                          ...prev,
                          [docId]: {
                            ...(prev[docId] || {}),
                            ...record,
                          },
                        }));
                      }}
                      onOpenGrammarTopic={topicId => {
                        setAcademyInitialTopicId(topicId);
                        setAcademyDestination('grammar');
                        setNixCoachView('courses');
                      }}
                      onOpenSkillModule={area => {
                        setAcademyDestination(
                          area === 'speaking' ||
                            area === 'writing' ||
                            area === 'listening' ||
                            area === 'reading'
                            ? area
                            : 'grammar'
                        );
                        setNixCoachView('courses');
                      }}
                      onOpenDrillStudio={() => {
                        setPracticeInitialMode('drills');
                        setPracticeInitialCategory('all');
                        setNixCoachView('assessments');
                      }}
                      onOpenVocabularyReview={() => {
                        setPracticeInitialMode('vocab_quiz');
                        setNixCoachView('assessments');
                      }}
                      onOpenWritingEvaluator={promptTitle => {
                        setInitialWritingPrompt(promptTitle);
                        setPracticeInitialMode('writing');
                        setNixCoachView('assessments');
                      }}
                      onAskCoach={handleAskCoachFromExamPrep}
                      onBackToAcademy={() => {
                        setAcademyDestination('overview');
                        setNixCoachView('courses');
                      }}
                    />
                  </React.Suspense>
                </div>
              )}

              {/* TESTS & ASSESSMENTS VIEW (Practice & Quiz Studio inside NixCoach) */}
              {nixCoachView === 'assessments' && (
                <div className="flex-1 min-h-0 overflow-y-auto scroll-touch px-3 sm:px-6 lg:px-8 py-5">
                  <div className="max-w-6xl mx-auto w-full">
                    <React.Suspense
                      fallback={
                        <div className="py-16 flex flex-col items-center justify-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                          <Loader2 className="w-6 h-6 animate-spin text-[#7551E8]" />
                          <span>Loading Tests &amp; Assessments...</span>
                        </div>
                      }
                    >
                      <LearnPracticeHub
                        key={`nix_${practiceInitialMode}_${practiceInitialCategory}_${initialWritingPrompt || ''}_${initialWritingActivityType || ''}`}
                        initialMode={practiceInitialMode}
                        initialDrillCategory={practiceInitialCategory}
                        initialWritingPrompt={initialWritingPrompt}
                        initialWritingActivityType={initialWritingActivityType}
                        onClearWritingPrompt={() => {
                          setInitialWritingPrompt(undefined);
                          setInitialWritingActivityType(undefined);
                        }}
                        userId={userId}
                        targetLanguage={coachLanguage}
                        targetLanguageCode={targetLanguageCode}
                        nativeLanguage={nativeLanguage}
                        nativeLanguageCode={nativeLanguageCode}
                        level={coachLevel}
                        vocabulary={vocabulary}
                        knownWeaknesses={[
                          ...(coachMemory?.frequentMistakes || []),
                          ...(coachMemory?.recentPracticeWeaknesses || []),
                          ...(learnerAnalytics?.weakGrammarTopics || []),
                        ]}
                        learnerAnalytics={learnerAnalytics}
                        adaptiveSnapshot={adaptiveSnapshot}
                        testAttempts={testAttempts}
                        courses={filteredCourses}
                        courseProgress={courseProgress}
                        onCourseProgressUpdated={(courseId, lessonId, score) => {
                          setCourseProgress(prev => ({
                            ...prev,
                            [`${courseId}_${lessonId}`]: {
                              status: 'completed',
                              completedAt: new Date().toISOString(),
                              score,
                            },
                          }));
                        }}
                        onStartRoleplayInCoach={handleStartScenario}
                        onPracticeToast={showLearnToast}
                        onOpenAcademyTopic={topicId => {
                          setAcademyInitialTopicId(topicId);
                          setAcademyDestination('grammar');
                          setNixCoachView('courses');
                        }}
                        onWritingMistakesCaptured={errors => {
                          if (!userId || userId === 'user_current' || !errors.length) return;
                          let nextMem = normalizeCompanionMemory(coachMemory || {}, userId);
                          for (const errText of errors.slice(0, 4)) {
                            nextMem = upsertCompanionMemoryItem(nextMem, 'mistake', errText, 'companion');
                          }
                          nextMem.recentPracticeWeaknesses = Array.from(
                            new Set([...errors.slice(0, 4), ...(nextMem.recentPracticeWeaknesses || [])])
                          ).slice(0, 10);
                          setCoachMemory(nextMem as CoachMemoryProfile);
                          saveCoachMemory(userId, nextMem).catch(() => {});
                        }}
                      />
                    </React.Suspense>
                  </div>
                </div>
              )}

              {/* CENTRAL CHAT WORKSPACE */}
              {nixCoachView === 'chat' && (
                <div className="flex-1 min-h-0 flex flex-col overflow-hidden">
                  {/* Clean Minimal NixCoach Chat Bar (No mandatory mode selector) */}
                  <div className="shrink-0 px-3 sm:px-6 py-2.5 bg-white/95 dark:bg-[#141033]/95 border-b border-slate-200/80 dark:border-[#251E54] flex items-center justify-between gap-2 sm:gap-3">
                    <div className="flex items-center gap-2 min-w-0 flex-1">
                      <div className="relative shrink-0">
                        <select
                          aria-label="AI Personality"
                          value={coachPersonality}
                          onChange={e => handleSelectCoachPersonality(e.target.value as CoachPersonalityId)}
                          className="appearance-none h-8 pl-2.5 pr-7 max-w-[118px] sm:max-w-none rounded-lg text-[12px] sm:text-[12.5px] font-medium text-[#1B1636] dark:text-slate-100 border border-slate-200 dark:border-[#2B2361] bg-[#F7F6FC] dark:bg-[#1C1742] hover:border-[#7551E8]/50 focus:outline-none focus:border-[#7551E8] cursor-pointer transition-colors"
                        >
                          {COACH_PERSONALITY_OPTIONS.map(opt => (
                            <option
                              key={opt.id}
                              value={opt.id}
                              className="bg-white dark:bg-[#141033] text-[#1B1636] dark:text-white"
                            >
                              {opt.label}
                            </option>
                          ))}
                        </select>
                        <ChevronDown className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500 pointer-events-none absolute right-2 top-1/2 -translate-y-1/2" />
                      </div>
                      <span className="hidden lg:inline text-[12px] text-slate-500 dark:text-slate-400 truncate">
                        {isCoachThinking
                          ? streamingReply
                            ? 'Replying...'
                            : aiStatusNotice || 'Thinking...'
                          : effectiveExplanationLang.name.toLowerCase() !== coachLanguage.toLowerCase()
                          ? `Explanations in ${effectiveExplanationLang.name}`
                          : 'Ask anything naturally — grammar, writing, speaking, or quizzes'}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0 min-w-0">
                      <button
                        type="button"
                        onClick={() => setShowLanguageSettings(true)}
                        aria-label="Change language and level"
                        className="lg:hidden h-8 max-w-[132px] min-[375px]:max-w-[168px] sm:max-w-none px-2 sm:px-2.5 rounded-lg text-[11.5px] font-medium text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-[#2B2361] bg-[#F7F6FC] dark:bg-[#1C1742] hover:border-[#7551E8]/50 whitespace-nowrap truncate cursor-pointer"
                      >
                        {coachLanguage} · {formatLevelLabel(coachLevel).replace(/\s*\(.*\)/, '')}
                      </button>

                      <button
                        type="button"
                        onClick={() => handleStartNewConversation()}
                        aria-label="New chat"
                        title="New Chat"
                        className="h-8 w-8 sm:w-auto sm:px-2.5 rounded-lg bg-[#7551E8]/10 hover:bg-[#7551E8]/16 text-[#5B36D6] dark:text-[#C8B9FF] text-[12px] font-semibold inline-flex items-center justify-center gap-1 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span className="hidden sm:inline">New Chat</span>
                      </button>
                    </div>
                  </div>

                  {/* Contextual Banners */}
                  {examCoachContext && (
                    <div className="shrink-0 px-4 sm:px-6 py-2.5 bg-[#7551E8]/8 border-b border-[#7551E8]/20 text-[12.5px] flex flex-wrap items-center justify-between gap-2">
                      <div className="min-w-0">
                        <span className="font-semibold text-[#5B36D6] dark:text-[#C8B9FF]">
                          Exam Coaching: {examCoachContext.trackTitle}
                        </span>
                        {examCoachContext.taskTitle && (
                          <span className="text-slate-600 dark:text-slate-300">
                            {' '}· {examCoachContext.taskTitle}
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => {
                            setInitialExamTrackId(examCoachContext.trackId);
                            setActiveTab('exam_prep');
                          }}
                          className="h-8 px-2.5 rounded-md bg-white dark:bg-[#1C1742] border border-[#7551E8]/30 text-[12px] font-medium text-[#7551E8] dark:text-[#C8B9FF] cursor-pointer"
                        >
                          Back to Task
                        </button>
                        <button
                          type="button"
                          onClick={() => setExamCoachContext(null)}
                          className="h-8 px-2 text-[12px] font-medium text-slate-600 dark:text-slate-300 hover:text-[#1B1636] cursor-pointer"
                        >
                          Clear
                        </button>
                      </div>
                    </div>
                  )}

                  {activeScenario && (
                    <div className="shrink-0 px-4 sm:px-6 py-2.5 bg-[#7551E8]/[0.06] dark:bg-[#7551E8]/14 border-b border-slate-200/80 dark:border-[#251E54] flex flex-wrap items-center justify-between gap-2.5">
                      <div className="min-w-0 flex-1">
                        <div className="text-[11.5px] font-medium text-[#5B36D6] dark:text-[#C8B9FF]">
                          Roleplay · {activeScenario.role}
                        </div>
                        <div className="text-[13.5px] font-semibold text-[#1B1636] dark:text-white truncate">
                          {activeScenario.title}
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <Button
                          variant="outline"
                          size="sm"
                          className="h-8 text-[12px] px-2.5"
                          onClick={() => {
                            setActiveScenario(null);
                            setCoachTopic('Everyday conversation');
                            setActiveTab('practice');
                          }}
                        >
                          Practice Hub
                        </Button>
                        <Button
                          variant="primary"
                          size="sm"
                          className="h-8 text-[12px] px-2.5"
                          onClick={handleEndScenarioReview}
                        >
                          End & Save
                        </Button>
                      </div>
                    </div>
                  )}

                  {memoryUnavailable && (
                    <div className="shrink-0 px-4 sm:px-6 py-2.5 bg-amber-50 dark:bg-amber-950/30 border-b border-amber-200 dark:border-amber-900/50 text-[12px] text-amber-800 dark:text-amber-200 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <AlertCircle className="w-4 h-4 text-amber-500 shrink-0" />
                        <span>Your conversation can continue, but personal memory is temporarily unavailable.</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setMemoryUnavailable(false)}
                        className="h-8 px-2 text-[12px] font-semibold shrink-0 cursor-pointer"
                      >
                        Dismiss
                      </button>
                    </div>
                  )}

                  {languageBanner && (
                    <div className="shrink-0 px-4 sm:px-6 py-2 bg-[#7551E8]/8 border-b border-[#7551E8]/20 text-[12px] font-medium text-[#5B36D6] dark:text-[#C8B9FF] flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <Globe2 className="w-3.5 h-3.5 shrink-0" />
                        <span className="truncate">{languageBanner}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setLanguageBanner(null)}
                        className="text-[12px] font-semibold hover:underline shrink-0 cursor-pointer"
                      >
                        Dismiss
                      </button>
                    </div>
                  )}

                  {pendingPrefSuggestion && (
                    <div className="shrink-0 px-4 sm:px-6 py-2.5 bg-[#7551E8]/[0.07] dark:bg-[#7551E8]/18 border-b border-[#7551E8]/25 text-[12.5px] text-[#1B1636] dark:text-slate-100 flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <Globe2 className="w-4 h-4 text-[#7551E8] dark:text-[#C8B9FF] shrink-0" />
                        <span className="leading-snug">{pendingPrefSuggestion.reason}</span>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={async () => {
                            const sug = pendingPrefSuggestion;
                            setPendingPrefSuggestion(null);
                            if (sug.learningLanguage) {
                              await handleUpdateTargetLanguage(sug.learningLanguage);
                            }
                            if (sug.explanationLanguage) {
                              await handleChangeExplanationLanguage(sug.explanationLanguage);
                            }
                            showLearnToast('Language preferences updated.', 'info');
                          }}
                          className="h-7 px-3 rounded-lg bg-[#7551E8] text-white text-[12px] font-semibold hover:bg-[#6441d6] cursor-pointer transition-colors"
                        >
                          Save preference
                        </button>
                        <button
                          type="button"
                          onClick={() => setPendingPrefSuggestion(null)}
                          className="h-7 px-2.5 rounded-lg text-[12px] font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-200/60 dark:hover:bg-[#251E54] cursor-pointer transition-colors"
                        >
                          Keep current
                        </button>
                      </div>
                    </div>
                  )}

                  {sessionSummary && (
                    <div className="shrink-0 px-4 sm:px-6 py-2 bg-emerald-500/10 border-b border-emerald-500/20 text-[12px] text-emerald-700 dark:text-emerald-300 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                        <span className="truncate">{sessionSummary}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setSessionSummary(null)}
                        className="text-emerald-600 hover:underline font-semibold shrink-0 cursor-pointer"
                      >
                        Dismiss
                      </button>
                    </div>
                  )}

              {/* Scrollable Message Stream */}
              <div className="flex-1 min-h-0 px-3 sm:px-6 py-5 sm:py-7 overflow-y-auto scroll-touch bg-gradient-to-b from-[#FAF8FF] via-[#FCFBFF] to-[#F8FAFC] dark:from-[#0F0C2B] dark:via-[#110D2F] dark:to-[#0E0B26]">
                <div className="max-w-3xl mx-auto w-full space-y-5 min-h-full flex flex-col">
                {coachMessages.length === 0 && !streamingReply ? (
                  activeScenario ? (
                    <div className="flex-1 flex flex-col items-center justify-center text-center py-8 px-4 space-y-4">
                      <AnimatedNixRobot
                        state={isCoachThinking ? 'thinking' : 'idle'}
                        size="lg"
                        personality={robotPersonality}
                        interactive={true}
                        onTap={() => setShowNixIntroPopover(true)}
                        ariaLabel="Meet NixCoach — open quick guide"
                      />
                      <div className="space-y-1.5 max-w-md">
                        <p className="text-[12px] font-medium text-[#7551E8] dark:text-[#C8B9FF]">
                          Roleplay · {activeScenario.role} · {activeScenario.level}
                        </p>
                        <h3 className="text-[20px] font-semibold tracking-tight text-[#1B1636] dark:text-white">
                          {activeScenario.title}
                        </h3>
                        <p className="text-[13.5px] text-slate-500 dark:text-slate-400 leading-relaxed">
                          {activeScenario.description}
                        </p>
                      </div>
                      {!isCoachThinking && (
                        <div className="pt-1">
                          <Button
                            variant="primary"
                            size="md"
                            onClick={() => handleStartScenario(activeScenario)}
                          >
                            Begin Roleplay
                          </Button>
                        </div>
                      )}
                    </div>
                  ) : (
                    (() => {
                      const shortLevel = formatLevelLabel(coachLevel).replace(/\s*\(.*\)/, '');
                      const hasDistinctExplainLang =
                        effectiveExplanationLang.name.toLowerCase() !== coachLanguage.toLowerCase();
                      const starterList = [
                        `Correct my grammar and explain why in ${effectiveExplanationLang.name}`,
                        `Check a short ${coachLanguage} message before I send it`,
                        vocabulary.length > 0
                          ? `Quiz me on my saved ${coachLanguage} words`
                          : `Let's practice a friendly ${shortLevel} ${coachLanguage} conversation`,
                      ];
                      return (
                        <div className="flex-1 flex flex-col items-center justify-center text-center py-3 sm:py-10 px-2 sm:px-4 space-y-3.5 sm:space-y-5">
                          <AnimatedNixRobot
                            state={isCoachThinking ? 'thinking' : robotState === 'listening' ? 'listening' : 'welcome'}
                            size="lg"
                            personality={robotPersonality}
                            interactive={true}
                            onTap={() => setShowNixIntroPopover(true)}
                            ariaLabel="Meet NixCoach — click for a quick guide"
                          />
                          <div className="space-y-1.5 sm:space-y-2 max-w-lg">
                            <h3 className="text-[20px] sm:text-[24px] font-semibold tracking-tight text-[#1B1636] dark:text-white leading-tight">
                              Hi! I&apos;m NixCoach.
                            </h3>
                            <p className="text-[13.5px] sm:text-[14px] text-slate-600 dark:text-slate-300 leading-relaxed text-balance">
                              Tell me what you want to learn in your own words — grammar, writing,
                              speaking, translation, or a quick quiz.
                            </p>
                            <p className="text-[12px] text-slate-500 dark:text-slate-400 pt-0.5">
                              {coachLanguage} · {formatLevelLabel(coachLevel)}
                              {hasDistinctExplainLang ? ` · Explanations in ${effectiveExplanationLang.name}` : ''}
                            </p>
                          </div>
                          <div className="grid grid-cols-1 lg:grid-cols-3 gap-2 sm:gap-2.5 w-full max-w-3xl pt-0.5 sm:pt-1">
                            {starterList.map(suggestion => (
                              <button
                                key={suggestion}
                                type="button"
                                onClick={() => handleSendCoachMessage(suggestion)}
                                className="group min-h-[46px] sm:min-h-[54px] px-3.5 sm:px-4 py-2.5 sm:py-3.5 rounded-2xl bg-white dark:bg-[#161238] border border-slate-200/85 dark:border-[#2A225E] hover:border-[#7551E8]/60 hover:bg-[#FAF8FF] dark:hover:bg-[#1D1847] shadow-[0_1px_2px_rgba(27,22,54,0.03)] hover:shadow-[0_4px_12px_rgba(117,81,232,0.08)] text-[12.5px] font-medium text-[#1B1636] dark:text-slate-200 cursor-pointer text-left leading-snug transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7551E8]"
                              >
                                {suggestion}
                              </button>
                            ))}
                          </div>
                        </div>
                      );
                    })()
                  )
                ) : (
                  coachMessages.map(msg => {
                    const isUser = msg.role === 'user';
                    return (
                      <div
                        key={msg.id}
                        className={`flex flex-col ${isUser ? 'items-end' : 'items-start'} space-y-2`}
                      >
                        {isUser ? (
                          <div className="max-w-[88%] sm:max-w-[76%] flex items-end gap-2.5">
                            <div className="space-y-1 flex flex-col items-end">
                              <div className="rounded-2xl rounded-tr-sm px-4 py-3 text-[14px] leading-[1.6] bg-[#7551E8] text-white shadow-[0_1px_3px_rgba(117,81,232,0.18)]">
                                <p
                                  dir={detectTextDirection(msg.content)}
                                  className={`whitespace-pre-wrap break-words ${detectTextDirection(msg.content) === 'rtl' ? 'text-right' : 'text-left'}`}
                                >
                                  {msg.content}
                                </p>
                              </div>
                              <span className="text-[11px] text-slate-400 dark:text-slate-500 tabular-nums px-1">
                                You · {msg.timestamp}
                              </span>
                            </div>
                            <span className="shrink-0 mb-5 hidden sm:inline-flex">
                              <Avatar
                                src={userProfile?.photoURL || currentUser?.photoURL || currentUser?.avatar}
                                name={userProfile?.displayName || currentUser?.displayName || currentUser?.name || 'You'}
                                size="xs"
                                isOnline={false}
                              />
                            </span>
                          </div>
                        ) : (
                          <div className="max-w-[94%] sm:max-w-[82%] space-y-1.5">
                            <div className="flex items-center justify-between gap-3 px-0.5">
                              <span className="inline-flex items-center gap-2 text-[12px] font-semibold text-[#1B1636] dark:text-slate-200 min-w-0 truncate">
                                <AnimatedNixRobot
                                  state={speakingMessageId === msg.id ? 'speaking' : 'idle'}
                                  size="xs"
                                  personality={robotPersonality}
                                  interactive={true}
                                  onTap={() => setShowNixIntroPopover(true)}
                                  ariaLabel="Open NixCoach guide"
                                />
                                <span>NixCoach</span>
                                <span className="text-[11px] font-normal text-slate-400 dark:text-slate-500 tabular-nums">
                                  · {msg.timestamp}
                                </span>
                              </span>
                              <div className="flex items-center gap-0.5 shrink-0">
                                <PronunciationButton
                                  text={msg.content}
                                  language={coachLanguage}
                                  size="sm"
                                  className="min-w-[30px] min-h-[30px]"
                                  onPlayingChange={playing =>
                                    setSpeakingMessageId(prev =>
                                      playing ? msg.id : prev === msg.id ? null : prev
                                    )
                                  }
                                />
                                <button
                                  type="button"
                                  onClick={() => handleCopyCoachMessage(msg.id, msg.content)}
                                  aria-label={copiedMsgId === msg.id ? 'Copied message' : 'Copy message'}
                                  title={copiedMsgId === msg.id ? 'Copied' : 'Copy'}
                                  className="h-7 px-2 rounded-md text-[12px] font-medium text-slate-500 dark:text-slate-400 hover:text-[#7551E8] hover:bg-[#F3F0FF] dark:hover:bg-[#1E184A] inline-flex items-center gap-1 cursor-pointer transition-colors"
                                >
                                  {copiedMsgId === msg.id ? (
                                    <>
                                      <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                                      <span className="hidden sm:inline text-emerald-600 dark:text-emerald-400">Copied</span>
                                    </>
                                  ) : (
                                    <>
                                      <Copy className="w-3.5 h-3.5" />
                                      <span className="hidden sm:inline">Copy</span>
                                    </>
                                  )}
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setInspectText(msg.content)}
                                  className="h-7 px-2 rounded-md text-[12px] font-medium text-slate-500 dark:text-slate-400 hover:text-[#7551E8] hover:bg-[#F3F0FF] dark:hover:bg-[#1E184A] cursor-pointer transition-colors"
                                >
                                  Explain
                                </button>
                              </div>
                            </div>
                            <div className="rounded-2xl rounded-tl-sm px-4 py-3.5 text-[14px] leading-[1.65] bg-white dark:bg-[#161238] text-[#1B1636] dark:text-slate-100 border border-slate-200/85 dark:border-[#2A225E] shadow-[0_1px_2px_rgba(27,22,54,0.03)]">
                              <p
                                dir={detectTextDirection(msg.content)}
                                className={`whitespace-pre-wrap break-words ${detectTextDirection(msg.content) === 'rtl' ? 'text-right' : 'text-left'}`}
                              >
                                {msg.content}
                              </p>
                            </div>
                          </div>
                        )}

                        {/* Adaptation Reason & Grammar Correction or Tip */}
                        {!isUser && (msg.adaptationReason || msg.correction || msg.grammarTip) && (
                          <div className="max-w-[92%] sm:max-w-[78%] w-full space-y-1.5">
                            {msg.adaptationReason && (
                              <p className="text-[11px] text-slate-500 dark:text-slate-400 px-1">
                                {msg.adaptationReason}
                              </p>
                            )}
                            {msg.correction && (
                              <div className="p-3 rounded-2xl bg-emerald-50/80 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/50 text-xs text-slate-700 dark:text-slate-200">
                                <span className="font-bold text-emerald-700 dark:text-emerald-400 block mb-0.5">
                                  Natural correction
                                </span>
                                <span
                                  dir={detectTextDirection(msg.correction)}
                                  className={`block ${detectTextDirection(msg.correction) === 'rtl' ? 'text-right' : 'text-left'}`}
                                >
                                  {msg.correction}
                                </span>
                              </div>
                            )}
                            {msg.grammarTip && (
                              <div className="p-3 rounded-2xl bg-[#7655F6]/5 border border-[#7655F6]/20 text-xs text-slate-700 dark:text-slate-300">
                                <span className="font-bold text-[#7655F6] dark:text-[#C4B5FD] block mb-0.5">
                                  Tip
                                </span>
                                <span
                                  dir={detectTextDirection(msg.grammarTip)}
                                  className={`block ${detectTextDirection(msg.grammarTip) === 'rtl' ? 'text-right' : 'text-left'}`}
                                >
                                  {msg.grammarTip}
                                </span>
                              </div>
                            )}
                          </div>
                        )}

                        {/* Interactive Practice Exercise Card */}
                        {!isUser && msg.practiceExercise && (
                          <div className="max-w-[95%] sm:max-w-[82%] w-full p-3.5 sm:p-4 rounded-2xl bg-white dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] space-y-3 text-xs">
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-bold text-slate-900 dark:text-white">
                                Quick Practice Check
                              </span>
                              {msg.practiceExercise.hint && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    setRevealedHints(prev => ({ ...prev, [msg.id]: !prev[msg.id] }))
                                  }
                                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#7655F6] dark:text-[#C4B5FD] hover:underline cursor-pointer"
                                >
                                  <HelpCircle className="w-3.5 h-3.5" />
                                  <span>{revealedHints[msg.id] ? 'Hide Hint' : 'Show Hint'}</span>
                                </button>
                              )}
                            </div>

                            <p
                              dir={detectTextDirection(msg.practiceExercise.question)}
                              className={`text-sm font-medium text-slate-800 dark:text-slate-100 leading-snug ${detectTextDirection(msg.practiceExercise.question) === 'rtl' ? 'text-right' : 'text-left'}`}
                            >
                              {msg.practiceExercise.question}
                            </p>

                            {revealedHints[msg.id] && msg.practiceExercise.hint && (
                              <p
                                dir={detectTextDirection(msg.practiceExercise.hint)}
                                className={`text-xs text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-[#18143F] p-2.5 rounded-xl border border-slate-200/80 dark:border-[#2B2363] ${detectTextDirection(msg.practiceExercise.hint) === 'rtl' ? 'text-right' : 'text-left'}`}
                              >
                                Hint: {msg.practiceExercise.hint}
                              </p>
                            )}

                            {msg.practiceExercise.options && msg.practiceExercise.options.length > 0 ? (
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                                {msg.practiceExercise.options.map((opt, idx) => {
                                  const selected = exerciseAnswers[msg.id] === opt;
                                  return (
                                    <button
                                      key={idx}
                                      type="button"
                                      onClick={() =>
                                        setExerciseAnswers(prev => ({ ...prev, [msg.id]: opt }))
                                      }
                                      className={`min-h-[44px] sm:min-h-[40px] px-3 py-2 rounded-xl text-left font-medium border transition-colors cursor-pointer ${
                                        selected
                                          ? 'bg-[#7655F6] text-white border-[#7655F6]'
                                          : 'bg-slate-50 dark:bg-[#18143F] text-slate-700 dark:text-slate-200 border-slate-200 dark:border-[#2B2363] hover:border-[#7655F6]/60'
                                      }`}
                                    >
                                      {opt}
                                    </button>
                                  );
                                })}
                              </div>
                            ) : (
                              <input
                                type="text"
                                value={exerciseAnswers[msg.id] || ''}
                                onChange={e =>
                                  setExerciseAnswers(prev => ({ ...prev, [msg.id]: e.target.value }))
                                }
                                placeholder="Type your answer..."
                                className="w-full min-h-[44px] px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] text-xs text-slate-900 dark:text-white focus:border-[#7655F6] focus:outline-none"
                              />
                            )}

                            <div className="flex flex-wrap items-center gap-2">
                              <Button
                                type="button"
                                variant="primary"
                                size="sm"
                                disabled={!(exerciseAnswers[msg.id] || '').trim()}
                                onClick={() =>
                                  handleCheckInlineExercise(msg.id, msg.practiceExercise!)
                                }
                                className="min-h-[44px] sm:min-h-[40px] px-3.5 text-xs"
                              >
                                {msg.practiceExercise.correctAnswer ? 'Check Answer' : 'Send to Teacher'}
                              </Button>
                              {exerciseResults[msg.id]?.checked && !exerciseResults[msg.id].isCorrect && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleSendCoachMessage(
                                      `I answered "${exerciseAnswers[msg.id]}" for "${msg.practiceExercise?.question}". Can you explain why?`
                                    )
                                  }
                                  className="min-h-[44px] sm:min-h-[40px] px-3 rounded-xl text-xs font-semibold text-[#7655F6] hover:bg-[#7655F6]/10 cursor-pointer"
                                >
                                  Ask Teacher to Explain
                                </button>
                              )}
                            </div>

                            {exerciseResults[msg.id]?.checked && (
                              <div
                                className={`p-3 rounded-xl border text-xs ${
                                  exerciseResults[msg.id].isCorrect
                                    ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-800 dark:text-emerald-200'
                                    : 'bg-amber-500/10 border-amber-500/30 text-amber-900 dark:text-amber-200'
                                }`}
                              >
                                <span className="font-bold flex items-center gap-1.5 mb-0.5">
                                  {exerciseResults[msg.id].isCorrect ? (
                                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                                  ) : (
                                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                                  )}
                                  {exerciseResults[msg.id].isCorrect ? 'Correct' : 'Review needed'}
                                </span>
                                <p>{exerciseResults[msg.id].feedback}</p>
                              </div>
                            )}
                          </div>
                        )}

                        {/* Structured Writing Review Card */}
                        {!isUser && msg.writingReview && (
                          <div className="max-w-[95%] sm:max-w-[85%] w-full p-3.5 sm:p-4 rounded-2xl bg-white dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] space-y-2.5 text-xs">
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                                <PenTool className="w-3.5 h-3.5 text-[#7958F5]" />
                                Writing Feedback
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  handleNavigateCoachAction({
                                    id: 'open_writing_eval',
                                    destination: 'writing_evaluator',
                                    label: 'Open Writing Evaluator',
                                    writingPrompt: msg.writingReview?.suggestedWritingPrompt,
                                    writingActivityType: msg.writingReview?.suggestedActivityType,
                                  })
                                }
                                className="text-xs font-semibold text-[#7958F5] hover:underline cursor-pointer"
                              >
                                Open Writing Evaluator
                              </button>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                              <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-[#18143F] border border-slate-200/70 dark:border-[#2B2363]">
                                <span className="text-[11px] font-semibold text-slate-500 block mb-0.5">
                                  Original
                                </span>
                                <p className="text-slate-700 dark:text-slate-300">{msg.writingReview.original}</p>
                              </div>
                              <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/25">
                                <span className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400 block mb-0.5">
                                  Corrected
                                </span>
                                <p className="text-slate-900 dark:text-white font-medium">{msg.writingReview.corrected}</p>
                              </div>
                            </div>
                            {msg.writingReview.improvedVersion && (
                              <div className="p-2.5 rounded-xl bg-[#7958F5]/5 border border-[#7958F5]/20">
                                <span className="text-[11px] font-semibold text-[#7958F5] dark:text-[#a085ff] block mb-0.5">
                                  More Natural Version
                                </span>
                                <p className="text-slate-800 dark:text-slate-100">{msg.writingReview.improvedVersion}</p>
                              </div>
                            )}
                            {msg.writingReview.grammarNotes?.length > 0 && (
                              <p className="text-[11px] text-slate-600 dark:text-slate-300">
                                Grammar notes: {msg.writingReview.grammarNotes.join(' · ')}
                              </p>
                            )}
                            {msg.writingReview.vocabularyUpgrades?.length > 0 && (
                              <p className="text-[11px] text-slate-600 dark:text-slate-300">
                                Vocabulary upgrades: {msg.writingReview.vocabularyUpgrades.join(' · ')}
                              </p>
                            )}
                          </div>
                        )}

                        {/* Generated Vocabulary Cards */}
                        {!isUser && msg.keyVocabulary && msg.keyVocabulary.length > 0 && (
                          <div className="max-w-[95%] sm:max-w-[85%] w-full space-y-2 pt-1">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                              {msg.keyVocabulary.map((v, i) => {
                                const isSaved = isVocabAlreadySaved(v.word, coachLanguage);
                                const status = savingVocabStatus[v.word] || (isSaved ? 'saved' : 'idle');
                                const err = vocabErrors[v.word];

                                return (
                                  <div
                                    key={i}
                                    className="p-3 rounded-2xl bg-white dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] text-xs flex flex-col justify-between space-y-2"
                                  >
                                    <div>
                                      <div className="flex items-start justify-between gap-2">
                                        <div>
                                          <span className="font-bold text-slate-900 dark:text-white text-sm block">
                                            {v.word}
                                          </span>
                                          {v.pronunciation && (
                                            <span className="text-[11px] font-mono text-[#7655F6] dark:text-[#C4B5FD] block">
                                              {v.pronunciation}
                                            </span>
                                          )}
                                        </div>
                                        <PronunciationButton text={v.word} language={coachLanguage} size="sm" />
                                      </div>

                                      <p className="text-xs text-slate-600 dark:text-slate-300 font-medium mt-1">
                                        {v.meaning}
                                      </p>

                                      {v.example && (
                                        <p className="mt-1.5 text-[11px] text-slate-500 dark:text-slate-400 italic">
                                          "{v.example}"
                                        </p>
                                      )}
                                      {err && <p className="text-[10px] text-rose-500 mt-1">{err}</p>}
                                    </div>

                                    <div className="pt-2 border-t border-slate-100 dark:border-[#2B2363]/60 flex items-center justify-end">
                                      {isSaved ? (
                                        <button
                                          type="button"
                                          onClick={() => handleUnsaveVocab(v.word, coachLanguage)}
                                          className="min-h-[44px] sm:min-h-[40px] px-3 py-1 rounded-xl text-xs font-bold bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800 cursor-pointer flex items-center gap-1"
                                        >
                                          <Check className="w-3.5 h-3.5" />
                                          <span>Saved</span>
                                        </button>
                                      ) : (
                                        <button
                                          type="button"
                                          disabled={status === 'saving'}
                                          onClick={() => handleQuickSaveVocab(v)}
                                          className="min-h-[44px] sm:min-h-[40px] px-3 py-1 rounded-xl text-xs font-bold bg-[#7655F6] text-white hover:bg-[#6240E8] cursor-pointer flex items-center gap-1"
                                        >
                                          <BookmarkPlus className="w-3.5 h-3.5" />
                                          <span>{status === 'saving' ? 'Saving...' : 'Save Word'}</span>
                                        </button>
                                      )}
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        )}

                        {/* Grounded NixTalk Lesson & Practice Deep Links */}
                        {!isUser && msg.recommendedActions && msg.recommendedActions.length > 0 && (
                          <div className="max-w-[95%] sm:max-w-[82%] flex flex-wrap gap-1.5 pt-1">
                            {msg.recommendedActions.map(action => (
                              <button
                                key={action.id}
                                type="button"
                                onClick={() => handleNavigateCoachAction(action)}
                                title={action.reason}
                                className="min-h-[44px] sm:min-h-[40px] px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#7655F6]/8 hover:bg-[#7655F6]/15 text-[#5b3bd6] dark:text-[#b8a5ff] border border-[#7655F6]/25 inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                              >
                                <span>{action.label}</span>
                                <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                              </button>
                            ))}
                          </div>
                        )}

                        {/* Suggested Follow-up Phrases */}
                        {!isUser && msg.suggestedNextPhrases && msg.suggestedNextPhrases.length > 0 && (
                          <div className="max-w-[95%] sm:max-w-[78%] flex flex-wrap gap-1.5 pt-1">
                            {msg.suggestedNextPhrases.map((phrase, i) => (
                              <button
                                key={i}
                                type="button"
                                disabled={isCoachThinking}
                                onClick={() => handleSendCoachMessage(phrase)}
                                className="min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-medium bg-white hover:bg-[#7655F6]/10 dark:bg-[#130F35] dark:hover:bg-[#2A225E] border border-slate-200 dark:border-[#2A225E] text-slate-700 dark:text-slate-200 transition-colors cursor-pointer disabled:opacity-50 text-left"
                              >
                                {phrase}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })
                )}

                {isCoachThinking && (
                  streamingReply ? (
                    <div
                      className="flex flex-col items-start gap-1.5"
                      data-testid="coach-streaming-bubble"
                      role="status"
                      aria-live="polite"
                    >
                      <div className="flex items-center gap-2 px-1">
                        <AnimatedNixRobot
                          state="speaking"
                          size="xs"
                          personality={robotPersonality}
                          interactive={false}
                        />
                        <span className="text-[12px] font-semibold text-[#5B36D6] dark:text-[#C8B9FF]">
                          NixCoach
                        </span>
                        <span className="text-[11px] text-slate-400 dark:text-slate-500">
                          · replying…
                        </span>
                      </div>
                      <div className="max-w-[92%] sm:max-w-[82%] rounded-2xl rounded-tl-sm px-4 py-3.5 text-[14px] leading-[1.65] bg-white dark:bg-[#141033] text-[#1B1636] dark:text-slate-100 border border-slate-200/90 dark:border-[#251E54]">
                        <p
                          dir={detectTextDirection(streamingReply)}
                          className={`whitespace-pre-wrap break-words ${detectTextDirection(streamingReply) === 'rtl' ? 'text-right' : 'text-left'}`}
                        >
                          {streamingReply}
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div
                      role="status"
                      aria-live="polite"
                      className="flex flex-col items-start gap-1.5"
                    >
                      <div className="flex items-center gap-2 px-0.5">
                        <AnimatedNixRobot
                          state="thinking"
                          size="xs"
                          personality={robotPersonality}
                          interactive={false}
                        />
                        <span className="text-[12px] font-semibold text-[#5B36D6] dark:text-[#C8B9FF]">
                          NixCoach
                        </span>
                      </div>
                      <div className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-2xl rounded-tl-sm bg-white dark:bg-[#161238] border border-slate-200/85 dark:border-[#2A225E] shadow-[0_1px_2px_rgba(27,22,54,0.03)] text-[13px] text-slate-600 dark:text-slate-300">
                        <span className="inline-flex items-center gap-1" aria-hidden="true">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#7551E8] nix-thinking-dot" />
                          <span
                            className="w-1.5 h-1.5 rounded-full bg-[#7551E8] nix-thinking-dot"
                            style={{ animationDelay: '0.18s' }}
                          />
                          <span
                            className="w-1.5 h-1.5 rounded-full bg-[#7551E8] nix-thinking-dot"
                            style={{ animationDelay: '0.36s' }}
                          />
                        </span>
                        <span>{aiStatusNotice || `Thinking in ${coachLanguage}...`}</span>
                      </div>
                    </div>
                  )
                )}

                {stoppedNotice && !isCoachThinking && !coachError && (
                  <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] text-xs text-slate-600 dark:text-slate-300 flex items-center justify-between gap-2 max-w-xs">
                    <span>{stoppedNotice}</span>
                    <button
                      type="button"
                      onClick={() => setStoppedNotice(null)}
                      aria-label="Dismiss notice"
                      className="text-slate-400 hover:text-slate-600 cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}

                {coachError && (
                  <div className="p-3.5 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/50 text-xs text-rose-700 dark:text-rose-300 flex items-center justify-between gap-3 my-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <AlertCircle className="w-4 h-4 text-rose-500 shrink-0" />
                      <span className="break-words">{coachError}</span>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          if (lastFailedPrompt === '[START_SCENARIO]' && activeScenario) {
                            handleStartScenario(activeScenario);
                          } else if (lastFailedPrompt) {
                            handleSendCoachMessage(lastFailedPrompt, true);
                          } else {
                            const lastMsg = coachMessages.filter(m => m.role === 'user').slice(-1)[0]?.content;
                            if (lastMsg) handleSendCoachMessage(lastMsg, true);
                          }
                        }}
                        className="min-h-[44px] text-xs shrink-0 border-rose-200 text-rose-700 hover:bg-rose-100 dark:border-rose-800 dark:text-rose-300"
                      >
                        Retry
                      </Button>
                      <button
                        type="button"
                        onClick={() => setCoachError(null)}
                        aria-label="Dismiss error"
                        className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg text-rose-500 hover:bg-rose-100 dark:hover:bg-rose-900/40 cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}
                <div ref={coachEndRef} />
                </div>
              </div>

              {/* Docked Message Composer */}
              <form
                onSubmit={e => {
                  e.preventDefault();
                  handleSendCoachMessage();
                }}
                className="shrink-0 px-2.5 sm:px-6 pt-2.5 pb-[max(0.875rem,env(safe-area-inset-bottom))] sm:py-3.5 border-t border-slate-200/80 dark:border-[#251E54] bg-white/95 dark:bg-[#141033]/95"
              >
                {isListeningVoice && (
                  <p className="max-w-3xl mx-auto mb-1.5 text-[12px] font-medium text-rose-600 dark:text-rose-400 flex items-center gap-1.5 px-1">
                    <Mic className="w-3.5 h-3.5 shrink-0" />
                    <span>Listening... tap the microphone button to stop.</span>
                  </p>
                )}
                <div className="max-w-3xl mx-auto flex items-end gap-1.5 sm:gap-2 rounded-2xl bg-[#FAF9FE] dark:bg-[#0D0A24] border border-slate-200/90 dark:border-[#2B2361] hover:border-[#7551E8]/45 p-1.5 sm:p-2 shadow-[0_1px_3px_rgba(27,22,54,0.04)] focus-within:bg-white dark:focus-within:bg-[#110C2E] focus-within:border-[#7551E8] focus-within:ring-2 focus-within:ring-[#7551E8]/15 transition-all">
                  <button
                    type="button"
                    onClick={handleToggleVoiceInput}
                    aria-label={isListeningVoice ? 'Stop voice input' : 'Voice input'}
                    aria-pressed={isListeningVoice}
                    title={isListeningVoice ? 'Stop voice input' : 'Voice input'}
                    className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7551E8] ${
                      isListeningVoice
                        ? 'bg-rose-500 text-white hover:bg-rose-600'
                        : 'text-slate-500 dark:text-slate-400 hover:text-[#7551E8] hover:bg-[#EFEAFF] dark:hover:bg-[#1E184A]'
                    }`}
                  >
                    {isListeningVoice ? <MicOff className="w-[18px] h-[18px]" /> : <Mic className="w-[18px] h-[18px]" />}
                  </button>

                  <textarea
                    ref={coachTextareaRef}
                    rows={1}
                    maxLength={2500}
                    placeholder={
                      teachingMode === 'writing'
                        ? 'Paste text to improve...'
                        : teachingMode === 'grammar'
                        ? 'Ask a grammar question...'
                        : teachingMode === 'vocabulary'
                        ? 'Ask for new words...'
                        : 'Message NixCoach...'
                    }
                    value={coachInput}
                    dir={coachInput.trim() ? detectTextDirection(coachInput) : 'auto'}
                    onChange={handleCoachInputChange}
                    onKeyDown={e => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        if (!isCoachThinking && coachInput.trim()) {
                          handleSendCoachMessage();
                        }
                      }
                    }}
                    disabled={isCoachThinking}
                    className={`flex-1 min-w-0 max-h-32 min-h-[40px] py-2 px-1.5 text-[14px] leading-[22px] bg-transparent border-none focus:outline-none text-[#1B1636] dark:text-white placeholder-slate-400 resize-none overflow-y-auto ${coachInput.trim() && detectTextDirection(coachInput) === 'rtl' ? 'text-right' : 'text-left'}`}
                  />

                  {isCoachThinking ? (
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={handleCancelCoachRequest}
                      aria-label="Stop response"
                      className="h-9 sm:h-10 px-3 sm:px-4 rounded-xl whitespace-nowrap shrink-0 border-rose-300 text-rose-600 hover:bg-rose-50 dark:border-rose-800 dark:text-rose-300"
                    >
                      Stop
                    </Button>
                  ) : (
                    <button
                      type="submit"
                      disabled={!coachInput.trim()}
                      aria-label="Send message"
                      title="Send"
                      className="h-9 w-9 sm:h-10 sm:w-auto sm:px-4 rounded-xl bg-[#7551E8] hover:bg-[#6540DC] active:scale-[0.98] disabled:bg-[#7551E8]/35 disabled:text-white/80 disabled:cursor-not-allowed text-white text-[13px] font-semibold inline-flex items-center justify-center gap-1.5 transition-all cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7551E8] focus-visible:ring-offset-1"
                    >
                      <span className="hidden sm:inline">Send</span>
                      <Send className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
                    </button>
                  )}
                </div>
              </form>
                </div>
              )}
            </div>

            {/* Optional Collapsible Right-Side Study Panel */}
            <NixCoachStudyPanel
              isOpen={nixStudyPanelOpen}
              onClose={() => setNixStudyPanelOpen(false)}
              topic={coachTopic}
              scenarioTitle={activeScenario?.title}
              currentLessonTitle={academyProgressSummary.lastAccessedItem?.title || null}
              targetLanguage={coachLanguage}
              explanationLanguage={effectiveExplanationLang.name}
              personalityLabel={
                COACH_PERSONALITY_OPTIONS.find(o => o.id === coachPersonality)?.label || 'Teacher'
              }
              levelLabel={formatLevelLabel(coachLevel)}
              activeMode={teachingMode}
              learningObjectives={studyObjectives}
              sessionMessageCount={coachMessages.length}
              canSaveSession={canSaveActiveSession}
              courseCompletedLessons={academyProgressSummary.totalAcademyCompleted}
              courseTotalLessons={academyProgressSummary.totalAcademyItems}
              streakDays={currentStreakDays}
              todayMinutes={todayMinutesCount}
              vocabMastered={unifiedDashboard.overall.vocabMastered}
              vocabTotal={unifiedDashboard.overall.vocabTotal}
              vocabDue={unifiedDashboard.overall.vocabDueCount}
              grammarFocusTitle={grammarFocusTitle}
              grammarFocusMeta={grammarFocusMeta}
              suggestedExercises={suggestedExercises}
              onEditSession={() => setNixCoachView('settings')}
              onOpenView={handleSelectNixView}
              onSaveSession={handleSaveCurrentNixSession}
            />

          {/* Interactive NixCoach Introduction & Quick Guide Popover */}
          <NixCoachIntroPopover
            open={showNixIntroPopover}
            onClose={() => setShowNixIntroPopover(false)}
            targetLanguage={coachLanguage}
            explanationLanguage={effectiveExplanationLang.name}
            personalityLabel={
              COACH_PERSONALITY_OPTIONS.find(o => o.id === coachPersonality)?.label || 'Teacher'
            }
            levelLabel={formatLevelLabel(coachLevel)}
            onStartChat={() => setNixCoachView('chat')}
            onOpenHelp={() => setNixCoachView('help')}
            onOpenDashboard={() => setNixCoachView('dashboard')}
          />

          {/* Dedicated Companion Memory Manager Modal */}
          <CompanionMemoryModal
            isOpen={showMemoryModal}
            onClose={() => setShowMemoryModal(false)}
            memory={coachMemory}
            onAddItem={handleAddMemoryItem}
            onEditItem={handleEditMemoryItem}
            onDeleteItem={handleDeleteMemoryItem}
            onUpdateStyle={handleUpdatePreferredStyle}
            onClearAll={handleClearMemory}
          />

          {/* Clear Current Conversation Confirmation */}
          <Modal
            isOpen={showClearConversationConfirm}
            onClose={() => setShowClearConversationConfirm(false)}
            title="Clear Conversation Messages"
          >
            <div className="space-y-4 text-xs text-slate-600 dark:text-slate-300">
              <p>
                This clears messages in the current chat while keeping your personal memory and other saved chats.
              </p>
              <div className="flex items-center justify-end gap-2 pt-2">
                <Button variant="outline" size="sm" className="min-h-[44px]" onClick={() => setShowClearConversationConfirm(false)}>
                  Cancel
                </Button>
                <Button variant="primary" size="sm" className="min-h-[44px]" onClick={confirmClearCurrentConversation}>
                  Clear Messages
                </Button>
              </div>
            </div>
          </Modal>

          {/* Clear Memory Confirmation */}
          <Modal
            isOpen={showResetMemoryConfirm}
            onClose={() => setShowResetMemoryConfirm(false)}
            title="Reset AI Coach Memory"
          >
            <div className="space-y-4 text-xs text-slate-600 dark:text-slate-300">
              <p>
                This will clear the AI Companion's stored notes, goals, and frequent mistakes for your account.
              </p>
              <div className="flex items-center justify-end gap-2 pt-2">
                <Button variant="outline" size="sm" className="min-h-[44px]" onClick={() => setShowResetMemoryConfirm(false)}>
                  Cancel
                </Button>
                <Button variant="danger" size="sm" className="min-h-[44px]" onClick={handleClearMemory}>
                  Clear Memory
                </Button>
              </div>
            </div>
          </Modal>
          </div>
        );
      })()}

      {/* ==================================================== */}
      {/* TAB 1B: ENGLISH LEARNING ACADEMY                     */}
      {/* ==================================================== */}
      {activeTab === 'academy' && (
        <div className="flex-1 min-h-0 overflow-y-auto scroll-touch p-3 sm:p-5 lg:p-8">
          <React.Suspense
            fallback={
              <div className="py-16 flex flex-col items-center justify-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                <Loader2 className="w-6 h-6 animate-spin text-[#7958F5]" />
                <span>Loading English Academy...</span>
              </div>
            }
          >
            <EnglishAcademyHub
              userId={userId}
              selectedLevel={mapLearnLevelToAcademyLevel(coachLevel)}
              onChangeLevel={nextAcademyLevel => {
                const meta = getAcademyLevelMeta(nextAcademyLevel);
                handleLevelChange(meta.legacyLearnLevel);
              }}
              explanationLanguage={effectiveExplanationLang.name}
              explanationLanguageCode={effectiveExplanationLang.code}
              nativeLanguageCode={nativeLanguageCode}
              onChangeExplanationLanguage={async (langName, langCode) => {
                setNativeLanguage(langName);
                setNativeLanguageCode(langCode);
                const patch = {
                  preferredTranslationLanguage: langName,
                  preferredTranslationLanguageCode: langCode,
                  nativeLanguages: [langName],
                  nativeLanguageCode: langCode,
                };
                if (updateProfileData) {
                  await updateProfileData(patch).catch(() => {});
                }
                if (userId && userId !== 'user_current') {
                  await updateUserProfile(userId, patch).catch(() => {});
                }
              }}
              courseProgress={courseProgress}
              onProgressRecordUpdated={(docId, record) => {
                setCourseProgress(prev => ({
                  ...prev,
                  [docId]: {
                    ...(prev[docId] || {}),
                    ...record,
                  },
                }));
              }}
              vocabulary={vocabulary}
              testAttempts={testAttempts}
              adaptiveSnapshot={adaptiveSnapshot}
              unifiedDashboard={unifiedDashboard}
              coachMemory={coachMemory}
              onVocabularyStateUpdated={setVocabulary}
              initialTopicId={academyInitialTopicId}
              onClearInitialTopic={() => setAcademyInitialTopicId(null)}
              initialSkillTopicId={academySkillTopicId}
              onClearInitialSkillTopic={() => setAcademySkillTopicId(null)}
              initialThirtyDayId={academyThirtyDayId}
              onClearInitialThirtyDay={() => setAcademyThirtyDayId(null)}
              onQuickSaveVocabWord={async (word, meaning, example, initialStatus) => {
                return await handleQuickSaveVocab({
                  word,
                  meaning,
                  example,
                  targetLanguage: 'English',
                  initialStatus,
                });
              }}
              onDeleteVocabWord={async item => {
                setConfirmDeleteVocabItem(item);
              }}
              onEditVocabWord={handleOpenEditVocab}
              onOpenAddWordModal={() => {
                setEditingVocabItem(null);
                setNewWord('');
                setNewPartOfSpeech('');
                setNewMeaning('');
                setNewLang('English');
                setNewExample('');
                setNewNote('');
                setIsAddVocabModalOpen(true);
              }}
              onOpenCoachWithTopic={(promptText, level) => {
                const meta = getAcademyLevelMeta(level);
                if (coachLanguage.toLowerCase() === 'english') {
                  handleLevelChange(meta.legacyLearnLevel);
                }
                setActiveTab('coach');
                handleSendCoachMessage(promptText);
              }}
              onOpenVocabularyTab={() => setActiveTab('vocabulary')}
              onOpenVocabDueReview={() => {
                setPracticeInitialMode('vocab_quiz');
                setActiveTab('practice');
              }}
              onOpenWritingEvaluator={(promptTitle, activityType) => {
                setInitialWritingPrompt(promptTitle);
                setInitialWritingActivityType(activityType);
                setPracticeInitialMode('writing');
                setActiveTab('practice');
              }}
              onOpenDrillStudio={cat => {
                setPracticeInitialCategory(cat || 'all');
                setPracticeInitialMode('drills');
                setActiveTab('practice');
              }}
              onOpenProgressTab={() => setActiveTab('progress')}
              onOpenExamPrep={trackId => {
                if (trackId) setInitialExamTrackId(trackId);
                setActiveTab('exam_prep');
              }}
              onBackToLearn={() => setActiveTab('home')}
              activeDestination={academyDestination}
              onChangeDestination={setAcademyDestination}
            />
          </React.Suspense>
        </div>
      )}

      {/* ==================================================== */}
      {/* TAB 1C: SEPARATE IELTS & PTE EXAM PREP               */}
      {/* ==================================================== */}
      {activeTab === 'exam_prep' && (
        <div className="flex-1 min-h-0 overflow-y-auto scroll-touch p-3 sm:p-5 lg:p-8">
          <React.Suspense
            fallback={
              <div className="py-16 flex flex-col items-center justify-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                <Loader2 className="w-6 h-6 animate-spin text-[#7958F5]" />
                <span>Loading Exam Prep Workspace...</span>
              </div>
            }
          >
            <ExamPrepHub
              userId={userId}
              courseProgress={courseProgress}
              initialTrackId={initialExamTrackId}
              learnerLevel={mapLearnLevelToAcademyLevel(coachLevel)}
              explanationLanguage={effectiveExplanationLang.name}
              explanationLanguageCode={effectiveExplanationLang.code}
              adaptiveSnapshot={adaptiveSnapshot}
              testAttempts={testAttempts}
              vocabulary={vocabulary}
              writingEvaluations={writingEvaluations}
              onProgressRecordUpdated={(docId, record) => {
                setCourseProgress(prev => ({
                  ...prev,
                  [docId]: {
                    ...(prev[docId] || {}),
                    ...record,
                  },
                }));
              }}
              onOpenGrammarTopic={topicId => {
                setAcademyInitialTopicId(topicId);
                setAcademyDestination('grammar');
                setActiveTab('academy');
              }}
              onOpenSkillModule={area => {
                setAcademyDestination(
                  area === 'speaking' ||
                    area === 'writing' ||
                    area === 'listening' ||
                    area === 'reading'
                    ? area
                    : 'grammar'
                );
                setActiveTab('academy');
              }}
              onOpenDrillStudio={() => {
                setPracticeInitialMode('drills');
                setPracticeInitialCategory('all');
                setActiveTab('practice');
              }}
              onOpenVocabularyReview={() => {
                setPracticeInitialMode('vocab_quiz');
                setActiveTab('practice');
              }}
              onOpenWritingEvaluator={promptTitle => {
                setInitialWritingPrompt(promptTitle);
                setPracticeInitialMode('writing');
                setActiveTab('practice');
              }}
              onAskCoach={handleAskCoachFromExamPrep}
              onBackToAcademy={() => {
                setAcademyDestination('overview');
                setActiveTab('academy');
              }}
            />
          </React.Suspense>
        </div>
      )}

      {/* ==================================================== */}
      {/* TAB 2: VOCABULARY BUILDER STUDIO                     */}
      {/* ==================================================== */}
      {activeTab === 'vocabulary' && (
        <div className="flex-1 min-h-0 overflow-y-auto scroll-touch p-3 sm:p-5 lg:p-8">
          <div className="max-w-6xl mx-auto w-full">
            <React.Suspense
              fallback={
                <div className="py-16 flex flex-col items-center justify-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <Loader2 className="w-6 h-6 animate-spin text-[#7655F6]" />
                  <span>Loading Vocabulary Builder...</span>
                </div>
              }
            >
              <VocabularyBuilderView
                userId={userId}
                academyLevel={mapLearnLevelToAcademyLevel(coachLevel)}
                targetLanguage={coachLanguage}
                targetLanguageCode={targetLanguageCode}
                explanationLanguage={effectiveExplanationLang.name}
                explanationLanguageCode={effectiveExplanationLang.code}
                nativeLanguageCode={nativeLanguageCode}
                vocabulary={vocabulary}
                coachMemory={coachMemory}
                adaptiveSnapshot={adaptiveSnapshot}
                onQuickSaveVocabWord={async (word, meaning, example, initialStatus) => {
                  return await handleQuickSaveVocab({
                    word,
                    meaning,
                    example,
                    targetLanguage: coachLanguage,
                    initialStatus,
                  });
                }}
                onDeleteVocabWord={async item => {
                  setConfirmDeleteVocabItem(item);
                }}
                onEditVocabWord={handleOpenEditVocab}
                onOpenAddWordModal={() => {
                  setEditingVocabItem(null);
                  setNewWord('');
                  setNewPartOfSpeech('');
                  setNewMeaning('');
                  setNewLang(coachLanguage || 'English');
                  setNewExample('');
                  setNewNote('');
                  setIsAddVocabModalOpen(true);
                }}
                onVocabularyStateUpdated={setVocabulary}
                onAskAITeacher={promptText => {
                  setExamCoachContext(null);
                  setActiveTab('coach');
                  if (promptText) {
                    handleSendCoachMessage(promptText);
                  }
                }}
                onBackToLearn={() => setActiveTab('home')}
                initialSubtab="home"
              />
            </React.Suspense>
          </div>
        </div>
      )}

      {/* ==================================================== */}
      {/* TAB 3: PRACTICE HUB                                  */}
      {/* ==================================================== */}
      {activeTab === 'practice' && (
        <div className="flex-1 min-h-0 overflow-y-auto scroll-touch p-3 sm:p-5 lg:p-8">
          <div className="max-w-6xl mx-auto w-full">
            <React.Suspense
              fallback={
                <div className="py-16 flex flex-col items-center justify-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <Loader2 className="w-6 h-6 animate-spin text-[#7655F6]" />
                  <span>Loading Practice Studio...</span>
                </div>
              }
            >
              <LearnPracticeHub
                key={`${practiceInitialMode}_${practiceInitialCategory}_${initialWritingPrompt || ''}_${initialWritingActivityType || ''}`}
                initialMode={practiceInitialMode}
                initialDrillCategory={practiceInitialCategory}
                initialWritingPrompt={initialWritingPrompt}
                initialWritingActivityType={initialWritingActivityType}
                onClearWritingPrompt={() => {
                  setInitialWritingPrompt(undefined);
                  setInitialWritingActivityType(undefined);
                }}
                userId={userId}
                targetLanguage={coachLanguage}
                targetLanguageCode={targetLanguageCode}
                nativeLanguage={nativeLanguage}
                nativeLanguageCode={nativeLanguageCode}
                level={coachLevel}
                vocabulary={vocabulary}
                knownWeaknesses={[
                  ...(coachMemory?.frequentMistakes || []),
                  ...(coachMemory?.recentPracticeWeaknesses || []),
                  ...(learnerAnalytics?.weakGrammarTopics || []),
                ]}
                learnerAnalytics={learnerAnalytics}
                adaptiveSnapshot={adaptiveSnapshot}
                testAttempts={testAttempts}
                courses={filteredCourses}
                courseProgress={courseProgress}
                onCourseProgressUpdated={(courseId, lessonId, score) => {
                  setCourseProgress(prev => ({
                    ...prev,
                    [`${courseId}_${lessonId}`]: {
                      status: 'completed',
                      completedAt: new Date().toISOString(),
                      score,
                    },
                  }));
                }}
                onStartRoleplayInCoach={handleStartScenario}
                onPracticeToast={showLearnToast}
                onOpenAcademyTopic={topicId => {
                  setAcademyInitialTopicId(topicId);
                  setAcademyDestination('grammar');
                  setActiveTab('academy');
                }}
                onWritingMistakesCaptured={errors => {
                  if (!userId || userId === 'user_current' || !errors.length) return;
                  let nextMem = normalizeCompanionMemory(coachMemory || {}, userId);
                  for (const errText of errors.slice(0, 4)) {
                    nextMem = upsertCompanionMemoryItem(nextMem, 'mistake', errText, 'companion');
                  }
                  nextMem.recentPracticeWeaknesses = Array.from(
                    new Set([...errors.slice(0, 4), ...(nextMem.recentPracticeWeaknesses || [])])
                  ).slice(0, 10);
                  setCoachMemory(nextMem as CoachMemoryProfile);
                  saveCoachMemory(userId, nextMem).catch(() => {});
                }}
              />
            </React.Suspense>
          </div>
        </div>
      )}

      {/* ==================================================== */}
      {/* TAB 4: MY PROGRESS                                   */}
      {/* ==================================================== */}
      {activeTab === 'progress' && (
        <div className="flex-1 min-h-0 overflow-y-auto scroll-touch p-3 sm:p-5 lg:p-8">
          <div className="max-w-6xl mx-auto w-full space-y-8">
            <LearnProgressView
              metrics={genuineProgress}
              targetLanguage={coachLanguage}
              level={formatLevelLabel(coachLevel)}
              unifiedDashboard={unifiedDashboard}
              adaptiveSnapshot={adaptiveSnapshot}
              testAttempts={testAttempts}
              progressError={progressLoadError}
              onRefreshProgress={() => setProgressRefreshNonce(n => n + 1)}
              onStartCoach={() => setActiveTab('coach')}
              onOpenPractice={() => {
                setPracticeInitialMode('hub');
                setActiveTab('practice');
              }}
              onOpenAdaptiveTopic={topicId => {
                setAcademyInitialTopicId(topicId);
                setAcademyDestination('grammar');
                setActiveTab('academy');
              }}
              onOpenDrills={() => {
                setPracticeInitialMode('drills');
                setPracticeInitialCategory('all');
                setActiveTab('practice');
              }}
              onOpenDestination={handleOpenDashboardDestination}
              onOpenExamPrep={trackId => {
                if (trackId) setInitialExamTrackId(trackId);
                setActiveTab('exam_prep');
              }}
              onOpenQuizHistoryAction={handleOpenQuizHistoryAction}
            />

            <DailyPlanView
              userId={userId}
              nativeLanguage={nativeLanguage}
              targetLanguage={coachLanguage}
              level={coachLevel}
              personalContext={personalLearningContext}
              savedPlan={latestDailyPlan}
              onStartActivity={activity => handleNavigateCoachAction(activity)}
            />
          </div>
        </div>
      )}

      {/* ==================================================== */}
      {/* TAB 5: PRACTICE STANDINGS (REAL SERVER RANKING)      */}
      {/* ==================================================== */}
      {activeTab === 'leaderboard' && (
        <div className="flex-1 min-h-0 overflow-y-auto scroll-touch px-3 sm:px-6 lg:px-8 py-5 sm:py-6">
          <div className="max-w-6xl mx-auto w-full space-y-5">
            <div className="rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-lg font-bold text-[#25213D] dark:text-white flex items-center gap-2">
                  <Trophy className="w-5 h-5 text-amber-500" />
                  <span>Weekly Practice Standings</span>
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Ranked by verified study consistency, spoken practice hours, and active minutes
                </p>
              </div>
              <Button
                type="button"
                variant="outline"
                size="sm"
                leftIcon={<RefreshCw className="w-3.5 h-3.5" />}
                onClick={() => {
                  if (!userId || userId === 'user_current') return;
                  setLoadingLeaderboard(true);
                  fetchDiscoverLeaderboard()
                    .then(items => setLeaderboardItems(items))
                    .catch(err => setLeaderboardError(err?.message || 'Unable to refresh standings.'))
                    .finally(() => setLoadingLeaderboard(false));
                }}
                className="min-h-[44px] sm:min-h-[36px] shrink-0"
              >
                Refresh
              </Button>
            </div>

            {leaderboardError && (
              <div className="p-3.5 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-xs text-rose-600 dark:text-rose-400">
                {leaderboardError}
              </div>
            )}

            {loadingLeaderboard && leaderboardItems.length === 0 ? (
              <div className="py-12 text-center text-xs text-slate-400">
                Loading practice standings...
              </div>
            ) : leaderboardItems.length === 0 ? (
              <div className="py-12 px-6 text-center rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] space-y-2">
                <Trophy className="w-8 h-8 text-slate-400 mx-auto" />
                <h3 className="text-sm font-bold text-[#25213D] dark:text-white">
                  No verified activity standings yet
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
                  Practice in voice rooms, speaking drills, or AI Teacher sessions to record verified study minutes.
                </p>
              </div>
            ) : (
              <div className="rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] divide-y divide-slate-100 dark:divide-[#2B2363] overflow-hidden">
                {leaderboardItems.map(entry => {
                  const isMe = entry.uid === userId;
                  return (
                    <div
                      key={entry.uid}
                      className={`p-4 flex items-center justify-between gap-3 ${
                        isMe ? 'bg-[#7655F6]/5 dark:bg-[#7655F6]/15' : ''
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0 flex-1">
                        <div
                          className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs font-bold tabular-nums shrink-0 ${
                            entry.rank === 1
                              ? 'bg-amber-500/15 text-amber-600 dark:text-amber-400'
                              : entry.rank === 2
                              ? 'bg-slate-200 dark:bg-[#2B2363] text-slate-700 dark:text-slate-200'
                              : entry.rank === 3
                              ? 'bg-orange-500/15 text-orange-600 dark:text-orange-400'
                              : 'bg-slate-100 dark:bg-[#130F35] text-slate-500 dark:text-slate-400'
                          }`}
                        >
                          #{entry.rank}
                        </div>

                        <Avatar
                          src={entry.photoURL || ''}
                          name={entry.displayName}
                          size="sm"
                        />

                        <div className="min-w-0">
                          <div className="text-sm font-bold text-[#25213D] dark:text-white truncate">
                            {entry.countryFlag ? `${entry.countryFlag} ` : ''}
                            {entry.displayName}
                            {isMe ? ' (You)' : ''}
                          </div>
                          <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5 tabular-nums flex flex-wrap items-center gap-x-2">
                            <span className="inline-flex items-center gap-1">
                              <Flame className="w-3 h-3 text-amber-500" />
                              {entry.streakDays}d streak
                            </span>
                            <span aria-hidden="true">·</span>
                            <span className="inline-flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {entry.activeMinutes}m active
                            </span>
                            {entry.hoursSpoken > 0 && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span>{entry.hoursSpoken}h spoken</span>
                              </>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="text-right shrink-0 tabular-nums">
                        <div className="text-sm font-bold text-[#7655F6] dark:text-[#A085FF]">
                          {entry.score.toLocaleString()}
                        </div>
                        <div className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
                          pts
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Add / Edit Vocabulary Modal */}
      <Modal
        isOpen={isAddVocabModalOpen}
        onClose={() => setIsAddVocabModalOpen(false)}
        title={editingVocabItem ? 'Edit Vocabulary' : 'Add Word to Vocabulary'}
        description="Saved privately to your personal learning account."
      >
        <form onSubmit={handleSaveVocabForm} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Word or Phrase
            </label>
            <input
              type="text"
              placeholder="e.g. Nevertheless"
              value={newWord}
              onChange={e => setNewWord(e.target.value)}
              className="w-full min-h-[44px] text-sm px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] text-slate-900 dark:text-white focus:outline-none focus:border-[#7958F5]"
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Part of Speech (Optional)
              </label>
              <input
                type="text"
                placeholder="e.g. adverb, noun, verb"
                value={newPartOfSpeech}
                onChange={e => setNewPartOfSpeech(e.target.value)}
                className="w-full min-h-[44px] text-xs px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] text-slate-900 dark:text-white focus:outline-none focus:border-[#7958F5]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Language
              </label>
              <select
                value={newLang}
                onChange={e => setNewLang(e.target.value)}
                className="w-full min-h-[44px] text-xs px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] text-slate-900 dark:text-white"
              >
                {LANGUAGES.map(l => (
                  <option key={l.id} value={l.name}>
                    {l.flag} {l.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Meaning ({nativeLanguage})
            </label>
            <input
              type="text"
              placeholder="e.g. In spite of that; however"
              value={newMeaning}
              onChange={e => setNewMeaning(e.target.value)}
              className="w-full min-h-[44px] text-sm px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] text-slate-900 dark:text-white focus:outline-none focus:border-[#7958F5]"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Example Sentence (Optional)
            </label>
            <input
              type="text"
              placeholder="e.g. It rained; nevertheless, we enjoyed the walk."
              value={newExample}
              onChange={e => setNewExample(e.target.value)}
              className="w-full min-h-[44px] text-xs px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] text-slate-900 dark:text-white"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Personal Note (Optional)
            </label>
            <input
              type="text"
              placeholder="e.g. Formal transition word"
              value={newNote}
              onChange={e => setNewNote(e.target.value)}
              className="w-full min-h-[44px] text-xs px-3.5 py-2 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] text-slate-900 dark:text-white"
            />
          </div>

          <div className="pt-2 flex justify-end gap-2">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="min-h-[44px]"
              onClick={() => setIsAddVocabModalOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit" variant="primary" size="sm" className="min-h-[44px]" disabled={formSubmitting}>
              {formSubmitting ? 'Saving...' : editingVocabItem ? 'Update Word' : 'Save Word'}
            </Button>
          </div>
        </form>
      </Modal>

      {/* Inline Toast */}
      {learnToast && (
        <div
          className={`fixed bottom-20 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-2xl shadow-xl border text-xs font-semibold flex items-center gap-2 ${
            learnToast.type === 'error'
              ? 'bg-rose-600 text-white border-rose-500'
              : 'bg-slate-900 text-white border-slate-700'
          }`}
        >
          <span>{learnToast.text}</span>
          <button
            type="button"
            onClick={() => setLearnToast(null)}
            className="opacity-75 hover:opacity-100 cursor-pointer"
          >
            ×
          </button>
        </div>
      )}

      {/* Delete Conversation Confirm */}
      <Modal
        isOpen={Boolean(confirmDeleteConvId)}
        onClose={() => setConfirmDeleteConvId(null)}
        title="Delete Practice Conversation"
        description="This removes the selected AI Coach conversation thread from your history."
      >
        <div className="flex justify-end gap-2 pt-2">
          <Button variant="ghost" size="sm" className="min-h-[44px]" onClick={() => setConfirmDeleteConvId(null)}>
            Cancel
          </Button>
          <Button variant="danger" size="sm" className="min-h-[44px]" onClick={confirmDeleteConversation}>
            Delete
          </Button>
        </div>
      </Modal>

      {/* Delete Vocabulary Confirm */}
      <Modal
        isOpen={Boolean(confirmDeleteVocabItem)}
        onClose={() => setConfirmDeleteVocabItem(null)}
        title="Remove Vocabulary Word"
        description={
          confirmDeleteVocabItem
            ? `Remove "${confirmDeleteVocabItem.wordOrPhrase}" from your vocabulary notebook?`
            : ''
        }
      >
        <div className="flex justify-end gap-2 pt-2">
          <Button variant="ghost" size="sm" className="min-h-[44px]" onClick={() => setConfirmDeleteVocabItem(null)}>
            Cancel
          </Button>
          <Button variant="danger" size="sm" className="min-h-[44px]" onClick={confirmDeleteVocab}>
            Remove
          </Button>
        </div>
      </Modal>

      {/* Personal Daily Study Plan Modal (from AI Coach header) */}
      <Modal
        isOpen={showDailyPlanModal}
        onClose={() => setShowDailyPlanModal(false)}
        title="Your Personal Study Plan"
        description="Built from your NixTalk grammar progress, 30-day programme, vocabulary due dates, and writing notes."
      >
        <div className="max-h-[72dvh] overflow-y-auto scroll-touch pr-1">
          <DailyPlanView
            userId={userId}
            nativeLanguage={nativeLanguage}
            targetLanguage={coachLanguage}
            level={coachLevel}
            personalContext={personalLearningContext}
            savedPlan={latestDailyPlan}
            onStartActivity={activity => handleNavigateCoachAction(activity)}
          />
        </div>
      </Modal>

      {/* Speaking Practice Modal (when AI Teacher or Study Plan links to speaking) */}
      <Modal
        isOpen={Boolean(speakingPracticeTarget)}
        onClose={() => setSpeakingPracticeTarget(null)}
        title="Guided Speaking Practice"
        description="Speak the phrase aloud and review clarity and pronunciation feedback."
      >
        {speakingPracticeTarget && (
          <SpeakingPracticeWidget
            targetPhrase={speakingPracticeTarget.phrase}
            targetLanguage={coachLanguage}
            nativeLanguage={nativeLanguage}
            userId={userId}
            promptHint={speakingPracticeTarget.hint}
            onPracticeEvaluated={score => {
              triggerRobotEmotion(
                score >= 75 ? 'success' : 'encouraging',
                `Speaking check scored ${score}%!`,
                3500
              );
            }}
          />
        )}
      </Modal>

      {/* Deep Phrase AI Explanation Modal */}
      {inspectText && (
        <ConversationFeedbackModal
          isOpen={Boolean(inspectText)}
          onClose={() => setInspectText(null)}
          selectedText={inspectText}
          targetLanguage={coachLanguage}
          nativeLanguage={nativeLanguage}
          userId={userId}
        />
      )}
    </div>
  );
};
