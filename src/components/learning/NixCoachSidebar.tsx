import React, { useEffect } from 'react';
import {
  LayoutDashboard,
  Plus,
  Sparkles,
  BookOpen,
  Target,
  MessagesSquare,
  AlignLeft,
  PenTool,
  BookMarked,
  RotateCcw,
  GraduationCap,
  Calendar,
  History,
  Brain,
  TrendingUp,
  Award,
  ClipboardCheck,
  Globe2,
  Settings,
  HelpCircle,
  ArrowLeft,
  PanelLeftClose,
  PanelLeftOpen,
  X,
} from 'lucide-react';
import type { TeachingModeId } from '../../lib/learningService';

export type NixCoachView =
  | 'dashboard'
  | 'chat'
  | 'courses'
  | 'study_plan'
  | 'my_chats'
  | 'saved_items'
  | 'progress'
  | 'exam_prep'
  | 'assessments'
  | 'settings'
  | 'help';

export interface NixCoachModeItem {
  id: TeachingModeId;
  label: string;
  description: string;
  recommended?: boolean;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
}

export const NIX_COACH_MODE_ITEMS: NixCoachModeItem[] = [
  {
    id: 'auto',
    label: 'Auto',
    description: 'AI selects the best teaching approach.',
    recommended: true,
    icon: Sparkles,
  },
  {
    id: 'explain',
    label: 'Explain',
    description: 'Explains concepts step by step.',
    icon: BookOpen,
  },
  {
    id: 'practice',
    label: 'Practice',
    description: 'Interactive exercises.',
    icon: Target,
  },
  {
    id: 'conversation',
    label: 'Conversation',
    description: 'Real-life speaking practice.',
    icon: MessagesSquare,
  },
  {
    id: 'grammar',
    label: 'Grammar',
    description: 'Grammar lessons and corrections.',
    icon: AlignLeft,
  },
  {
    id: 'writing',
    label: 'Writing',
    description: 'Writing practice and feedback.',
    icon: PenTool,
  },
  {
    id: 'vocabulary',
    label: 'Vocabulary',
    description: 'Learn and save words.',
    icon: BookMarked,
  },
  {
    id: 'revision',
    label: 'Revision',
    description: 'Review previously learned material.',
    icon: RotateCcw,
  },
];

interface NixCoachSidebarProps {
  activeView: NixCoachView;
  activeMode?: TeachingModeId;
  collapsed: boolean;
  mobileOpen: boolean;
  chatsCount: number;
  memoryCount: number;
  onToggleCollapse: () => void;
  onCloseMobile: () => void;
  onSelectView: (view: NixCoachView) => void;
  onSelectMode?: (mode: TeachingModeId) => void;
  onNewChat: () => void;
  onOpenLanguageAndLevel: () => void;
  onExitNixCoach: () => void;
}

