import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Clock,
  Info,
  Link2,
  Lock,
  Search,
  Shield,
  Sparkles,
  Users,
} from 'lucide-react';
import {
  DEFAULT_GROUP_PERMISSIONS,
  GroupPermissions,
  UserProfile,
} from '../../types';
import {
  canUserDiscoverForGroup,
  createGroupConversationAdvanced,
  DiscoverableGroupCandidate,
  fetchDiscoverableGroupCandidates,
} from '../../lib/messagingService';
import { Avatar } from '../common/Avatar';
import { Button } from '../common/Button';
import { Modal } from '../common/Modal';
import {
  useUsersLiveMap,
  resolveLiveAvatarUrl,
  resolveLiveDisplayName,
} from '../../hooks/useUserPresence';
import { CANONICAL_CATEGORIES } from '../../data/categories';

interface GroupCreationWizardModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: UserProfile;
  onGroupCreated: (conversationId: string) => void;
}

const LANGUAGE_OPTIONS = [
  { name: 'Multi-Language', flag: '🌐' },
  { name: 'Spanish', flag: '🇪🇸' },
  { name: 'English', flag: '🇬🇧' },
  { name: 'Japanese', flag: '🇯🇵' },
  { name: 'French', flag: '🇫🇷' },
  { name: 'German', flag: '🇩🇪' },
  { name: 'Korean', flag: '🇰🇷' },
  { name: 'Chinese', flag: '🇨🇳' },
  { name: 'Italian', flag: '🇮🇹' },
  { name: 'Portuguese', flag: '🇵🇹' },
  { name: 'Arabic', flag: '🇸🇦' },
];

