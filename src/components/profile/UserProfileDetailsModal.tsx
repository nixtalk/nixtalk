import React from 'react';
import {
  X,
  Phone,
  Video,
  Ban,
  Flag,
  Flame,
  Clock,
  Calendar,
  Lock,
  Languages,
  Radio,
  Users,
  Award,
  Gift,
} from 'lucide-react';
import { collection, doc, getDocs, limit, onSnapshot, query, where } from 'firebase/firestore';
import { UserProfile } from '../../types';
import { Avatar } from '../common/Avatar';
import { Button } from '../common/Button';
import { Modal } from '../common/Modal';
import { Badge } from '../common/Badge';
import { SocialProfilesSection } from './SocialProfilesSection';
import { useUserPresence } from '../../hooks/useUserPresence';
import { db } from '../../lib/firebase';
import { checkMessagingPermission, MessagingPermissionDetails } from '../../lib/messagingService';
import { revokeConversationPermission, subscribePairRelationshipState } from '../../lib/invitationService';
import { subscribeFollowStatus, subscribeFollowerCounts } from '../../lib/followService';
import { filterProfileByFieldVisibility } from '../../lib/userService';
import { formatActiveTime } from '../../lib/activeSessionService';
import { ConversationInvitationComposer } from '../common/ConversationInvitationComposer';
import { PrestigeBadges } from '../economy/PrestigeBadges';
import { GiftPickerModal } from '../economy/GiftPickerModal';
import { useAuth } from '../../context/AuthContext';

interface StreamSummary {
  id: string;
  title: string;
  language: string;
  status: string;
  participantsCount: number;
}

interface UserProfileDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: UserProfile | null;
  currentUser: UserProfile;
  onStartCall?: (type: 'audio' | 'video') => void;
  onBlockToggle?: () => void;
  onReport?: () => void;
  iBlockedPartner?: boolean;
  partnerBlockedMe?: boolean;
  permissionStatus?: MessagingPermissionDetails | null;
  onPermissionChanged?: () => void;
}

