import React, { useEffect, useState } from 'react';
import { X, Search, Send, Check, Users, Loader2, AlertCircle } from 'lucide-react';
import { FirestoreConversation, FirestoreMessage } from '../../lib/messagingService';
import { isConversationDeletedForUser } from '../../lib/chatUiHelpers';
import { Avatar } from '../common/Avatar';

interface ForwardMessageModalProps {
  isOpen: boolean;
  message: FirestoreMessage | null;
  conversations: FirestoreConversation[];
  currentUid: string;
  getPartnerInfo: (conv: FirestoreConversation) => { displayName: string; photoURL?: string };
  onClose: () => void;
  onForwardToConversations: (
    targetConvs: FirestoreConversation[],
    msg: FirestoreMessage
  ) => Promise<{ succeeded: number; failed: Array<{ name: string; reason: string }> }>;
}

export const ForwardMessageModal: React.FC<ForwardMessageModalProps> = ({
  isOpen,
  message,
  conversations,
  currentUid,
  getPartnerInfo,
  onClose,
  onForwardToConversations,
}) => {
  const [search, setSearch] = useState('');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [isSending, setIsSending] = useState(false);
  const [errorText, setErrorText] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setSearch('');
      setSelectedIds([]);
      setIsSending(false);
      setErrorText(null);
    }
  }, [isOpen, message?.id]);

  if (!isOpen || !message) return null;

  const eligibleConvs = conversations.filter(c => {
    if (isConversationDeletedForUser(c, currentUid)) return false;
    const label = c.isGroup ? c.name : getPartnerInfo(c).displayName;
    if (!search.trim()) return true;
    return label.toLowerCase().includes(search.trim().toLowerCase());
  });

  const toggleSelect = (id: string) => {
    setSelectedIds(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  const handleConfirmForward = async () => {
    if (selectedIds.length === 0 || isSending) return;
    setIsSending(true);
    setErrorText(null);
    try {
      const targets = conversations.filter(c => selectedIds.includes(c.id));
      const res = await onForwardToConversations(targets, message);
      if (res.failed.length > 0 && res.succeeded === 0) {
        setErrorText(res.failed.map(f => `${f.name}: ${f.reason}`).join(' · '));
      } else if (res.failed.length > 0) {
        setErrorText(`Sent to ${res.succeeded}, failed for: ${res.failed.map(f => f.name).join(', ')}`);
      } else {
        onClose();
      }
    } catch (err: any) {
      setErrorText(err?.message || 'Unable to forward message.');
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-end sm:items-center justify-center sm:p-4 animate-in fade-in duration-150"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Forward message"
    >
      <div
        className="w-full sm:max-w-md max-h-[85vh] bg-white dark:bg-[#18143F] border-t sm:border border-slate-200 dark:border-[#2B2363] rounded-t-3xl sm:rounded-3xl shadow-2xl flex flex-col overflow-hidden pb-safe"
        onClick={e => e.stopPropagation()}
      >
        <div className="px-5 py-4 border-b border-slate-100 dark:border-[#2B2363] flex items-center justify-between gap-2">
          <div className="min-w-0">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">Forward Message</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
              {message.attachment
                ? `${message.attachment.name || message.attachment.type}${message.content ? ` · ${message.content}` : ''}`
                : message.content}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close forward dialog"
            className="min-w-[44px] min-h-[44px] -mr-2 flex items-center justify-center rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-4 pt-3">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search chats…"
              className="w-full min-h-[42px] pl-9 pr-3 py-2 rounded-xl bg-slate-100 dark:bg-[#130F35] text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#7958F5]/40"
            />
          </div>
        </div>

        {errorText && (
          <div className="mx-4 mt-2.5 p-2.5 rounded-xl bg-rose-500/10 border border-rose-500/20 text-xs text-rose-600 dark:text-rose-300 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorText}</span>
          </div>
        )}

        <div className="flex-1 min-h-0 overflow-y-auto p-3 space-y-1">
          {eligibleConvs.length === 0 ? (
            <p className="text-center text-xs text-slate-500 dark:text-slate-400 py-8">
              No matching conversations available.
            </p>
          ) : (
            eligibleConvs.map(conv => {
              const selected = selectedIds.includes(conv.id);
              const partner = !conv.isGroup ? getPartnerInfo(conv) : null;
              const title = conv.isGroup ? conv.name : partner?.displayName || 'Chat';
              return (
                <button
                  key={conv.id}
                  type="button"
                  onClick={() => toggleSelect(conv.id)}
                  className={`w-full min-h-[54px] px-3 py-2 rounded-2xl flex items-center gap-3 text-left transition-colors cursor-pointer ${
                    selected
                      ? 'bg-[#7958F5]/12 border border-[#7958F5]/40'
                      : 'hover:bg-slate-50 dark:hover:bg-[#221B54]/60 border border-transparent'
                  }`}
                >
                  {conv.isGroup ? (
                    <div className="w-10 h-10 rounded-full bg-[#7958F5]/15 text-[#7958F5] flex items-center justify-center shrink-0">
                      <Users className="w-5 h-5" />
                    </div>
                  ) : (
                    <Avatar src={partner?.photoURL || conv.photoURL} name={title} size="sm" />
                  )}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-slate-900 dark:text-white truncate">
                      {title}
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                      {conv.isGroup ? `${conv.participantUids.length} members` : 'Direct chat'}
                    </p>
                  </div>
                  <div
                    className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 ${
                      selected
                        ? 'bg-[#7958F5] border-[#7958F5] text-white'
                        : 'border-slate-300 dark:border-slate-600'
                    }`}
                  >
                    {selected && <Check className="w-3.5 h-3.5" />}
                  </div>
                </button>
              );
            })
          )}
        </div>

        <div className="px-4 py-3.5 border-t border-slate-100 dark:border-[#2B2363] flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-200 dark:border-[#2B2363] text-xs font-semibold text-slate-600 dark:text-slate-300 cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleConfirmForward}
            disabled={selectedIds.length === 0 || isSending}
            className="min-h-[44px] px-5 py-2 rounded-xl bg-[#7958F5] hover:bg-[#6846e3] disabled:opacity-50 text-white text-xs font-bold inline-flex items-center gap-2 cursor-pointer"
          >
            {isSending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
            <span>
              {selectedIds.length > 0 ? `Forward (${selectedIds.length})` : 'Select Chats'}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};
