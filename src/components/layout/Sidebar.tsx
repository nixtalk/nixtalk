import React from 'react';
import {
  MessageSquare,
  Radio,
  Compass,
  GraduationCap,
  User,
  Sun,
  Moon,
  Languages,
  Bell,
  Settings,
} from 'lucide-react';
import { AppTab, UserProfile } from '../../types';
import { useTheme } from '../../context/ThemeContext';
import { formatMeasuredPracticeDuration } from '../../lib/learningUtils';
import { Avatar } from '../common/Avatar';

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
  onOpenSettings?: () => void;
  onOpenNotifications?: () => void;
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
  onOpenSettings,
  onOpenNotifications,
}) => {
  const { theme, toggleTheme } = useTheme();
  const isBellShaking = shouldShakeBell ?? unreadNotificationsCount > 0;
  const effectiveNavTab: AppTab = activeTab === 'settings' ? 'profile' : activeTab;

  const navItems = [
    {
      id: 'chats' as AppTab,
      label: 'Chats',
      icon: MessageSquare,
      badge: unreadMessagesCount > 0 ? unreadMessagesCount : undefined,
    },
    {
      id: 'rooms' as AppTab,
      label: 'Voice Rooms',
      icon: Radio,
      badge: activeRoomsCount > 0 ? `${activeRoomsCount} live` : undefined,
      isLiveBadge: true,
    },
    {
      id: 'discover' as AppTab,
      label: 'Discover',
      icon: Compass,
    },
    {
      id: 'learn' as AppTab,
      label: 'Learn',
      icon: GraduationCap,
    },
    {
      id: 'profile' as AppTab,
      label: 'Profile',
      icon: User,
    },
  ];

  return (
    <aside className="hidden md:flex flex-col w-60 lg:w-68 bg-white dark:bg-[#18143F] border-r border-slate-200 dark:border-[#2B2363] shrink-0 h-screen sticky top-0 z-30 select-none">
      {/* Brand Header */}
      <div className="p-4 lg:p-5 border-b border-slate-100 dark:border-[#2B2363]/80">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-[#7655F6] flex items-center justify-center text-white shadow-sm shadow-[#7655F6]/25 shrink-0">
              <Languages className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <span className="text-xl font-bold tracking-tight text-[#25213D] dark:text-white block leading-tight">
                NixTalk
              </span>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium truncate">
                Connect. Speak. Learn.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            {onOpenNotifications && (
              <button
                type="button"
                onClick={onOpenNotifications}
                className="relative p-2 rounded-xl text-slate-500 hover:text-[#25213D] dark:text-slate-400 dark:hover:text-white hover:bg-[#F5F3FF] dark:hover:bg-[#221B54] transition-colors cursor-pointer"
                aria-label="Open notifications"
                title="Notifications & Invitations"
              >
                <Bell
                  className={`w-4 h-4 transition-colors ${
                    isBellShaking ? 'animate-bell-ring text-[#7655F6] dark:text-[#a085ff]' : ''
                  }`}
                />
                {unreadNotificationsCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 min-w-[16px] h-4 px-1 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center shadow tabular-nums">
                    {unreadNotificationsCount > 99 ? '99+' : unreadNotificationsCount}
                  </span>
                )}
              </button>
            )}

            <button
              type="button"
              onClick={toggleTheme}
              className="p-2 rounded-xl text-slate-500 hover:text-[#25213D] dark:text-slate-400 dark:hover:text-white hover:bg-[#F5F3FF] dark:hover:bg-[#221B54] transition-colors cursor-pointer"
              aria-label="Toggle color theme"
              title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4 text-slate-600" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Navigation Links */}
      <nav aria-label="Primary desktop navigation" className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {navItems.map(item => {
          const Icon = item.icon;
          const isActive = effectiveNavTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onTabChange(item.id)}
              title={item.label}
              aria-label={item.label}
              aria-current={isActive ? 'page' : undefined}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 cursor-pointer ${
                isActive
                  ? 'bg-[#7655F6] text-white shadow-sm shadow-[#7655F6]/20 font-semibold'
                  : 'text-[#25213D] dark:text-slate-300 hover:bg-[#F5F3FF] dark:hover:bg-[#221B54]'
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon
                  className={`w-5 h-5 ${
                    isActive ? 'text-white' : 'text-slate-500 dark:text-slate-400'
                  }`}
                />
                <span className="whitespace-nowrap">{item.label}</span>
              </div>

              {item.badge && (
                <span
                  className={`text-xs px-2 py-0.5 rounded-full font-semibold tabular-nums ${
                    isActive
                      ? 'bg-white/20 text-white'
                      : item.isLiveBadge
                      ? 'bg-[#24C58A]/15 text-[#1da674] dark:text-[#38e0a3]'
                      : 'bg-[#F5F3FF] dark:bg-[#7655F6]/20 text-[#7655F6] dark:text-[#a58dff]'
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}

        {/* Learning Quick Status Card */}
        {(() => {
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
            typeof totalPracticeMinutes === 'number'
              ? totalPracticeMinutes
              : profileDerivedMinutes;

          return (
            <div className="pt-4 mt-4 border-t border-slate-100 dark:border-[#2B2363]/80 px-1">
              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200/80 dark:border-[#2B2363]/60">
                <div className="flex items-center justify-between text-xs font-semibold text-[#25213D] dark:text-slate-200 mb-1.5">
                  <span>Today&apos;s Practice Goal</span>
                  <span className="text-[#7655F6] dark:text-[#a58dff] tabular-nums">
                    {todayMins} / {goalMins} min
                  </span>
                </div>
                <div className="w-full bg-slate-200 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                  <div
                    className="bg-[#7655F6] h-full rounded-full transition-all duration-500"
                    style={{ width: `${goalPct}%` }}
                  />
                </div>
                <div className="flex items-center justify-between mt-2 text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                  <span>🔥 {streak} day streak</span>
                  <span>🎙️ {formatMeasuredPracticeDuration(measuredTotalMins, { suffix: 'practiced' })}</span>
                </div>
              </div>
            </div>
          );
        })()}
      </nav>

      {/* Footer Profile Strip */}
      <div className="p-3.5 border-t border-slate-100 dark:border-[#2B2363]/80 bg-slate-50/50 dark:bg-[#130F35]/50">
        <div className="flex items-center gap-2.5 p-1 rounded-xl">
          <button
            type="button"
            onClick={() => onTabChange('profile')}
            title="Profile"
            aria-label="Profile"
            className="cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7655F6] rounded-full shrink-0 group transition-transform hover:scale-105"
          >
            <Avatar
              src={currentUser.photoURL || currentUser.avatar}
              name={currentUser.displayName || currentUser.name || 'Member'}
              size="sm"
              flag={currentUser.nativeLanguage?.flag || '🌐'}
              isOnline={currentUser.showOnlineStatus !== false}
            />
          </button>
          <button
            type="button"
            onClick={() => onTabChange('profile')}
            title="Profile"
            aria-label="Profile"
            className="flex-1 min-w-0 text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7655F6] rounded-lg group p-1 -m-1"
          >
            <div className="text-xs font-semibold text-[#25213D] dark:text-white truncate group-hover:text-[#7655F6] dark:group-hover:text-[#a085ff] transition-colors">
              {currentUser.displayName || currentUser.name || 'Member'}
            </div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
              Learning{' '}
              {currentUser.learningLanguages
                ?.map(l => (typeof l === 'string' ? l : (l as any).language))
                .join(', ') || 'Languages'}
            </div>
          </button>
          {onOpenSettings && (
            <button
              type="button"
              onClick={onOpenSettings}
              title="Settings"
              aria-label="Settings"
              className={`p-2 rounded-xl transition-colors cursor-pointer shrink-0 ${
                activeTab === 'settings'
                  ? 'bg-[#F5F3FF] text-[#7655F6] dark:bg-[#221B54] dark:text-[#a085ff]'
                  : 'text-slate-500 hover:text-[#25213D] hover:bg-[#F5F3FF] dark:text-slate-400 dark:hover:text-white dark:hover:bg-[#221B54]'
              }`}
            >
              <Settings className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </aside>
  );
};
