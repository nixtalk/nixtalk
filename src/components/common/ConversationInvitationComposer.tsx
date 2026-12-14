import React, { useEffect, useState } from 'react';
import { Check, Clock, Lock, Send, Sparkles, X } from 'lucide-react';
import { ConversationInvitation, UserProfile } from '../../types';
import { Button } from './Button';
import { MessagingPermissionDetails } from '../../lib/messagingService';
import {
  acceptConversationInvitation,
  cancelConversationInvitation,
  declineConversationInvitation,
  INVITATION_MAX_LENGTH,
  sendConversationInvitation,
  subscribePairRelationshipState,
  SUGGESTED_INVITATION_TEMPLATES,
} from '../../lib/invitationService';

interface ConversationInvitationComposerProps {
  currentUser: UserProfile;
  targetUser: {
    uid: string;
    displayName: string;
    photoURL?: string;
    email?: string;
  };
  permissionDetails?: MessagingPermissionDetails | null;
  compact?: boolean;
  onPermissionChanged?: () => void;
  onAcceptedOpenChat?: (conversationId: string) => void;
}

export const ConversationInvitationComposer: React.FC<ConversationInvitationComposerProps> = ({
  currentUser,
  targetUser,
  permissionDetails,
  compact = false,
  onPermissionChanged,
  onAcceptedOpenChat,
}) => {
  const [message, setMessage] = useState(SUGGESTED_INVITATION_TEMPLATES[0]);
  const [showForm, setShowForm] = useState(!compact);
  const [submitting, setSubmitting] = useState(false);
  const [pendingSent, setPendingSent] = useState<ConversationInvitation | null>(null);
  const [pendingReceived, setPendingReceived] = useState<ConversationInvitation | null>(null);
  const [cooldownUntilMs, setCooldownUntilMs] = useState<number | null>(
    permissionDetails?.cooldownUntilMs || null
  );
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  useEffect(() => {
    setShowForm(!compact);
  }, [compact, targetUser.uid]);

  useEffect(() => {
    if (!currentUser.uid || !targetUser.uid || currentUser.uid === 'user_current') {
      setPendingSent(null);
      setPendingReceived(null);
      return;
    }

    const existing = permissionDetails?.existingInvitation;
    if (existing && existing.status === 'pending' && !permissionDetails?.activePermission) {
      setPendingSent(existing.senderId === currentUser.uid ? existing : null);
      setPendingReceived(existing.recipientId === currentUser.uid ? existing : null);
    }

    return subscribePairRelationshipState(currentUser.uid, targetUser.uid, rel => {
      if (rel.activePermission) {
        setPendingSent(null);
        setPendingReceived(null);
        setCooldownUntilMs(null);
        setFeedback(null);
        onPermissionChanged?.();
        return;
      }
      setPendingSent(rel.pendingSentInvitation);
      setPendingReceived(rel.pendingReceivedInvitation);
      setCooldownUntilMs(rel.cooldownUntilMs);
    });
  }, [currentUser.uid, targetUser.uid, permissionDetails?.existingInvitation?.id]);

  const cooldownSecs =
    cooldownUntilMs && cooldownUntilMs > Date.now()
      ? Math.ceil((cooldownUntilMs - Date.now()) / 1000)
      : 0;

  const handleSend = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!currentUser.uid || currentUser.uid === 'user_current' || submitting) return;
    setSubmitting(true);
    setFeedback(null);
    try {
      const res = await sendConversationInvitation(
        {
          uid: currentUser.uid,
          displayName: currentUser.displayName || currentUser.name || 'NixTalk Member',
          photoURL: currentUser.photoURL || currentUser.avatar || '',
          email: currentUser.email || '',
        },
        {
          uid: targetUser.uid,
          displayName: targetUser.displayName,
          photoURL: targetUser.photoURL || '',
          email: targetUser.email || '',
        },
        message
      );

      if (res.existingDirection === 'received') {
        setPendingReceived(res.invitation);
      } else {
        setPendingSent(res.invitation);
      }
      setFeedback({
        type: 'success',
        text: res.alreadyExists
          ? 'An active invitation already exists for this conversation.'
          : `Invitation sent to ${targetUser.displayName}.`,
      });
      setShowForm(false);
      onPermissionChanged?.();
    } catch (err: any) {
      setFeedback({ type: 'error', text: err?.message || 'Could not send invitation.' });
    } finally {
      setSubmitting(false);
    }
  };

  const handleCancel = async () => {
    if (!pendingSent || submitting) return;
    setSubmitting(true);
    setFeedback(null);
    try {
      await cancelConversationInvitation(pendingSent.id, currentUser.uid);
      setPendingSent(null);
      setFeedback({ type: 'success', text: 'Conversation invitation cancelled.' });
      onPermissionChanged?.();
    } catch (err: any) {
      setFeedback({ type: 'error', text: err?.message || 'Could not cancel invitation.' });
    } finally {
      setSubmitting(false);
    }
  };

  const handleAccept = async () => {
    if (!pendingReceived || submitting) return;
    setSubmitting(true);
    setFeedback(null);
    try {
      const { conversationId } = await acceptConversationInvitation(pendingReceived.id, {
        uid: currentUser.uid,
        displayName: currentUser.displayName || currentUser.name || 'NixTalk Member',
        photoURL: currentUser.photoURL || currentUser.avatar || '',
        email: currentUser.email || '',
      });
      setPendingReceived(null);
      onPermissionChanged?.();
      if (conversationId) {
        onAcceptedOpenChat?.(conversationId);
      }
    } catch (err: any) {
      setFeedback({ type: 'error', text: err?.message || 'Could not accept invitation.' });
    } finally {
      setSubmitting(false);
    }
  };

  const handleDecline = async () => {
    if (!pendingReceived || submitting) return;
    setSubmitting(true);
    setFeedback(null);
    try {
      await declineConversationInvitation(pendingReceived.id, {
        uid: currentUser.uid,
        displayName: currentUser.displayName || currentUser.name || 'NixTalk Member',
        photoURL: currentUser.photoURL || currentUser.avatar || '',
      });
      setPendingReceived(null);
      setFeedback({ type: 'success', text: 'Invitation declined.' });
      onPermissionChanged?.();
    } catch (err: any) {
      setFeedback({ type: 'error', text: err?.message || 'Could not decline invitation.' });
    } finally {
      setSubmitting(false);
    }
  };

  if (permissionDetails?.isBlocked || permissionDetails?.permissionSource === 'blocked') {
    return null;
  }

  return (
    <div className="rounded-2xl border border-[#7958F5]/25 bg-[#7958F5]/5 dark:bg-[#191445] p-3.5 space-y-2.5 text-xs">
      {feedback && (
        <div
          className={`p-2.5 rounded-xl flex items-center justify-between gap-2 border ${
            feedback.type === 'success'
              ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-700 dark:text-emerald-300'
              : 'bg-rose-500/10 border-rose-500/30 text-rose-700 dark:text-rose-300'
          }`}
        >
          <span>{feedback.text}</span>
          <button type="button" onClick={() => setFeedback(null)} className="cursor-pointer p-0.5">
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {pendingReceived ? (
        <div className="space-y-2.5">
          <div className="flex items-start gap-2">
            <Sparkles className="w-4 h-4 text-[#7958F5] shrink-0 mt-0.5" />
            <div className="min-w-0 flex-1">
              <p className="font-bold text-slate-900 dark:text-white">
                {targetUser.displayName} invited you to chat
              </p>
              <p className="text-[11px] text-slate-600 dark:text-slate-300 mt-0.5 italic">
                "{pendingReceived.message}"
              </p>
            </div>
          </div>
          <div className="flex items-center justify-end gap-2">
            <Button
              variant="outline"
              size="sm"
              disabled={submitting}
              onClick={handleDecline}
              className="min-h-[38px] text-xs"
            >
              Decline
            </Button>
            <Button
              variant="primary"
              size="sm"
              isLoading={submitting}
              leftIcon={<Check className="w-3.5 h-3.5" />}
              onClick={handleAccept}
              className="min-h-[38px] text-xs"
            >
              Accept Invitation
            </Button>
          </div>
        </div>
      ) : pendingSent ? (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <div className="flex items-start gap-2 min-w-0">
            <Clock className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
            <div className="min-w-0">
              <p className="font-bold text-slate-900 dark:text-white">Invitation Pending</p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                "{pendingSent.message}"
              </p>
            </div>
          </div>
          <Button
            variant="outline"
            size="sm"
            isLoading={submitting}
            onClick={handleCancel}
            className="min-h-[38px] text-xs shrink-0 border-rose-300/60 text-rose-600 dark:text-rose-400"
          >
            Cancel Request
          </Button>
        </div>
      ) : cooldownSecs > 0 ? (
        <div className="flex items-center gap-2 text-amber-700 dark:text-amber-300">
          <Clock className="w-4 h-4 shrink-0" />
          <span>
            Cooldown active after recent response. You can send another invitation in {cooldownSecs}s.
          </span>
        </div>
      ) : !showForm ? (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
            <Lock className="w-4 h-4 text-[#7958F5] shrink-0" />
            <span>
              {permissionDetails?.isRevoked
                ? 'Previous chat permission was revoked. Request access again with an invitation.'
                : 'Send a private conversation invitation to chat & call without requiring a follow.'}
            </span>
          </div>
          <Button
            variant="primary"
            size="sm"
            leftIcon={<Send className="w-3.5 h-3.5" />}
            onClick={() => setShowForm(true)}
            className="min-h-[38px] shrink-0 text-xs"
          >
            Send Conversation Invitation
          </Button>
        </div>
      ) : (
        <form onSubmit={handleSend} className="space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#7958F5]" />
              Send Private Conversation Invitation
            </span>
            {compact && (
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer p-1"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap gap-1.5">
            {SUGGESTED_INVITATION_TEMPLATES.map((tpl, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setMessage(tpl)}
                className={`px-2.5 py-1 rounded-lg border text-[11px] text-left transition-colors cursor-pointer ${
                  message === tpl
                    ? 'bg-[#7958F5]/15 border-[#7958F5] text-[#7958F5] dark:text-[#b29eff] font-semibold'
                    : 'bg-white dark:bg-[#130F35] border-slate-200 dark:border-[#2B2363] text-slate-600 dark:text-slate-300 hover:border-[#7958F5]/40'
                }`}
              >
                Template {idx + 1}
              </button>
            ))}
          </div>

          <textarea
            rows={2}
            maxLength={INVITATION_MAX_LENGTH}
            value={message}
            onChange={e => setMessage(e.target.value)}
            placeholder="Introduce yourself and explain what language you'd like to practice..."
            className="w-full p-2.5 rounded-xl bg-white dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] text-slate-900 dark:text-white text-xs focus:outline-none focus:border-[#7958F5]"
          />

          <div className="flex items-center justify-between gap-2">
            <span className="text-[10px] text-slate-400">
              {message.length} / {INVITATION_MAX_LENGTH} chars
            </span>
            <Button
              type="submit"
              variant="primary"
              size="sm"
              isLoading={submitting}
              leftIcon={<Send className="w-3.5 h-3.5" />}
              className="min-h-[38px] text-xs"
            >
              Send Invitation
            </Button>
          </div>
        </form>
      )}
    </div>
  );
};
