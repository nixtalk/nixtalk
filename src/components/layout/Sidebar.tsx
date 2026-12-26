import React, { useEffect, useState } from 'react';
import {
  MessageSquare,
  Radio,
  Compass,
  GraduationCap,
  Sparkles,
  User,
  Sun,
  Moon,
  Languages,
  Bell,
  Settings,
  PanelLeftClose,
  PanelLeftOpen,
  Target,
  X,
} from 'lucide-react';
import { AppTab, UserProfile } from '../../types';
import { useTheme } from '../../context/ThemeContext';
import { formatMeasuredPracticeDuration } from '../../lib/learningUtils';
import { Avatar } from '../common/Avatar';

const SIDEBAR_COLLAPSE_STORAGE_KEY = 'nixtalk_sidebar_collapsed';

interface SidebarProps {
  activeTab: AppTab;
  onTabChange: (tab: AppTab) => void;
  currentUser: UserProfile;
  unreadMessagesCount: number;
  unreadNotificationsCount?: number;
  shouldShakeBell?: boolean;
  activeRoomsCount: number;
  todayLearningMinutes?: number;
  dailyGoalMinutes?: number;
  totalPracticeMinutes?: number;
  learningStreakDays?: number;
  mobileOpen?: boolean;
  onCloseMobile?: () => void;
  onOpenProgress?: () => void;
  onOpenSettings?: () => void;
  onOpenNotifications?: () => void;
}