export const NixCoachSidebar: React.FC<NixCoachSidebarProps> = ({
  activeView,
  collapsed,
  mobileOpen,
  chatsCount,
  memoryCount,
  onToggleCollapse,
  onCloseMobile,
  onSelectView,
  onNewChat,
  onOpenLanguageAndLevel,
  onExitNixCoach,
}) => {
  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCloseMobile();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen, onCloseMobile]);

  const renderNavButton = (
    key: string,
    label: string,
    Icon: React.ComponentType<{ className?: string; strokeWidth?: number }>,
    isActive: boolean,
    onClick: () => void,
    options?: {
      badge?: number;
      title?: string;
      isCollapsed?: boolean;
      ariaCurrent?: 'page' | undefined;
    }
  ) => {
    const isCollapsedView = Boolean(options?.isCollapsed);
    return (
      <button
        key={key}
        type="button"
        onClick={onClick}
        title={options?.title || label}
        aria-label={label}
        aria-current={options?.ariaCurrent ?? (isActive ? 'page' : undefined)}
        className={`w-full h-8 flex items-center ${
          isCollapsedView ? 'justify-center px-0' : 'justify-between px-2.5'
        } rounded-lg text-[13px] transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7551E8] ${
          isActive
            ? 'bg-[#7551E8]/10 text-[#5B36D6] dark:bg-[#7551E8]/22 dark:text-[#C8B9FF] font-semibold'
            : 'text-slate-600 dark:text-slate-300 hover:bg-[#F3F0FF] dark:hover:bg-[#1E184A] hover:text-[#1B1636] dark:hover:text-white font-medium'
        }`}
      >
        <span className={`flex items-center ${isCollapsedView ? '' : 'gap-2.5 min-w-0'}`}>
          <Icon
            className={`w-[17px] h-[17px] shrink-0 ${
              isActive
                ? 'text-[#7551E8] dark:text-[#B9A4FF]'
                : 'text-slate-400 dark:text-slate-500'
            }`}
            strokeWidth={isActive ? 2.2 : 1.85}
          />
          {!isCollapsedView && <span className="truncate whitespace-nowrap">{label}</span>}
        </span>

        {!isCollapsedView && typeof options?.badge === 'number' && options.badge > 0 && (
          <span
            className={`text-[11px] font-medium tabular-nums shrink-0 ${
              isActive
                ? 'text-[#5B36D6] dark:text-[#C8B9FF]'
                : 'text-slate-400 dark:text-slate-500'
            }`}
          >
            {options.badge}
          </span>
        )}
      </button>
    );
  };

  const renderSectionHeading = (title: string, isCollapsedView: boolean) => {
    if (isCollapsedView) {
      return <div className="my-2 mx-2 border-t border-slate-200/70 dark:border-[#261F57]" />;
    }
    return (
      <div className="px-2.5 pt-3 pb-1 text-[10.5px] font-semibold tracking-wider uppercase text-slate-400 dark:text-slate-500">
        {title}
      </div>
    );
  };

  const renderSidebarBody = (isCollapsedView: boolean, isMobileDrawer: boolean) => (
    <div className="flex flex-col h-full bg-white dark:bg-[#141033] text-[#1B1636] dark:text-slate-100 select-none">
      {/* Brand Header */}
      <div
        className={`h-[60px] shrink-0 border-b border-slate-200/80 dark:border-[#251E54] flex items-center ${
          isCollapsedView ? 'justify-center px-2' : 'justify-between px-4'
        } gap-2`}
      >
        {!isCollapsedView && (
          <button
            type="button"
            onClick={() => {
              onSelectView('dashboard');
              if (isMobileDrawer) onCloseMobile();
            }}
            className="flex items-center gap-2.5 min-w-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7551E8] rounded-lg"
            aria-label="NixCoach Dashboard"
          >
            <div className="w-8 h-8 rounded-lg bg-[#7551E8] flex items-center justify-center text-white shrink-0">
              <Sparkles className="w-[17px] h-[17px]" strokeWidth={2.2} />
            </div>
            <span className="text-[16px] font-bold tracking-tight text-[#1B1636] dark:text-white whitespace-nowrap shrink-0">
              NixCoach
            </span>
          </button>
        )}

        {isMobileDrawer ? (
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close NixCoach menu"
            className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-500 hover:text-[#1B1636] dark:text-slate-400 dark:hover:text-white hover:bg-[#F3F0FF] dark:hover:bg-[#1E184A] cursor-pointer transition-colors"
          >
            <X className="w-[18px] h-[18px]" />
          </button>
        ) : (
          <button
            type="button"
            onClick={onToggleCollapse}
            aria-label={isCollapsedView ? 'Expand NixCoach sidebar' : 'Collapse NixCoach sidebar'}
            title={isCollapsedView ? 'Expand sidebar' : 'Collapse sidebar'}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-500 hover:text-[#7551E8] dark:text-slate-400 dark:hover:text-[#C8B9FF] hover:bg-[#F3F0FF] dark:hover:bg-[#1E184A] cursor-pointer transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7551E8]"
          >
            {isCollapsedView ? (
              <PanelLeftOpen className="w-[17px] h-[17px]" />
            ) : (
              <PanelLeftClose className="w-[17px] h-[17px]" />
            )}
          </button>
        )}
      </div>

      {/* Scrollable Navigation Sections */}
      <nav
        aria-label="NixCoach navigation"
        className="flex-1 min-h-0 overflow-y-auto px-2.5 py-1.5 space-y-0.5 scroll-touch"
      >
        {/* NIXCOACH */}
        {!isCollapsedView && (
          <div className="px-2.5 pt-1 pb-1 text-[10.5px] font-semibold tracking-wider uppercase text-slate-400 dark:text-slate-500">
            NixCoach
          </div>
        )}
        <div className="space-y-0.5">
          {renderNavButton(
            'view-dashboard',
            'Dashboard',
            LayoutDashboard,
            activeView === 'dashboard',
            () => {
              onSelectView('dashboard');
              if (isMobileDrawer) onCloseMobile();
            },
            { title: 'NixCoach overview & recent chats', isCollapsed: isCollapsedView }
          )}
          {renderNavButton(
            'action-new-chat',
            'New Chat',
            Plus,
            activeView === 'chat',
            () => {
              onNewChat();
              if (isMobileDrawer) onCloseMobile();
            },
            { title: 'Start a fresh AI coaching conversation', isCollapsed: isCollapsedView }
          )}
          {renderNavButton(
            'view-my-chats',
            'My Chats',
            History,
            activeView === 'my_chats',
            () => {
              onSelectView('my_chats');
              if (isMobileDrawer) onCloseMobile();
            },
            {
              badge: chatsCount,
              title: 'Resume or manage past conversations',
              isCollapsed: isCollapsedView,
            }
          )}
        </div>

        {/* MY LEARNING */}
        {renderSectionHeading('My Learning', isCollapsedView)}
        <div className="space-y-0.5">
          {renderNavButton(
            'view-courses',
            'Courses',
            GraduationCap,
            activeView === 'courses',
            () => {
              onSelectView('courses');
              if (isMobileDrawer) onCloseMobile();
            },
            { title: 'General English Academy & 30-Day Programme', isCollapsed: isCollapsedView }
          )}
          {renderNavButton(
            'view-study-plan',
            'Study Plan',
            Calendar,
            activeView === 'study_plan',
            () => {
              onSelectView('study_plan');
              if (isMobileDrawer) onCloseMobile();
            },
            { title: 'Your daily learning plan', isCollapsed: isCollapsedView }
          )}
          {renderNavButton(
            'view-saved-items',
            'Saved Items',
            Brain,
            activeView === 'saved_items',
            () => {
              onSelectView('saved_items');
              if (isMobileDrawer) onCloseMobile();
            },
            {
              badge: memoryCount,
              title: 'Saved goals, preferences & memory notes',
              isCollapsed: isCollapsedView,
            }
          )}
          {renderNavButton(
            'view-progress',
            'My Progress',
            TrendingUp,
            activeView === 'progress',
            () => {
              onSelectView('progress');
              if (isMobileDrawer) onCloseMobile();
            },
            { title: 'Lessons, quizzes, streaks & weak areas', isCollapsed: isCollapsedView }
          )}
          {renderNavButton(
            'view-exam-prep',
            'Exam Preparation',
            Award,
            activeView === 'exam_prep',
            () => {
              onSelectView('exam_prep');
              if (isMobileDrawer) onCloseMobile();
            },
            { title: 'IELTS Academic, General Training & PTE', isCollapsed: isCollapsedView }
          )}
          {renderNavButton(
            'view-assessments',
            'Tests & Assessments',
            ClipboardCheck,
            activeView === 'assessments',
            () => {
              onSelectView('assessments');
              if (isMobileDrawer) onCloseMobile();
            },
            { title: 'Quizzes, drills, writing & speaking assessments', isCollapsed: isCollapsedView }
          )}
        </div>

        {/* PREFERENCES */}
        {renderSectionHeading('Preferences', isCollapsedView)}
        <div className="space-y-0.5 pb-2">
          {renderNavButton(
            'action-language-level',
            'Language & Level',
            Globe2,
            false,
            () => {
              onOpenLanguageAndLevel();
              if (isMobileDrawer) onCloseMobile();
            },
            { title: 'Update target language, explanation language & level', isCollapsed: isCollapsedView }
          )}
          {renderNavButton(
            'view-settings',
            'Coach Settings',
            Settings,
            activeView === 'settings',
            () => {
              onSelectView('settings');
              if (isMobileDrawer) onCloseMobile();
            },
            { title: 'Language, explanation, personality & teaching preferences', isCollapsed: isCollapsedView }
          )}
          {renderNavButton(
            'view-help',
            'Help & Support',
            HelpCircle,
            activeView === 'help',
            () => {
              onSelectView('help');
              if (isMobileDrawer) onCloseMobile();
            },
            { title: 'Natural-language tips, shortcuts & privacy info', isCollapsed: isCollapsedView }
          )}
        </div>
      </nav>

      {/* Footer: Clear return to main NixTalk navigation */}
      <div className="p-2.5 border-t border-slate-200/80 dark:border-[#251E54] shrink-0">
        <button
          type="button"
          onClick={() => {
            if (isMobileDrawer) onCloseMobile();
            onExitNixCoach();
          }}
          title="Back to NixTalk"
          aria-label="Back to NixTalk"
          className={`w-full h-10 flex items-center ${
            isCollapsedView ? 'justify-center px-0' : 'gap-2.5 px-3'
          } rounded-lg text-[13px] font-medium text-slate-600 dark:text-slate-300 hover:bg-[#F3F0FF] dark:hover:bg-[#1E184A] hover:text-[#7551E8] dark:hover:text-[#C8B9FF] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7551E8]`}
        >
          <ArrowLeft className="w-[17px] h-[17px] shrink-0" strokeWidth={2} />
          {!isCollapsedView && <span className="whitespace-nowrap truncate">Back to NixTalk</span>}
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop / Tablet Persistent Sidebar */}
      <aside
        className={`hidden md:flex flex-col shrink-0 h-full border-r border-slate-200/80 dark:border-[#251E54] transition-[width] duration-200 ease-out ${
          collapsed ? 'w-[68px]' : 'w-[244px] lg:w-[252px]'
        }`}
      >
        {renderSidebarBody(collapsed, false)}
      </aside>

      {/* Mobile Drawer Overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex" role="dialog" aria-modal="true" aria-label="NixCoach navigation menu">
          <div
            className="fixed inset-0 bg-slate-950/40 backdrop-blur-[1px] transition-opacity"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-[276px] max-w-[85vw] h-full border-r border-slate-200 dark:border-[#251E54] shadow-2xl">
            {renderSidebarBody(false, true)}
          </aside>
        </div>
      )}
    </>
  );
};