export const UserProfileDetailsModal: React.FC<UserProfileDetailsModalProps> = ({
  isOpen,
  onClose,
  user,
  currentUser,
  onStartCall,
  onBlockToggle,
  onReport,
  iBlockedPartner = false,
  partnerBlockedMe = false,
  permissionStatus: externalPermissionStatus = null,
  onPermissionChanged,
}) => {
  const { refreshUserProfile } = useAuth();
  const targetUid = user?.uid || user?.id;
  const isMe = targetUid === currentUser.uid;
  const presence = useUserPresence(isMe ? undefined : targetUid);

  const [liveUser, setLiveUser] = React.useState<UserProfile | null>(user);
  const [fetchedPermission, setFetchedPermission] = React.useState<MessagingPermissionDetails | null>(null);
  const [callNotice, setCallNotice] = React.useState<string | null>(null);
  const [refreshKey, setRefreshKey] = React.useState(0);
  const [revokingPermission, setRevokingPermission] = React.useState(false);
  const [isFollowingTarget, setIsFollowingTarget] = React.useState(false);
  const [isFollowedByTarget, setIsFollowedByTarget] = React.useState(false);
  const [liveCounts, setLiveCounts] = React.useState({ followersCount: 0, followingCount: 0 });
  const [streams, setStreams] = React.useState<StreamSummary[]>([]);
  const [isGiftModalOpen, setIsGiftModalOpen] = React.useState(false);

  React.useEffect(() => {
    setLiveUser(user);
  }, [user]);

  React.useEffect(() => {
    if (
      !isOpen ||
      !targetUid ||
      targetUid === 'user_current' ||
      !currentUser?.uid ||
      currentUser.uid === 'user_current'
    ) {
      setIsFollowingTarget(false);
      setIsFollowedByTarget(false);
      setLiveCounts({ followersCount: 0, followingCount: 0 });
      return;
    }
    const unsubUser = onSnapshot(
      doc(db, 'users', targetUid),
      snap => {
        if (snap.exists()) {
          setLiveUser({ id: snap.id, ...(snap.data() as any) } as UserProfile);
        }
      },
      () => {}
    );
    const unsubFol1 = isMe
      ? () => {}
      : subscribeFollowStatus(currentUser.uid, targetUid, setIsFollowingTarget);
    const unsubFol2 = isMe
      ? () => {}
      : subscribeFollowStatus(targetUid, currentUser.uid, setIsFollowedByTarget);
    const unsubCounts = subscribeFollowerCounts(targetUid, setLiveCounts);

    return () => {
      unsubUser();
      unsubFol1();
      unsubFol2();
      unsubCounts();
    };
  }, [isOpen, targetUid, currentUser.uid, isMe]);

  React.useEffect(() => {
    if (
      !isOpen ||
      !targetUid ||
      targetUid === 'user_current' ||
      !currentUser?.uid ||
      currentUser.uid === 'user_current'
    ) {
      setStreams([]);
      return;
    }
    let active = true;
    getDocs(
      query(
        collection(db, 'rooms'),
        where('hostUserId', '==', targetUid),
        where('visibility', '==', 'public'),
        limit(8)
      )
    )
      .then(snap => {
        if (!active) return;
        const list = snap.docs
          .filter(d => {
            const data = d.data() as any;
            return (
              !d.id.startsWith('call_') &&
              data.category !== 'Private' &&
              data.purpose !== 'Private Call'
            );
          })
          .map(d => {
            const data = d.data() as any;
            return {
              id: d.id,
              title: data.title || 'Voice Room',
              language: data.language || 'Language',
              status: data.status || 'ended',
              participantsCount: data.participantsCount || 0,
            };
          });
        setStreams(list);
      })
      .catch(() => {
        if (active) setStreams([]);
      });
    return () => {
      active = false;
    };
  }, [isOpen, targetUid]);

  React.useEffect(() => {
    if (!isOpen || !targetUid || isMe) {
      setFetchedPermission(null);
      setCallNotice(null);
      return;
    }
    let mounted = true;
    checkMessagingPermission(targetUid)
      .then(res => {
        if (mounted) setFetchedPermission(res);
      })
      .catch(() => {});

    const unsubRel = subscribePairRelationshipState(currentUser.uid, targetUid, () => {
      checkMessagingPermission(targetUid)
        .then(res => {
          if (mounted) setFetchedPermission(res);
        })
        .catch(() => {});
    });

    return () => {
      mounted = false;
      unsubRel();
    };
  }, [isOpen, targetUid, isMe, currentUser.uid, refreshKey]);

  if (!user || !isOpen) return null;

  const rawProfile = liveUser || user;
  const { profile: filteredUser, visibleFields } = filterProfileByFieldVisibility(rawProfile, {
    viewerUid: currentUser.uid,
    isSelf: isMe,
    isFollower: isFollowingTarget,
    isMutual: isFollowingTarget && isFollowedByTarget,
    isBlocked: iBlockedPartner || partnerBlockedMe,
  });

  const isOnline = isMe
    ? currentUser.showOnlineStatus !== false
    : visibleFields.onlineStatus && presence.isOnline;

  // Prefer live fetched permission when refreshed; otherwise fall back to external status
  const effectivePerm = fetchedPermission || externalPermissionStatus;
  const isCallsBlocked =
    iBlockedPartner ||
    partnerBlockedMe ||
    (effectivePerm !== null && !effectivePerm.allowed);

  const handleCallAttempt = (type: 'audio' | 'video') => {
    if (isCallsBlocked) {
      const msg =
        effectivePerm?.reason ||
        (iBlockedPartner
          ? 'You have blocked this user. Unblock them to start voice or video calls.'
          : 'You cannot start voice or video calls with this user due to their privacy settings.');
      setCallNotice(msg);
      return;
    }
    onClose();
    onStartCall?.(type);
  };

  const displayName = filteredUser.displayName || filteredUser.name || 'Language Learner';
  const handle = filteredUser.username
    ? `@${filteredUser.username}`
    : `@${displayName.toLowerCase().replace(/\s+/g, '_')}`;

  const activeStreams = streams.filter(s => s.status === 'active');
  const pastStreams = streams.filter(s => s.status !== 'active').slice(0, 3);
  const followersNum = liveCounts.followersCount || filteredUser.followersCount || 0;
  const followingNum = liveCounts.followingCount || filteredUser.followingCount || 0;

  const formatJoinedDate = (ts: any): string => {
    if (!ts) return 'Recent Polyglot';
    let date: Date;
    if (ts.toDate) date = ts.toDate();
    else if (ts.seconds) date = new Date(ts.seconds * 1000);
    else if (typeof ts === 'string') date = new Date(ts);
    else date = new Date();
    return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="User Profile" maxWidth="md" hideHeader noPadding>
      <div className="relative overflow-hidden bg-white dark:bg-[#130F35] text-slate-900 dark:text-white">
        {/* Top Cover Banner */}
        <div className="h-28 sm:h-32 bg-linear-to-r from-[#7958F5] via-[#5B36EC] to-[#3878F6] relative p-4 flex items-start justify-between">
          <div className="flex items-center gap-2 flex-wrap">
            {visibleFields.country && (
              <Badge variant="primary" className="bg-white/20 text-white backdrop-blur-md border-0 text-[10px] font-bold">
                {filteredUser.countryName ? `${filteredUser.countryFlag || '🌍'} ${filteredUser.countryName}` : 'NixTalk Community'}
              </Badge>
            )}
            {visibleFields.onlineStatus && (
              <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold backdrop-blur-md ${
                isOnline
                  ? 'bg-emerald-500/25 text-emerald-100 border border-emerald-300/40'
                  : 'bg-slate-900/40 text-slate-200 border border-white/15'
              }`}>
                <span className={`w-1.5 h-1.5 rounded-full ${isOnline ? 'bg-emerald-400 animate-pulse' : 'bg-slate-400'}`} />
                {isOnline ? 'Online' : 'Offline'}
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-full bg-black/25 text-white hover:bg-black/45 transition-colors cursor-pointer min-w-[44px] min-h-[44px] flex items-center justify-center shrink-0"
            aria-label="Close profile"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Profile Identity Info Header */}
        <div className="px-4 sm:px-6 pb-6 pt-0 relative">
          <div className="flex items-end justify-between gap-3 -mt-11 sm:-mt-12 mb-4">
            <div className="relative shrink-0">
              <Avatar
                src={filteredUser.photoURL || filteredUser.avatar}
                name={displayName}
                size="xl"
                isOnline={isOnline}
                className="ring-4 ring-white dark:ring-[#130F35] shadow-xl"
              />
            </div>

            {!isMe && (
              <div className="flex items-center gap-2 flex-wrap justify-end">
                <Button
                  variant="outline"
                  size="sm"
                  leftIcon={isCallsBlocked ? <Lock className="w-3.5 h-3.5 text-amber-500" /> : <Phone className="w-3.5 h-3.5" />}
                  onClick={() => handleCallAttempt('audio')}
                  className={`text-xs min-h-[44px] sm:min-h-[36px] px-3.5 ${isCallsBlocked ? 'opacity-65 border-amber-500/40 text-slate-500 dark:text-slate-400 cursor-not-allowed' : ''}`}
                  title={isCallsBlocked ? 'Voice calls restricted by privacy settings' : 'Start Voice Call'}
                >
                  Call
                </Button>
                <Button
                  variant={isCallsBlocked ? 'outline' : 'primary'}
                  size="sm"
                  leftIcon={isCallsBlocked ? <Lock className="w-3.5 h-3.5 text-amber-500" /> : <Video className="w-3.5 h-3.5" />}
                  onClick={() => handleCallAttempt('video')}
                  className={`text-xs min-h-[44px] sm:min-h-[36px] px-3.5 ${isCallsBlocked ? 'opacity-65 border-amber-500/40 text-slate-500 dark:text-slate-400 cursor-not-allowed' : ''}`}
                  title={isCallsBlocked ? 'Video calls restricted by privacy settings' : 'Start Video Call'}
                >
                  Video
                </Button>
                {!iBlockedPartner && !partnerBlockedMe && targetUid && (
                  <Button
                    variant="outline"
                    size="sm"
                    leftIcon={<Gift className="w-3.5 h-3.5 text-amber-500" />}
                    onClick={() => setIsGiftModalOpen(true)}
                    className="text-xs min-h-[44px] sm:min-h-[36px] px-3.5"
                    title="Send Virtual Gift"
                  >
                    Gift
                  </Button>
                )}
              </div>
            )}
          </div>

          {callNotice && (
            <div className="mb-3 p-3 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-800 dark:text-amber-300 text-xs flex items-start gap-2 animate-in fade-in">
              <Lock className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
              <span className="flex-1 font-medium leading-relaxed">{callNotice}</span>
              <button
                type="button"
                onClick={() => setCallNotice(null)}
                className="text-amber-600 dark:text-amber-400 hover:opacity-75 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          {!isMe && !iBlockedPartner && !partnerBlockedMe && targetUid && effectivePerm && !effectivePerm.allowed && effectivePerm.canSendInvitation !== false && (
            <div className="mb-3">
              <ConversationInvitationComposer
                currentUser={currentUser}
                targetUser={{
                  uid: targetUid,
                  displayName,
                  photoURL: filteredUser.photoURL || filteredUser.avatar || '',
                }}
                permissionDetails={effectivePerm}
                compact
                onPermissionChanged={() => {
                  setRefreshKey(k => k + 1);
                  onPermissionChanged?.();
                }}
              />
            </div>
          )}

          {!isMe && !iBlockedPartner && !partnerBlockedMe && targetUid && effectivePerm?.allowed && effectivePerm.permissionSource === 'invitation_permission' && (
            <div className="mb-3 p-3 rounded-2xl bg-slate-50 dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="text-slate-600 dark:text-slate-300">
                Connected via private invitation
              </span>
              <Button
                variant="outline"
                size="sm"
                isLoading={revokingPermission}
                onClick={async () => {
                  setRevokingPermission(true);
                  try {
                    await revokeConversationPermission(targetUid, currentUser);
                    setCallNotice('Private chat permission revoked.');
                    setRefreshKey(k => k + 1);
                    onPermissionChanged?.();
                  } catch (err: any) {
                    setCallNotice(err?.message || 'Failed to revoke permission.');
                  } finally {
                    setRevokingPermission(false);
                  }
                }}
                className="text-xs border-rose-300/60 text-rose-600 dark:text-rose-400 shrink-0"
              >
                Revoke Chat Permission
              </Button>
            </div>
          )}

          <div className="space-y-1">
            <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
              {displayName}
            </h2>
            <p className="text-xs font-semibold text-slate-400 font-mono">{handle}</p>
            <PrestigeBadges profile={filteredUser} compact className="pt-1" />
          </div>

          {!isMe && rawProfile.profileVisibility === 'private' ? (
            <div className="mt-4 p-5 rounded-2xl bg-slate-50 dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] text-center space-y-2">
              <Lock className="w-7 h-7 mx-auto text-slate-400" />
              <h4 className="text-sm font-bold text-slate-900 dark:text-white">Private Profile</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                This learner has set their profile visibility to Private. Bio, activity stats, languages, and social links are hidden.
              </p>
            </div>
          ) : (
            <>
              {/* Bio */}
              {visibleFields.bio && (
                filteredUser.bio ? (
                  <p className="mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-[#18143F] p-3.5 rounded-2xl border border-slate-100 dark:border-[#2B2363]">
                    "{filteredUser.bio}"
                  </p>
                ) : (
                  <p className="mt-3 text-xs italic text-slate-400">No bio provided yet.</p>
                )
              )}

              {/* Followers & Following */}
              {(visibleFields.followers || visibleFields.following) && (
                <div className="grid grid-cols-2 gap-2 mt-4">
                  {visibleFields.followers && (
                    <div className="p-2.5 rounded-2xl bg-slate-50 dark:bg-[#18143F] border border-slate-100 dark:border-[#2B2363] text-center">
                      <span className="text-sm font-extrabold text-slate-900 dark:text-white tabular-nums">
                        {followersNum}
                      </span>
                      <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        Followers
                      </span>
                    </div>
                  )}
                  {visibleFields.following && (
                    <div className="p-2.5 rounded-2xl bg-slate-50 dark:bg-[#18143F] border border-slate-100 dark:border-[#2B2363] text-center">
                      <span className="text-sm font-extrabold text-slate-900 dark:text-white tabular-nums">
                        {followingNum}
                      </span>
                      <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        Following
                      </span>
                    </div>
                  )}
                </div>
              )}

              {/* Practice & Lifetime Stats Row */}
              {(visibleFields.learningStreak || visibleFields.practiceTime || visibleFields.lifetimeStats) && (
                <div className="grid grid-cols-3 gap-2 mt-3">
                  {visibleFields.learningStreak && (
                    <div className="p-3 rounded-2xl bg-slate-50 dark:bg-[#18143F] border border-slate-100 dark:border-[#2B2363] text-center">
                      <div className="flex items-center justify-center gap-1 text-amber-500 mb-1">
                        <Flame className="w-4 h-4 fill-current" />
                        <span className="text-sm font-black tabular-nums">{filteredUser.streakDays || 0}</span>
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Day Streak</span>
                    </div>
                  )}

                  {visibleFields.practiceTime && (
                    <div className="p-3 rounded-2xl bg-slate-50 dark:bg-[#18143F] border border-slate-100 dark:border-[#2B2363] text-center">
                      <div className="flex items-center justify-center gap-1 text-[#7958F5] mb-1">
                        <Clock className="w-4 h-4" />
                        <span className="text-sm font-black tabular-nums">
                          {filteredUser.totalActiveTimeMillis
                            ? formatActiveTime(filteredUser.totalActiveTimeMillis)
                            : `${filteredUser.hoursSpoken || 0}h`}
                        </span>
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Practice</span>
                    </div>
                  )}

                  {visibleFields.lifetimeStats && (
                    <div className="p-3 rounded-2xl bg-slate-50 dark:bg-[#18143F] border border-slate-100 dark:border-[#2B2363] text-center">
                      <div className="flex items-center justify-center gap-1 text-emerald-500 mb-1">
                        <Calendar className="w-4 h-4" />
                        <span className="text-xs font-bold">{formatJoinedDate(filteredUser.createdAt || filteredUser.joinedDate)}</span>
                      </div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Joined</span>
                    </div>
                  )}
                </div>
              )}

              {/* Streaming Status & Past Streams */}
              {(visibleFields.streamingStatus || visibleFields.pastStreams) && streams.length > 0 && (
                <div className="mt-4 p-3 rounded-2xl bg-slate-50 dark:bg-[#18143F] border border-slate-100 dark:border-[#2B2363] space-y-2">
                  {visibleFields.streamingStatus && activeStreams.length > 0 && (
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="inline-flex items-center gap-1.5 font-semibold text-rose-500">
                        <Radio className="w-3.5 h-3.5 animate-pulse" />
                        Live in "{activeStreams[0].title}"
                      </span>
                      <span className="text-[11px] text-slate-400 inline-flex items-center gap-1">
                        <Users className="w-3 h-3" /> {activeStreams[0].participantsCount}
                      </span>
                    </div>
                  )}
                  {visibleFields.pastStreams && pastStreams.length > 0 && (
                    <div className="space-y-1">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                        <Award className="w-3 h-3 text-[#7958F5]" /> Recent Rooms Hosted
                      </span>
                      {pastStreams.map(st => (
                        <div key={st.id} className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-300">
                          <span className="truncate">{st.title}</span>
                          <span className="text-[10px] text-slate-400 shrink-0 ml-2">{st.language}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Languages Portfolio */}
              {(visibleFields.nativeLanguage || visibleFields.learningLanguage) && (
                <div className="mt-5 space-y-3">
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-1.5">
                    <Languages className="w-4 h-4 text-[#7958F5]" />
                    Language Portfolio
                  </h4>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {visibleFields.nativeLanguage && (
                      <div className="p-3 rounded-2xl bg-slate-50 dark:bg-[#18143F] border border-slate-100 dark:border-[#2B2363]">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">
                          Native Speaks
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {filteredUser.nativeLanguages && filteredUser.nativeLanguages.length > 0 ? (
                            filteredUser.nativeLanguages.map((lang, idx) => (
                              <span key={idx} className="px-2.5 py-1 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-bold flex items-center gap-1">
                                <span>💬</span> {lang}
                              </span>
                            ))
                          ) : (
                            <span className="text-xs text-slate-400">English</span>
                          )}
                        </div>
                      </div>
                    )}

                    {visibleFields.learningLanguage && (
                      <div className="p-3 rounded-2xl bg-slate-50 dark:bg-[#18143F] border border-slate-100 dark:border-[#2B2363]">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">
                          Currently Learning
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {filteredUser.learningLanguages && filteredUser.learningLanguages.length > 0 ? (
                            filteredUser.learningLanguages.map((lang, idx) => {
                              const lvl = filteredUser.proficiencyLevels?.[lang] || 'Intermediate';
                              return (
                                <span key={idx} className="px-2.5 py-1 rounded-xl bg-[#7958F5]/10 text-[#7958F5] text-xs font-bold flex items-center gap-1">
                                  <span>🎯</span> {lang} <span className="opacity-75 font-normal">({lvl})</span>
                                </span>
                              );
                            })
                          ) : (
                            <span className="text-xs text-slate-400">Spanish</span>
                          )}
                        </div>
                      </div>
                    )}
                  </div>

                  {(filteredUser.learningGoals?.length || filteredUser.interests?.length) ? (
                    <div className="p-3 rounded-2xl bg-slate-50 dark:bg-[#18143F] border border-slate-100 dark:border-[#2B2363] space-y-1.5">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                        Interests & Conversation Topics
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {[...(filteredUser.learningGoals || []), ...(filteredUser.interests || [])].map((item, idx) => (
                          <span key={idx} className="px-2.5 py-0.5 rounded-lg bg-slate-200/60 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-[11px] font-medium">
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  ) : null}
                </div>
              )}

              <div className="mt-5">
                <SocialProfilesSection socialLinks={filteredUser.socialLinks} isOwner={isMe} />
              </div>
            </>
          )}

          {!isMe && (
            <div className="mt-6 pt-4 border-t border-slate-100 dark:border-[#2B2363] flex flex-wrap items-center justify-between gap-3">
              <Button
                variant="outline"
                size="sm"
                leftIcon={<Ban className="w-3.5 h-3.5" />}
                onClick={() => {
                  onClose();
                  onBlockToggle?.();
                }}
                className={`text-xs min-h-[44px] sm:min-h-[36px] ${iBlockedPartner ? 'border-emerald-500/30 text-emerald-500 hover:bg-emerald-50' : 'border-rose-200 text-rose-500 hover:bg-rose-50'}`}
              >
                {iBlockedPartner ? 'Unblock User' : 'Block User'}
              </Button>

              <Button
                variant="ghost"
                size="sm"
                leftIcon={<Flag className="w-3.5 h-3.5 text-amber-500" />}
                onClick={() => {
                  onClose();
                  onReport?.();
                }}
                className="text-xs min-h-[44px] sm:min-h-[36px] text-slate-500 hover:text-amber-600"
              >
                Report User
              </Button>
            </div>
          )}
        </div>
      </div>

      {!isMe && targetUid && (
        <GiftPickerModal
          isOpen={isGiftModalOpen}
          onClose={() => setIsGiftModalOpen(false)}
          contextType={filteredUser.creatorStatus === 'approved' ? 'creator_profile' : 'user_profile'}
          contextId={targetUid}
          recipients={[{ uid: targetUid, name: displayName }]}
          initialRecipientUid={targetUid}
          onGiftSent={() => void refreshUserProfile()}
        />
      )}
    </Modal>
  );
};