interface SidebarNavItem {
  id: AppTab;
  label: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  badge?: string | number;
  isLiveBadge?: boolean;
  isAccentCoach?: boolean;
  tooltip: string;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  onTabChange,
  currentUser,
  unreadMessagesCount,
  unreadNotificationsCount = 0,
  shouldShakeBell,
  activeRoomsCount,
  todayLearningMinutes,
  dailyGoalMinutes = 20,
  totalPracticeMinutes,
  learningStreakDays,
  mobileOpen = false,
  onCloseMobile,
  onOpenProgress,
  onOpenSettings,
  onOpenNotifications,
}) => {
  const { theme, toggleTheme } = useTheme();
  const isBellShaking = shouldShakeBell ?? unreadNotificationsCount > 0;
  const effectiveNavTab: AppTab = activeTab === 'settings' ? 'profile' : activeTab;

  const [isLargeViewport, setIsLargeViewport] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  );
  const [desktopCollapsed, setDesktopCollapsed] = useState<boolean>(() => {
    try {
      return localStorage.getItem(SIDEBAR_COLLAPSE_STORAGE_KEY) === 'true';
    } catch {
      return false;
    }
  });
  const [tabletExpanded, setTabletExpanded] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(min-width: 1024px)');
    const onChange = (e: MediaQueryListEvent) => {
      setIsLargeViewport(e.matches);
      if (e.matches) {
        setTabletExpanded(false);
      }
    };
    setIsLargeViewport(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (!mobileOpen || !onCloseMobile) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onCloseMobile();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen, onCloseMobile]);

  const isCollapsed = isLargeViewport ? desktopCollapsed : !tabletExpanded;

  const handleToggleCollapse = () => {
    if (isLargeViewport) {
      setDesktopCollapsed(prev => {
        const next = !prev;
        try {
          localStorage.setItem(SIDEBAR_COLLAPSE_STORAGE_KEY, String(next));
        } catch {
          // ignore storage errors
        }
        return next;
      });
    } else {
      setTabletExpanded(prev => !prev);
    }
  };

  // Exact Workspace order requested:
  // 1. Chats  2. Voice Rooms  3. Discover  4. Learn  5. Nix AI Coach  6. Profile
  const navItems: SidebarNavItem[] = [
    {
      id: 'chats',
      label: 'Chats',
      icon: MessageSquare,
      badge: unreadMessagesCount > 0 ? unreadMessagesCount : undefined,
      tooltip: unreadMessagesCount > 0 ? `Chats (${unreadMessagesCount} unread)` : 'Chats',
    },
    {
      id: 'rooms',
      label: 'Voice Rooms',
      icon: Radio,
      badge: activeRoomsCount > 0 ? `${activeRoomsCount} live` : undefined,
      isLiveBadge: true,
      tooltip: activeRoomsCount > 0 ? `Voice Rooms (${activeRoomsCount} live)` : 'Voice Rooms',
    },
    {
      id: 'discover',
      label: 'Discover',
      icon: Compass,
      tooltip: 'Discover language partners & rooms',
    },
    {
      id: 'learn',
      label: 'Learn',
      icon: GraduationCap,
      tooltip: 'Learn dashboard, courses & study plan',
    },
    {
      id: 'coach',
      label: 'Nix AI Coach',
      icon: Sparkles,
      isAccentCoach: true,
      tooltip: 'Nix AI Coach — dedicated AI teaching workspace',
    },
    {
      id: 'profile',
      label: 'Profile',
      icon: User,
      tooltip: 'Profile',
    },
  ];

  const todayMins = Math.max(0, Math.round(todayLearningMinutes ?? 0));
  const goalMins = Math.max(1, dailyGoalMinutes);
  const goalPct = Math.min(100, Math.round((todayMins / goalMins) * 100));
  const streak =
    typeof learningStreakDays === 'number'
      ? learningStreakDays
      : typeof currentUser.streakDays === 'number'
      ? currentUser.streakDays
      : 0;
  const profileDerivedMinutes =
    (currentUser.totalActiveTimeMillis || 0) > 0
      ? Math.round((currentUser.totalActiveTimeMillis || 0) / 60000)
      : Math.round((currentUser.hoursSpoken || 0) * 60);
  const measuredTotalMins =
    typeof totalPracticeMinutes === 'number' ? totalPracticeMinutes : profileDerivedMinutes;
  const practiceLabel = formatMeasuredPracticeDuration(measuredTotalMins, { suffix: 'practiced' });

  const renderSidebarBody = (isCollapsedView: boolean, isMobileDrawer: boolean) => {
    const handleNavigate = (tab: AppTab) => {
      onTabChange(tab);
      if (isMobileDrawer && onCloseMobile) {
        onCloseMobile();
      }
    };

    const handleProgressClick = () => {
      if (onOpenProgress) {
        onOpenProgress();
      } else {
        onTabChange('learn');
      }
      if (isMobileDrawer && onCloseMobile) {
        onCloseMobile();
      }
    };

    const handleSettingsClick = () => {
      if (onOpenSettings) {
        onOpenSettings();
      } else {
        onTabChange('settings');
      }
      if (isMobileDrawer && onCloseMobile) {
        onCloseMobile();
      }
    };

    return (
      <div className="flex flex-col h-full bg-white dark:bg-[#161238] text-[#1F1B35] dark:text-slate-100 select-none">
        {/* Brand Header */}
        <div
          className={`h-[60px] border-b border-slate-200/70 dark:border-[#221C4D] flex items-center shrink-0 ${
            isCollapsedView ? 'justify-center px-2' : 'justify-between px-4'
          } gap-2`}
        >
          {!isCollapsedView && (
            <button
              type="button"
              onClick={() => handleNavigate('chats')}
              className="flex items-center gap-2.5 min-w-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7551E8] rounded-lg"
              aria-label="NixTalk Home"
              title="NixTalk Home"
            >
              <div className="w-8 h-8 rounded-lg bg-[#7551E8] flex items-center justify-center text-white shrink-0">
                <Languages className="w-[18px] h-[18px]" strokeWidth={2.2} />
              </div>
              <span className="text-[17px] font-bold tracking-tight text-[#1F1B35] dark:text-white whitespace-nowrap shrink-0">
                NixTalk
              </span>
            </button>
          )}

          {isMobileDrawer ? (
            <div className="flex items-center gap-0.5 shrink-0">
              <button
                type="button"
                onClick={toggleTheme}
                className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-500 hover:text-[#1F1B35] dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-[#1D1847] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7551E8]"
                aria-label="Toggle color theme"
                title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              >
                {theme === 'dark' ? (
                  <Sun className="w-[17px] h-[17px] text-amber-400" />
                ) : (
                  <Moon className="w-[17px] h-[17px] text-slate-500" />
                )}
              </button>
              <button
                type="button"
                onClick={onCloseMobile}
                className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-500 hover:text-[#1F1B35] dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-[#1D1847] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7551E8]"
                aria-label="Close navigation menu"
                title="Close menu"
              >
                <X className="w-[18px] h-[18px]" />
              </button>
            </div>
          ) : isCollapsedView ? (
            <button
              type="button"
              onClick={handleToggleCollapse}
              className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-500 hover:text-[#7551E8] dark:text-slate-400 dark:hover:text-[#C4B5FD] hover:bg-[#7551E8]/10 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7551E8]"
              aria-label="Expand sidebar"
              title="Expand sidebar"
            >
              <PanelLeftOpen className="w-[18px] h-[18px]" />
            </button>
          ) : (
            <div className="flex items-center gap-0.5 shrink-0">
              {onOpenNotifications && (
                <button
                  type="button"
                  onClick={onOpenNotifications}
                  className="relative w-8 h-8 rounded-lg flex items-center justify-center text-slate-500 hover:text-[#1F1B35] dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-[#1D1847] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7551E8]"
                  aria-label="Open notifications"
                  title="Notifications & Invitations"
                >
                  <Bell
                    className={`w-[17px] h-[17px] transition-colors ${
                      isBellShaking ? 'animate-bell-ring text-[#7551E8] dark:text-[#b8a5ff]' : ''
                    }`}
                  />
                  {unreadNotificationsCount > 0 && (
                    <span className="absolute -top-0.5 -right-0.5 min-w-[16px] h-4 px-1 rounded-full bg-rose-500 text-white text-[10px] font-semibold flex items-center justify-center tabular-nums">
                      {unreadNotificationsCount > 99 ? '99+' : unreadNotificationsCount}
                    </span>
                  )}
                </button>
              )}

              <button
                type="button"
                onClick={toggleTheme}
                className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-500 hover:text-[#1F1B35] dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-[#1D1847] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7551E8]"
                aria-label="Toggle color theme"
                title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              >
                {theme === 'dark' ? (
                  <Sun className="w-[17px] h-[17px] text-amber-400" />
                ) : (
                  <Moon className="w-[17px] h-[17px] text-slate-500" />
                )}
              </button>

              <button
                type="button"
                onClick={handleToggleCollapse}
                className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-500 hover:text-[#7551E8] dark:text-slate-400 dark:hover:text-[#C4B5FD] hover:bg-[#7551E8]/10 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7551E8]"
                aria-label="Collapse sidebar"
                title="Collapse sidebar"
              >
                <PanelLeftClose className="w-[17px] h-[17px]" />
              </button>
            </div>
          )}
        </div>

        {/* Scrollable Primary Navigation & Daily Goal */}
        <nav
          aria-label={isMobileDrawer ? 'Mobile navigation drawer' : 'Primary desktop navigation'}
          className={`flex-1 min-h-0 flex flex-col overflow-y-auto scroll-touch ${
            isCollapsedView ? 'px-2 py-3' : 'px-3 py-4'
          }`}
        >
          {/* Compact utility icons when collapsed on desktop/tablet */}
          {isCollapsedView && (
            <div className="flex flex-col items-center gap-1 pb-3 mb-2 border-b border-slate-200/70 dark:border-[#221C4D]">
              {onOpenNotifications && (
                <button
                  type="button"
                  onClick={onOpenNotifications}
                  className="relative w-10 h-9 rounded-lg flex items-center justify-center text-slate-500 hover:text-[#1F1B35] dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-[#1D1847] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7551E8]"
                  aria-label="Open notifications"
                  title="Notifications & Invitations"
                >
                  <Bell
                    className={`w-[17px] h-[17px] transition-colors ${
                      isBellShaking ? 'animate-bell-ring text-[#7551E8] dark:text-[#b8a5ff]' : ''
                    }`}
                  />
                  {unreadNotificationsCount > 0 && (
                    <span className="absolute top-0.5 right-1 min-w-[14px] h-[14px] px-0.5 rounded-full bg-rose-500 text-white text-[9px] font-semibold flex items-center justify-center tabular-nums">
                      {unreadNotificationsCount > 9 ? '9+' : unreadNotificationsCount}
                    </span>
                  )}
                </button>
              )}
              <button
                type="button"
                onClick={toggleTheme}
                className="w-10 h-9 rounded-lg flex items-center justify-center text-slate-500 hover:text-[#1F1B35] dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-[#1D1847] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7551E8]"
                aria-label="Toggle color theme"
                title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              >
                {theme === 'dark' ? (
                  <Sun className="w-[17px] h-[17px] text-amber-400" />
                ) : (
                  <Moon className="w-[17px] h-[17px] text-slate-500" />
                )}
              </button>
            </div>
          )}

          {!isCollapsedView && (
            <div className="px-2.5 pb-1.5 text-[11px] font-semibold tracking-wider uppercase text-slate-400 dark:text-slate-500">
              Workspace
            </div>
          )}

          <div className="space-y-0.5">
            {navItems.map(item => {
              const Icon = item.icon;
              const isActive = effectiveNavTab === item.id;
              const isCoachAccent = Boolean(item.isAccentCoach);

              const rowClasses = isActive
                ? 'bg-[#7551E8]/12 text-[#5B36D6] dark:bg-[#7551E8]/24 dark:text-[#C8B9FF] font-semibold'
                : isCoachAccent
                ? 'text-[#4B32A8] dark:text-[#C8B9FF] bg-[#7551E8]/[0.045] dark:bg-[#7551E8]/[0.10] hover:bg-[#7551E8]/12 dark:hover:bg-[#7551E8]/20 font-medium'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100/80 dark:hover:bg-[#1D1847] hover:text-[#1F1B35] dark:hover:text-white font-medium';

              const iconClasses = isActive
                ? 'text-[#7551E8] dark:text-[#C8B9FF]'
                : isCoachAccent
                ? 'text-[#7551E8] dark:text-[#B9A4FF]'
                : 'text-slate-400 dark:text-slate-500';

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavigate(item.id)}
                  title={item.tooltip}
                  aria-label={item.label}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative w-full h-10 flex items-center ${
                    isCollapsedView ? 'justify-center px-0' : 'justify-between px-3'
                  } rounded-lg text-[13.5px] transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7551E8] ${rowClasses}`}
                >
                  <span className={`flex items-center ${isCollapsedView ? '' : 'gap-2.5 min-w-0'}`}>
                    <Icon
                      className={`w-[18px] h-[18px] shrink-0 ${iconClasses}`}
                      strokeWidth={isActive ? 2.2 : isCoachAccent ? 2 : 1.9}
                    />
                    {!isCollapsedView && (
                      <span className="whitespace-nowrap truncate">{item.label}</span>
                    )}
                  </span>

                  {/* Subtle dot badge when collapsed for unread messages or live rooms */}
                  {isCollapsedView && item.badge && (
                    <span
                      className={`absolute top-1.5 right-2 w-2 h-2 rounded-full ${
                        item.isLiveBadge ? 'bg-emerald-500' : 'bg-[#7551E8]'
                      }`}
                    />
                  )}

                  {!isCollapsedView && item.badge && (
                    <span
                      className={`text-[11px] font-semibold tabular-nums whitespace-nowrap shrink-0 ${
                        item.isLiveBadge
                          ? 'text-[#15803d] dark:text-[#38e0a3]'
                          : isActive
                          ? 'text-[#5B36D6] dark:text-[#C8B9FF]'
                          : 'text-[#7551E8] dark:text-[#b8a5ff]'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Daily Goal Progress — clickable shortcut to Learn -> My Progress */}
          {isCollapsedView ? (
            <div className="mt-5 pt-4 border-t border-slate-200/70 dark:border-[#221C4D] flex justify-center">
              <button
                type="button"
                onClick={handleProgressClick}
                title={`Daily goal: ${todayMins}/${goalMins} min · ${streak} day streak · ${practiceLabel}`}
                aria-label="Open learning progress"
                className="w-10 h-10 rounded-lg flex flex-col items-center justify-center gap-1 text-[#7551E8] dark:text-[#C8B9FF] hover:bg-[#7551E8]/10 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7551E8]"
              >
                <Target className="w-[17px] h-[17px]" strokeWidth={2} />
                <span className="w-5 h-1 rounded-full bg-slate-200 dark:bg-[#221C4D] overflow-hidden">
                  <span
                    className="block h-full bg-[#7551E8] rounded-full"
                    style={{ width: `${goalPct}%` }}
                  />
                </span>
              </button>
            </div>
          ) : (
            <div className="mt-5 pt-4 border-t border-slate-200/70 dark:border-[#221C4D]">
              <button
                type="button"
                onClick={handleProgressClick}
                title="View learning progress & statistics"
                aria-label={`Daily goal ${todayMins} of ${goalMins} minutes. View progress.`}
                className="w-full text-left px-2.5 py-2 rounded-lg hover:bg-[#7551E8]/[0.06] dark:hover:bg-[#1D1847] transition-colors cursor-pointer space-y-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7551E8]"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-[12px] font-semibold text-[#1F1B35] dark:text-slate-200">
                    Daily goal
                  </span>
                  <span className="text-[12px] font-semibold text-[#7551E8] dark:text-[#C8B9FF] tabular-nums">
                    {todayMins}/{goalMins} min
                  </span>
                </div>
                <div className="w-full bg-slate-200/80 dark:bg-[#221C4D] h-1.5 rounded-full overflow-hidden">
                  <div
                    className="bg-[#7551E8] h-full rounded-full transition-all duration-300"
                    style={{ width: `${goalPct}%` }}
                  />
                </div>
                <p className="text-[11.5px] text-slate-500 dark:text-slate-400 tabular-nums leading-snug">
                  {streak} day streak · {practiceLabel}
                </p>
              </button>
            </div>
          )}

          {/* Secondary Navigation */}
          {onOpenSettings && (
            <div className="mt-auto pt-3">
              <button
                type="button"
                onClick={handleSettingsClick}
                title="Settings"
                aria-label="Settings"
                aria-current={activeTab === 'settings' ? 'page' : undefined}
                className={`w-full h-9 flex items-center ${
                  isCollapsedView ? 'justify-center px-0' : 'gap-2.5 px-3'
                } rounded-lg text-[13px] transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7551E8] ${
                  activeTab === 'settings'
                    ? 'bg-[#7551E8]/12 text-[#5B36D6] dark:bg-[#7551E8]/24 dark:text-[#C8B9FF] font-semibold'
                    : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100/80 dark:hover:bg-[#1D1847] hover:text-[#1F1B35] dark:hover:text-white font-medium'
                }`}
              >
                <Settings className="w-[17px] h-[17px] shrink-0" strokeWidth={1.9} />
                {!isCollapsedView && <span className="whitespace-nowrap">Settings</span>}
              </button>
            </div>
          )}
        </nav>

        {/* Footer Account Strip */}
        <div
          className={`border-t border-slate-200/70 dark:border-[#221C4D] shrink-0 ${
            isCollapsedView ? 'p-2' : 'px-3 py-3'
          }`}
        >
          <button
            type="button"
            onClick={() => handleNavigate('profile')}
            title={currentUser.displayName || currentUser.name || 'Profile'}
            aria-label="Profile"
            className={`w-full flex items-center ${
              isCollapsedView ? 'justify-center p-1' : 'gap-2.5 px-2 py-1.5'
            } rounded-lg hover:bg-slate-100/80 dark:hover:bg-[#1D1847] transition-colors cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7551E8]`}
          >
            <span className="shrink-0">
              <Avatar
                src={currentUser.photoURL || currentUser.avatar}
                name={currentUser.displayName || currentUser.name || 'Member'}
                size="sm"
                flag={currentUser.nativeLanguage?.flag || '🌐'}
                isOnline={currentUser.showOnlineStatus !== false}
              />
            </span>
            {!isCollapsedView && (
              <span className="flex-1 min-w-0">
                <span className="block text-[13px] font-semibold text-[#1F1B35] dark:text-white truncate leading-tight">
                  {currentUser.displayName || currentUser.name || 'Member'}
                </span>
                <span className="block text-[11.5px] text-slate-500 dark:text-slate-400 truncate leading-tight mt-0.5">
                  {currentUser.learningLanguages
                    ?.map(l => (typeof l === 'string' ? l : (l as any).language))
                    .join(', ') || 'Languages'}
                </span>
              </span>
            )}
          </button>
        </div>
      </div>
    );
  };

  return (
    <>
      {/* Desktop / Tablet Persistent Sidebar */}
      <aside
        className={`hidden md:flex flex-col shrink-0 h-screen sticky top-0 z-30 border-r border-slate-200/80 dark:border-[#2A225E] transition-[width] duration-200 ease-out ${
          isCollapsed ? 'w-[68px]' : 'w-60 lg:w-[252px]'
        }`}
      >
        {renderSidebarBody(isCollapsed, false)}
      </aside>

      {/* Mobile Slide-Over Navigation Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 md:hidden flex"
          role="dialog"
          aria-modal="true"
          aria-label="NixTalk navigation menu"
        >
          <div
            className="fixed inset-0 bg-slate-950/40 backdrop-blur-[1px]"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-[272px] max-w-[85vw] h-full border-r border-slate-200 dark:border-[#2A225E] shadow-2xl">
            {renderSidebarBody(false, true)}
          </aside>
        </div>
      )}
    </>
  );
};
