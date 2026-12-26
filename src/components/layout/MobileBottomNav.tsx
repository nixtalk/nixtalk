import React from 'react';
import {
  MessageSquare,
  Radio,
  Compass,
  GraduationCap,
  User,
} from 'lucide-react';
import { AppTab } from '../../types';

interface MobileBottomNavProps {
  activeTab: AppTab;
  onTabChange: (tab: AppTab) => void;
  unreadCount?: number;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  activeTab,
  onTabChange,
  unreadCount = 0,
}) => {
  const tabs = [
    {
      id: 'chats' as AppTab,
      label: 'Chats',
      icon: MessageSquare,
      badge: unreadCount > 0 ? unreadCount : undefined,
    },
    {
      id: 'rooms' as AppTab,
      label: 'Rooms',
      icon: Radio,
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

  const effectiveTab: AppTab = activeTab === 'settings' ? 'profile' : activeTab;

  return (
    <nav
      aria-label="Primary mobile navigation"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-[#161238]/95 backdrop-blur-lg border-t border-slate-200/80 dark:border-[#2A225E] pb-safe select-none"
    >
      <div className="grid grid-cols-5 h-[3.75rem] max-w-lg mx-auto px-1.5 items-center">
        {tabs.map(tab => {
          const Icon = tab.icon;
          const isActive = effectiveTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onTabChange(tab.id)}
              title={tab.label}
              aria-label={tab.label}
              aria-current={isActive ? 'page' : undefined}
              className={`flex flex-col items-center justify-center min-h-[44px] relative py-1 rounded-lg transition-colors duration-150 cursor-pointer active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7655F6] ${
                isActive
                  ? 'text-[#7655F6] dark:text-[#C4B5FD]'
                  : 'text-slate-500 dark:text-slate-400 hover:text-[#1F1B35] dark:hover:text-slate-200'
              }`}
            >
              <div
                className={`relative flex items-center justify-center w-10 h-7 rounded-lg transition-colors duration-150 ${
                  isActive ? 'bg-[#7655F6]/10 dark:bg-[#7655F6]/20' : ''
                }`}
              >
                <Icon
                  className={`w-[18px] h-[18px] ${
                    isActive ? 'stroke-[2.2]' : 'stroke-[1.8]'
                  }`}
                />
                {tab.badge && (
                  <span className="absolute -top-1 right-0 min-w-[16px] h-4 bg-rose-500 text-white text-[10px] font-semibold rounded-full flex items-center justify-center px-1 ring-2 ring-white dark:ring-[#161238] tabular-nums">
                    {tab.badge > 99 ? '99+' : tab.badge}
                  </span>
                )}
              </div>
              <span
                className={`text-[10.5px] mt-0.5 tracking-tight truncate max-w-full ${
                  isActive ? 'font-semibold' : 'font-medium'
                }`}
              >
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
