import React, { useState } from 'react';
import {
  Search,
  Plus,
  Edit2,
  Trash2,
  Check,
  X,
  MessageSquare,
  ArrowRight,
  BookmarkCheck,
  ShieldCheck,
} from 'lucide-react';
import { Button } from '../common/Button';
import type { CoachConversationItem } from '../../lib/learningService';

interface NixCoachMyChatsViewProps {
  conversations: CoachConversationItem[];
  activeConversationId: string | null;
  canSaveActiveSession: boolean;
  searchQuery: string;
  renamingConvId: string | null;
  renameDraft: string;
  formatLevelLabel: (lvl: string) => string;
  onSearchChange: (q: string) => void;
  onStartNewChat: () => void;
  onSelectConversation: (conv: CoachConversationItem) => void;
  onStartRename: (conv: CoachConversationItem) => void;
  onRenameDraftChange: (val: string) => void;
  onConfirmRename: (convId: string) => void;
  onCancelRename: () => void;
  onRequestDelete: (convId: string) => void;
  onSaveActiveSession: () => void;
}

export const NixCoachMyChatsView: React.FC<NixCoachMyChatsViewProps> = ({
  conversations,
  activeConversationId,
  canSaveActiveSession,
  searchQuery,
  renamingConvId,
  renameDraft,
  formatLevelLabel,
  onSearchChange,
  onStartNewChat,
  onSelectConversation,
  onStartRename,
  onRenameDraftChange,
  onConfirmRename,
  onCancelRename,
  onRequestDelete,
  onSaveActiveSession,
}) => {
  const [filterScope, setFilterScope] = useState<'all' | 'recent'>('all');

  const query = searchQuery.trim().toLowerCase();
  const filtered = conversations
    .filter(c => {
      if (!query) return true;
      return (
        (c.topic || '').toLowerCase().includes(query) ||
        (c.lastMessageSnippet || '').toLowerCase().includes(query) ||
        (c.targetLanguage || '').toLowerCase().includes(query) ||
        (c.level || '').toLowerCase().includes(query)
      );
    })
    .slice(0, filterScope === 'recent' ? 10 : undefined);

  return (
    <div className="flex-1 min-h-0 overflow-y-auto scroll-touch px-4 sm:px-6 lg:px-8 py-6">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-[20px] font-semibold tracking-tight text-[#1B1636] dark:text-white">
              My Chats
            </h2>
            <p className="text-[13.5px] text-slate-500 dark:text-slate-400">
              Your private NixCoach conversations. Saved automatically and kept separate from your Memory items.
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {canSaveActiveSession && (
              <Button
                variant="outline"
                size="sm"
                leftIcon={<BookmarkCheck className="w-4 h-4" />}
                onClick={onSaveActiveSession}
              >
                Save Current Session
              </Button>
            )}
            <Button
              variant="primary"
              size="sm"
              leftIcon={<Plus className="w-4 h-4" />}
              onClick={onStartNewChat}
            >
              New Chat
            </Button>
          </div>
        </div>

        {/* Search & Filter Row */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-3">
          <div className="relative flex-1 min-w-0">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => onSearchChange(e.target.value)}
              placeholder="Search conversations by topic, language, or message..."
              aria-label="Search conversations"
              className="w-full h-10 pl-10 pr-9 rounded-lg bg-white dark:bg-[#141033] border border-slate-200 dark:border-[#2B2361] text-[13.5px] text-[#1B1636] dark:text-white placeholder-slate-400 focus:outline-none focus:border-[#7551E8] focus:ring-2 focus:ring-[#7551E8]/15"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear search"
                className="w-7 h-7 rounded-md flex items-center justify-center text-slate-400 hover:text-slate-700 dark:hover:text-white absolute right-1.5 top-1/2 -translate-y-1/2 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="inline-flex items-center p-1 rounded-lg bg-[#F1EFFA] dark:bg-[#1A1540] shrink-0 self-start">
            <button
              type="button"
              onClick={() => setFilterScope('all')}
              className={`h-8 px-3 rounded-md text-[12.5px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                filterScope === 'all'
                  ? 'bg-white dark:bg-[#271F59] text-[#1B1636] dark:text-white shadow-xs'
                  : 'text-slate-500 dark:text-slate-400 hover:text-[#1B1636] dark:hover:text-white'
              }`}
            >
              All ({conversations.length})
            </button>
            <button
              type="button"
              onClick={() => setFilterScope('recent')}
              className={`h-8 px-3 rounded-md text-[12.5px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                filterScope === 'recent'
                  ? 'bg-white dark:bg-[#271F59] text-[#1B1636] dark:text-white shadow-xs'
                  : 'text-slate-500 dark:text-slate-400 hover:text-[#1B1636] dark:hover:text-white'
              }`}
            >
              Recent
            </button>
          </div>
        </div>

        {/* Conversation List */}
        {filtered.length === 0 ? (
          <div className="py-14 px-6 rounded-xl bg-white dark:bg-[#141033] border border-slate-200/80 dark:border-[#251E54] text-center space-y-3">
            <div className="w-11 h-11 mx-auto rounded-lg bg-[#7551E8]/10 text-[#7551E8] dark:text-[#C8B9FF] flex items-center justify-center">
              <MessageSquare className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h3 className="text-[15px] font-semibold text-[#1B1636] dark:text-white">
                {conversations.length === 0 ? 'No conversations yet' : 'No matching conversations'}
              </h3>
              <p className="text-[13px] text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
                {conversations.length === 0
                  ? 'Start a new conversation with NixCoach. Your chats are saved privately to your account.'
                  : 'Try another keyword or clear your search filter.'}
              </p>
            </div>
            {conversations.length === 0 && (
              <div className="pt-1">
                <Button variant="primary" size="sm" onClick={onStartNewChat} leftIcon={<Plus className="w-4 h-4" />}>
                  Start a New Chat
                </Button>
              </div>
            )}
          </div>
        ) : (
          <div className="divide-y divide-slate-200/80 dark:divide-[#251E54] rounded-xl bg-white dark:bg-[#141033] border border-slate-200/80 dark:border-[#251E54] overflow-hidden">
            {filtered.map(conv => {
              const isCurrent = conv.id === activeConversationId;
              const isRenaming = renamingConvId === conv.id;
              return (
                <div
                  key={conv.id}
                  onClick={() => {
                    if (!isRenaming) onSelectConversation(conv);
                  }}
                  className={`px-4 py-3.5 flex items-center justify-between gap-4 transition-colors cursor-pointer ${
                    isCurrent
                      ? 'bg-[#7551E8]/[0.06] dark:bg-[#7551E8]/14'
                      : 'hover:bg-[#F9F8FE] dark:hover:bg-[#1A1540]'
                  }`}
                >
                  <div className="flex items-start gap-3 min-w-0 flex-1">
                    <div
                      className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${
                        isCurrent
                          ? 'bg-[#7551E8] text-white'
                          : 'bg-[#F3F0FF] dark:bg-[#211A4F] text-[#7551E8] dark:text-[#C8B9FF]'
                      }`}
                    >
                      <MessageSquare className="w-4 h-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      {isRenaming ? (
                        <div
                          className="flex items-center gap-1.5 max-w-md"
                          onClick={e => e.stopPropagation()}
                        >
                          <input
                            type="text"
                            value={renameDraft}
                            onChange={e => onRenameDraftChange(e.target.value)}
                            onKeyDown={e => {
                              if (e.key === 'Enter') onConfirmRename(conv.id);
                              if (e.key === 'Escape') onCancelRename();
                            }}
                            maxLength={100}
                            autoFocus
                            aria-label="New conversation name"
                            className="flex-1 min-w-0 h-8 px-2.5 rounded-md bg-white dark:bg-[#0F0B29] border border-[#7551E8] text-[13.5px] text-[#1B1636] dark:text-white focus:outline-none"
                          />
                          <button
                            type="button"
                            onClick={() => onConfirmRename(conv.id)}
                            aria-label="Save name"
                            className="w-8 h-8 rounded-md bg-emerald-500/12 text-emerald-700 dark:text-emerald-400 flex items-center justify-center cursor-pointer shrink-0"
                          >
                            <Check className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={onCancelRename}
                            aria-label="Cancel rename"
                            className="w-8 h-8 rounded-md bg-slate-100 dark:bg-[#251E54] text-slate-500 dark:text-slate-300 flex items-center justify-center cursor-pointer shrink-0"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      ) : (
                        <>
                          <div className="flex items-center gap-2 min-w-0">
                            <span className="text-[14px] font-semibold text-[#1B1636] dark:text-white truncate">
                              {conv.topic || 'Untitled conversation'}
                            </span>
                            {isCurrent && (
                              <span className="text-[11.5px] font-medium text-[#7551E8] dark:text-[#C8B9FF] shrink-0">
                                · Active
                              </span>
                            )}
                          </div>
                          <div className="text-[12px] text-slate-500 dark:text-slate-400 flex flex-wrap items-center gap-1.5 mt-0.5">
                            <span>{conv.targetLanguage}</span>
                            <span aria-hidden="true">·</span>
                            <span>{formatLevelLabel(conv.level)}</span>
                          </div>
                          {conv.lastMessageSnippet && (
                            <p className="text-[12.5px] text-slate-500 dark:text-slate-400 truncate mt-1">
                              {conv.lastMessageSnippet}
                            </p>
                          )}
                        </>
                      )}
                    </div>
                  </div>

                  {!isRenaming && (
                    <div className="flex items-center gap-1 shrink-0" onClick={e => e.stopPropagation()}>
                      <button
                        type="button"
                        onClick={() => onSelectConversation(conv)}
                        aria-label={`Resume ${conv.topic || 'conversation'}`}
                        className="hidden sm:inline-flex items-center gap-1 h-8 px-2.5 rounded-md text-[12px] font-medium text-[#7551E8] dark:text-[#C8B9FF] hover:bg-[#7551E8]/10 cursor-pointer transition-colors"
                      >
                        <span>Resume</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onStartRename(conv)}
                        aria-label="Rename conversation"
                        title="Rename"
                        className="w-8 h-8 rounded-md flex items-center justify-center text-slate-400 hover:text-[#7551E8] hover:bg-[#F3F0FF] dark:hover:bg-[#231B54] cursor-pointer transition-colors"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onRequestDelete(conv.id)}
                        aria-label="Delete conversation"
                        title="Delete"
                        className="w-8 h-8 rounded-md flex items-center justify-center text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30 cursor-pointer transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        <p className="text-[12px] text-slate-400 dark:text-slate-500 flex items-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
          <span>Conversations are private to your account. Deleting a chat never removes Saved Items (Memory).</span>
        </p>
      </div>
    </div>
  );
};