export const GroupCreationWizardModal: React.FC<GroupCreationWizardModalProps> = ({
  isOpen,
  onClose,
  currentUser,
  onGroupCreated,
}) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);

  // Step 1: Details
  const [name, setName] = useState('');
  const [topic, setTopic] = useState('');
  const [category, setCategory] = useState('Language Practice');
  const [targetLanguage, setTargetLanguage] = useState('Multi-Language');
  const [description, setDescription] = useState('');
  const [photoURL, setPhotoURL] = useState('');

  // Step 2: Privacy-Respecting Member Discovery
  const [candidates, setCandidates] = useState<DiscoverableGroupCandidate[]>([]);
  const [loadingCandidates, setLoadingCandidates] = useState(false);
  const [discoveryTab, setDiscoveryTab] = useState<'search' | 'following' | 'mutuals'>('search');
  const [memberSearch, setMemberSearch] = useState('');
  const [selectedUids, setSelectedUids] = useState<string[]>([]);

  // Step 3: Granular Permissions & Decoupled Retention/Session
  const [permissions, setPermissions] = useState<GroupPermissions>({ ...DEFAULT_GROUP_PERMISSIONS });
  const [retentionMode, setRetentionMode] = useState<'saved' | 'temporary_messages'>('saved');
  const [retentionMinutes, setRetentionMinutes] = useState<number>(1440);
  const [customMinutes, setCustomMinutes] = useState<string>('120');
  const [startWithSession, setStartWithSession] = useState(false);
  const [sessionDurationMinutes, setSessionDurationMinutes] = useState<number>(60);
  const [generateInviteLink, setGenerateInviteLink] = useState(true);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setStep(1);
    setName('');
    setTopic('');
    setCategory('Language Practice');
    setTargetLanguage('Multi-Language');
    setDescription('');
    setPhotoURL('');
    setDiscoveryTab('search');
    setMemberSearch('');
    setSelectedUids([]);
    setPermissions({ ...DEFAULT_GROUP_PERMISSIONS });
    setRetentionMode('saved');
    setRetentionMinutes(1440);
    setStartWithSession(false);
    setSessionDurationMinutes(60);
    setGenerateInviteLink(true);
    setError(null);

    if (currentUser.uid && currentUser.uid !== 'user_current') {
      setLoadingCandidates(true);
      fetchDiscoverableGroupCandidates(currentUser.uid)
        .then(list => setCandidates(list))
        .catch(() => setCandidates([]))
        .finally(() => setLoadingCandidates(false));
    }
  }, [isOpen, currentUser.uid]);

  const candidateUids = useMemo(() => candidates.map(c => c.uid), [candidates]);
  const liveCandidatesMap = useUsersLiveMap(candidateUids);

  const filteredCandidates = useMemo(() => {
    const q = memberSearch.trim().toLowerCase().replace(/^@/, '');
    return candidates.filter(c => {
      if (c.groupDiscovery?.allowGroupInvitations === false) return false;
      if (discoveryTab === 'following') {
        if (!c.isFollowing || !canUserDiscoverForGroup(c, 'follower')) return false;
      } else if (discoveryTab === 'mutuals') {
        if (!c.isMutual || !canUserDiscoverForGroup(c, 'follower')) return false;
      } else {
        if (q) {
          if (!canUserDiscoverForGroup(c, 'username')) return false;
        } else {
          if (!canUserDiscoverForGroup(c, 'suggestion')) return false;
        }
      }

      if (!q) return true;
      return (
        c.displayName.toLowerCase().includes(q) ||
        (c.username || '').toLowerCase().includes(q) ||
        (c.nativeLanguages || []).some(l => l.toLowerCase().includes(q))
      );
    });
  }, [candidates, discoveryTab, memberSearch]);

  const toggleMember = (uid: string) => {
    setSelectedUids(prev =>
      prev.includes(uid) ? prev.filter(id => id !== uid) : [...prev, uid]
    );
  };

  const handleNext = () => {
    setError(null);
    if (step === 1) {
      if (!name.trim()) {
        setError('Please enter a group name.');
        return;
      }
      setStep(2);
    } else if (step === 2) {
      setStep(3);
    }
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    if (!name.trim()) {
      setError('Group name is required.');
      setStep(1);
      return;
    }

    const effectiveMinutes =
      retentionMode === 'temporary_messages'
        ? retentionMinutes === -1
          ? Math.max(5, Number(customMinutes) || 60)
          : retentionMinutes
        : null;

    setSubmitting(true);
    setError(null);
    try {
      const langObj = LANGUAGE_OPTIONS.find(l => l.name === targetLanguage);
      const selectedMembers = candidates
        .filter(c => selectedUids.includes(c.uid))
        .map(c => ({
          uid: c.uid,
          displayName: c.displayName,
          photoURL: c.photoURL || '',
        }));

      const res = await createGroupConversationAdvanced({
        currentUser: {
          uid: currentUser.uid,
          displayName: currentUser.displayName || currentUser.name || 'NixTalk Member',
          photoURL: currentUser.photoURL || currentUser.avatar || '',
          email: currentUser.email || '',
        },
        name: name.trim(),
        topic: topic.trim() || `${targetLanguage} Practice`,
        category,
        description: description.trim(),
        targetLanguage,
        languageFlag: langObj?.flag || '🌐',
        photoURL: photoURL.trim(),
        members: selectedMembers,
        permissions,
        retentionMode,
        retentionMinutes: effectiveMinutes,
        startTemporarySessionMinutes:
          retentionMode === 'temporary_messages' && startWithSession
            ? sessionDurationMinutes
            : null,
        generateInitialInviteLink: generateInviteLink,
      });

      onGroupCreated(res.conversationId);
      onClose();
    } catch (err: any) {
      setError(err?.message || 'Could not create group conversation.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Create Language Group"
      description={`Step ${step} of 3 — ${
        step === 1
          ? 'Group Identity & Language Focus'
          : step === 2
          ? 'Privacy-Respecting Member Discovery'
          : 'Permissions & Message Retention'
      }`}
      maxWidth="lg"
    >
      <div className="space-y-4">
        {/* Step Indicator */}
        <div className="grid grid-cols-3 gap-2">
          {[
            { num: 1, label: '1. Details' },
            { num: 2, label: '2. Members' },
            { num: 3, label: '3. Rules' },
          ].map(s => (
            <button
              key={s.num}
              type="button"
              onClick={() => {
                if (s.num < step || (s.num > 1 && name.trim())) {
                  setError(null);
                  setStep(s.num as 1 | 2 | 3);
                }
              }}
              className={`py-2.5 px-2 min-h-[40px] rounded-xl text-xs font-bold transition-colors border cursor-pointer ${
                step === s.num
                  ? 'bg-[#7958F5] text-white border-[#7958F5]'
                  : s.num < step
                  ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/30'
                  : 'bg-slate-50 dark:bg-[#130F35] text-slate-500 dark:text-slate-400 border-slate-200 dark:border-[#2B2363]'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>

        {error && (
          <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs text-rose-600 dark:text-rose-400">
            {error}
          </div>
        )}

        {/* STEP 1: DETAILS */}
        {step === 1 && (
          <div className="space-y-3.5">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Group Title *
              </label>
              <input
                type="text"
                maxLength={60}
                placeholder="e.g. Madrid Evening Spanish Club"
                value={name}
                onChange={e => setName(e.target.value)}
                className="w-full text-sm px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] text-slate-900 dark:text-white focus:outline-none focus:border-[#7958F5]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Target Language
                </label>
                <select
                  value={targetLanguage}
                  onChange={e => setTargetLanguage(e.target.value)}
                  className="w-full text-sm px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] text-slate-900 dark:text-white focus:outline-none focus:border-[#7958F5]"
                >
                  {LANGUAGE_OPTIONS.map(l => (
                    <option key={l.name} value={l.name}>
                      {l.flag} {l.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Conversation Topic
                </label>
                <input
                  type="text"
                  maxLength={80}
                  placeholder="e.g. Daily voice notes & idioms"
                  value={topic}
                  onChange={e => setTopic(e.target.value)}
                  className="w-full text-sm px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] text-slate-900 dark:text-white focus:outline-none focus:border-[#7958F5]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Topic Category
              </label>
              <select
                aria-label="Group topic category"
                value={category}
                onChange={e => setCategory(e.target.value)}
                className="w-full text-sm px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] text-slate-900 dark:text-white focus:outline-none focus:border-[#7958F5]"
              >
                {CANONICAL_CATEGORIES.map(cat => (
                  <option key={cat.id} value={cat.name}>
                    {cat.emoji} {cat.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Group Description (Optional)
              </label>
              <textarea
                rows={2}
                maxLength={240}
                placeholder="Share guidelines, proficiency level focus, or practice goals..."
                value={description}
                onChange={e => setDescription(e.target.value)}
                className="w-full text-xs px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] text-slate-900 dark:text-white focus:outline-none focus:border-[#7958F5]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Group Avatar Image URL (Optional)
              </label>
              <input
                type="url"
                placeholder="https://..."
                value={photoURL}
                onChange={e => setPhotoURL(e.target.value)}
                className="w-full text-xs px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] text-slate-900 dark:text-white focus:outline-none focus:border-[#7958F5]"
              />
            </div>
          </div>
        )}

        {/* STEP 2: PRIVACY-RESPECTING MEMBER DISCOVERY */}
        {step === 2 && (
          <div className="space-y-3">
            <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] flex items-start gap-2 text-[11px] text-slate-600 dark:text-slate-300">
              <Lock className="w-4 h-4 text-[#7958F5] shrink-0 mt-0.5" />
              <span>
                Only members whose privacy settings allow group discovery appear here. Private accounts and opted-out learners are hidden. You can also share an invite link or QR code after creating the group.
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-100 dark:bg-[#130F35] text-xs font-semibold">
                {(
                  [
                    { id: 'search', label: 'Search / Suggested' },
                    { id: 'following', label: 'Following' },
                    { id: 'mutuals', label: 'Mutuals' },
                  ] as const
                ).map(t => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setDiscoveryTab(t.id)}
                    className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                      discoveryTab === t.id
                        ? 'bg-white dark:bg-[#221B54] text-slate-900 dark:text-white shadow-xs'
                        : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
              <span className="text-xs font-bold text-[#7958F5]">
                {selectedUids.length} selected
              </span>
            </div>

            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search by display name, @username, or language..."
                value={memberSearch}
                onChange={e => setMemberSearch(e.target.value)}
                className="w-full pl-9 pr-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] text-slate-900 dark:text-white focus:outline-none focus:border-[#7958F5]"
              />
            </div>

            <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
              {loadingCandidates ? (
                <div className="py-8 text-center text-xs text-slate-400">
                  Loading discoverable partners...
                </div>
              ) : filteredCandidates.length === 0 ? (
                <div className="py-8 text-center text-xs text-slate-400 space-y-1">
                  <Users className="w-7 h-7 mx-auto opacity-40" />
                  <p>No discoverable members match this filter.</p>
                  <p className="text-[11px]">You can still create the group and share an invite code or QR code.</p>
                </div>
              ) : (
                filteredCandidates.map(c => {
                  const isSelected = selectedUids.includes(c.uid);
                  const liveAvatar = resolveLiveAvatarUrl(liveCandidatesMap, c.uid, c.photoURL);
                  const liveName = resolveLiveDisplayName(liveCandidatesMap, c.uid, c.displayName);
                  return (
                    <button
                      type="button"
                      key={c.uid}
                      onClick={() => toggleMember(c.uid)}
                      className={`w-full min-h-[52px] flex items-center justify-between p-2.5 rounded-xl border text-left transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-[#7958F5]/10 border-[#7958F5]'
                          : 'bg-white dark:bg-[#130F35] border-slate-200 dark:border-[#2B2363] hover:border-[#7958F5]/40'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <Avatar src={liveAvatar} name={liveName} size="xs" />
                        <div className="min-w-0">
                          <div className="text-xs font-bold text-slate-900 dark:text-white truncate flex items-center gap-1.5">
                            <span>{liveName}</span>
                            {c.isMutual && (
                              <span className="text-[10px] px-1.5 py-0.2 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                                Mutual
                              </span>
                            )}
                          </div>
                          <div className="text-[10px] text-slate-400 truncate">
                            @{c.username} • Native: {(c.nativeLanguages || ['English'])[0]}
                          </div>
                        </div>
                      </div>
                      <span
                        className={`w-5 h-5 rounded-full flex items-center justify-center border shrink-0 ${
                          isSelected
                            ? 'bg-[#7958F5] border-[#7958F5] text-white'
                            : 'border-slate-300 dark:border-slate-600'
                        }`}
                      >
                        {isSelected && <Check className="w-3 h-3" />}
                      </span>
                    </button>
                  );
                })
              )}
            </div>
          </div>
        )}

        {/* STEP 3: GRANULAR PERMISSIONS & DECOUPLED RETENTION */}
        {step === 3 && (
          <form onSubmit={handleCreate} className="space-y-4 max-h-[55vh] overflow-y-auto pr-1">
            {/* Granular Permissions */}
            <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                <Shield className="w-4 h-4 text-[#7958F5]" />
                <span>Group Access & Moderation Rules</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                <div>
                  <label className="block font-semibold text-slate-600 dark:text-slate-300 mb-1">
                    Who Can Join via Link
                  </label>
                  <select
                    value={permissions.whoCanJoin}
                    onChange={e =>
                      setPermissions(p => ({ ...p, whoCanJoin: e.target.value as any }))
                    }
                    className="w-full px-2.5 py-2 rounded-xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] text-slate-900 dark:text-white"
                  >
                    <option value="approval">Requires Admin Approval</option>
                    <option value="open">Open via Valid Invite Link</option>
                    <option value="invite_only">Invite Only (Direct Add)</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-600 dark:text-slate-300 mb-1">
                    Who Can Add Members
                  </label>
                  <select
                    value={permissions.whoCanAddMembers}
                    onChange={e =>
                      setPermissions(p => ({ ...p, whoCanAddMembers: e.target.value as any }))
                    }
                    className="w-full px-2.5 py-2 rounded-xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] text-slate-900 dark:text-white"
                  >
                    <option value="admins_only">Owner & Admins Only</option>
                    <option value="everyone">All Members</option>
                    <option value="owner_only">Owner Only</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-600 dark:text-slate-300 mb-1">
                    Who Can Send Messages
                  </label>
                  <select
                    value={permissions.whoCanSendMessages}
                    onChange={e =>
                      setPermissions(p => ({ ...p, whoCanSendMessages: e.target.value as any }))
                    }
                    className="w-full px-2.5 py-2 rounded-xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] text-slate-900 dark:text-white"
                  >
                    <option value="everyone">All Members</option>
                    <option value="moderators_plus">Moderators, Admins & Owner</option>
                    <option value="admins_only">Admins & Owner Only</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-600 dark:text-slate-300 mb-1">
                    Who Can Edit Group Info
                  </label>
                  <select
                    value={permissions.whoCanEditInfo}
                    onChange={e =>
                      setPermissions(p => ({ ...p, whoCanEditInfo: e.target.value as any }))
                    }
                    className="w-full px-2.5 py-2 rounded-xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] text-slate-900 dark:text-white"
                  >
                    <option value="admins_only">Owner & Admins</option>
                    <option value="owner_only">Owner Only</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Disappearing Messages ON / OFF */}
            <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] space-y-2.5">
              <div className="flex items-center justify-between gap-2 text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-amber-500" />
                  <span>Disappearing Messages</span>
                </div>
                <span className="text-[10px] font-bold">
                  {retentionMode === 'temporary_messages' ? 'ON' : 'OFF'}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setRetentionMode('saved');
                    setStartWithSession(false);
                  }}
                  className={`py-2 px-3 rounded-xl text-xs font-semibold border cursor-pointer ${
                    retentionMode === 'saved'
                      ? 'bg-[#7958F5] text-white border-[#7958F5]'
                      : 'bg-white dark:bg-[#18143F] text-slate-600 dark:text-slate-300 border-slate-200 dark:border-[#2B2363]'
                  }`}
                >
                  OFF (Save History)
                </button>
                <button
                  type="button"
                  onClick={() => setRetentionMode('temporary_messages')}
                  className={`py-2 px-3 rounded-xl text-xs font-semibold border cursor-pointer ${
                    retentionMode === 'temporary_messages'
                      ? 'bg-amber-500 text-white border-amber-500'
                      : 'bg-white dark:bg-[#18143F] text-slate-600 dark:text-slate-300 border-slate-200 dark:border-[#2B2363]'
                  }`}
                >
                  ON (Disappearing TTL)
                </button>
              </div>

              {retentionMode === 'temporary_messages' && (
                <div className="space-y-2 pt-1">
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      { label: '1 Hour', val: 60 },
                      { label: '24 Hours', val: 1440 },
                      { label: '7 Days', val: 10080 },
                      { label: 'Custom', val: -1 },
                    ].map(opt => (
                      <button
                        key={opt.val}
                        type="button"
                        onClick={() => setRetentionMinutes(opt.val)}
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border cursor-pointer ${
                          retentionMinutes === opt.val
                            ? 'bg-amber-500/15 border-amber-500 text-amber-700 dark:text-amber-300'
                            : 'bg-white dark:bg-[#18143F] border-slate-200 dark:border-[#2B2363] text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>

                  {retentionMinutes === -1 && (
                    <div className="flex items-center gap-2 text-xs">
                      <span className="text-slate-500">Expire after (minutes):</span>
                      <input
                        type="number"
                        min={5}
                        max={43200}
                        value={customMinutes}
                        onChange={e => setCustomMinutes(e.target.value)}
                        className="w-24 px-2 py-1 rounded-lg bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] text-slate-900 dark:text-white"
                      />
                    </div>
                  )}

                  <div className="p-2 rounded-xl bg-amber-500/10 border border-amber-500/20 text-[10px] text-amber-800 dark:text-amber-200 flex items-start gap-1.5">
                    <Info className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                    <span>
                      Messages expire across synced clients once TTL elapses. Note: Temporary messages cannot block OS screenshots or local browser/device caches.
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Optional Temporary Session (shown ONLY when temporary messaging mode is explicitly enabled) */}
            <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] space-y-2.5">
              {retentionMode === 'temporary_messages' && (
                <>
                  <label className="flex items-center justify-between gap-3 cursor-pointer">
                    <div>
                      <span className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5 text-[#7958F5]" />
                        Start with a Timed Temporary Session (Optional)
                      </span>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                        Optional timed window that locks new messages once the session ends. You can also start or end sessions later.
                      </p>
                    </div>
                    <input
                      type="checkbox"
                      checked={startWithSession}
                      onChange={e => setStartWithSession(e.target.checked)}
                      className="w-4 h-4 accent-[#7958F5] cursor-pointer shrink-0"
                    />
                  </label>

                  {startWithSession && (
                    <div className="flex items-center gap-2 text-xs pt-1">
                      <span className="text-slate-600 dark:text-slate-300">Initial duration:</span>
                      {[30, 60, 180].map(mins => (
                        <button
                          key={mins}
                          type="button"
                          onClick={() => setSessionDurationMinutes(mins)}
                          className={`px-2.5 py-1 rounded-lg border font-semibold cursor-pointer ${
                            sessionDurationMinutes === mins
                              ? 'bg-[#7958F5] text-white border-[#7958F5]'
                              : 'bg-white dark:bg-[#18143F] border-slate-200 dark:border-[#2B2363] text-slate-600 dark:text-slate-300'
                          }`}
                        >
                          {mins >= 60 ? `${mins / 60}h` : `${mins}m`}
                        </button>
                      ))}
                    </div>
                  )}
                </>
              )}

              <label
                className={`flex items-center justify-between gap-3 cursor-pointer ${
                  retentionMode === 'temporary_messages'
                    ? 'pt-2 border-t border-slate-200/70 dark:border-[#2B2363]'
                    : ''
                }`}
              >
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                  <Link2 className="w-3.5 h-3.5 text-[#7958F5]" />
                  Generate invite code & QR code on creation
                </span>
                <input
                  type="checkbox"
                  checked={generateInviteLink}
                  onChange={e => setGenerateInviteLink(e.target.checked)}
                  className="w-4 h-4 accent-[#7958F5] cursor-pointer shrink-0"
                />
              </label>
            </div>

            <div className="flex items-center justify-between pt-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                leftIcon={<ArrowLeft className="w-3.5 h-3.5" />}
                onClick={() => setStep(2)}
                className="min-h-[40px]"
              >
                Back
              </Button>
              <Button
                type="submit"
                variant="primary"
                size="sm"
                isLoading={submitting}
                leftIcon={<Check className="w-3.5 h-3.5" />}
                className="min-h-[40px] px-5"
              >
                Create Group
              </Button>
            </div>
          </form>
        )}

        {/* Footer nav for Steps 1 & 2 */}
        {step < 3 && (
          <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-[#2B2363]">
            {step === 1 ? (
              <Button variant="ghost" size="sm" onClick={onClose} className="min-h-[40px]">
                Cancel
              </Button>
            ) : (
              <Button
                variant="outline"
                size="sm"
                leftIcon={<ArrowLeft className="w-3.5 h-3.5" />}
                onClick={() => setStep(1)}
                className="min-h-[40px]"
              >
                Back
              </Button>
            )}

            <Button
              variant="primary"
              size="sm"
              rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
              onClick={handleNext}
              className="min-h-[40px] px-4"
            >
              Continue
            </Button>
          </div>
        )}
      </div>
    </Modal>
  );
};
