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
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-[#18143F]/95 backdrop-blur-lg border-t border-slate-200/80 dark:border-[#2B2363]/80 pb-safe select-none shadow-[0_-6px_24px_rgba(37,33,61,0.06)] dark:shadow-[0_-6px_24px_rgba(0,0,0,0.35)]"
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
              className={`flex flex-col items-center justify-center min-h-[44px] relative py-1 rounded-xl transition-colors duration-150 cursor-pointer active:scale-95 ${
                isActive
                  ? 'text-[#7655F6] dark:text-[#a085ff]'
                  : 'text-slate-500 dark:text-slate-400 hover:text-[#25213D] dark:hover:text-slate-200'
              }`}
            >
              <div
                className={`relative flex items-center justify-center w-11 h-7 rounded-full transition-colors duration-150 ${
                  isActive ? 'bg-[#F5F3FF] dark:bg-[#7655F6]/25' : ''
                }`}
              >
                <Icon
                  className={`w-[19px] h-[19px] ${
                    isActive ? 'stroke-[2.3]' : 'stroke-[1.8]'
                  }`}
                />
                {tab.badge && (
                  <span className="absolute -top-1 right-0.5 min-w-[17px] h-[17px] bg-rose-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center px-1 shadow-xs ring-2 ring-white dark:ring-[#18143F] tabular-nums">
                    {tab.badge > 99 ? '99+' : tab.badge}
                  </span>
                )}
              </div>
              <span
                className={`text-[10.5px] mt-0.5 tracking-tight truncate max-w-full ${
                  isActive ? 'font-bold' : 'font-medium'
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
