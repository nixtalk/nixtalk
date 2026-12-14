import React, { useEffect, useState } from 'react';
import { CheckCircle2, Clock, KeyRound } from 'lucide-react';
import { UserProfile } from '../../types';
import { joinGroupViaInviteCode } from '../../lib/messagingService';
import { Button } from '../common/Button';
import { Modal } from '../common/Modal';

interface JoinGroupByCodeModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: UserProfile;
  initialCode?: string;
  onJoinedConversation: (conversationId: string) => void;
}

function extractInviteCode(raw: string): string {
  const trimmed = raw.trim();
  const match = trimmed.match(/joinGroup=([A-Za-z0-9]+)/i);
  if (match?.[1]) return match[1].toUpperCase();
  return trimmed.replace(/[^A-Za-z0-9]/g, '').toUpperCase();
}

export const JoinGroupByCodeModal: React.FC<JoinGroupByCodeModalProps> = ({
  isOpen,
  onClose,
  currentUser,
  initialCode = '',
  onJoinedConversation,
}) => {
  const [codeInput, setCodeInput] = useState(initialCode);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{
    status: 'joined' | 'already_member' | 'pending_approval';
    groupName: string;
    conversationId: string;
  } | null>(null);

  useEffect(() => {
    if (isOpen) {
      setCodeInput(initialCode);
      setError(null);
      setResult(null);
    }
  }, [isOpen, initialCode]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const normalized = extractInviteCode(codeInput);
    if (!normalized) {
      setError('Please enter a group invite code or paste an invite URL.');
      return;
    }

    setSubmitting(true);
    setError(null);
    try {
      const res = await joinGroupViaInviteCode(normalized, {
        uid: currentUser.uid,
        displayName: currentUser.displayName || currentUser.name || 'NixTalk Learner',
        photoURL: currentUser.photoURL || currentUser.avatar || '',
        email: currentUser.email || '',
        groupDiscovery: currentUser.groupDiscovery,
      });

      setResult(res);
      if (res.status === 'joined' || res.status === 'already_member') {
        onJoinedConversation(res.conversationId);
        onClose();
      }
    } catch (err: any) {
      setError(err?.message || 'Unable to join group with this invite code.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Join Group by Invite Code"
      description="Enter an 8-character group code or paste an invitation link."
      maxWidth="sm"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs text-rose-600 dark:text-rose-400">
            {error}
          </div>
        )}

        {result?.status === 'pending_approval' ? (
          <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-center space-y-2">
            <Clock className="w-8 h-8 mx-auto text-amber-500" />
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">
              Join Request Sent
            </h4>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              Your request to join <strong>{result.groupName}</strong> is waiting for group admin approval.
            </p>
            <Button type="button" variant="primary" size="sm" onClick={onClose}>
              Done
            </Button>
          </div>
        ) : (
          <>
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                Invite Code or URL
              </label>
              <div className="relative">
                <KeyRound className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="e.g. NIX9K2LM"
                  value={codeInput}
                  onChange={e => setCodeInput(e.target.value)}
                  className="w-full pl-9 pr-3 py-2.5 text-sm font-mono uppercase rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] text-slate-900 dark:text-white focus:outline-none focus:border-[#7958F5]"
                  autoFocus
                />
              </div>
            </div>

            <div className="flex justify-end gap-2">
              <Button type="button" variant="ghost" size="sm" onClick={onClose}>
                Cancel
              </Button>
              <Button
                type="submit"
                variant="primary"
                size="sm"
                isLoading={submitting}
                leftIcon={<CheckCircle2 className="w-3.5 h-3.5" />}
              >
                Join Group
              </Button>
            </div>
          </>
        )}
      </form>
    </Modal>
  );
};
