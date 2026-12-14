import React, { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import {
  Ban,
  Check,
  Clock,
  Copy,
  Info,
  Link2,
  LogOut,
  Play,
  QrCode,
  RefreshCw,
  Shield,
  Square,
  Trash2,
  UserPlus,
  Users,
  X,
} from 'lucide-react';
import {
  DEFAULT_GROUP_PERMISSIONS,
  GroupInviteLink,
  GroupJoinRequest,
  GroupPermissions,
  GroupRole,
  UserProfile,
} from '../../types';
import {
  approveGroupJoinRequest,
  closeTemporarySession,
  clearTemporarySession,
  createGroupInviteLink,
  declineGroupJoinRequest,
  extendTemporarySession,
  FirestoreConversation,
  getConversationDisappearingState,
  getEffectiveTemporarySessionUiState,
  getEffectiveGroupRole,
  getGroupInviteLink,
  removeGroupMember,
  revokeGroupInviteLink,
  startTemporarySession,
  subscribeToGroupJoinRequests,
  updateGroupDetailsAndPermissions,
  updateGroupMemberRole,
} from '../../lib/messagingService';
import { Avatar } from '../common/Avatar';
import { Button } from '../common/Button';
import { Modal } from '../common/Modal';
import {
  useUsersLiveMap,
  resolveLiveAvatarUrl,
  resolveLiveDisplayName,
} from '../../hooks/useUserPresence';

interface GroupInfoManageModalProps {
  isOpen: boolean;
  onClose: () => void;
  conversation: FirestoreConversation;
  currentUser: UserProfile;
  onNotice: (msg: string) => void;
  onLeftGroup: () => void;
}

export const GroupInfoManageModal: React.FC<GroupInfoManageModalProps> = ({
  isOpen,
  onClose,
  conversation,
  currentUser,
  onNotice,
  onLeftGroup,
}) => {
  const [tab, setTab] = useState<'members' | 'requests' | 'invite' | 'settings'>('members');
  const [joinRequests, setJoinRequests] = useState<GroupJoinRequest[]>([]);
  const [inviteLink, setInviteLink] = useState<GroupInviteLink | null>(null);
  const [qrSvg, setQrSvg] = useState<string>('');
  const [inviteExpiryHours, setInviteExpiryHours] = useState<number>(24 * 7);
  const [inviteMaxUses, setInviteMaxUses] = useState<number>(0);
  const [copiedCode, setCopiedCode] = useState(false);

  // Settings edit state
  const [editName, setEditName] = useState(conversation.name || '');
  const [editTopic, setEditTopic] = useState(conversation.topic || '');
  const [editDescription, setEditDescription] = useState(conversation.description || '');
  const [editPermissions, setEditPermissions] = useState<GroupPermissions>({
    ...DEFAULT_GROUP_PERMISSIONS,
    ...(conversation.permissions || {}),
  });
  const initialDisappearing = getConversationDisappearingState(conversation);
  const [editRetentionMode, setEditRetentionMode] = useState<'saved' | 'temporary_messages'>(
    initialDisappearing.enabled ? 'temporary_messages' : 'saved'
  );
  const [editRetentionMinutes, setEditRetentionMinutes] = useState<number>(
    initialDisappearing.minutes || 1440
  );
  const [sessionMins, setSessionMins] = useState<number>(60);
  const [showOptInSessionControls, setShowOptInSessionControls] = useState(false);
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const liveUserIds = React.useMemo(
    () => (isOpen ? [...conversation.participantUids, ...joinRequests.map(r => r.userId)] : []),
    [isOpen, conversation.participantUids, joinRequests]
  );
  const liveMembersMap = useUsersLiveMap(liveUserIds);

  const myRole = getEffectiveGroupRole(conversation, currentUser.uid);
  const isOwner = myRole === 'owner';
  const isAdmin = myRole === 'owner' || myRole === 'admin';
  const canEditGroupInfo =
    editPermissions.whoCanEditInfo === 'owner_only' ? isOwner : isAdmin;

  useEffect(() => {
    if (!isOpen) return;
    setTab('members');
    setFeedback(null);
    setShowOptInSessionControls(false);
    setEditName(conversation.name || '');
    setEditTopic(conversation.topic || '');
    setEditDescription(conversation.description || '');
    setEditPermissions({
      ...DEFAULT_GROUP_PERMISSIONS,
      ...(conversation.permissions || {}),
    });
    const disappearingState = getConversationDisappearingState(conversation);
    setEditRetentionMode(disappearingState.enabled ? 'temporary_messages' : 'saved');
    setEditRetentionMinutes(disappearingState.minutes || 1440);
  }, [isOpen, conversation.id, conversation.retentionMode, conversation.retentionMinutes]);

  // Subscribe to join requests when modal is open & user is admin/owner
  useEffect(() => {
    if (!isOpen || !isAdmin) {
      setJoinRequests([]);
      return;
    }
    return subscribeToGroupJoinRequests(conversation.id, setJoinRequests);
  }, [isOpen, isAdmin, conversation.id]);

  // Fetch & render QR code SVG whenever activeInviteCode changes
  useEffect(() => {
    if (!isOpen) return;
    let active = true;
    const code = conversation.activeInviteCode;
    if (!code) {
      setInviteLink(null);
      setQrSvg('');
      return;
    }

    getGroupInviteLink(code)
      .then(async inv => {
        if (!active) return;
        setInviteLink(inv);
        if (inv && !inv.revoked) {
          const shareUrl = `${window.location.origin}/#chats?joinGroup=${encodeURIComponent(inv.code)}`;
          const svg = await QRCode.toString(shareUrl, {
            type: 'svg',
            width: 176,
            margin: 1,
            color: { dark: '#130F35', light: '#FFFFFF' },
          });
          if (active) setQrSvg(svg);
        } else {
          setQrSvg('');
        }
      })
      .catch(() => {
        if (active) {
          setInviteLink(null);
          setQrSvg('');
        }
      });

    return () => {
      active = false;
    };
  }, [isOpen, conversation.activeInviteCode]);

  const roleBadgeClass = (role: GroupRole) => {
    switch (role) {
      case 'owner':
        return 'bg-amber-500/15 text-amber-600 dark:text-amber-400';
      case 'admin':
        return 'bg-[#7958F5]/15 text-[#7958F5] dark:text-[#b29eff]';
      case 'moderator':
        return 'bg-blue-500/15 text-blue-600 dark:text-blue-400';
      default:
        return 'bg-slate-200/80 dark:bg-slate-800 text-slate-600 dark:text-slate-300';
    }
  };

  const handleGenerateInvite = async () => {
    if (!isAdmin || busy) return;
    setBusy(true);
    setFeedback(null);
    try {
      if (conversation.activeInviteCode) {
        await revokeGroupInviteLink(conversation.id, conversation.activeInviteCode).catch(() => {});
      }
      const inv = await createGroupInviteLink({
        groupId: conversation.id,
        groupName: conversation.name,
        creator: {
          uid: currentUser.uid,
          displayName: currentUser.displayName || currentUser.name || 'Admin',
        },
        expiresInHours: inviteExpiryHours > 0 ? inviteExpiryHours : null,
        maxUses: inviteMaxUses > 0 ? inviteMaxUses : null,
      });
      setInviteLink(inv);
      const shareUrl = `${window.location.origin}/#chats?joinGroup=${encodeURIComponent(inv.code)}`;
      const svg = await QRCode.toString(shareUrl, { type: 'svg', width: 176, margin: 1 });
      setQrSvg(svg);
      setFeedback(`New invite code created: ${inv.code}`);
    } catch (err: any) {
      setFeedback(err?.message || 'Failed to generate invite link.');
    } finally {
      setBusy(false);
    }
  };

  const handleRevokeInvite = async () => {
    if (!isAdmin || !conversation.activeInviteCode || busy) return;
    setBusy(true);
    try {
      await revokeGroupInviteLink(conversation.id, conversation.activeInviteCode);
      setInviteLink(null);
      setQrSvg('');
      setFeedback('Invite link revoked. Existing codes can no longer be used.');
    } catch (err: any) {
      setFeedback(err?.message || 'Failed to revoke invite link.');
    } finally {
      setBusy(false);
    }
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canEditGroupInfo || busy) return;
    setBusy(true);
    setFeedback(null);
    try {
      await updateGroupDetailsAndPermissions(
        conversation.id,
        {
          name: editName,
          topic: editTopic,
          description: editDescription,
          permissions: editPermissions,
          retentionMode: editRetentionMode,
          retentionMinutes: editRetentionMode === 'temporary_messages' ? editRetentionMinutes : null,
        },
        {
          uid: currentUser.uid,
          displayName: currentUser.displayName || currentUser.name || 'Admin',
          photoURL: currentUser.photoURL || currentUser.avatar || '',
        },
        conversation.participantUids
      );
      setFeedback('Group settings & retention policy saved.');
      onNotice('Group settings updated.');
    } catch (err: any) {
      setFeedback(err?.message || 'Failed to save group settings.');
    } finally {
      setBusy(false);
    }
  };

  const sessUi = getEffectiveTemporarySessionUiState(conversation);
  const isSessionActive = sessUi.hasActiveSession;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={conversation.name}
      description={`${conversation.targetLanguage || 'Multi-Language'} • ${conversation.participantUids.length} members`}
      maxWidth="lg"
    >
      <div className="space-y-4">
        {/* Tabs */}
        <div className="flex flex-wrap gap-1 p-1 rounded-xl bg-slate-100 dark:bg-[#130F35] text-xs font-semibold">
          <button
            type="button"
            onClick={() => setTab('members')}
            className={`flex-1 min-h-[40px] py-2 px-2.5 rounded-lg cursor-pointer transition-colors whitespace-nowrap ${
              tab === 'members'
                ? 'bg-white dark:bg-[#221B54] text-slate-900 dark:text-white shadow-xs'
                : 'text-slate-500 dark:text-slate-400'
            }`}
          >
            Members ({conversation.participantUids.length})
          </button>
          {isAdmin && (
            <button
              type="button"
              onClick={() => setTab('requests')}
              className={`flex-1 min-h-[40px] py-2 px-2.5 rounded-lg cursor-pointer transition-colors whitespace-nowrap ${
                tab === 'requests'
                  ? 'bg-white dark:bg-[#221B54] text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              Requests ({joinRequests.length})
            </button>
          )}
          <button
            type="button"
            onClick={() => setTab('invite')}
            className={`flex-1 min-h-[40px] py-2 px-2.5 rounded-lg cursor-pointer transition-colors whitespace-nowrap ${
              tab === 'invite'
                ? 'bg-white dark:bg-[#221B54] text-slate-900 dark:text-white shadow-xs'
                : 'text-slate-500 dark:text-slate-400'
            }`}
          >
            Invite & QR
          </button>
          <button
            type="button"
            onClick={() => setTab('settings')}
            className={`flex-1 min-h-[40px] py-2 px-2.5 rounded-lg cursor-pointer transition-colors whitespace-nowrap ${
              tab === 'settings'
                ? 'bg-white dark:bg-[#221B54] text-slate-900 dark:text-white shadow-xs'
                : 'text-slate-500 dark:text-slate-400'
            }`}
          >
            Rules & Sessions
          </button>
        </div>

        {feedback && (
          <div className="p-2.5 rounded-xl bg-[#7958F5]/10 border border-[#7958F5]/25 text-xs text-[#7958F5] dark:text-[#b29eff] flex items-center justify-between gap-2">
            <span>{feedback}</span>
            <button type="button" onClick={() => setFeedback(null)} className="cursor-pointer">
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* TAB 1: MEMBERS & ROLES */}
        {tab === 'members' && (
          <div className="space-y-3">
            {conversation.description && (
              <p className="text-xs text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-[#130F35] p-3 rounded-xl border border-slate-200 dark:border-[#2B2363]">
                {conversation.description}
              </p>
            )}

            <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
              {conversation.participantUids.map(uid => {
                const p = conversation.participants?.[uid];
                const memberAvatar = resolveLiveAvatarUrl(liveMembersMap, uid, p?.photoURL);
                const memberName = resolveLiveDisplayName(liveMembersMap, uid, p?.displayName || 'Member');
                const role = getEffectiveGroupRole(conversation, uid);
                const isMe = uid === currentUser.uid;
                const canManageTarget =
                  !isMe && (isOwner || (isAdmin && role !== 'owner' && role !== 'admin'));

                return (
                  <div
                    key={uid}
                    className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200/70 dark:border-[#2B2363]/70"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <Avatar
                        src={memberAvatar}
                        name={memberName}
                        size="xs"
                        isOnline={Boolean(liveMembersMap[uid]?.isOnline)}
                      />
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-slate-900 dark:text-white truncate">
                          {memberName} {isMe && '(You)'}
                        </div>
                        <span
                          className={`inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.2 rounded-full capitalize mt-0.5 ${roleBadgeClass(
                            role
                          )}`}
                        >
                          <Shield className="w-2.5 h-2.5" />
                          {role}
                        </span>
                      </div>
                    </div>

                    {canManageTarget && (
                      <div className="flex items-center gap-1.5">
                        <select
                          value={role}
                          disabled={busy}
                          onChange={async e => {
                            const nextRole = e.target.value as GroupRole;
                            setBusy(true);
                            try {
                              await updateGroupMemberRole(conversation.id, uid, nextRole, {
                                uid: currentUser.uid,
                                displayName: currentUser.displayName || 'Admin',
                                photoURL: currentUser.photoURL || '',
                              });
                              setFeedback(`Updated role for ${memberName} to ${nextRole}.`);
                            } catch (err: any) {
                              setFeedback(err?.message || 'Role update failed.');
                            } finally {
                              setBusy(false);
                            }
                          }}
                          className="text-[11px] min-h-[38px] px-2 py-1 rounded-lg bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] text-slate-800 dark:text-slate-200"
                        >
                          <option value="member">Member</option>
                          <option value="moderator">Moderator</option>
                          <option value="admin">Admin</option>
                          {isOwner && <option value="owner">Transfer Owner</option>}
                        </select>

                        <button
                          type="button"
                          disabled={busy}
                          onClick={async () => {
                            setBusy(true);
                            try {
                              await removeGroupMember(conversation.id, uid, {
                                uid: currentUser.uid,
                                displayName: currentUser.displayName || 'Admin',
                              });
                              setFeedback(`Removed ${memberName} from group.`);
                            } catch (err: any) {
                              setFeedback(err?.message || 'Could not remove member.');
                            } finally {
                              setBusy(false);
                            }
                          }}
                          className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg text-rose-500 hover:bg-rose-500/10 cursor-pointer"
                          title="Remove member"
                          aria-label="Remove member"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {!isOwner && (
              <div className="pt-2 border-t border-slate-100 dark:border-[#2B2363] flex justify-end">
                <Button
                  variant="outline"
                  size="sm"
                  isLoading={busy}
                  leftIcon={<LogOut className="w-3.5 h-3.5 text-rose-500" />}
                  onClick={async () => {
                    setBusy(true);
                    try {
                      await removeGroupMember(conversation.id, currentUser.uid, {
                        uid: currentUser.uid,
                        displayName: currentUser.displayName || 'Member',
                      });
                      onClose();
                      onLeftGroup();
                    } finally {
                      setBusy(false);
                    }
                  }}
                  className="text-xs border-rose-300/60 text-rose-600 dark:text-rose-400"
                >
                  Leave Group
                </Button>
              </div>
            )}
          </div>
        )}

        {/* TAB 2: JOIN REQUESTS */}
        {tab === 'requests' && isAdmin && (
          <div className="space-y-2.5 max-h-64 overflow-y-auto">
            {joinRequests.length === 0 ? (
              <div className="py-10 text-center text-xs text-slate-400 space-y-1">
                <UserPlus className="w-8 h-8 mx-auto opacity-40" />
                <p>No pending join requests right now.</p>
              </div>
            ) : (
              joinRequests.map(req => {
                const reqAvatar = resolveLiveAvatarUrl(liveMembersMap, req.userId, req.userAvatar);
                const reqName = resolveLiveDisplayName(liveMembersMap, req.userId, req.userName);
                return (
                <div
                  key={req.id}
                  className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363]"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Avatar src={reqAvatar} name={reqName} size="sm" />
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-slate-900 dark:text-white truncate">
                        {reqName}
                      </p>
                      <p className="text-[10px] text-slate-400">
                        {req.viaCode ? `Via code ${req.viaCode}` : 'Requested to join'}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <Button
                      variant="outline"
                      size="sm"
                      disabled={busy}
                      onClick={async () => {
                        setBusy(true);
                        try {
                          await declineGroupJoinRequest(
                            conversation.id,
                            req,
                            {
                              uid: currentUser.uid,
                              displayName: currentUser.displayName || 'Admin',
                              photoURL: currentUser.photoURL || '',
                            },
                            conversation.name
                          );
                        } finally {
                          setBusy(false);
                        }
                      }}
                      className="text-xs"
                    >
                      Decline
                    </Button>
                    <Button
                      variant="primary"
                      size="sm"
                      disabled={busy}
                      leftIcon={<Check className="w-3.5 h-3.5" />}
                      onClick={async () => {
                        setBusy(true);
                        try {
                          await approveGroupJoinRequest(
                            conversation.id,
                            req,
                            {
                              uid: currentUser.uid,
                              displayName: currentUser.displayName || 'Admin',
                              photoURL: currentUser.photoURL || '',
                            },
                            conversation.name
                          );
                        } finally {
                          setBusy(false);
                        }
                      }}
                      className="text-xs"
                    >
                      Approve
                    </Button>
                  </div>
                </div>
                );
              })
            )}
          </div>
        )}

        {/* TAB 3: INVITE LINK & QR CODE */}
        {tab === 'invite' && (
          <div className="space-y-4">
            {inviteLink && !inviteLink.revoked ? (
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] flex flex-col sm:flex-row items-center gap-4">
                {qrSvg && (
                  <div
                    className="p-2.5 rounded-2xl bg-white border border-slate-200 shadow-xs shrink-0"
                    dangerouslySetInnerHTML={{ __html: qrSvg }}
                  />
                )}
                <div className="flex-1 min-w-0 space-y-2 text-center sm:text-left">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Active Invite Code
                  </div>
                  <div className="text-xl font-black tracking-widest text-[#7958F5] dark:text-[#b29eff] font-mono">
                    {inviteLink.code}
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 space-y-0.5">
                    <div>
                      Uses: {inviteLink.usesCount}
                      {inviteLink.maxUses ? ` / ${inviteLink.maxUses}` : ' (Unlimited)'}
                    </div>
                    <div>
                      Expires:{' '}
                      {inviteLink.expiresAt
                        ? new Date(inviteLink.expiresAt).toLocaleString()
                        : 'Never'}
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 pt-1">
                    <Button
                      variant="primary"
                      size="sm"
                      leftIcon={<Copy className="w-3.5 h-3.5" />}
                      onClick={() => {
                        const url = `${window.location.origin}/#chats?joinGroup=${inviteLink.code}`;
                        navigator.clipboard?.writeText(url).catch(() => {});
                        setCopiedCode(true);
                        setTimeout(() => setCopiedCode(false), 2000);
                      }}
                      className="text-xs"
                    >
                      {copiedCode ? 'Copied Link!' : 'Copy Invite Link'}
                    </Button>
                    {isAdmin && (
                      <Button
                        variant="outline"
                        size="sm"
                        disabled={busy}
                        leftIcon={<Ban className="w-3.5 h-3.5 text-rose-500" />}
                        onClick={handleRevokeInvite}
                        className="text-xs border-rose-300/60 text-rose-600 dark:text-rose-400"
                      >
                        Revoke
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            ) : (
              <div className="p-6 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] text-center space-y-2">
                <QrCode className="w-9 h-9 mx-auto text-slate-400" />
                <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  No active invite link or QR code
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  {isAdmin
                    ? 'Generate a time-limited or usage-capped invite code below.'
                    : 'Ask a group admin to generate an invite link.'}
                </p>
              </div>
            )}

            {isAdmin && (
              <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] space-y-3 text-xs">
                <div className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                  <Link2 className="w-3.5 h-3.5 text-[#7958F5]" />
                  <span>{inviteLink ? 'Regenerate Invite Link' : 'Generate Invite Link'}</span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[11px] text-slate-500 mb-1">Expires After</label>
                    <select
                      value={inviteExpiryHours}
                      onChange={e => setInviteExpiryHours(Number(e.target.value))}
                      className="w-full px-2.5 py-2 rounded-xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] text-slate-900 dark:text-white"
                    >
                      <option value={24}>24 Hours</option>
                      <option value={24 * 7}>7 Days</option>
                      <option value={24 * 30}>30 Days</option>
                      <option value={0}>Never</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] text-slate-500 mb-1">Max Uses</label>
                    <select
                      value={inviteMaxUses}
                      onChange={e => setInviteMaxUses(Number(e.target.value))}
                      className="w-full px-2.5 py-2 rounded-xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] text-slate-900 dark:text-white"
                    >
                      <option value={0}>Unlimited</option>
                      <option value={1}>1 Use</option>
                      <option value={10}>10 Uses</option>
                      <option value={25}>25 Uses</option>
                    </select>
                  </div>
                </div>
                <Button
                  variant="primary"
                  size="sm"
                  isLoading={busy}
                  leftIcon={<RefreshCw className="w-3.5 h-3.5" />}
                  onClick={handleGenerateInvite}
                  className="w-full text-xs"
                >
                  {inviteLink ? 'Regenerate Link & QR' : 'Create Invite Link & QR'}
                </Button>
              </div>
            )}
          </div>
        )}

        {/* TAB 4: RULES, RETENTION & TEMPORARY SESSIONS */}
        {tab === 'settings' && (
          <form onSubmit={handleSaveSettings} className="space-y-4 max-h-[54vh] overflow-y-auto pr-1 text-xs">
            {/* Temporary Session Controls — shown ONLY when temporary messaging mode is explicitly enabled */}
            {sessUi.disappearingEnabled && editRetentionMode === 'temporary_messages' && (
            <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <label className="font-bold text-slate-900 dark:text-white flex items-center gap-2 cursor-pointer select-none">
                  {!isSessionActive && !sessUi.isSessionLocked && isAdmin && (
                    <input
                      type="checkbox"
                      checked={showOptInSessionControls}
                      onChange={e => setShowOptInSessionControls(e.target.checked)}
                      className="w-3.5 h-3.5 accent-[#7958F5] cursor-pointer"
                    />
                  )}
                  <Clock className="w-4 h-4 text-[#7958F5]" />
                  <span>Temporary Session Window (Opt-in)</span>
                </label>
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                    isSessionActive
                      ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                      : sessUi.isSessionLocked
                      ? 'bg-rose-500/15 text-rose-600 dark:text-rose-400'
                      : 'bg-slate-200 dark:bg-slate-800 text-slate-500'
                  }`}
                >
                  {isSessionActive
                    ? `Active until ${new Date(conversation.temporarySession!.endsAt).toLocaleTimeString([], {
                        hour: '2-digit',
                        minute: '2-digit',
                      })}`
                    : sessUi.isSessionLocked
                    ? 'Session Ended (Locked)'
                    : 'Off'}
                </span>
              </div>

              {isAdmin && (isSessionActive || sessUi.isSessionLocked || showOptInSessionControls) && (
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  {isSessionActive ? (
                    <>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        disabled={busy}
                        onClick={async () => {
                          setBusy(true);
                          try {
                            await extendTemporarySession(
                              conversation.id,
                              conversation.temporarySession!,
                              30
                            );
                            setFeedback('Extended session by 30 minutes.');
                          } finally {
                            setBusy(false);
                          }
                        }}
                        className="text-xs"
                      >
                        Extend +30m
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        disabled={busy}
                        leftIcon={<Square className="w-3 h-3 text-rose-500" />}
                        onClick={async () => {
                          setBusy(true);
                          try {
                            if (sessUi.disappearingEnabled) {
                              await closeTemporarySession(
                                conversation.id,
                                conversation.temporarySession,
                                {
                                  uid: currentUser.uid,
                                  displayName: currentUser.displayName || 'Admin',
                                  photoURL: currentUser.photoURL || '',
                                },
                                conversation.participantUids,
                                conversation.name
                              );
                              setFeedback('Temporary session ended. Messaging is paused until restarted.');
                            } else {
                              await clearTemporarySession(
                                conversation.id,
                                {
                                  uid: currentUser.uid,
                                  displayName: currentUser.displayName || 'Admin',
                                  photoURL: currentUser.photoURL || '',
                                },
                                conversation.participantUids,
                                conversation.name
                              );
                              setFeedback('Temporary session ended. Returned to normal saved chat.');
                            }
                            setShowOptInSessionControls(false);
                          } finally {
                            setBusy(false);
                          }
                        }}
                        className="text-xs border-rose-300/60 text-rose-600 dark:text-rose-400"
                      >
                        End Session Now
                      </Button>
                    </>
                  ) : (
                    <div className="flex flex-wrap items-center gap-2 w-full">
                      <select
                        value={sessionMins}
                        onChange={e => setSessionMins(Number(e.target.value))}
                        className="px-2.5 py-1.5 rounded-xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] text-slate-900 dark:text-white"
                      >
                        <option value={30}>30 Minutes</option>
                        <option value={60}>1 Hour</option>
                        <option value={180}>3 Hours</option>
                      </select>
                      <Button
                        type="button"
                        variant="primary"
                        size="sm"
                        disabled={busy}
                        leftIcon={<Play className="w-3 h-3" />}
                        onClick={async () => {
                          setBusy(true);
                          try {
                            await startTemporarySession(conversation.id, sessionMins, {
                              uid: currentUser.uid,
                              displayName: currentUser.displayName || 'Admin',
                            });
                            setShowOptInSessionControls(false);
                            setFeedback(`Started ${sessionMins}m temporary session.`);
                          } finally {
                            setBusy(false);
                          }
                        }}
                        className="text-xs"
                      >
                        Start Timed Session
                      </Button>
                      {sessUi.isSessionLocked && (
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          disabled={busy}
                          onClick={async () => {
                            setBusy(true);
                            try {
                              await clearTemporarySession(
                                conversation.id,
                                {
                                  uid: currentUser.uid,
                                  displayName: currentUser.displayName || 'Admin',
                                  photoURL: currentUser.photoURL || '',
                                },
                                conversation.participantUids,
                                conversation.name
                              );
                              setFeedback('Returned group to normal saved messaging.');
                            } finally {
                              setBusy(false);
                            }
                          }}
                          className="text-xs"
                        >
                          Resume Normal Chat
                        </Button>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
            )}

            {/* Disappearing Messages ON / OFF Policy */}
            <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <div className="font-bold text-slate-900 dark:text-white">
                  Disappearing Messages (ON / OFF)
                </div>
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wide ${
                    editRetentionMode === 'temporary_messages'
                      ? 'bg-amber-500/15 text-amber-600 dark:text-amber-300'
                      : 'bg-slate-200 dark:bg-[#221B54] text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {editRetentionMode === 'temporary_messages' ? 'ON' : 'OFF'}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  disabled={!canEditGroupInfo}
                  onClick={() => {
                    setEditRetentionMode('saved');
                    setShowOptInSessionControls(false);
                  }}
                  className={`py-2 px-3 rounded-xl font-semibold border cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed ${
                    editRetentionMode === 'saved'
                      ? 'bg-[#7958F5] text-white border-[#7958F5]'
                      : 'bg-white dark:bg-[#18143F] border-slate-200 dark:border-[#2B2363] text-slate-600 dark:text-slate-300'
                  }`}
                >
                  OFF (Save Messages)
                </button>
                <button
                  type="button"
                  disabled={!canEditGroupInfo}
                  onClick={() => setEditRetentionMode('temporary_messages')}
                  className={`py-2 px-3 rounded-xl font-semibold border cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed ${
                    editRetentionMode === 'temporary_messages'
                      ? 'bg-amber-500 text-white border-amber-500'
                      : 'bg-white dark:bg-[#18143F] border-slate-200 dark:border-[#2B2363] text-slate-600 dark:text-slate-300'
                  }`}
                >
                  ON (Auto-Expire)
                </button>
              </div>
              {editRetentionMode === 'temporary_messages' && (
                <div className="space-y-2">
                  <select
                    disabled={!canEditGroupInfo}
                    value={editRetentionMinutes}
                    onChange={e => setEditRetentionMinutes(Number(e.target.value))}
                    className="w-full px-2.5 py-2 rounded-xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] text-slate-900 dark:text-white"
                  >
                    <option value={60}>1 Hour</option>
                    <option value={1440}>24 Hours</option>
                    <option value={10080}>7 Days</option>
                  </select>
                </div>
              )}
              <p className="text-[10px] text-slate-600 dark:text-slate-300 flex items-start gap-1.5 leading-relaxed bg-white/70 dark:bg-[#18143F] p-2.5 rounded-xl border border-slate-200/80 dark:border-[#2B2363]">
                <Info className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#7958F5]" />
                <span>
                  Changes apply to <strong>new messages only</strong> and notify all members in chat. Turning OFF stops expiration for future messages without restoring already-expired messages or deleting existing history.
                </span>
              </p>
            </div>

            {/* Editable Metadata & Permissions */}
            {canEditGroupInfo && (
              <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] space-y-2.5">
                <div className="font-bold text-slate-900 dark:text-white">Group Info & Permissions</div>
                <input
                  type="text"
                  value={editName}
                  onChange={e => setEditName(e.target.value)}
                  placeholder="Group Name"
                  className="w-full px-3 py-2 rounded-xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] text-slate-900 dark:text-white"
                />
                <input
                  type="text"
                  value={editTopic}
                  onChange={e => setEditTopic(e.target.value)}
                  placeholder="Topic"
                  className="w-full px-3 py-2 rounded-xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] text-slate-900 dark:text-white"
                />
                <textarea
                  rows={2}
                  value={editDescription}
                  onChange={e => setEditDescription(e.target.value)}
                  placeholder="Group description..."
                  className="w-full px-3 py-2 rounded-xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] text-slate-900 dark:text-white"
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <select
                    value={editPermissions.whoCanJoin}
                    onChange={e =>
                      setEditPermissions(p => ({ ...p, whoCanJoin: e.target.value as any }))
                    }
                    className="px-2.5 py-2 rounded-xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] text-slate-900 dark:text-white"
                  >
                    <option value="approval">Join: Approval Required</option>
                    <option value="open">Join: Open via Invite Link</option>
                    <option value="invite_only">Join: Invite Only</option>
                  </select>
                  <select
                    value={editPermissions.whoCanSendMessages}
                    onChange={e =>
                      setEditPermissions(p => ({ ...p, whoCanSendMessages: e.target.value as any }))
                    }
                    className="px-2.5 py-2 rounded-xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] text-slate-900 dark:text-white"
                  >
                    <option value="everyone">Send: All Members</option>
                    <option value="moderators_plus">Send: Moderators+</option>
                    <option value="admins_only">Send: Admins Only</option>
                  </select>
                </div>

                <Button type="submit" variant="primary" size="sm" isLoading={busy} className="w-full">
                  Save Group Changes
                </Button>
              </div>
            )}
          </form>
        )}
      </div>
    </Modal>
  );
};
