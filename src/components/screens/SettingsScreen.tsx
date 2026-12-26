import React, { useEffect, useMemo, useRef, useState } from 'react';
import { MobileShellOverride } from '../layout/MobileTopBar';
import {
  Shield,
  Lock,
  Bell,
  Moon,
  Sun,
  GraduationCap,
  Mic,
  Search,
  User,
  Key,
  Eye,
  EyeOff,
  Download,
  Trash2,
  Check,
  AlertCircle,
  ChevronRight,
  LogOut,
  Globe,
  ShieldCheck,
  ShieldAlert,
  Volume2,
  Ban,
  FileText,
  HelpCircle,
  Gem,
} from 'lucide-react';
import { collection, onSnapshot } from 'firebase/firestore';
import { db } from '../../lib/firebase';
import {
  UserProfile,
  ProficiencyLevel,
  MessagePrivacyPolicy,
  GroupDiscoverySettings,
  DEFAULT_GROUP_DISCOVERY_SETTINGS,
  ProfileFieldVisibilityLevel,
  ProfileFieldVisibilitySettings,
} from '../../types';
import {
  DEFAULT_FIELD_VISIBILITY,
  normalizeFieldVisibility,
  cleanupUserDiscoveryOnAccountDeletion,
  syncOwnPublicProfile,
} from '../../lib/userService';
import {
  getLanguageCode,
  getSupportedLanguageOptions,
  resolveSupportedLanguage,
} from '../../lib/languageUtils';
import { resolveEffectiveTranslationLanguage } from '../../lib/translationService';
import { unblockUser } from '../../lib/followService';
import { reportUser } from '../../lib/messagingService';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../common/Button';
import { Modal } from '../common/Modal';
import { MicrophoneTestModal } from '../common/MicrophoneTestModal';
import { EconomyHubModal } from '../economy/EconomyHubModal';
import { ChatWallpaperPickerModal } from '../chat/ChatWallpaperPickerModal';
import {
  resolveWallpaperPreset,
  clampWallpaperDim,
  CHAT_WALLPAPERS,
} from '../../data/chatWallpapers';
import {
  MIN_PASSWORD_LENGTH,
  RESET_RESEND_COOLDOWN_SEC,
  parseFirebaseAuthError,
  readStoredCooldownRemaining,
  validateConfirmPassword,
  validatePasswordPolicy,
  writeStoredCooldownTimestamp,
} from '../../lib/authValidation';

interface SettingsScreenProps {
  currentUser: UserProfile;
  onUpdateProfile: (updated: Partial<UserProfile>) => Promise<void> | void;
  onOpenProfile: () => void;
  onResetData: () => void;
  onOpenRoadmap?: () => void;
  onSignOut: () => void;
  onMobileShellStateChange?: (state: MobileShellOverride | null) => void;
}

type SettingCategory =
  | 'account'
  | 'privacy'
  | 'learning'
  | 'notifications'
  | 'audio'
  | 'appearance';

interface BlockedUserEntry {
  uid: string;
  name: string;
}

