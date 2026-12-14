import React from 'react';
import { X, Check, CheckCheck, Clock } from 'lucide-react';
import { FirestoreConversation, FirestoreMessage } from '../../lib/messagingService';
import { getTimestampMillis } from '../../lib/chatUiHelpers';
import { Avatar } from '../common/Avatar';

interface MessageInfoModalProps {
  isOpen: boolean;
  message: FirestoreMessage | null;
  conversation: FirestoreConversation | null;
  currentUid: string;
  onClose: () => void;
}

const formatFullTime = (val: any): string => {
  const ms = getTimestampMillis(val);
  if (!ms) return 'Pending';
  return new Date(ms).toLocaleString([], {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

export const MessageInfoModal: React.FC<MessageInfoModalProps> = ({
  isOpen,
  message,
  conversation,
  currentUid,
  onClose,
}) => {
  if (!isOpen || !message || !conversation) return null;

  const recipientUids = (conversation.participantUids || []).filter(
    uid => uid && uid !== message.senderId
  );

  return (
    <div
      className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-end sm:items-center justify-center sm:p-4 animate-in fade-in duration-150"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Message info"
    >
      <div
        className="w-full sm:max-w-md max-h-[82vh] bg-white dark:bg-[#18143F] border-t sm:border border-slate-200 dark:border-[#2B2363] rounded-t-3xl sm:rounded-3xl shadow-2xl flex flex-col overflow-hidden pb-safe"
        onClick={e => e.stopPropagation()}
      >
        <div className="px-5 py-4 border-b border-slate-100 dark:border-[#2B2363] flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">Message Info</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Sent {formatFullTime(message.timestamp)}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close message info"
            className="min-w-[44px] min-h-[44px] -mr-2 flex items-center justify-center rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 space-y-4 overflow-y-auto">
          <div className="p-3 rounded-2xl bg-[#5141A8] text-white text-xs space-y-1">
            {message.attachment && (
              <p className="font-semibold opacity-90 truncate">
                Attachment: {message.attachment.name || message.attachment.type}
              </p>
            )}
            {message.content && (
              <p className="leading-relaxed line-clamp-3">{message.content}</p>
            )}
          </div>

          {typeof message.expiresAt === 'number' && message.expiresAt > Date.now() && (
            <div className="px-3 py-2 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-700 dark:text-amber-300 flex items-center gap-2">
              <Clock className="w-4 h-4 shrink-0" />
              <span>Expires {formatFullTime(message.expiresAt)}</span>
            </div>
          )}

          <div className="space-y-2">
            <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              Delivery & Read Receipts
            </h3>
            {recipientUids.length === 0 ? (
              <p className="text-xs text-slate-500 dark:text-slate-400 py-2">
                No other participants in this conversation.
              </p>
            ) : (
              <div className="divide-y divide-slate-100 dark:divide-[#2B2363] rounded-2xl border border-slate-200/80 dark:border-[#2B2363] overflow-hidden">
                {recipientUids.map(uid => {
                  const p = conversation.participants?.[uid];
                  const name = p?.displayName || (uid === currentUid ? 'You' : 'Member');
                  const isRead = Boolean(message.readBy?.includes(uid));
                  const isDelivered = Boolean(message.deliveredTo?.includes(uid)) || isRead;
                  const readTime = message.readAtMap?.[uid];
                  const deliveredTime = message.deliveredAtMap?.[uid];

                  return (
                    <div
                      key={uid}
                      className="px-3.5 py-2.5 flex items-center justify-between gap-3 bg-white dark:bg-[#130F35]/60"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <Avatar src={p?.photoURL} name={name} size="sm" />
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-slate-900 dark:text-white truncate">
                            {name}
                          </p>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                            {isRead
                              ? readTime
                                ? `Read ${formatFullTime(readTime)}`
                                : 'Read'
                              : isDelivered
                              ? deliveredTime
                                ? `Delivered ${formatFullTime(deliveredTime)}`
                                : 'Delivered'
                              : 'Sent'}
                          </p>
                        </div>
                      </div>
                      <span className="shrink-0">
                        {isRead ? (
                          <CheckCheck className="w-4 h-4 text-[#7958F5]" />
                        ) : isDelivered ? (
                          <CheckCheck className="w-4 h-4 text-slate-400" />
                        ) : (
                          <Check className="w-4 h-4 text-slate-400" />
                        )}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
