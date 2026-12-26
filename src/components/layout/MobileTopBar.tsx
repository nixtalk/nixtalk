import React from 'react';
import { Languages, Sun, Moon, ArrowLeft, Bell, Menu } from 'lucide-react';
import { AppTab } from '../../types';
import { useTheme } from '../../context/ThemeContext';

export interface MobileShellOverride {
  title?: string;
  subtitle?: string;
  showBack?: boolean;
  hideBottomNav?: boolean;
  hideUtilityActions?: boolean;
  rightAction?: React.ReactNode;
  onBack?: () => void;
}

interface MobileTopBarProps {
  activeTab: AppTab;
  onBack?: () => void;
  onOpenMenu?: () => void;
  titleOverride?: string;
  subtitleOverride?: string;
  rightAction?: React.ReactNode;
  hideUtilityActions?: boolean;
  unreadNotificationsCount?: number;
  shouldShakeBell?: boolean;
  onOpenNotifications?: () => void;
}

export const MobileTopBar: React.FC<MobileTopBarProps> = ({
  activeTab,
  onBack,
  onOpenMenu,
  titleOverride,
  subtitleOverride,
  rightAction,
  hideUtilityActions = false,
  unreadNotificationsCount = 0,
  shouldShakeBell,
  onOpenNotifications,
}) => {
  const { theme, toggleTheme } = useTheme();
  const isBellShaking = shouldShakeBell ?? unreadNotificationsCount > 0;

  const tabTitles: Record<AppTab, string> = {
    chats: 'Chats',
    rooms: 'Voice Rooms',
    discover: 'Discover',
    learn: 'Learn',
    coach: 'Nix AI Coach',
    profile: 'Profile',
    settings: 'Settings',
  };

  return (
    <header className="md:hidden shrink-0 z-40 pt-safe bg-white/95 dark:bg-[#161238]/95 backdrop-blur-md border-b border-slate-200/80 dark:border-[#2A225E] px-3 min-h-[3.25rem] flex items-center justify-between gap-2 select-none">
      <div className="flex items-center gap-2 min-w-0 flex-1">
        {onBack ? (
          <button
            type="button"
            onClick={onBack}
            className="w-10 h-10 -ml-1 rounded-lg flex items-center justify-center text-[#1F1B35] dark:text-slate-100 active:bg-slate-100 dark:active:bg-[#1D1847] transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7551E8]"
            aria-label="Back"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
        ) : (
          <>
            {onOpenMenu && (
              <button
                type="button"
                onClick={onOpenMenu}
                className="w-10 h-10 -ml-1 rounded-lg flex items-center justify-center text-slate-600 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-[#1D1847] transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7551E8]"
                aria-label="Open navigation menu"
                title="Open menu"
              >
                <Menu className="w-5 h-5" />
              </button>
            )}
            <div className="w-8 h-8 rounded-lg bg-[#7551E8] flex items-center justify-center text-white shrink-0">
              <Languages className="w-[17px] h-[17px]" strokeWidth={2.2} />
            </div>
          </>
        )}

        <div className="min-w-0 flex-1">
          <h1 className="text-[16px] font-bold text-[#1F1B35] dark:text-white tracking-tight truncate leading-tight">
            {titleOverride || tabTitles[activeTab]}
          </h1>
          {subtitleOverride && (
            <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate leading-tight">
              {subtitleOverride}
            </p>
          )}
        </div>
      </div>

      <div className="flex items-center gap-1 shrink-0">
        {rightAction}

        {!hideUtilityActions && onOpenNotifications && (
          <button
            type="button"
            onClick={onOpenNotifications}
            className="relative w-11 h-11 rounded-xl flex items-center justify-center text-slate-600 dark:text-slate-300 active:bg-[#F5F3FF] dark:active:bg-[#221B54] transition-colors cursor-pointer"
            aria-label="Open notifications"
          >
            <Bell
              className={`w-[19px] h-[19px] transition-colors ${
                isBellShaking ? 'animate-bell-ring text-[#7655F6] dark:text-[#a085ff]' : ''
              }`}
            />
            {unreadNotificationsCount > 0 && (
              <span className="absolute top-1.5 right-1.5 min-w-[16px] h-4 px-1 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center shadow tabular-nums">
                {unreadNotificationsCount > 99 ? '99+' : unreadNotificationsCount}
              </span>
            )}
          </button>
        )}

        {!hideUtilityActions && (
          <button
            type="button"
            onClick={toggleTheme}
            className="w-11 h-11 -mr-1.5 rounded-xl flex items-center justify-center text-slate-500 dark:text-slate-400 active:bg-[#F5F3FF] dark:active:bg-[#221B54] transition-colors cursor-pointer"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? (
              <Sun className="w-[19px] h-[19px] text-amber-400" />
            ) : (
              <Moon className="w-[19px] h-[19px] text-slate-600" />
            )}
          </button>
        )}
      </div>
    </header>
  );
};