export const SettingsScreen: React.FC<SettingsScreenProps> = ({
  currentUser,
  onUpdateProfile,
  onOpenProfile,
  onSignOut,
  onMobileShellStateChange,
}) => {
  const { theme, setTheme } = useTheme();
  const { user, isEmailVerified, hasPasswordProvider, sendPasswordReset, changePassword, refreshUserProfile } = useAuth();

  const [activeCategory, setActiveCategory] = useState<SettingCategory>('account');
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileView, setMobileView] = useState<'menu' | 'detail'>('menu');

  // Privacy & Safety
  const [profileVisibility, setProfileVisibility] = useState<'public' | 'partners' | 'private'>(
    currentUser.profileVisibility || 'public'
  );
  const [messagePrivacy, setMessagePrivacy] = useState<MessagePrivacyPolicy>(
    currentUser.messagePrivacy || 'mutual_followers'
  );
  const [sendReadReceipts, setSendReadReceipts] = useState<boolean>(
    currentUser.sendReadReceipts !== false
  );
  const [showOnlineStatus, setShowOnlineStatus] = useState<boolean>(
    currentUser.showOnlineStatus !== false
  );
  const [aiProcessing, setAiProcessing] = useState<boolean>(
    currentUser.aiProcessing !== false
  );
  const [groupDiscovery, setGroupDiscovery] = useState<GroupDiscoverySettings>({
    ...DEFAULT_GROUP_DISCOVERY_SETTINGS,
    ...(currentUser.groupDiscovery || {}),
  });
  const [fieldVisibility, setFieldVisibility] = useState<ProfileFieldVisibilitySettings>(() =>
    normalizeFieldVisibility(currentUser.fieldVisibility)
  );
  const [showAllFieldVisibility, setShowAllFieldVisibility] = useState(false);
  const [blockedUsers, setBlockedUsers] = useState<BlockedUserEntry[]>([]);
  const [unblockingUid, setUnblockingUid] = useState<string | null>(null);

  useEffect(() => {
    setProfileVisibility(currentUser.profileVisibility || 'public');
    setMessagePrivacy(currentUser.messagePrivacy || 'mutual_followers');
    setSendReadReceipts(currentUser.sendReadReceipts !== false);
    setShowOnlineStatus(currentUser.showOnlineStatus !== false);
    setAiProcessing(currentUser.aiProcessing !== false);
    setGroupDiscovery({
      ...DEFAULT_GROUP_DISCOVERY_SETTINGS,
      ...(currentUser.groupDiscovery || {}),
    });
    setFieldVisibility(normalizeFieldVisibility(currentUser.fieldVisibility));
  }, [
    currentUser.uid,
    currentUser.profileVisibility,
    currentUser.messagePrivacy,
    currentUser.sendReadReceipts,
    currentUser.showOnlineStatus,
    currentUser.aiProcessing,
    currentUser.groupDiscovery,
    currentUser.fieldVisibility,
  ]);

  // Real blocked users subscription
  useEffect(() => {
    if (!user?.uid) {
      setBlockedUsers([]);
      return;
    }
    const blocksCol = collection(db, 'users', user.uid, 'blocks');
    return onSnapshot(
      blocksCol,
      snap => {
        setBlockedUsers(
          snap.docs.map(d => ({
            uid: d.id,
            name: (d.data()?.blockedName as string) || 'Blocked Member',
          }))
        );
      },
      () => {
        setBlockedUsers([]);
      }
    );
  }, [user?.uid]);

  // Notifications
  const [notifyMessages, setNotifyMessages] = useState<boolean>(
    (currentUser as any).notifyMessages ?? true
  );
  const [notifyRooms, setNotifyRooms] = useState<boolean>(
    (currentUser as any).notifyRooms ?? true
  );
  const [notifyReminders, setNotifyReminders] = useState<boolean>(
    (currentUser as any).notifyReminders ?? true
  );
  const [notifyStreakReminders, setNotifyStreakReminders] = useState<boolean>(
    (currentUser as any).notifyStreakReminders ?? (currentUser as any).notifyReminders ?? true
  );
  const [notifySound, setNotifySound] = useState<boolean>(
    (currentUser as any).notifySound ?? true
  );
  const [quietHours, setQuietHours] = useState<boolean>(
    (currentUser as any).quietHours ?? false
  );

  // Appearance & Accessibility
  const [textSize, setTextSize] = useState<'normal' | 'large' | 'xl'>(
    (currentUser as any).textSize || 'normal'
  );
  const [reducedMotion, setReducedMotion] = useState<boolean>(
    (currentUser as any).reducedMotion ?? false
  );

  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.documentElement.dataset.textSize = textSize;
  }, [textSize]);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.documentElement.classList.toggle('reduce-motion', reducedMotion);
  }, [reducedMotion]);

  // Learning & Translation
  const initialTargetLang = useMemo(() => {
    const first = Array.isArray(currentUser.learningLanguages) ? currentUser.learningLanguages[0] : null;
    if (typeof first === 'string' && first.trim()) return first;
    if (first && typeof (first as any).language === 'string') return (first as any).language;
    return 'Spanish';
  }, [currentUser.learningLanguages]);

  const initialNativeLang = useMemo(() => {
    const first = Array.isArray(currentUser.nativeLanguages) ? currentUser.nativeLanguages[0] : null;
    if (typeof first === 'string' && first.trim()) return first;
    return 'English';
  }, [currentUser.nativeLanguages]);

  const [targetLanguage, setTargetLanguage] = useState<string>(initialTargetLang);
  const [learningLevel, setLearningLevel] = useState<ProficiencyLevel>(
    currentUser.proficiencyLevels?.[initialTargetLang] || 'B1'
  );
  const [nativeLanguage, setNativeLanguage] = useState<string>(initialNativeLang);
  const [explanationLanguage, setExplanationLanguage] = useState<string>(
    (currentUser as any).explanationLanguage || initialNativeLang || 'English'
  );
  const [correctionStyle, setCorrectionStyle] = useState<'gentle' | 'strict' | 'instant'>(
    (currentUser as any).correctionStyle || 'gentle'
  );
  const [vocabReminders, setVocabReminders] = useState<boolean>(
    (currentUser as any).vocabReminders ?? true
  );
  const [preferredTranslationLanguage, setPreferredTranslationLanguage] = useState<string>(() =>
    resolveEffectiveTranslationLanguage(currentUser).name
  );
  const [autoTranslateMessages, setAutoTranslateMessages] = useState<boolean>(
    currentUser.autoTranslateMessages === true
  );

  useEffect(() => {
    setTargetLanguage(initialTargetLang);
    setLearningLevel(currentUser.proficiencyLevels?.[initialTargetLang] || 'B1');
    setNativeLanguage(initialNativeLang);
    setExplanationLanguage((currentUser as any).explanationLanguage || initialNativeLang || 'English');
    setPreferredTranslationLanguage(resolveEffectiveTranslationLanguage(currentUser).name);
    setAutoTranslateMessages(currentUser.autoTranslateMessages === true);
  }, [
    currentUser.uid,
    initialTargetLang,
    initialNativeLang,
    currentUser.proficiencyLevels,
    (currentUser as any).explanationLanguage,
    currentUser.preferredTranslationLanguage,
    currentUser.preferredTranslationLanguageCode,
    currentUser.autoTranslateMessages,
  ]);

  // Voice & Audio (real permission, real MicrophoneTestModal, real output enumeration where supported)
  const [isMicTestOpen, setIsMicTestOpen] = useState(false);
  const [selectedMicDeviceId, setSelectedMicDeviceId] = useState<string>(
    (currentUser as any).preferredMicDeviceId || ''
  );
  const [micPermissionState, setMicPermissionState] = useState<
    'granted' | 'denied' | 'prompt' | 'unknown'
  >('unknown');
  const [audioOutputs, setAudioOutputs] = useState<MediaDeviceInfo[]>([]);
  const [selectedOutputId, setSelectedOutputId] = useState<string>(
    (currentUser as any).preferredAudioOutputId || ''
  );
  const [noiseSuppression, setNoiseSuppression] = useState<boolean>(
    (currentUser as any).noiseSuppression ?? true
  );
  const supportsAudioOutputSelection =
    typeof HTMLMediaElement !== 'undefined' && 'setSinkId' in HTMLMediaElement.prototype;

  useEffect(() => {
    let active = true;
    const inspectAudioEnvironment = async () => {
      try {
        if (typeof navigator !== 'undefined' && navigator.permissions?.query) {
          const status = await navigator.permissions.query({
            name: 'microphone' as PermissionName,
          });
          if (active) {
            setMicPermissionState(status.state as 'granted' | 'denied' | 'prompt');
            status.onchange = () => {
              if (active) {
                setMicPermissionState(status.state as 'granted' | 'denied' | 'prompt');
              }
            };
          }
        }
      } catch {
        if (active) setMicPermissionState('unknown');
      }

      try {
        if (
          supportsAudioOutputSelection &&
          typeof navigator !== 'undefined' &&
          navigator.mediaDevices?.enumerateDevices
        ) {
          const all = await navigator.mediaDevices.enumerateDevices();
          if (active) {
            setAudioOutputs(all.filter(d => d.kind === 'audiooutput'));
          }
        }
      } catch {
        // Ignore browser restriction
      }
    };

    if (activeCategory === 'audio') {
      inspectAudioEnvironment();
    }
    return () => {
      active = false;
    };
  }, [activeCategory, supportsAudioOutputSelection]);

  // Security & Dialog states
  const resetStorageKey = `nixtalk_settings_reset_at_${user?.uid || 'anon'}`;
  const [resetCooldown, setResetCooldown] = useState<number>(() =>
    readStoredCooldownRemaining(resetStorageKey, RESET_RESEND_COOLDOWN_SEC)
  );
  const [changePasswordOpen, setChangePasswordOpen] = useState(false);
  const [currentPasswordInput, setCurrentPasswordInput] = useState('');
  const [newPasswordInput, setNewPasswordInput] = useState('');
  const [confirmNewPasswordInput, setConfirmNewPasswordInput] = useState('');
  const [showCurrentPw, setShowCurrentPw] = useState(false);
  const [showNewPw, setShowNewPw] = useState(false);
  const [showConfirmNewPw, setShowConfirmNewPw] = useState(false);
  const [changePasswordError, setChangePasswordError] = useState<string | null>(null);
  const [changingPassword, setChangingPassword] = useState(false);

  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [signOutConfirmOpen, setSignOutConfirmOpen] = useState(false);
  const [reportModalOpen, setReportModalOpen] = useState(false);
  const [reportText, setReportText] = useState('');
  const [isSubmittingReport, setIsSubmittingReport] = useState(false);
  const [policyModalOpen, setPolicyModalOpen] = useState<'privacy' | 'terms' | null>(null);
  const [economyModalOpen, setEconomyModalOpen] = useState(false);
  const [defaultWallpaperModalOpen, setDefaultWallpaperModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    setResetCooldown(readStoredCooldownRemaining(resetStorageKey, RESET_RESEND_COOLDOWN_SEC));
  }, [resetStorageKey]);

  useEffect(() => {
    if (resetCooldown <= 0) return;
    const t = setInterval(() => {
      setResetCooldown(prev => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(t);
  }, [resetCooldown]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3200);
  };

  const handleSavePreference = async (updatedFields: Partial<UserProfile>) => {
    try {
      await onUpdateProfile(updatedFields);
      showToast('Settings updated.');
    } catch (err: any) {
      showToast(err?.message || 'Could not save settings.');
    }
  };

  const handlePasswordReset = async () => {
    if (resetCooldown > 0) return;
    if (!user?.email) {
      showToast('No email is linked to this session.');
      return;
    }
    try {
      const { neutralMessage } = await sendPasswordReset(user.email);
      writeStoredCooldownTimestamp(resetStorageKey);
      setResetCooldown(RESET_RESEND_COOLDOWN_SEC);
      showToast(neutralMessage);
    } catch (err: any) {
      showToast(err?.message || 'Failed to send reset link.');
    }
  };

  const resetChangePasswordForm = () => {
    setCurrentPasswordInput('');
    setNewPasswordInput('');
    setConfirmNewPasswordInput('');
    setShowCurrentPw(false);
    setShowNewPw(false);
    setShowConfirmNewPw(false);
    setChangePasswordError(null);
  };

  const handleChangePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setChangePasswordError(null);

    if (!currentPasswordInput) {
      setChangePasswordError('Please enter your current password.');
      return;
    }
    const passCheck = validatePasswordPolicy(newPasswordInput);
    if (!passCheck.valid) {
      setChangePasswordError(
        passCheck.error || `New password must be at least ${MIN_PASSWORD_LENGTH} characters.`
      );
      return;
    }
    const confirmCheck = validateConfirmPassword(newPasswordInput, confirmNewPasswordInput);
    if (!confirmCheck.valid) {
      setChangePasswordError(confirmCheck.error || 'Passwords do not match.');
      return;
    }
    if (currentPasswordInput === newPasswordInput) {
      setChangePasswordError('New password must be different from your current password.');
      return;
    }

    setChangingPassword(true);
    try {
      await changePassword(currentPasswordInput, newPasswordInput);
      resetChangePasswordForm();
      setChangePasswordOpen(false);
      showToast('Password updated.');
    } catch (err: any) {
      setChangePasswordError(err?.message || 'Unable to update password.');
    } finally {
      setChangingPassword(false);
    }
  };

  const handleUnblockMember = async (targetUid: string) => {
    if (!user?.uid) return;
    setUnblockingUid(targetUid);
    try {
      await unblockUser(user.uid, targetUid);
      showToast('Member unblocked.');
    } catch {
      showToast('Could not unblock member.');
    } finally {
      setUnblockingUid(null);
    }
  };

  const handleDataExport = () => {
    const exportData = {
      profile: currentUser,
      exportedAt: new Date().toISOString(),
      appVersion: '1.0.0',
    };
    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `nixtalk-export-${currentUser.uid?.slice(0, 6) || 'user'}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Data export downloaded.');
  };

  const messagePrivacySummary: Record<string, string> = {
    mutual_followers: 'Mutuals',
    following: 'Following',
    followers: 'Followers',
    everyone: 'Everyone',
    nobody: 'Invite only',
  };

  const micStatusLabel =
    micPermissionState === 'granted'
      ? 'Allowed'
      : micPermissionState === 'denied'
      ? 'Blocked'
      : micPermissionState === 'prompt'
      ? 'Ask'
      : 'Check';

  const categories = [
    {
      id: 'account' as SettingCategory,
      label: 'Account & Security',
      value: user ? (isEmailVerified ? 'Verified' : 'Verify email') : 'Preview',
      icon: Lock,
    },
    {
      id: 'privacy' as SettingCategory,
      label: 'Privacy & Safety',
      value: messagePrivacySummary[messagePrivacy] || 'Mutuals',
      icon: Shield,
    },
    {
      id: 'learning' as SettingCategory,
      label: 'Learning & Translation',
      value: `${targetLanguage} · ${learningLevel}`,
      icon: GraduationCap,
    },
    {
      id: 'notifications' as SettingCategory,
      label: 'Notifications',
      value: quietHours ? 'Quiet hours' : notifyMessages ? 'On' : 'Custom',
      icon: Bell,
    },
    {
      id: 'audio' as SettingCategory,
      label: 'Voice & Audio',
      value: micStatusLabel,
      icon: Mic,
    },
    {
      id: 'appearance' as SettingCategory,
      label: 'Appearance & Help',
      value: theme === 'dark' ? 'Dark' : 'Light',
      icon: Moon,
    },
  ];

  const filteredCategories = categories.filter(c =>
    c.label.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const activeCategoryLabel =
    categories.find(c => c.id === activeCategory)?.label || 'Settings';
  const onOpenProfileRef = useRef(onOpenProfile);
  onOpenProfileRef.current = onOpenProfile;

  useEffect(() => {
    if (!onMobileShellStateChange) return;
    onMobileShellStateChange({
      title: mobileView === 'detail' ? activeCategoryLabel : 'Settings',
      showBack: true,
      hideBottomNav: true,
      hideUtilityActions: true,
      onBack: () => {
        if (mobileView === 'detail') {
          setMobileView('menu');
        } else {
          onOpenProfileRef.current();
        }
      },
    });
    return () => onMobileShellStateChange(null);
  }, [mobileView, activeCategoryLabel, onMobileShellStateChange]);

  const supportedLanguages = getSupportedLanguageOptions();

  return (
    <div className="flex-1 flex flex-col h-full min-h-0 overflow-hidden bg-[#F8FAFC] dark:bg-[#100D2B] relative">
      {toastMessage && (
        <div className="fixed top-4 right-4 left-4 sm:left-auto z-50 bg-[#25213D] dark:bg-[#221B54] text-white px-4 py-3 rounded-xl shadow-lg flex items-center gap-2 text-xs font-semibold">
          <Check className="w-4 h-4 text-[#24C58A] shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Desktop Header */}
      <div className="hidden md:flex px-6 py-4 bg-white dark:bg-[#18143F] border-b border-slate-200 dark:border-[#2B2363] items-center justify-between gap-4 shrink-0">
        <div>
          <h1 className="text-xl font-bold text-[#25213D] dark:text-white tracking-tight">
            Settings
          </h1>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <Button
            variant="outline"
            size="sm"
            leftIcon={<User className="w-4 h-4" />}
            onClick={onOpenProfile}
          >
            Profile
          </Button>
          <Button
            variant="outline"
            size="sm"
            leftIcon={<LogOut className="w-4 h-4" />}
            onClick={() => setSignOutConfirmOpen(true)}
          >
            Sign Out
          </Button>
        </div>
      </div>

      {/* Main Split Layout */}
      <div className="flex-1 flex min-h-0 overflow-hidden">
        {/* Main Settings Grouped List (Left column on desktop, primary screen on mobile) */}
        <div
          className={`${
            mobileView === 'menu' ? 'flex' : 'hidden'
          } md:flex flex-col w-full md:w-80 lg:w-88 bg-white dark:bg-[#18143F] md:border-r border-slate-200 dark:border-[#2B2363] p-4 shrink-0 overflow-y-auto scroll-touch`}
        >
          <div className="relative mb-4">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search settings..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full min-h-[44px] text-sm pl-10 pr-3.5 py-2 rounded-xl bg-slate-100 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] text-[#25213D] dark:text-white focus:outline-none focus:border-[#7655F6]"
            />
          </div>

          <div className="divide-y divide-slate-100 dark:divide-[#2B2363] md:divide-y-0 md:space-y-1">
            {filteredCategories.map(cat => {
              const Icon = cat.icon;
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    setActiveCategory(cat.id);
                    setMobileView('detail');
                  }}
                  className={`w-full min-h-[56px] flex items-center justify-between gap-3 px-3 py-3 md:rounded-xl text-left transition-colors cursor-pointer ${
                    isActive
                      ? 'md:bg-[#7655F6] md:dark:bg-[#7655F6] md:text-white md:dark:text-white md:hover:bg-[#6240E8] md:dark:hover:bg-[#6240E8] text-[#25213D] dark:text-white hover:bg-slate-50 dark:hover:bg-[#221B54]'
                      : 'text-[#25213D] dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-[#221B54]'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                        isActive
                          ? 'bg-[#F5F3FF] text-[#7655F6] dark:bg-[#221B54] dark:text-[#a085ff] md:bg-white/20 md:dark:bg-white/20 md:text-white md:dark:text-white'
                          : 'bg-slate-100 dark:bg-[#130F35] text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      <Icon className="w-[18px] h-[18px]" />
                    </div>
                    <span className="text-sm font-semibold truncate">{cat.label}</span>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <span
                      className={`text-xs truncate max-w-[100px] ${
                        isActive
                          ? 'text-slate-500 dark:text-slate-400 md:text-white/90 md:dark:text-white/90'
                          : 'text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      {cat.value}
                    </span>
                    <ChevronRight
                      className={`w-4 h-4 ${
                        isActive
                          ? 'text-slate-400 md:text-white/85 md:dark:text-white/85'
                          : 'text-slate-400'
                      }`}
                    />
                  </div>
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => setEconomyModalOpen(true)}
              className="w-full min-h-[56px] flex items-center justify-between gap-3 px-3 py-3 md:rounded-xl text-left transition-colors cursor-pointer text-[#25213D] dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-[#221B54]"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 bg-amber-500/10 text-amber-600 dark:text-amber-400">
                  <Gem className="w-[18px] h-[18px]" />
                </div>
                <span className="text-sm font-semibold truncate">Diamonds &amp; Creator</span>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <span className="text-xs text-amber-600 dark:text-amber-400 font-semibold tabular-nums">
                  {(currentUser.spendableDiamondBalance ?? currentUser.diamondsBalance ?? 0).toLocaleString()} 💎
                </span>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </div>
            </button>
          </div>

          {/* Sign Out pinned cleanly at bottom of main Settings screen */}
          <div className="mt-auto pt-6">
            <Button
              type="button"
              variant="outline"
              leftIcon={<LogOut className="w-4 h-4" />}
              onClick={() => setSignOutConfirmOpen(true)}
              className="w-full justify-center text-rose-600 dark:text-rose-400 border-rose-200 dark:border-rose-900/50 hover:bg-rose-50 dark:hover:bg-rose-950/30"
            >
              Sign Out
            </Button>
          </div>
        </div>

        {/* Detail View Panel */}
        <div
          className={`${
            mobileView === 'detail' ? 'flex' : 'hidden'
          } md:flex flex-1 flex-col overflow-y-auto scroll-touch px-4 py-4 sm:p-6 lg:p-8 bg-[#F8FAFC] dark:bg-[#100D2B]`}
        >
          <div className="max-w-2xl w-full mx-auto space-y-5">
            {/* 1. Account & Security */}
            {activeCategory === 'account' && (
              <div className="space-y-5">
                <section className="rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] divide-y divide-slate-100 dark:divide-[#2B2363]">
                  <div className="p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
                    <div className="min-w-0">
                      <div className="text-xs text-slate-500 dark:text-slate-400">Email</div>
                      <div className="text-sm font-semibold text-[#25213D] dark:text-white break-all mt-0.5">
                        {currentUser.email || 'Preview Mode'}
                      </div>
                    </div>
                    {user ? (
                      isEmailVerified ? (
                        <span className="text-xs font-semibold text-[#24C58A] flex items-center gap-1 shrink-0">
                          <ShieldCheck className="w-4 h-4" /> Verified
                        </span>
                      ) : (
                        <span className="text-xs font-semibold text-amber-600 dark:text-amber-300 flex items-center gap-1 shrink-0">
                          <ShieldAlert className="w-4 h-4" /> Pending Verification
                        </span>
                      )
                    ) : (
                      <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 shrink-0">
                        Preview Session
                      </span>
                    )}
                  </div>

                  <div className="p-4 sm:p-5 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <div className="text-xs text-slate-500 dark:text-slate-400">
                        Authentication Method
                      </div>
                      <div className="text-sm font-semibold text-[#25213D] dark:text-white mt-0.5">
                        {user
                          ? hasPasswordProvider
                            ? 'Email & Password'
                            : 'Google Sign-In'
                          : 'Preview Mode'}
                      </div>
                    </div>
                  </div>

                  <div className="p-4 sm:p-5 space-y-3">
                    <div>
                      <div className="text-sm font-semibold text-[#25213D] dark:text-white">
                        Password
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        {hasPasswordProvider
                          ? 'Update your password or send a reset email.'
                          : 'Request a reset link if you want to set an email password.'}
                      </p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <Button
                        variant="primary"
                        size="sm"
                        leftIcon={<Lock className="w-4 h-4" />}
                        onClick={() => {
                          resetChangePasswordForm();
                          setChangePasswordOpen(true);
                        }}
                        disabled={!user}
                        className="w-full justify-center"
                      >
                        Change Password
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        leftIcon={<Key className="w-4 h-4" />}
                        onClick={handlePasswordReset}
                        disabled={!user?.email || resetCooldown > 0}
                        className="w-full justify-center"
                      >
                        {resetCooldown > 0 ? `Reset Sent (${resetCooldown}s)` : 'Send Reset Link'}
                      </Button>
                    </div>
                  </div>
                </section>

                {/* Blocked Users */}
                <section className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Ban className="w-4 h-4 text-slate-500" />
                      <h3 className="text-sm font-bold text-[#25213D] dark:text-white">
                        Blocked Users
                      </h3>
                    </div>
                    <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                      {blockedUsers.length}
                    </span>
                  </div>

                  {blockedUsers.length === 0 ? (
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      You have not blocked any users.
                    </p>
                  ) : (
                    <div className="divide-y divide-slate-100 dark:divide-[#2B2363]">
                      {blockedUsers.map(b => (
                        <div key={b.uid} className="py-2.5 flex items-center justify-between gap-3">
                          <span className="text-sm font-medium text-[#25213D] dark:text-white truncate">
                            {b.name}
                          </span>
                          <Button
                            variant="outline"
                            size="sm"
                            isLoading={unblockingUid === b.uid}
                            onClick={() => handleUnblockMember(b.uid)}
                          >
                            Unblock
                          </Button>
                        </div>
                      ))}
                    </div>
                  )}
                </section>

                {/* Data Export & Delete Account */}
                <section className="rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] divide-y divide-slate-100 dark:divide-[#2B2363]">
                  <div className="p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      <div className="text-sm font-semibold text-[#25213D] dark:text-white">
                        Export Data
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        Download your profile and learning history as JSON
                      </p>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      leftIcon={<Download className="w-4 h-4" />}
                      onClick={handleDataExport}
                    >
                      Export Data
                    </Button>
                  </div>

                  <div className="p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      <div className="text-sm font-semibold text-rose-600 dark:text-rose-400">
                        Delete Account
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        Permanently remove your account and all saved data
                      </p>
                    </div>
                    <Button
                      variant="danger"
                      size="sm"
                      leftIcon={<Trash2 className="w-4 h-4" />}
                      onClick={() => setDeleteModalOpen(true)}
                    >
                      Delete Account
                    </Button>
                  </div>
                </section>
              </div>
            )}

            {/* 2. Privacy & Safety */}
            {activeCategory === 'privacy' && (
              <div className="space-y-5">
                <section className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] space-y-4">
                  <div>
                    <h3 className="text-sm font-bold text-[#25213D] dark:text-white">
                      Who Can Message &amp; Call Me
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      Controls direct chats, voice calls, and video calls
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {[
                      { id: 'mutual_followers', label: 'Mutual Followers' },
                      { id: 'following', label: 'People I Follow' },
                      { id: 'followers', label: 'People Who Follow Me' },
                      { id: 'everyone', label: 'Everyone' },
                      { id: 'nobody', label: 'Nobody (Invite Only)' },
                    ].map(opt => {
                      const isSelected = messagePrivacy === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => {
                            const val = opt.id as MessagePrivacyPolicy;
                            setMessagePrivacy(val);
                            handleSavePreference({ messagePrivacy: val });
                          }}
                          className={`min-h-[44px] px-3.5 py-2.5 rounded-xl border text-left text-xs font-semibold flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                            isSelected
                              ? 'bg-[#F5F3FF] dark:bg-[#221B54] border-[#7655F6] text-[#7655F6] dark:text-[#a085ff]'
                              : 'bg-white dark:bg-[#130F35] border-slate-200 dark:border-[#2B2363] text-[#25213D] dark:text-slate-200'
                          }`}
                        >
                          <span>{opt.label}</span>
                          {isSelected && <Check className="w-4 h-4 shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                </section>

                <section className="rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] divide-y divide-slate-100 dark:divide-[#2B2363]">
                  <div className="p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      <div className="text-sm font-semibold text-[#25213D] dark:text-white">
                        Profile Visibility
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Who can find your profile in Discover
                      </p>
                    </div>
                    <select
                      aria-label="Profile Visibility"
                      value={profileVisibility}
                      onChange={e => {
                        const val = e.target.value as 'public' | 'partners' | 'private';
                        setProfileVisibility(val);
                        handleSavePreference({ profileVisibility: val });
                      }}
                      className="min-h-[44px] text-xs px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] text-[#25213D] dark:text-white focus:outline-none focus:border-[#7655F6] w-full sm:w-auto"
                    >
                      <option value="public">Public to All</option>
                      <option value="partners">Language Partners Only</option>
                      <option value="private">Private</option>
                    </select>
                  </div>

                  <div className="p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      <div className="text-sm font-semibold text-[#25213D] dark:text-white">
                        Learning Activity Visibility
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Who can see your learning streak and practice time
                      </p>
                    </div>
                    <select
                      aria-label="Learning Activity Visibility"
                      value={fieldVisibility.learningStreak || 'everyone'}
                      onChange={e => {
                        const val = e.target.value as ProfileFieldVisibilityLevel;
                        const next: ProfileFieldVisibilitySettings = {
                          ...fieldVisibility,
                          learningStreak: val,
                          practiceTime: val,
                          lifetimeStats: val,
                        };
                        setFieldVisibility(next);
                        handleSavePreference({ fieldVisibility: next });
                      }}
                      className="min-h-[44px] text-xs px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] text-[#25213D] dark:text-white focus:outline-none focus:border-[#7655F6] w-full sm:w-auto"
                    >
                      <option value="everyone">Everyone</option>
                      <option value="followers">Followers</option>
                      <option value="mutual_followers">Mutual Followers</option>
                      <option value="only_me">Only Me</option>
                    </select>
                  </div>

                  <label className="p-4 sm:p-5 flex items-center justify-between gap-3 cursor-pointer">
                    <div className="min-w-0 pr-2">
                      <div className="text-sm font-semibold text-[#25213D] dark:text-white">
                        Online Status Visibility
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Show when you are active on NixTalk
                      </p>
                    </div>
                    <input
                      type="checkbox"
                      checked={showOnlineStatus}
                      onChange={e => {
                        const val = e.target.checked;
                        setShowOnlineStatus(val);
                        handleSavePreference({ showOnlineStatus: val });
                      }}
                      className="w-5 h-5 accent-[#7655F6] cursor-pointer shrink-0"
                    />
                  </label>

                  <label className="p-4 sm:p-5 flex items-center justify-between gap-3 cursor-pointer">
                    <div className="min-w-0 pr-2">
                      <div className="text-sm font-semibold text-[#25213D] dark:text-white">
                        Send Read Receipts
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Let partners see when you read their messages
                      </p>
                    </div>
                    <input
                      type="checkbox"
                      checked={sendReadReceipts}
                      onChange={e => {
                        const val = e.target.checked;
                        setSendReadReceipts(val);
                        handleSavePreference({ sendReadReceipts: val });
                      }}
                      className="w-5 h-5 accent-[#7655F6] cursor-pointer shrink-0"
                    />
                  </label>

                  <label className="p-4 sm:p-5 flex items-center justify-between gap-3 cursor-pointer">
                    <div className="min-w-0 pr-2">
                      <div className="text-sm font-semibold text-[#25213D] dark:text-white">
                        AI Processing Consent
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Allow AI coaching, grammar feedback, and vocabulary extraction
                      </p>
                    </div>
                    <input
                      type="checkbox"
                      checked={aiProcessing}
                      onChange={e => {
                        const val = e.target.checked;
                        setAiProcessing(val);
                        handleSavePreference({ aiProcessing: val });
                      }}
                      className="w-5 h-5 accent-[#7655F6] cursor-pointer shrink-0"
                    />
                  </label>
                </section>

                {/* Detailed Profile Field & Group Discovery Controls */}
                <section className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] space-y-3">
                  <button
                    type="button"
                    onClick={() => setShowAllFieldVisibility(v => !v)}
                    className="w-full min-h-[44px] flex items-center justify-between text-left cursor-pointer"
                  >
                    <div>
                      <div className="text-sm font-semibold text-[#25213D] dark:text-white">
                        Detailed Profile &amp; Group Discovery Controls
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400">
                        Customize visibility per field and group invitation rules
                      </div>
                    </div>
                    <ChevronRight
                      className={`w-4 h-4 text-slate-400 transition-transform ${
                        showAllFieldVisibility ? 'rotate-90' : ''
                      }`}
                    />
                  </button>

                  {showAllFieldVisibility && (
                    <div className="pt-3 border-t border-slate-100 dark:border-[#2B2363] space-y-4">
                      <div className="space-y-2">
                        {[
                          { key: 'allowMemberSuggestions' as const, title: 'Group Member Suggestions' },
                          { key: 'allowFollowerDiscovery' as const, title: 'Follower Discovery in Groups' },
                          { key: 'allowUsernameDiscovery' as const, title: '@Username Search Discovery' },
                          { key: 'allowGroupInvitations' as const, title: 'Allow Group Invitations' },
                          { key: 'requireJoinApproval' as const, title: 'Require Join Approval' },
                        ].map(item => (
                          <label
                            key={item.key}
                            className="flex items-center justify-between gap-3 py-2 cursor-pointer"
                          >
                            <span className="text-xs font-medium text-[#25213D] dark:text-slate-200">
                              {item.title}
                            </span>
                            <input
                              type="checkbox"
                              checked={groupDiscovery[item.key]}
                              onChange={e => {
                                const next: GroupDiscoverySettings = {
                                  ...groupDiscovery,
                                  [item.key]: e.target.checked,
                                };
                                setGroupDiscovery(next);
                                handleSavePreference({ groupDiscovery: next });
                              }}
                              className="w-4 h-4 accent-[#7655F6] cursor-pointer shrink-0"
                            />
                          </label>
                        ))}
                      </div>

                      <div className="pt-3 border-t border-slate-100 dark:border-[#2B2363] space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                            Individual Fields
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              setFieldVisibility(DEFAULT_FIELD_VISIBILITY);
                              handleSavePreference({ fieldVisibility: DEFAULT_FIELD_VISIBILITY });
                            }}
                            className="text-xs font-semibold text-[#7655F6] hover:underline cursor-pointer min-h-[36px]"
                          >
                            Reset Defaults
                          </button>
                        </div>
                        {([
                          { key: 'bio', label: 'Bio' },
                          { key: 'nativeLanguage', label: 'Native Languages' },
                          { key: 'learningLanguage', label: 'Learning Languages' },
                          { key: 'country', label: 'Country' },
                          { key: 'followers', label: 'Followers List' },
                          { key: 'following', label: 'Following List' },
                        ] as { key: keyof ProfileFieldVisibilitySettings; label: string }[]).map(item => (
                          <div key={item.key} className="flex items-center justify-between gap-2 py-1">
                            <span className="text-xs font-medium text-[#25213D] dark:text-slate-200">
                              {item.label}
                            </span>
                            <select
                              aria-label={`${item.label} visibility`}
                              value={fieldVisibility[item.key]}
                              onChange={e => {
                                const next = {
                                  ...fieldVisibility,
                                  [item.key]: e.target.value as ProfileFieldVisibilityLevel,
                                };
                                setFieldVisibility(next);
                                handleSavePreference({ fieldVisibility: next });
                              }}
                              className="min-h-[38px] text-xs px-2.5 py-1.5 rounded-lg bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] text-[#25213D] dark:text-white"
                            >
                              <option value="everyone">Everyone</option>
                              <option value="followers">Followers</option>
                              <option value="mutual_followers">Mutual Followers</option>
                              <option value="only_me">Only Me</option>
                            </select>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </section>

                {/* Blocked Users Management + Report a Problem */}
                <section className="rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] divide-y divide-slate-100 dark:divide-[#2B2363]">
                  <div className="p-4 sm:p-5 space-y-2.5">
                    <div className="flex items-center justify-between">
                      <div className="text-sm font-semibold text-[#25213D] dark:text-white">
                        Blocked Users
                      </div>
                      <span className="text-xs text-slate-500 tabular-nums">{blockedUsers.length}</span>
                    </div>
                    {blockedUsers.length === 0 ? (
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        No blocked users.
                      </p>
                    ) : (
                      <div className="space-y-2">
                        {blockedUsers.map(b => (
                          <div key={b.uid} className="flex items-center justify-between gap-2">
                            <span className="text-xs font-medium text-[#25213D] dark:text-slate-200 truncate">
                              {b.name}
                            </span>
                            <Button
                              variant="outline"
                              size="sm"
                              isLoading={unblockingUid === b.uid}
                              onClick={() => handleUnblockMember(b.uid)}
                            >
                              Unblock
                            </Button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      <div className="text-sm font-semibold text-[#25213D] dark:text-white">
                        Report a Problem
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Send a confidential safety or bug report
                      </p>
                    </div>
                    <Button variant="outline" size="sm" onClick={() => setReportModalOpen(true)}>
                      Report a Problem
                    </Button>
                  </div>
                </section>
              </div>
            )}

            {/* 3. Learning & Translation */}
            {activeCategory === 'learning' && (
              <section className="rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] divide-y divide-slate-100 dark:divide-[#2B2363]">
                <div className="p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-semibold text-[#25213D] dark:text-white">
                      Target Learning Language
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Primary language you are studying
                    </p>
                  </div>
                  <select
                    aria-label="Target Learning Language"
                    value={targetLanguage}
                    onChange={e => {
                      const nextLang = e.target.value;
                      const rest = (currentUser.learningLanguages || []).filter(
                        l => (typeof l === 'string' ? l : (l as any).language) !== nextLang
                      );
                      setTargetLanguage(nextLang);
                      handleSavePreference({
                        learningLanguages: [nextLang, ...rest.map(l => (typeof l === 'string' ? l : (l as any).language))],
                        targetLanguageCode: getLanguageCode(nextLang),
                      });
                    }}
                    className="min-h-[44px] text-xs px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] text-[#25213D] dark:text-white w-full sm:w-auto"
                  >
                    {supportedLanguages.map(lang => (
                      <option key={lang.id} value={lang.name}>
                        {lang.flag} {lang.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-semibold text-[#25213D] dark:text-white">
                      Learning Level
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Current proficiency in {targetLanguage}
                    </p>
                  </div>
                  <select
                    aria-label="Learning Level"
                    value={learningLevel}
                    onChange={e => {
                      const nextLevel = e.target.value as ProficiencyLevel;
                      setLearningLevel(nextLevel);
                      handleSavePreference({
                        proficiencyLevels: {
                          ...(currentUser.proficiencyLevels || {}),
                          [targetLanguage]: nextLevel,
                        },
                      });
                    }}
                    className="min-h-[44px] text-xs px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] text-[#25213D] dark:text-white w-full sm:w-auto"
                  >
                    <option value="A1">A1 · Beginner</option>
                    <option value="A2">A2 · Elementary</option>
                    <option value="B1">B1 · Intermediate</option>
                    <option value="B2">B2 · Upper Intermediate</option>
                    <option value="C1">C1 · Advanced</option>
                    <option value="C2">C2 · Mastery</option>
                  </select>
                </div>

                <div className="p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-semibold text-[#25213D] dark:text-white">
                      Native Language
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Your primary native language
                    </p>
                  </div>
                  <select
                    aria-label="Native Language"
                    value={nativeLanguage}
                    onChange={e => {
                      const nextNative = e.target.value;
                      setNativeLanguage(nextNative);
                      handleSavePreference({
                        nativeLanguages: [nextNative],
                        nativeLanguageCode: getLanguageCode(nextNative),
                      });
                    }}
                    className="min-h-[44px] text-xs px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] text-[#25213D] dark:text-white w-full sm:w-auto"
                  >
                    {supportedLanguages.map(lang => (
                      <option key={lang.id} value={lang.name}>
                        {lang.flag} {lang.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-semibold text-[#25213D] dark:text-white">
                      Explanation Language
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Language used for grammar, NixCoach explanations, and default translations
                    </p>
                  </div>
                  <select
                    aria-label="Explanation Language"
                    value={explanationLanguage}
                    onChange={e => {
                      const nextExp = e.target.value;
                      const selected = resolveSupportedLanguage(nextExp);
                      const nextName = selected?.name || nextExp;
                      const nextCode = selected?.code || getLanguageCode(nextName);
                      setExplanationLanguage(nextName);
                      setPreferredTranslationLanguage(nextName);
                      handleSavePreference({
                        explanationLanguage: nextName,
                        explanationLanguageCode: nextCode,
                        preferredTranslationLanguage: nextName,
                        preferredTranslationLanguageCode: nextCode,
                      } as any);
                    }}
                    className="min-h-[44px] text-xs px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] text-[#25213D] dark:text-white w-full sm:w-auto"
                  >
                    {supportedLanguages.map(lang => (
                      <option key={lang.id} value={lang.name}>
                        {lang.flag} {lang.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-semibold text-[#25213D] dark:text-white flex items-center gap-1.5">
                      <Globe className="w-4 h-4 text-[#7655F6] shrink-0" />
                      <span>Translation Language</span>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Shared default for translating chat and room messages (can be overridden per room)
                    </p>
                  </div>
                  <select
                    aria-label="Preferred Translation Language"
                    value={preferredTranslationLanguage}
                    onChange={e => {
                      const selected = resolveSupportedLanguage(e.target.value);
                      const nextName = selected?.name || e.target.value;
                      const nextCode = selected?.code || 'en';
                      setPreferredTranslationLanguage(nextName);
                      setExplanationLanguage(nextName);
                      handleSavePreference({
                        explanationLanguage: nextName,
                        explanationLanguageCode: nextCode,
                        preferredTranslationLanguage: nextName,
                        preferredTranslationLanguageCode: nextCode,
                      });
                    }}
                    className="min-h-[44px] text-xs px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] text-[#25213D] dark:text-white w-full sm:w-auto"
                  >
                    {supportedLanguages.map(lang => (
                      <option key={lang.id} value={lang.name}>
                        {lang.flag} {lang.name} ({lang.nativeName})
                      </option>
                    ))}
                  </select>
                </div>

                <label className="p-4 sm:p-5 flex items-center justify-between gap-3 cursor-pointer">
                  <div className="min-w-0 pr-2">
                    <div className="text-sm font-semibold text-[#25213D] dark:text-white">
                      Automatic Message Translation
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Automatically translate incoming messages into {preferredTranslationLanguage}
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    aria-label="Auto-Translate Incoming Messages"
                    checked={autoTranslateMessages}
                    onChange={e => {
                      const val = e.target.checked;
                      setAutoTranslateMessages(val);
                      handleSavePreference({ autoTranslateMessages: val });
                    }}
                    className="w-5 h-5 accent-[#7655F6] cursor-pointer shrink-0"
                  />
                </label>

                <div className="p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-semibold text-[#25213D] dark:text-white">
                      AI Correction Style
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      How the AI Teacher corrects grammar and phrasing
                    </p>
                  </div>
                  <select
                    aria-label="AI Correction Style"
                    value={correctionStyle}
                    onChange={e => {
                      const val = e.target.value as 'gentle' | 'strict' | 'instant';
                      setCorrectionStyle(val);
                      handleSavePreference({ correctionStyle: val } as any);
                    }}
                    className="min-h-[44px] text-xs px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] text-[#25213D] dark:text-white w-full sm:w-auto"
                  >
                    <option value="gentle">Gentle (Encouraging)</option>
                    <option value="strict">Strict (Detailed Grammar)</option>
                    <option value="instant">Instant Correction</option>
                  </select>
                </div>

                <label className="p-4 sm:p-5 flex items-center justify-between gap-3 cursor-pointer">
                  <div className="min-w-0 pr-2">
                    <div className="text-sm font-semibold text-[#25213D] dark:text-white">
                      Vocabulary Reminders
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Spaced-repetition prompts when words are due for review
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={vocabReminders}
                    onChange={e => {
                      const val = e.target.checked;
                      setVocabReminders(val);
                      handleSavePreference({ vocabReminders: val } as any);
                    }}
                    className="w-5 h-5 accent-[#7655F6] cursor-pointer shrink-0"
                  />
                </label>
              </section>
            )}

            {/* 4. Notifications */}
            {activeCategory === 'notifications' && (
              <section className="rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] divide-y divide-slate-100 dark:divide-[#2B2363]">
                {[
                  {
                    title: 'Message Notifications',
                    desc: 'New direct and group chat messages',
                    val: notifyMessages,
                    set: (v: boolean) => {
                      setNotifyMessages(v);
                      handleSavePreference({ notifyMessages: v } as any);
                    },
                  },
                  {
                    title: 'Voice Room Notifications',
                    desc: 'Invites and live activity in followed voice rooms',
                    val: notifyRooms,
                    set: (v: boolean) => {
                      setNotifyRooms(v);
                      handleSavePreference({ notifyRooms: v } as any);
                    },
                  },
                  {
                    title: 'Learning Reminders',
                    desc: 'Daily study and vocabulary reminders',
                    val: notifyReminders,
                    set: (v: boolean) => {
                      setNotifyReminders(v);
                      handleSavePreference({ notifyReminders: v } as any);
                    },
                  },
                  {
                    title: 'Streak Reminders',
                    desc: 'Alerts to keep your daily learning streak active',
                    val: notifyStreakReminders,
                    set: (v: boolean) => {
                      setNotifyStreakReminders(v);
                      handleSavePreference({ notifyStreakReminders: v } as any);
                    },
                  },
                  {
                    title: 'Sound Effects',
                    desc: 'Audio chimes for quizzes and incoming alerts',
                    val: notifySound,
                    set: (v: boolean) => {
                      setNotifySound(v);
                      handleSavePreference({ notifySound: v } as any);
                    },
                  },
                  {
                    title: 'Quiet Hours',
                    desc: 'Silence non-urgent alerts from 10:00 PM to 8:00 AM',
                    val: quietHours,
                    set: (v: boolean) => {
                      setQuietHours(v);
                      handleSavePreference({ quietHours: v } as any);
                    },
                  },
                ].map(item => (
                  <label
                    key={item.title}
                    className="p-4 sm:p-5 flex items-center justify-between gap-3 cursor-pointer"
                  >
                    <div className="min-w-0 pr-2">
                      <div className="text-sm font-semibold text-[#25213D] dark:text-white">
                        {item.title}
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        {item.desc}
                      </p>
                    </div>
                    <input
                      type="checkbox"
                      checked={item.val}
                      onChange={e => item.set(e.target.checked)}
                      className="w-5 h-5 accent-[#7655F6] cursor-pointer shrink-0"
                    />
                  </label>
                ))}
              </section>
            )}

            {/* 5. Voice & Audio (Real MicrophoneTestModal & Real Hardware Status) */}
            {activeCategory === 'audio' && (
              <section className="rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] divide-y divide-slate-100 dark:divide-[#2B2363]">
                <div className="p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-semibold text-[#25213D] dark:text-white">
                      Microphone Test
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      Verify your hardware input with live audio level metering
                    </p>
                  </div>
                  <Button
                    variant="primary"
                    size="sm"
                    leftIcon={<Mic className="w-4 h-4" />}
                    onClick={() => setIsMicTestOpen(true)}
                  >
                    Test Microphone
                  </Button>
                </div>

                <div className="p-4 sm:p-5 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-[#25213D] dark:text-white">
                      Microphone Permission
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      Browser access status for voice rooms and speaking practice
                    </p>
                  </div>
                  <span
                    className={`text-xs font-semibold shrink-0 ${
                      micPermissionState === 'granted'
                        ? 'text-[#24C58A]'
                        : micPermissionState === 'denied'
                        ? 'text-rose-500'
                        : 'text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {micPermissionState === 'granted'
                      ? 'Granted'
                      : micPermissionState === 'denied'
                      ? 'Blocked in Browser'
                      : micPermissionState === 'prompt'
                      ? 'Will Ask'
                      : 'Ready to Test'}
                  </span>
                </div>

                {supportsAudioOutputSelection && audioOutputs.length > 0 && (
                  <div className="p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      <div className="text-sm font-semibold text-[#25213D] dark:text-white flex items-center gap-1.5">
                        <Volume2 className="w-4 h-4 text-[#7655F6] shrink-0" />
                        <span>Audio Output</span>
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        Preferred speaker or headset device
                      </p>
                    </div>
                    <select
                      aria-label="Audio Output"
                      value={selectedOutputId}
                      onChange={e => {
                        const val = e.target.value;
                        setSelectedOutputId(val);
                        handleSavePreference({ preferredAudioOutputId: val } as any);
                      }}
                      className="min-h-[44px] text-xs px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] text-[#25213D] dark:text-white w-full sm:w-auto"
                    >
                      <option value="">System Default</option>
                      {audioOutputs.map((dev, idx) => (
                        <option key={dev.deviceId || idx} value={dev.deviceId}>
                          {dev.label || `Speaker ${idx + 1}`}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                <label className="p-4 sm:p-5 flex items-center justify-between gap-3 cursor-pointer">
                  <div className="min-w-0 pr-2">
                    <div className="text-sm font-semibold text-[#25213D] dark:text-white">
                      Noise Suppression
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      Use browser WebRTC noise reduction during microphone capture
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={noiseSuppression}
                    onChange={e => {
                      const val = e.target.checked;
                      setNoiseSuppression(val);
                      handleSavePreference({ noiseSuppression: val } as any);
                    }}
                    className="w-5 h-5 accent-[#7655F6] cursor-pointer shrink-0"
                  />
                </label>
              </section>
            )}

            {/* 6. Appearance & Help */}
            {activeCategory === 'appearance' && (
              <div className="space-y-5">
                <section className="rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] divide-y divide-slate-100 dark:divide-[#2B2363]">
                  <div className="p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-[#25213D] dark:text-white">
                        Theme
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Choose light or dark appearance
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => setTheme('light')}
                        className={`min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-colors ${
                          theme === 'light'
                            ? 'bg-[#F5F3FF] text-[#7655F6] border border-[#7655F6]'
                            : 'bg-slate-100 dark:bg-[#130F35] text-slate-600 dark:text-slate-300 border border-transparent'
                        }`}
                      >
                        <Sun className="w-4 h-4 text-amber-500" />
                        <span>Light</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setTheme('dark')}
                        className={`min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-colors ${
                          theme === 'dark'
                            ? 'bg-[#7655F6] text-white border border-[#7655F6]'
                            : 'bg-slate-100 dark:bg-[#130F35] text-slate-600 dark:text-slate-300 border border-transparent'
                        }`}
                      >
                        <Moon className="w-4 h-4" />
                        <span>Dark</span>
                      </button>
                    </div>
                  </div>

                  <div className="p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      <div className="text-sm font-semibold text-[#25213D] dark:text-white">
                        Text Size
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Adjust reading comfort across screens
                      </p>
                    </div>
                    <select
                      aria-label="Text Size"
                      value={textSize}
                      onChange={e => {
                        const val = e.target.value as 'normal' | 'large' | 'xl';
                        setTextSize(val);
                        handleSavePreference({ textSize: val } as any);
                      }}
                      className="min-h-[44px] text-xs px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] text-[#25213D] dark:text-white w-full sm:w-auto"
                    >
                      <option value="normal">Standard</option>
                      <option value="large">Large</option>
                      <option value="xl">Extra Large</option>
                    </select>
                  </div>

                  <label className="p-4 sm:p-5 flex items-center justify-between gap-3 cursor-pointer">
                    <div className="min-w-0 pr-2">
                      <div className="text-sm font-semibold text-[#25213D] dark:text-white">
                        Reduced Motion
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Minimize animations and transitions
                      </p>
                    </div>
                    <input
                      type="checkbox"
                      checked={reducedMotion}
                      onChange={e => {
                        const val = e.target.checked;
                        setReducedMotion(val);
                        handleSavePreference({ reducedMotion: val } as any);
                      }}
                      className="w-5 h-5 accent-[#7655F6] cursor-pointer shrink-0"
                    />
                  </label>

                  <div className="p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      <div className="text-sm font-semibold text-[#25213D] dark:text-white">
                        Default Chat Wallpaper
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {(() => {
                          const raw = String(currentUser.chatWallpaperDefault || '').trim();
                          const dim = clampWallpaperDim(currentUser.chatWallpaperDim);
                          if (!raw || raw === 'auto_context') {
                            return dim > 0
                              ? `Auto (Space-Aware Doodles) · ${dim}% dim`
                              : 'Auto (Space-Aware Doodles)';
                          }
                          const p =
                            resolveWallpaperPreset(raw) ||
                            CHAT_WALLPAPERS[0];
                          return dim > 0 && p.kind !== 'default'
                            ? `${p.name} · ${dim}% dim`
                            : p.name;
                        })()}
                      </p>
                    </div>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => setDefaultWallpaperModalOpen(true)}
                      className="min-h-[44px] sm:min-h-[36px] shrink-0"
                    >
                      Customize
                    </Button>
                  </div>
                </section>

                <section className="rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] divide-y divide-slate-100 dark:divide-[#2B2363]">
                  <div className="p-4 sm:p-5 flex items-center justify-between gap-3">
                    <span className="text-sm font-semibold text-[#25213D] dark:text-white">
                      App Version
                    </span>
                    <span className="text-xs font-medium text-slate-500 dark:text-slate-400 tabular-nums">
                      1.0.0
                    </span>
                  </div>

                  <a
                    href="mailto:support@nixtalk.app"
                    className="p-4 sm:p-5 min-h-[56px] flex items-center justify-between gap-3 hover:bg-slate-50 dark:hover:bg-[#221B54] transition-colors"
                  >
                    <div className="flex items-center gap-2.5">
                      <HelpCircle className="w-4 h-4 text-slate-500" />
                      <div>
                        <div className="text-sm font-semibold text-[#25213D] dark:text-white">
                          Contact Support
                        </div>
                        <div className="text-xs text-slate-500 dark:text-slate-400">
                          support@nixtalk.app
                        </div>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-400" />
                  </a>

                  <button
                    type="button"
                    onClick={() => setPolicyModalOpen('privacy')}
                    className="w-full p-4 sm:p-5 min-h-[56px] flex items-center justify-between gap-3 hover:bg-slate-50 dark:hover:bg-[#221B54] transition-colors text-left cursor-pointer"
                  >
                    <div className="flex items-center gap-2.5">
                      <FileText className="w-4 h-4 text-slate-500" />
                      <span className="text-sm font-semibold text-[#25213D] dark:text-white">
                        Privacy Policy
                      </span>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-400" />
                  </button>

                  <button
                    type="button"
                    onClick={() => setPolicyModalOpen('terms')}
                    className="w-full p-4 sm:p-5 min-h-[56px] flex items-center justify-between gap-3 hover:bg-slate-50 dark:hover:bg-[#221B54] transition-colors text-left cursor-pointer"
                  >
                    <div className="flex items-center gap-2.5">
                      <FileText className="w-4 h-4 text-slate-500" />
                      <span className="text-sm font-semibold text-[#25213D] dark:text-white">
                        Terms of Service
                      </span>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-400" />
                  </button>
                </section>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Real Microphone Test Modal */}
      <MicrophoneTestModal
        isOpen={isMicTestOpen}
        onClose={() => setIsMicTestOpen(false)}
        selectedDeviceId={selectedMicDeviceId}
        onSelectDeviceId={deviceId => {
          setSelectedMicDeviceId(deviceId);
          handleSavePreference({ preferredMicDeviceId: deviceId } as any);
        }}
      />

      {/* Privacy Policy / Terms Modal */}
      <Modal
        isOpen={policyModalOpen !== null}
        onClose={() => setPolicyModalOpen(null)}
        title={policyModalOpen === 'privacy' ? 'Privacy Policy' : 'Terms of Service'}
        maxWidth="md"
      >
        <div className="space-y-3 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
          {policyModalOpen === 'privacy' ? (
            <>
              <p>
                NixTalk stores your profile preferences, learning progress, and messages securely per user account.
              </p>
              <p>
                You control who can message or call you, whether your online status is visible, and whether AI coaching features process your practice text under Privacy &amp; Safety.
              </p>
              <p>
                You can export your learning data or permanently delete your account anytime from Account &amp; Security.
              </p>
            </>
          ) : (
            <>
              <p>
                NixTalk is a language-learning and voice conversation community. Treat fellow learners respectfully in chats and voice rooms.
              </p>
              <p>
                Harassment, spam, and unauthorized recording are prohibited. You can block members or report inappropriate behavior anytime from Privacy &amp; Safety.
              </p>
            </>
          )}
          <div className="pt-2 flex justify-end">
            <Button variant="primary" size="sm" onClick={() => setPolicyModalOpen(null)}>
              Close
            </Button>
          </div>
        </div>
      </Modal>

      {/* Report Issue Modal */}
      <Modal
        isOpen={reportModalOpen}
        onClose={() => setReportModalOpen(false)}
        title="Report a Problem"
        description="Submit a confidential safety or issue report."
      >
        <div className="space-y-4">
          <textarea
            value={reportText}
            onChange={e => setReportText(e.target.value)}
            placeholder="Describe the issue in detail..."
            rows={4}
            className="w-full text-sm p-3 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] text-[#25213D] dark:text-white focus:outline-none focus:border-[#7655F6] resize-none"
          />
          <div className="flex justify-end gap-2">
            <Button variant="ghost" size="sm" onClick={() => setReportModalOpen(false)}>
              Cancel
            </Button>
            <Button
              variant="primary"
              size="sm"
              isLoading={isSubmittingReport}
              onClick={async () => {
                if (!reportText.trim()) return;
                setIsSubmittingReport(true);
                try {
                  if (user?.uid) {
                    await reportUser(user.uid, 'app_feedback', 'user', 'settings_report', reportText.trim());
                  }
                  showToast('Report submitted. Thank you.');
                  setReportText('');
                  setReportModalOpen(false);
                } catch {
                  showToast('Could not submit report right now.');
                } finally {
                  setIsSubmittingReport(false);
                }
              }}
            >
              Submit Report
            </Button>
          </div>
        </div>
      </Modal>

      {/* Change Password Modal */}
      <Modal
        isOpen={changePasswordOpen}
        onClose={() => {
          setChangePasswordOpen(false);
          resetChangePasswordForm();
        }}
        title="Change Password"
        description={
          hasPasswordProvider
            ? 'Verify your current password and choose a new password.'
            : 'Your account is currently linked with Google Sign-In.'
        }
      >
        {hasPasswordProvider ? (
          <form onSubmit={handleChangePasswordSubmit} className="space-y-4">
            {changePasswordError && (
              <div
                role="alert"
                className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-xs text-rose-600 dark:text-rose-400 flex items-start gap-2"
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{changePasswordError}</span>
              </div>
            )}

            <div>
              <label
                htmlFor="settings-current-pw"
                className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1"
              >
                Current Password
              </label>
              <div className="relative">
                <input
                  id="settings-current-pw"
                  type={showCurrentPw ? 'text' : 'password'}
                  value={currentPasswordInput}
                  onChange={e => setCurrentPasswordInput(e.target.value)}
                  disabled={changingPassword}
                  autoComplete="current-password"
                  placeholder="Enter current password"
                  className="w-full pl-3.5 pr-12 py-2.5 min-h-[44px] text-sm rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] text-[#25213D] dark:text-white focus:border-[#7655F6] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowCurrentPw(v => !v)}
                  aria-label={showCurrentPw ? 'Hide current password' : 'Show current password'}
                  className="absolute right-1 top-1/2 -translate-y-1/2 min-w-[44px] min-h-[44px] flex items-center justify-center text-slate-400 hover:text-[#25213D] dark:hover:text-white cursor-pointer"
                >
                  {showCurrentPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div>
              <label
                htmlFor="settings-new-pw"
                className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1"
              >
                New Password
              </label>
              <div className="relative">
                <input
                  id="settings-new-pw"
                  type={showNewPw ? 'text' : 'password'}
                  value={newPasswordInput}
                  onChange={e => setNewPasswordInput(e.target.value)}
                  disabled={changingPassword}
                  autoComplete="new-password"
                  placeholder={`At least ${MIN_PASSWORD_LENGTH} characters`}
                  className="w-full pl-3.5 pr-12 py-2.5 min-h-[44px] text-sm rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] text-[#25213D] dark:text-white focus:border-[#7655F6] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowNewPw(v => !v)}
                  aria-label={showNewPw ? 'Hide new password' : 'Show new password'}
                  className="absolute right-1 top-1/2 -translate-y-1/2 min-w-[44px] min-h-[44px] flex items-center justify-center text-slate-400 hover:text-[#25213D] dark:hover:text-white cursor-pointer"
                >
                  {showNewPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div>
              <label
                htmlFor="settings-confirm-pw"
                className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1"
              >
                Confirm New Password
              </label>
              <div className="relative">
                <input
                  id="settings-confirm-pw"
                  type={showConfirmNewPw ? 'text' : 'password'}
                  value={confirmNewPasswordInput}
                  onChange={e => setConfirmNewPasswordInput(e.target.value)}
                  disabled={changingPassword}
                  autoComplete="new-password"
                  placeholder="Re-enter new password"
                  className="w-full pl-3.5 pr-12 py-2.5 min-h-[44px] text-sm rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] text-[#25213D] dark:text-white focus:border-[#7655F6] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmNewPw(v => !v)}
                  aria-label={showConfirmNewPw ? 'Hide confirm password' : 'Show confirm password'}
                  className="absolute right-1 top-1/2 -translate-y-1/2 min-w-[44px] min-h-[44px] flex items-center justify-center text-slate-400 hover:text-[#25213D] dark:hover:text-white cursor-pointer"
                >
                  {showConfirmNewPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => {
                  setChangePasswordOpen(false);
                  resetChangePasswordForm();
                }}
              >
                Cancel
              </Button>
              <Button type="submit" variant="primary" size="sm" isLoading={changingPassword}>
                Save Password
              </Button>
            </div>
          </form>
        ) : (
          <div className="space-y-4">
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              You signed in with Google. Tap Send Reset Link if you want to create an email password as well.
            </p>
            <div className="flex justify-end gap-2">
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => setChangePasswordOpen(false)}
              >
                Close
              </Button>
              <Button
                type="button"
                variant="primary"
                size="sm"
                disabled={!user?.email || resetCooldown > 0}
                onClick={() => {
                  void handlePasswordReset();
                  setChangePasswordOpen(false);
                }}
              >
                {resetCooldown > 0 ? `Reset Sent (${resetCooldown}s)` : 'Send Reset Link'}
              </Button>
            </div>
          </div>
        )}
      </Modal>

      {/* Sign Out Confirmation Modal */}
      <Modal
        isOpen={signOutConfirmOpen}
        onClose={() => setSignOutConfirmOpen(false)}
        title="Sign Out"
        description="Are you sure you want to sign out of NixTalk?"
      >
        <div className="flex justify-end gap-2 pt-2">
          <Button variant="ghost" size="sm" onClick={() => setSignOutConfirmOpen(false)}>
            Cancel
          </Button>
          <Button
            variant="danger"
            size="sm"
            leftIcon={<LogOut className="w-4 h-4" />}
            onClick={() => {
              setSignOutConfirmOpen(false);
              onSignOut();
            }}
          >
            Sign Out
          </Button>
        </div>
      </Modal>

      {/* Delete Account Confirmation Modal */}
      <Modal
        isOpen={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        title="Delete Account?"
        description="This action cannot be undone. Your profile, messages, and learning progress will be permanently removed."
      >
        <div className="flex justify-end gap-2 pt-2">
          <Button variant="ghost" size="sm" onClick={() => setDeleteModalOpen(false)}>
            Cancel
          </Button>
          <Button
            variant="danger"
            size="sm"
            onClick={async () => {
              if (!user) {
                onSignOut();
                return;
              }
              try {
                await cleanupUserDiscoveryOnAccountDeletion(user.uid);
                await user.delete();
                onSignOut();
              } catch (err: any) {
                await handleSavePreference({
                  accountDeleted: false,
                  profileVisibility: currentUser.profileVisibility || 'public',
                } as any);
                await syncOwnPublicProfile(user.uid, currentUser);
                showToast(parseFirebaseAuthError(err, 'change_password'));
                setDeleteModalOpen(false);
              }
            }}
          >
            Delete Account
          </Button>
        </div>
      </Modal>

      <EconomyHubModal
        isOpen={economyModalOpen}
        onClose={() => setEconomyModalOpen(false)}
        initialTab="wallet"
        onProfileRefreshRequested={() => void refreshUserProfile()}
      />

      <ChatWallpaperPickerModal
        isOpen={defaultWallpaperModalOpen}
        onClose={() => setDefaultWallpaperModalOpen(false)}
        mode="global_default"
        currentWallpaperValue={currentUser.chatWallpaperDefault || 'auto_context'}
        currentDimPercent={clampWallpaperDim(currentUser.chatWallpaperDim)}
        onSelectWallpaper={async presetId => {
          await handleSavePreference({ chatWallpaperDefault: presetId || 'auto_context' });
        }}
        onUpdateDimPercent={async dimPercent => {
          await handleSavePreference({ chatWallpaperDim: clampWallpaperDim(dimPercent) });
        }}
      />
    </div>
  );
};
