import React, { useMemo, useState } from 'react';
import {
  Bell,
  Check,
  CheckCheck,
  Clock,
  Lock,
  MessageSquare,
  ShieldAlert,
  Sparkles,
  UserPlus,
  Users,
  X,
} from 'lucide-react';
import { AppNotification, ConversationInvitation, UserProfile } from '../../types';
import { Avatar } from './Avatar';
import { Button } from './Button';
import { Modal } from './Modal';
import {
  acceptConversationInvitation,
  declineConversationInvitation,
  toTimestampMs,
} from '../../lib/invitationService';
import { markAllNotificationsAsRead, markNotificationAsRead } from '../../lib/notificationService';
import {
  useUsersLiveMap,
  resolveLiveAvatarUrl,
  resolveLiveDisplayName,
} from '../../hooks/useUserPresence';

interface NotificationCenterModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: UserProfile;
  notifications: AppNotification[];
  incomingInvitations: ConversationInvitation[];
  onOpenConversation: (conversationId: string) => void;
  newlyViewedNotificationIds?: ReadonlySet<string>;
  newlyViewedInvitationIds?: ReadonlySet<string>;
}

export const NotificationCenterModal: React.FC<NotificationCenterModalProps> = ({
  isOpen,
  onClose,
  currentUser,
  notifications,
  incomingInvitations,
  onOpenConversation,
  newlyViewedNotificationIds,
  newlyViewedInvitationIds,
}) => {
  const [filter, setFilter] = useState<'all' | 'invitations' | 'updates'>('all');
  const [busyInvitationId, setBusyInvitationId] = useState<string | null>(null);
  const [markingAll, setMarkingAll] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const senderUids = useMemo(() => {
    if (!isOpen) return [];
    return [
      ...incomingInvitations.map(i => i.senderId),
      ...notifications.map(n => n.senderId),
    ];
  }, [isOpen, incomingInvitations, notifications]);
  const liveSendersMap = useUsersLiveMap(senderUids);

  const pendingInvIds = useMemo(
    () => new Set(incomingInvitations.map(i => i.id)),
    [incomingInvitations]
  );

  // Filter out duplicate 'conversation_invitation' notifications when the actionable invitation card is already shown
  const filteredNotifications = useMemo(() => {
    return notifications.filter(n => {
      if (n.type === 'conversation_invitation' && n.invitationId && pendingInvIds.has(n.invitationId)) {
        return false;
      }
      if (filter === 'invitations') {
        return (
          n.type === 'conversation_invitation' ||
          n.type === 'invitation_accepted' ||
          n.type === 'invitation_declined' ||
          n.type === 'permission_revoked' ||
          n.type === 'group_invitation' ||
          n.type === 'group_join_request'
        );
      }
      if (filter === 'updates') {
        return (
          n.type === 'group_update' ||
          n.type === 'disappearing_messages' ||
          n.type === 'session_ended' ||
          n.type === 'private_message' ||
          n.type === 'permission_revoked'
        );
      }
      return true;
    });
  }, [notifications, pendingInvIds, filter]);

  const unreadNotificationsCount = useMemo(
    () => notifications.filter(n => !n.read).length,
    [notifications]
  );

  const formatRelativeTime = (ts: any) => {
    const ms = toTimestampMs(ts);
    if (!ms) return 'Just now';
    const diffSec = Math.max(0, Math.floor((Date.now() - ms) / 1000));
    if (diffSec < 60) return 'Just now';
    if (diffSec < 3600) return `${Math.floor(diffSec / 60)}m ago`;
    if (diffSec < 86400) return `${Math.floor(diffSec / 3600)}h ago`;
    return `${Math.floor(diffSec / 86400)}d ago`;
  };

  const handleAccept = async (inv: ConversationInvitation) => {
    if (!currentUser.uid || busyInvitationId) return;
    setBusyInvitationId(inv.id);
    setFeedback(null);
    try {
      const { conversationId } = await acceptConversationInvitation(inv.id, {
        uid: currentUser.uid,
        displayName: currentUser.displayName || currentUser.name || 'NixTalk Member',
        photoURL: currentUser.photoURL || currentUser.avatar || '',
        email: currentUser.email || '',
        nativeLanguage: currentUser.nativeLanguages?.[0] || 'English',
      });
      setFeedback({ type: 'success', text: `Accepted chat invitation from ${inv.senderName}.` });
      if (conversationId) {
        onClose();
        onOpenConversation(conversationId);
      }
    } catch (err: any) {
      setFeedback({ type: 'error', text: err?.message || 'Unable to accept invitation.' });
    } finally {
      setBusyInvitationId(null);
    }
  };

  const handleDecline = async (inv: ConversationInvitation) => {
    if (!currentUser.uid || busyInvitationId) return;
    setBusyInvitationId(inv.id);
    setFeedback(null);
    try {
      await declineConversationInvitation(inv.id, {
        uid: currentUser.uid,
        displayName: currentUser.displayName || currentUser.name || 'NixTalk Member',
        photoURL: currentUser.photoURL || currentUser.avatar || '',
      });
      setFeedback({ type: 'success', text: `Declined invitation from ${inv.senderName}.` });
    } catch (err: any) {
      setFeedback({ type: 'error', text: err?.message || 'Unable to decline invitation.' });
    } finally {
      setBusyInvitationId(null);
    }
  };

  const handleMarkAllRead = async () => {
    if (!currentUser.uid || markingAll) return;
    setMarkingAll(true);
    try {
      await markAllNotificationsAsRead(currentUser.uid);
    } finally {
      setMarkingAll(false);
    }
  };

  const handleOpenNotif = async (notif: AppNotification) => {
    if (!notif.read && currentUser.uid) {
      await markNotificationAsRead(currentUser.uid, notif.id);
    }
    if (notif.conversationId) {
      onClose();
      onOpenConversation(notif.conversationId);
    }
  };

  const renderNotifIcon = (type: AppNotification['type']) => {
    switch (type) {
      case 'conversation_invitation':
      case 'invitation_accepted':
        return <UserPlus className="w-4 h-4 text-[#7958F5]" />;
      case 'permission_revoked':
      case 'invitation_declined':
        return <Lock className="w-4 h-4 text-amber-500" />;
      case 'group_invitation':
      case 'group_join_request':
      case 'group_update':
        return <Users className="w-4 h-4 text-[#24C58A]" />;
      case 'disappearing_messages':
        return <Clock className="w-4 h-4 text-amber-500" />;
      case 'session_ended':
        return <Clock className="w-4 h-4 text-rose-500" />;
      default:
        return <MessageSquare className="w-4 h-4 text-[#3878F6]" />;
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Notification Center"
      description="Manage conversation invitations, group join requests, and session alerts."
      maxWidth="lg"
    >
      <div className="space-y-4">
        {/* Filter Bar & Mark All Read */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-100 dark:bg-[#130F35] text-xs font-semibold">
            {(
              [
                { id: 'all', label: `All (${incomingInvitations.length + filteredNotifications.length})` },
                { id: 'invitations', label: `Invitations (${incomingInvitations.length})` },
                { id: 'updates', label: 'Updates' },
              ] as const
            ).map(tab => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer min-h-[36px] ${
                  filter === tab.id
                    ? 'bg-white dark:bg-[#221B54] text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {unreadNotificationsCount > 0 && (
            <Button
              variant="ghost"
              size="sm"
              leftIcon={<CheckCheck className="w-3.5 h-3.5 text-[#7958F5]" />}
              onClick={handleMarkAllRead}
              isLoading={markingAll}
              className="text-xs min-h-[36px]"
            >
              Mark all read
            </Button>
          )}
        </div>

        {feedback && (
          <div
            className={`p-3 rounded-xl text-xs font-medium flex items-center justify-between gap-2 border ${
              feedback.type === 'success'
                ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-700 dark:text-emerald-300'
                : 'bg-rose-500/10 border-rose-500/30 text-rose-700 dark:text-rose-300'
            }`}
          >
            <span>{feedback.text}</span>
            <button type="button" onClick={() => setFeedback(null)} className="cursor-pointer p-1">
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* Actionable Incoming Conversation Invitations */}
        {filter !== 'updates' && incomingInvitations.length > 0 && (
          <div className="space-y-2.5">
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#7958F5]" />
              <span>Pending Chat Invitations ({incomingInvitations.length})</span>
            </div>

            <div className="space-y-2.5">
              {incomingInvitations.map(inv => {
                const isBusy = busyInvitationId === inv.id;
                const isNewInv = Boolean(newlyViewedInvitationIds?.has(inv.id));
                const senderAvatar = resolveLiveAvatarUrl(liveSendersMap, inv.senderId, inv.senderAvatar);
                const senderName = resolveLiveDisplayName(liveSendersMap, inv.senderId, inv.senderName);
                return (
                  <div
                    key={inv.id}
                    className={`p-3.5 rounded-2xl bg-[#7958F5]/5 dark:bg-[#1A1447] border space-y-3 ${
                      isNewInv ? 'border-[#7958F5]/60 shadow-xs' : 'border-[#7958F5]/30'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <Avatar src={senderAvatar} name={senderName} size="md" />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <h4 className="text-sm font-bold text-slate-900 dark:text-white truncate">
                            {senderName}
                          </h4>
                          <div className="flex items-center gap-1.5 shrink-0">
                            <span className="text-[11px] text-slate-400">
                              {formatRelativeTime(inv.createdAt)}
                            </span>
                            {isNewInv && (
                              <span className="w-2 h-2 rounded-full bg-[#7958F5]" title="New" />
                            )}
                          </div>
                        </div>
                        <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed break-words">
                          "{inv.message}"
                        </p>
                        <p className="text-[10px] text-slate-400 mt-1">
                          Accepting opens a private 1:1 chat & allows calls for this pair without changing your global privacy settings.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-end gap-2 pt-1">
                      <Button
                        variant="outline"
                        size="sm"
                        disabled={Boolean(busyInvitationId)}
                        onClick={() => handleDecline(inv)}
                        className="min-h-[40px] px-3.5 text-xs border-slate-300 dark:border-[#2B2363]"
                      >
                        Decline
                      </Button>
                      <Button
                        variant="primary"
                        size="sm"
                        isLoading={isBusy}
                        disabled={Boolean(busyInvitationId)}
                        leftIcon={<Check className="w-3.5 h-3.5" />}
                        onClick={() => handleAccept(inv)}
                        className="min-h-[40px] px-4 text-xs"
                      >
                        Accept & Chat
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Activity & System Notifications */}
        <div className="space-y-2 max-h-[48vh] overflow-y-auto pr-1">
          {filteredNotifications.length === 0 && (filter === 'updates' || incomingInvitations.length === 0) ? (
            <div className="py-12 text-center space-y-2 text-slate-400">
              <Bell className="w-9 h-9 mx-auto opacity-40" />
              <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                You're all caught up
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 max-w-xs mx-auto">
                New chat invitations, group updates, and session alerts will appear here in real time.
              </p>
            </div>
          ) : (
            filteredNotifications.map(notif => {
              const notifAvatar = resolveLiveAvatarUrl(liveSendersMap, notif.senderId, notif.senderAvatar);
              const notifSenderName = resolveLiveDisplayName(liveSendersMap, notif.senderId, notif.senderName);
              const isHighlighted = !notif.read || Boolean(newlyViewedNotificationIds?.has(notif.id));
              return (
              <div
                key={notif.id}
                onClick={() => handleOpenNotif(notif)}
                className={`p-3.5 rounded-2xl border transition-colors cursor-pointer flex items-start gap-3 ${
                  !isHighlighted
                    ? 'bg-slate-50/70 dark:bg-[#130F35]/70 border-slate-200/70 dark:border-[#2B2363]/60 opacity-85 hover:opacity-100'
                    : 'bg-white dark:bg-[#18143F] border-[#7958F5]/35 shadow-xs hover:border-[#7958F5]/60'
                }`}
              >
                <div className="relative shrink-0">
                  <Avatar src={notifAvatar} name={notifSenderName} size="sm" />
                  <span className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-white dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] flex items-center justify-center shadow-xs">
                    {renderNotifIcon(notif.type)}
                  </span>
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <h5 className="text-xs font-bold text-slate-900 dark:text-white leading-snug">
                      {notif.title}
                    </h5>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <span className="text-[10px] text-slate-400">
                        {formatRelativeTime(notif.createdAt)}
                      </span>
                      {isHighlighted && (
                        <span className="w-2 h-2 rounded-full bg-[#7958F5]" title="New" />
                      )}
                    </div>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5 leading-relaxed">
                    {notif.body}
                  </p>
                  {notif.conversationId && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#7958F5] dark:text-[#a085ff] mt-1.5">
                      <MessageSquare className="w-3 h-3" />
                      Open conversation
                    </span>
                  )}
                </div>
              </div>
              );
            })
          )}
        </div>
      </div>
    </Modal>
  );
};
