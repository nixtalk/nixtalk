import React from 'react';
import {
  Menu,
  ArrowLeft,
  Sparkles,
  Bell,
  PanelRightOpen,
  PanelRightClose,
  Globe2,
  GraduationCap,
} from 'lucide-react';
import { Avatar } from '../common/Avatar';
import { UserProfile } from '../../types';
import { LANGUAGES } from '../../data/languages';

interface NixCoachTopBarProps {
  currentUser?: UserProfile;
  pageTitle: string;
  showInlineBrand: boolean;
  targetLanguage: string;
  level: string;
  levelOptions: Array<{ value: string; label: string }>;
  studyPanelOpen: boolean;
  unreadNotificationsCount?: number;
  shouldShakeBell?: boolean;
  onBack?: () => void;
  backLabel?: string;
  onOpenMobileMenu: () => void;
  onToggleStudyPanel: () => void;
  onChangeLanguage: (language: string) => void;
  onChangeLevel: (level: string) => void;
  onOpenNotifications?: () => void;
  onOpenProfile?: () => void;
}

export const NixCoachTopBar: React.FC<NixCoachTopBarProps> = ({
  currentUser,
  pageTitle,
  showInlineBrand,
  targetLanguage,
  level,
  levelOptions,
  studyPanelOpen,
  unreadNotificationsCount = 0,
  shouldShakeBell,
  onBack,
  backLabel = 'Back',
  onOpenMobileMenu,
  onToggleStudyPanel,
  onChangeLanguage,
  onChangeLevel,
  onOpenNotifications,
  onOpenProfile,
}) => {
  const isBellShaking = shouldShakeBell ?? unreadNotificationsCount > 0;
  const userName = currentUser?.displayName || currentUser?.name || 'Member';

  return (
    <header className="h-[60px] shrink-0 bg-white dark:bg-[#141033] border-b border-slate-200/80 dark:border-[#251E54] px-2.5 sm:px-5 flex items-center justify-between gap-1.5 sm:gap-4 z-20">
      {/* Left Zone: Mobile Drawer Trigger + Back Button + Brand/Title */}
      <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Open NixCoach menu"
          className="md:hidden w-9 h-9 rounded-lg flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-[#F3F0FF] dark:hover:bg-[#1E184A] cursor-pointer shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7551E8]"
        >
          <Menu className="w-[19px] h-[19px]" />
        </button>

        {onBack && (
          <button
            type="button"
            onClick={onBack}
            aria-label="Back to NixTalk"
            title="Back to NixTalk"
            className="h-9 px-2 sm:px-2.5 rounded-lg inline-flex items-center gap-1.5 text-[13px] font-medium text-slate-600 dark:text-slate-300 hover:text-[#7551E8] dark:hover:text-[#C8B9FF] hover:bg-[#F3F0FF] dark:hover:bg-[#1E184A] cursor-pointer shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7551E8]"
          >
            <ArrowLeft className="w-[17px] h-[17px] shrink-0" strokeWidth={2} />
            <span className="hidden md:inline whitespace-nowrap">{backLabel}</span>
          </button>
        )}

        <div
          className={`items-center gap-2 shrink-0 ${
            showInlineBrand ? 'hidden min-[360px]:flex' : 'hidden min-[400px]:flex md:hidden'
          }`}
        >
          <div className="w-7 h-7 rounded-lg bg-[#7551E8] flex items-center justify-center text-white shrink-0">
            <Sparkles className="w-4 h-4" strokeWidth={2.2} />
          </div>
          {showInlineBrand && (
            <span className="hidden md:inline text-[15px] font-bold tracking-tight text-[#1B1636] dark:text-white whitespace-nowrap">
              NixCoach
            </span>
          )}
        </div>

        {(onBack || showInlineBrand) && (
          <span aria-hidden="true" className="hidden md:block text-slate-300 dark:text-slate-600 shrink-0">/</span>
        )}

        <h1 className="text-[15px] sm:text-[16px] font-semibold tracking-tight text-[#1B1636] dark:text-white truncate whitespace-nowrap">
          {pageTitle}
        </h1>
      </div>

      {/* Right Zone: Language, Level, Study Panel Toggle, Notifications, Profile */}
      <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
        {/* Language Selector */}
        <label className="hidden sm:inline-flex items-center gap-1.5 h-9 px-2.5 rounded-lg bg-[#F7F6FC] dark:bg-[#1C1742] border border-slate-200/80 dark:border-[#2B2361] text-[12.5px] font-medium text-[#1B1636] dark:text-slate-100 focus-within:ring-2 focus-within:ring-[#7551E8]/30 focus-within:border-[#7551E8] transition-colors">
          <Globe2 className="w-3.5 h-3.5 text-[#7551E8] dark:text-[#B9A4FF] shrink-0" />
          <span className="sr-only">Learning language</span>
          <select
            aria-label="Learning language"
            value={targetLanguage}
            onChange={e => onChangeLanguage(e.target.value)}
            className="bg-transparent text-[12.5px] font-medium text-[#1B1636] dark:text-slate-100 focus:outline-none cursor-pointer pr-1 max-w-[104px] lg:max-w-[116px]"
          >
            {LANGUAGES.map(lang => (
              <option key={lang.id} value={lang.name} className="bg-white dark:bg-[#141033] text-[#1B1636] dark:text-white">
                {lang.name}
              </option>
            ))}
          </select>
        </label>

        {/* Learning Level Selector (desktop lg+ to avoid clipping title on 768px tablet) */}
        <label className="hidden lg:inline-flex items-center gap-1.5 h-9 px-2.5 rounded-lg bg-[#F7F6FC] dark:bg-[#1C1742] border border-slate-200/80 dark:border-[#2B2361] text-[12.5px] font-medium text-[#1B1636] dark:text-slate-100 focus-within:ring-2 focus-within:ring-[#7551E8]/30 focus-within:border-[#7551E8] transition-colors">
          <GraduationCap className="w-3.5 h-3.5 text-[#7551E8] dark:text-[#B9A4FF] shrink-0" />
          <span className="sr-only">Learning level</span>
          <select
            aria-label="Learning level"
            value={level}
            onChange={e => onChangeLevel(e.target.value)}
            className="bg-transparent text-[12.5px] font-medium text-[#1B1636] dark:text-slate-100 focus:outline-none cursor-pointer pr-1 max-w-[156px]"
          >
            {levelOptions.map(lvl => (
              <option key={lvl.value} value={lvl.value} className="bg-white dark:bg-[#141033] text-[#1B1636] dark:text-white">
                {lvl.label}
              </option>
            ))}
          </select>
        </label>

        {/* Right Study Panel Toggle */}
        <button
          type="button"
          onClick={onToggleStudyPanel}
          aria-label={studyPanelOpen ? 'Hide study panel' : 'Show study panel'}
          title={studyPanelOpen ? 'Hide Study Panel' : 'Show Study Panel'}
          className={`w-9 h-9 rounded-lg flex items-center justify-center transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7551E8] ${
            studyPanelOpen
              ? 'bg-[#7551E8]/10 text-[#7551E8] dark:bg-[#7551E8]/22 dark:text-[#C8B9FF]'
              : 'text-slate-500 hover:text-[#1B1636] dark:text-slate-400 dark:hover:text-white hover:bg-[#F3F0FF] dark:hover:bg-[#1E184A]'
          }`}
        >
          {studyPanelOpen ? (
            <PanelRightClose className="w-[18px] h-[18px]" />
          ) : (
            <PanelRightOpen className="w-[18px] h-[18px]" />
          )}
        </button>

        {/* Notifications */}
        {onOpenNotifications && (
          <button
            type="button"
            onClick={onOpenNotifications}
            aria-label="Open notifications"
            title="Notifications"
            className="relative w-9 h-9 rounded-lg flex items-center justify-center text-slate-500 hover:text-[#1B1636] dark:text-slate-400 dark:hover:text-white hover:bg-[#F3F0FF] dark:hover:bg-[#1E184A] transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7551E8]"
          >
            <Bell
              className={`w-[17px] h-[17px] ${
                isBellShaking ? 'animate-bell-ring text-[#7551E8] dark:text-[#C8B9FF]' : ''
              }`}
            />
            {unreadNotificationsCount > 0 && (
              <span className="absolute top-0.5 right-0.5 min-w-[16px] h-4 px-1 rounded-full bg-rose-500 text-white text-[10px] font-semibold flex items-center justify-center tabular-nums">
                {unreadNotificationsCount > 99 ? '99+' : unreadNotificationsCount}
              </span>
            )}
          </button>
        )}

        {/* User Profile */}
        <button
          type="button"
          onClick={onOpenProfile}
          disabled={!onOpenProfile}
          aria-label="Open profile"
          title={userName}
          className="rounded-full flex items-center justify-center cursor-pointer disabled:cursor-default shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7551E8]"
        >
          <Avatar
            src={currentUser?.photoURL || currentUser?.avatar}
            name={userName}
            size="sm"
            flag={currentUser?.nativeLanguage?.flag}
            isOnline={false}
          />
        </button>
      </div>
    </header>
  );
};
