import React, { useState, useEffect } from 'react';
import {
  X,
  UserPlus,
  UserCheck,
  MessageSquare,
  ShieldAlert,
  Ban,
  Clock,
  Calendar,
  Sparkles,
  BookOpen,
  Award,
  Globe,
  Plus,
  Tv,
  ChevronRight,
  Flame,
  CheckCircle2,
  Lock,
  Gift,
} from 'lucide-react';
import { UserProfile } from '../../types';
import { Avatar } from './Avatar';
import { Button } from './Button';
import { Badge } from './Badge';
import { getUserProfile, reportUser, filterProfileByFieldVisibility } from '../../lib/userService';
import { checkMessagingPermission, MessagingPermissionDetails } from '../../lib/messagingService';
import { revokeConversationPermission, subscribePairRelationshipState } from '../../lib/invitationService';
import { ConversationInvitationComposer } from './ConversationInvitationComposer';
import {
  followUser,
  unfollowUser,
  blockUser,
  unblockUser,
  subscribeFollowStatus,
  subscribeFollowerCounts,
  subscribeBlockedUsers,
} from '../../lib/followService';
import {
  subscribeUserActiveStories,
  publishStory,
  deleteStory,
  uploadStoryMedia,
  UserStory,
} from '../../lib/storyService';
import {
  getOptimizedCloudinaryUrl,
  getOptimizedCloudinaryVideoPoster,
} from '../../lib/cloudinaryUrl';
import { formatActiveTime } from '../../lib/activeSessionService';
import { SocialProfilesSection } from '../profile/SocialProfilesSection';
import { hasSocialLinks } from '../../lib/socialLinks';
import { useUserPresence } from '../../hooks/useUserPresence';
import { PrestigeBadges } from '../economy/PrestigeBadges';
import { GiftPickerModal } from '../economy/GiftPickerModal';
import { useAuth } from '../../context/AuthContext';

interface ParticipantProfileModalProps {
  participantUid: string | null;
  currentUserId: string;
  currentUserProfile: UserProfile;
  fallbackProfile?: Partial<UserProfile>;
  roomRole?: 'Host' | 'Co-Host' | 'Moderator' | 'Speaker' | 'Listener';
  roomId?: string;
  isOpen: boolean;
  onClose: () => void;
  onOpenDirectMessage: (targetUser: UserProfile) => void;
}

export const ParticipantProfileModal: React.FC<ParticipantProfileModalProps> = ({
  participantUid,
  currentUserId,
  currentUserProfile,
  fallbackProfile,
  roomRole = 'Listener',
  roomId,
  isOpen,
  onClose,
  onOpenDirectMessage,
}) => {
  const { refreshUserProfile } = useAuth();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  const isMe = participantUid === currentUserId;
  const presence = useUserPresence(isMe ? undefined : (participantUid || undefined));
  const isOnline = isMe ? (currentUserProfile.showOnlineStatus !== false) : presence.isOnline;

  // Social Graph State
  const [isFollowing, setIsFollowing] = useState(false);
  const [isFollowedByTarget, setIsFollowedByTarget] = useState(false);
  const [isBlocked, setIsBlocked] = useState(false);
  const [counts, setCounts] = useState({ followersCount: 0, followingCount: 0 });
  const [followSubmitting, setFollowSubmitting] = useState(false);

  // Unified communication permission & inline notification state
  const [commPermission, setCommPermission] = useState<MessagingPermissionDetails | null>(null);
  const [privacyNotice, setPrivacyNotice] = useState<string | null>(null);
  const [permRefreshKey, setPermRefreshKey] = useState(0);
  const [revokingPermission, setRevokingPermission] = useState(false);

  const showPrivacyNotice = (msg: string) => {
    setPrivacyNotice(msg);
    setTimeout(() => {
      setPrivacyNotice(prev => (prev === msg ? null : prev));
    }, 4500);
  };

  // Stories
  const [stories, setStories] = useState<UserStory[]>([]);
  const [selectedStoryIndex, setSelectedStoryIndex] = useState<number | null>(null);
  const [isCreateStoryOpen, setIsCreateStoryOpen] = useState(false);
  const [newStoryContent, setNewStoryContent] = useState('');
  const [newStoryMediaUrl, setNewStoryMediaUrl] = useState('');
  const [newStoryMediaMeta, setNewStoryMediaMeta] = useState<{ publicId?: string; resourceType?: string } | undefined>(undefined);
  const [isUploadingStoryMedia, setIsUploadingStoryMedia] = useState(false);
  const [storyUploadError, setStoryUploadError] = useState<string | null>(null);
  const [newStoryBgColor, setNewStoryBgColor] = useState('#7958F5');
  const [isPublishingStory, setIsPublishingStory] = useState(false);

  // Safety & Moderation
  const [showReportModal, setShowReportModal] = useState(false);
  const [reportReason, setReportReason] = useState('Inappropriate Speech');
  const [reportDetails, setReportDetails] = useState('');
  const [reportSuccess, setReportSuccess] = useState(false);
  const [isGiftModalOpen, setIsGiftModalOpen] = useState(false);

  const isSelf = participantUid === currentUserId;

  // 1. Fetch Participant Profile
  useEffect(() => {
    if (!isOpen || !participantUid) {
      setProfile(null);
      setLoading(false);
      return;
    }

    const buildFallback = (): UserProfile => ({
      uid: participantUid,
      displayName: fallbackProfile?.displayName || fallbackProfile?.name || 'NixTalk Member',
      name: fallbackProfile?.name || fallbackProfile?.displayName || 'NixTalk Member',
      username: fallbackProfile?.username,
      photoURL: fallbackProfile?.photoURL || fallbackProfile?.avatar || '',
      avatar: fallbackProfile?.avatar || fallbackProfile?.photoURL || '',
      bio: fallbackProfile?.bio || '',
      countryCode: fallbackProfile?.countryCode || '',
      countryFlag: fallbackProfile?.countryFlag || '',
      onboardingCompleted: true,
      nativeLanguages: fallbackProfile?.nativeLanguages || ['English'],
      learningLanguages: fallbackProfile?.learningLanguages || ['Spanish'],
      proficiencyLevels: fallbackProfile?.proficiencyLevels || {},
      learningGoals: fallbackProfile?.learningGoals || ['Fluency'],
      interests: fallbackProfile?.interests || ['Language Practice'],
      hoursSpoken: fallbackProfile?.hoursSpoken || 0,
      streakDays: fallbackProfile?.streakDays || 0,
      showOnlineStatus: fallbackProfile?.showOnlineStatus,
      profileVisibility: fallbackProfile?.profileVisibility || 'public',
      messagePrivacy: fallbackProfile?.messagePrivacy || 'everyone',
    });

    if ((!currentUserId || currentUserId === 'user_current') && fallbackProfile) {
      setProfile(buildFallback());
      setLoading(false);
      return;
    }

    setLoading(true);
    let isMounted = true;

    getUserProfile(participantUid)
      .then(p => {
        if (!isMounted) return;
        setProfile(p || buildFallback());
      })
      .catch(() => {
        if (!isMounted) return;
        setProfile(buildFallback());
      })
      .finally(() => {
        if (isMounted) {
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [isOpen, participantUid, currentUserId, fallbackProfile]);

  // 2. Real-time Followers, Following, Blocks, Permissions & Stories listeners
  useEffect(() => {
    if (!isOpen || !participantUid || !currentUserId || currentUserId === 'user_current') {
      setIsFollowing(false);
      setIsFollowedByTarget(false);
      setIsBlocked(false);
      setCounts({ followersCount: 0, followingCount: 0 });
      setStories([]);
      setCommPermission(null);
      setPrivacyNotice(null);
      return;
    }

    // Follow status listener (current user -> target)
    const unsubFollow = subscribeFollowStatus(currentUserId, participantUid, isFol => {
      setIsFollowing(isFol);
    });

    // Reverse follow status (target -> current user) for 'partners' visibility
    const unsubReverseFollow = subscribeFollowStatus(participantUid, currentUserId, isRevFol => {
      setIsFollowedByTarget(isRevFol);
    });

    // Counts listener
    const unsubCounts = subscribeFollowerCounts(participantUid, c => {
      setCounts(c);
    });

    // Block status listener
    const unsubBlocks = subscribeBlockedUsers(currentUserId, blockedUids => {
      setIsBlocked(blockedUids.includes(participantUid));
    });

    // Stories listener
    const unsubStories = subscribeUserActiveStories(participantUid, activeStories => {
      setStories(activeStories);
    });

    return () => {
      unsubFollow();
      unsubReverseFollow();
      unsubCounts();
      unsubBlocks();
      unsubStories();
    };
  }, [isOpen, participantUid, currentUserId]);

  // 3. Re-evaluate unified communication permission whenever modal opens or social/block state changes
  useEffect(() => {
    if (!isOpen || !participantUid || participantUid === currentUserId) {
      setCommPermission(null);
      return;
    }
    let mounted = true;
    const evaluate = () => {
      checkMessagingPermission(participantUid)
        .then(res => {
          if (mounted) setCommPermission(res);
        })
        .catch(() => {
          if (mounted) {
            setCommPermission({
              allowed: false,
              status: 'recipient_restricted',
              reason: 'Direct communication is currently unavailable.',
              policy: 'nobody',
            });
          }
        });
    };
    evaluate();
    const unsubRel =
      currentUserId && currentUserId !== 'user_current'
        ? subscribePairRelationshipState(currentUserId, participantUid, () => {
            evaluate();
          })
        : () => {};
    return () => {
      mounted = false;
      unsubRel();
    };
  }, [isOpen, participantUid, currentUserId, isFollowing, isFollowedByTarget, isBlocked, permRefreshKey]);

  // Body scroll lock effect
  useEffect(() => {
    if (isOpen && participantUid) {
      const originalStyle = window.getComputedStyle(document.body).overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = originalStyle;
      };
    }
  }, [isOpen, participantUid]);

  if (!isOpen || !participantUid) return null;

  const handleToggleFollow = async () => {
    if (isSelf || followSubmitting || !profile) return;
    setFollowSubmitting(true);
    try {
      if (isFollowing) {
        await unfollowUser(currentUserId, participantUid);
      } else {
        await followUser(currentUserId, currentUserProfile, participantUid, profile);
      }
    } catch (err) {
      console.error('Failed to toggle follow state:', err);
    } finally {
      setFollowSubmitting(false);
    }
  };

  const handleToggleBlock = async () => {
    if (isSelf || !profile) return;
    try {
      if (isBlocked) {
        await unblockUser(currentUserId, participantUid);
      } else {
        await blockUser(currentUserId, participantUid, profile.displayName || 'User');
      }
    } catch (err) {
      console.error('Failed to toggle block:', err);
    }
  };

  const handleSendReport = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!profile) return;
    try {
      await reportUser({
        reporterId: currentUserId,
        reportedUserId: participantUid,
        reportedUserName: profile.displayName || 'User',
        roomId,
        reason: reportReason,
        details: reportDetails,
      });
      setReportSuccess(true);
      setTimeout(() => {
        setReportSuccess(false);
        setShowReportModal(false);
      }, 1500);
    } catch (err) {
      console.error('Report submission failed:', err);
    }
  };

  const handleStoryFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file || !currentUserProfile?.uid) return;
    setStoryUploadError(null);
    setIsUploadingStoryMedia(true);
    try {
      const uploaded = await uploadStoryMedia(file, currentUserProfile.uid);
      setNewStoryMediaUrl(uploaded.downloadURL);
      setNewStoryMediaMeta({
        publicId: uploaded.publicId,
        resourceType: uploaded.resourceType,
      });
    } catch (err: any) {
      setStoryUploadError(err?.message || 'Story upload failed. You can still paste an image URL or post text.');
    } finally {
      setIsUploadingStoryMedia(false);
    }
  };

  const handlePublishStorySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStoryContent.trim() || !currentUserProfile) return;
    setIsPublishingStory(true);
    try {
      await publishStory(
        currentUserProfile,
        newStoryContent,
        newStoryMediaUrl,
        newStoryBgColor,
        newStoryMediaMeta
      );
      setNewStoryContent('');
      setNewStoryMediaUrl('');
      setNewStoryMediaMeta(undefined);
      setStoryUploadError(null);
      setIsCreateStoryOpen(false);
    } catch (err) {
      console.error('Publish story failed:', err);
    } finally {
      setIsPublishingStory(false);
    }
  };

  const handleOpenDM = async () => {
    if (!profile) return;

    const perm = await checkMessagingPermission(profile.uid);
    setCommPermission(perm);

    if (!perm.allowed) {
      showPrivacyNotice(
        perm.reason ||
          'You cannot view chats, send messages, or start voice/video calls with this user due to their privacy settings.'
      );
      return;
    }

    onClose();
    onOpenDirectMessage(profile);
  };

  const handleRevokePermission = async () => {
    if (!profile || revokingPermission) return;
    setRevokingPermission(true);
    try {
      await revokeConversationPermission(profile.uid, {
        uid: currentUserId,
        displayName: currentUserProfile.displayName || currentUserProfile.name || 'NixTalk Member',
        photoURL: currentUserProfile.photoURL || currentUserProfile.avatar || '',
      });
      showPrivacyNotice('Private chat permission revoked. Existing message history stays read-only.');
      setPermRefreshKey(k => k + 1);
    } catch (err: any) {
      showPrivacyNotice(err?.message || 'Failed to revoke conversation permission.');
    } finally {
      setRevokingPermission(false);
    }
  };

  const isCommRestricted =
    !isSelf && (isBlocked || (commPermission !== null && !commPermission.allowed));

  const visibilityResult = profile
    ? filterProfileByFieldVisibility(profile, {
        viewerUid: currentUserId,
        isSelf,
        isFollower: isFollowing,
        isMutual: isFollowing && isFollowedByTarget,
        isBlocked,
      })
    : null;
  const visibleProfile = visibilityResult?.profile || profile;
  const visibleFields = visibilityResult?.visibleFields;

  const isProfileHiddenByVisibility =
    !isSelf &&
    profile !== null &&
    (profile.profileVisibility === 'private' ||
      (profile.profileVisibility === 'partners' && !isFollowing && !isFollowedByTarget));

  const formattedJoinedDate = profile?.createdAt
    ? new Date(profile.createdAt.seconds ? profile.createdAt.seconds * 1000 : profile.createdAt).toLocaleDateString(undefined, {
        month: 'short',
        year: 'numeric',
      })
    : 'Recently Joined';

  return (
    <>
      {/* Profile Modal Backdrop */}
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200"
        onClick={onClose}
      >
        <div
          className="relative w-full max-w-md sm:max-w-lg max-h-[90dvh] sm:max-h-[85dvh] flex flex-col overflow-hidden rounded-3xl bg-white dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] shadow-2xl animate-in zoom-in-95 duration-200 pb-safe"
          onClick={e => e.stopPropagation()}
        >
          {/* Floating Close Button */}
          <button
            onClick={onClose}
            className="absolute top-3 right-3 p-2 rounded-full bg-black/30 text-white hover:bg-black/50 transition-colors cursor-pointer z-20 min-w-[44px] min-h-[44px] sm:min-w-[36px] sm:min-h-[36px] flex items-center justify-center"
            title="Close profile"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Scrollable Profile Content Body */}
          <div className="flex-1 min-h-0 overflow-y-auto scroll-touch">
            {/* Top Banner Accent */}
            <div className="h-20 sm:h-24 w-full bg-gradient-to-r from-[#7958F5] via-[#a085ff] to-[#24C58A]" />

            <div className="px-4 sm:px-6 pt-3 pb-6 space-y-4 sm:space-y-5">
            {loading ? (
              <div className="py-12 text-center text-slate-400 space-y-2">
                <div className="w-8 h-8 mx-auto border-2 border-[#7958F5] border-t-transparent rounded-full animate-spin" />
                <p className="text-xs">Loading profile...</p>
              </div>
            ) : !profile ? (
              <div className="py-8 text-center text-slate-400">
                <p className="text-sm font-semibold">User profile not found</p>
              </div>
            ) : (
              <>
                {/* Header User Details */}
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div className="flex items-end gap-3 min-w-0">
                    {/* Story Ring Avatar */}
                    <div className="relative group shrink-0 -mt-12 sm:-mt-14 z-10">
                      <div
                        className={`p-1 rounded-full cursor-pointer transition-transform hover:scale-105 ${
                          stories.length > 0
                            ? 'bg-gradient-to-tr from-amber-400 via-rose-500 to-[#7958F5] shadow-lg shadow-purple-500/20'
                            : ''
                        }`}
                        onClick={() => {
                          if (stories.length > 0) setSelectedStoryIndex(0);
                        }}
                      >
                        <Avatar
                          src={profile.photoURL || profile.avatar}
                          name={profile.displayName}
                          size="xl"
                          isOnline={isOnline}
                          className="border-4 border-white dark:border-[#130F35]"
                        />
                      </div>

                      {stories.length > 0 && (
                        <span className="absolute -bottom-1 right-1 px-1.5 py-0.5 rounded-full bg-rose-500 text-white text-[10px] font-bold shadow">
                          {stories.length} Story
                        </span>
                      )}
                    </div>

                    <div className="space-y-0.5 min-w-0">
                      <div className="flex items-center gap-2">
                        <h3 className="text-xl font-bold text-slate-900 dark:text-white leading-tight">
                          {profile.displayName}
                        </h3>
                        {(visibleFields?.onlineStatus ?? true) && isOnline && (
                          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 ring-2 ring-white dark:ring-[#130F35]" title="Online" />
                        )}
                      </div>

                      <p className="text-xs font-medium text-slate-400">
                        {profile.username ? `@${profile.username}` : `@${profile.uid.substring(0, 8)}`}
                      </p>

                      <div className="flex items-center gap-2 pt-1">
                        <Badge variant="primary">
                          {roomRole}
                        </Badge>
                        <span className="text-[11px] text-slate-400 flex items-center gap-1 font-medium">
                          <Calendar className="w-3 h-3 text-slate-400" />
                          <span>Member {formattedJoinedDate}</span>
                        </span>
                      </div>
                      <PrestigeBadges profile={profile} compact className="pt-1" />
                    </div>
                  </div>

                  {/* Primary Action Button (Follow / Edit Story) */}
                  {!isSelf ? (
                    <div className="flex items-center gap-2">
                      <Button
                        variant={isFollowing ? 'outline' : 'primary'}
                        size="sm"
                        leftIcon={isFollowing ? <UserCheck className="w-4 h-4 text-emerald-500" /> : <UserPlus className="w-4 h-4" />}
                        onClick={handleToggleFollow}
                        disabled={followSubmitting || isBlocked}
                      >
                        {isFollowing ? 'Following' : 'Follow'}
                      </Button>

                      <Button
                        variant={isCommRestricted ? 'outline' : 'accent'}
                        size="sm"
                        leftIcon={isCommRestricted ? <Lock className="w-4 h-4 text-amber-500" /> : <MessageSquare className="w-4 h-4" />}
                        onClick={handleOpenDM}
                        className={isCommRestricted ? 'opacity-75 border-amber-500/40 text-slate-500 dark:text-slate-400 hover:bg-amber-500/10 cursor-not-allowed' : ''}
                        title={isCommRestricted ? 'Messaging & calls restricted by privacy settings' : 'Message'}
                      >
                        {isCommRestricted ? 'Locked' : 'Message'}
                      </Button>

                      {!isBlocked && (
                        <Button
                          variant="outline"
                          size="sm"
                          leftIcon={<Gift className="w-4 h-4 text-amber-500" />}
                          onClick={() => setIsGiftModalOpen(true)}
                          title="Send Virtual Gift"
                        >
                          Gift
                        </Button>
                      )}
                    </div>
                  ) : (
                    <Button
                      variant="outline"
                      size="sm"
                      leftIcon={<Plus className="w-4 h-4 text-[#7958F5]" />}
                      onClick={() => setIsCreateStoryOpen(true)}
                    >
                      Post Story
                    </Button>
                  )}
                </div>

                {/* Non-blocking privacy notification toast inside modal */}
                {privacyNotice && (
                  <div className="p-3 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-800 dark:text-amber-300 text-xs flex items-start gap-2.5 animate-in fade-in slide-in-from-top-1">
                    <Lock className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                    <span className="flex-1 font-medium leading-relaxed">{privacyNotice}</span>
                    <button
                      type="button"
                      onClick={() => setPrivacyNotice(null)}
                      className="text-amber-600 dark:text-amber-400 hover:opacity-75 cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}

                {/* Pair-scoped Conversation Invitation Composer OR Revoke Chat Permission */}
                {!isSelf && !isBlocked && commPermission && !commPermission.allowed && commPermission.canSendInvitation !== false && (
                  <ConversationInvitationComposer
                    currentUser={currentUserProfile}
                    targetUser={{
                      uid: profile.uid,
                      displayName: profile.displayName || 'NixTalk Member',
                      photoURL: profile.photoURL || profile.avatar || '',
                    }}
                    permissionDetails={commPermission}
                    compact
                    onPermissionChanged={() => setPermRefreshKey(k => k + 1)}
                    onAcceptedOpenChat={() => {
                      onClose();
                      onOpenDirectMessage(profile);
                    }}
                  />
                )}

                {!isSelf && !isBlocked && commPermission?.allowed && commPermission.permissionSource === 'invitation_permission' && (
                  <div className="p-3 rounded-2xl bg-slate-50 dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] flex items-center justify-between gap-2 text-xs">
                    <span className="text-slate-600 dark:text-slate-300">
                      Connected via private conversation invitation
                    </span>
                    <Button
                      variant="outline"
                      size="sm"
                      isLoading={revokingPermission}
                      onClick={handleRevokePermission}
                      className="text-xs border-rose-300/60 text-rose-600 dark:text-rose-400 shrink-0"
                    >
                      Revoke Chat Permission
                    </Button>
                  </div>
                )}

                {isProfileHiddenByVisibility ? (
                  <div className="p-5 rounded-2xl bg-slate-50 dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] text-center space-y-2">
                    <div className="w-10 h-10 mx-auto rounded-full bg-slate-200/80 dark:bg-[#221B54] flex items-center justify-center text-slate-500 dark:text-slate-300">
                      <Lock className="w-5 h-5" />
                    </div>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                      {profile.profileVisibility === 'private' ? 'This Profile is Private' : 'Language Partners Only'}
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed max-w-xs mx-auto">
                      {profile.profileVisibility === 'private'
                        ? 'This learner has set their profile visibility to Private. Bio, stats, languages, and social profiles are hidden.'
                        : 'Only connected followers can view full profile details and language activity.'}
                    </p>
                  </div>
                ) : (
                  <>
                {/* Bio Snippet */}
                {visibleFields?.bio && visibleProfile?.bio && (
                  <p className="text-xs text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-[#18143F] p-3 rounded-2xl border border-slate-200/60 dark:border-[#2B2363]/60 italic leading-relaxed">
                    "{visibleProfile.bio}"
                  </p>
                )}

                {/* Followers, Following & Activity Analytics Stats */}
                {(visibleFields?.followers || visibleFields?.following || visibleFields?.practiceTime) && (
                <div className="grid grid-cols-3 gap-2 p-3 rounded-2xl bg-slate-50 dark:bg-[#18143F] border border-slate-200/80 dark:border-[#2B2363]/80 text-center">
                  <div>
                    <span className="block text-base font-extrabold text-slate-900 dark:text-white tabular-nums">
                      {visibleFields?.followers ? (counts.followersCount || visibleProfile?.followersCount || 0) : 'Hidden'}
                    </span>
                    <span className="text-[11px] font-medium text-slate-400">Followers</span>
                  </div>

                  <div className="border-x border-slate-200 dark:border-[#2B2363]">
                    <span className="block text-base font-extrabold text-slate-900 dark:text-white tabular-nums">
                      {visibleFields?.following ? (counts.followingCount || visibleProfile?.followingCount || 0) : 'Hidden'}
                    </span>
                    <span className="text-[11px] font-medium text-slate-400">Following</span>
                  </div>

                  <div>
                    <span className="block text-base font-extrabold text-[#24C58A] truncate tabular-nums">
                      {visibleFields?.practiceTime ? formatActiveTime(visibleProfile?.totalActiveTimeMillis) : 'Hidden'}
                    </span>
                    <span className="text-[11px] font-medium text-slate-400 flex items-center justify-center gap-1">
                      <Clock className="w-3 h-3 text-[#24C58A]" />
                      <span>Total Time</span>
                    </span>
                  </div>
                </div>
                )}

                {/* Active Stories Banner if Available */}
                {stories.length > 0 && (
                  <div
                    onClick={() => setSelectedStoryIndex(0)}
                    className="p-3 rounded-2xl bg-gradient-to-r from-purple-500/10 via-pink-500/10 to-amber-500/10 border border-purple-500/20 flex items-center justify-between cursor-pointer hover:border-purple-500/40 transition-all"
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-amber-400 to-purple-600 flex items-center justify-center text-white shrink-0">
                        <Tv className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="text-xs font-bold text-slate-900 dark:text-white block">
                          Active Story ({stories.length})
                        </span>
                        <span className="text-[11px] text-slate-400">
                          Click to view 24h updates
                        </span>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-400" />
                  </div>
                )}

                {/* Languages Section */}
                {(visibleFields?.nativeLanguage || visibleFields?.learningLanguage) && (
                <div className="space-y-3 pt-1">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 flex items-center gap-1.5">
                    <Globe className="w-3.5 h-3.5 text-[#7958F5]" />
                    <span>Languages Spoken & Learning</span>
                  </h4>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    {/* Native Languages */}
                    {visibleFields?.nativeLanguage && (
                    <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-[#18143F] border border-slate-200/60 dark:border-[#2B2363]/60 space-y-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        Native Languages
                      </span>
                      <div className="flex flex-wrap gap-1 pt-0.5">
                        {visibleProfile?.nativeLanguages && visibleProfile.nativeLanguages.length > 0 ? (
                          visibleProfile.nativeLanguages.map(lang => (
                            <span
                              key={lang}
                              className="px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-semibold text-[11px]"
                            >
                              {lang} (Native)
                            </span>
                          ))
                        ) : (
                          <span className="text-slate-400 italic text-[11px]">English</span>
                        )}
                      </div>
                    </div>
                    )}

                    {/* Learning Languages */}
                    {visibleFields?.learningLanguage && (
                    <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-[#18143F] border border-slate-200/60 dark:border-[#2B2363]/60 space-y-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        Learning Languages
                      </span>
                      <div className="flex flex-wrap gap-1 pt-0.5">
                        {visibleProfile?.learningLanguages && visibleProfile.learningLanguages.length > 0 ? (
                          visibleProfile.learningLanguages.map(lang => {
                            const level = visibleProfile.proficiencyLevels?.[lang] || 'Intermediate';
                            return (
                              <span
                                key={lang}
                                className="px-2 py-0.5 rounded-md bg-purple-500/10 text-[#7958F5] dark:text-[#a085ff] font-semibold text-[11px]"
                              >
                                {lang} ({level})
                              </span>
                            );
                          })
                        ) : (
                          <span className="text-slate-400 italic text-[11px]">Spanish</span>
                        )}
                      </div>
                    </div>
                    )}
                  </div>
                </div>
                )}

                {/* Interests & Topics */}
                {profile.interests && profile.interests.length > 0 && (
                  <div className="space-y-2">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                      <span>Topics & Interests</span>
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {profile.interests.map(interest => (
                        <span
                          key={interest}
                          className="px-2.5 py-1 rounded-xl bg-slate-100 dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] text-slate-700 dark:text-slate-300 text-xs font-medium"
                        >
                          #{interest}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Social Profiles */}
                {profile.socialLinks && hasSocialLinks(profile.socialLinks) && (
                  <SocialProfilesSection
                    socialLinks={profile.socialLinks}
                    isOwner={false}
                  />
                )}
                  </>
                )}

                {/* Safety & Moderation Actions */}
                {!isSelf && (
                  <div className="pt-3 border-t border-slate-100 dark:border-[#2B2363] flex items-center justify-between text-xs">
                    <button
                      onClick={() => setShowReportModal(true)}
                      className="min-h-[44px] inline-flex items-center gap-1.5 text-slate-400 hover:text-rose-500 transition-colors font-medium cursor-pointer"
                    >
                      <ShieldAlert className="w-4 h-4" />
                      <span>Report Profile</span>
                    </button>

                    <button
                      onClick={handleToggleBlock}
                      className={`min-h-[44px] inline-flex items-center gap-1.5 font-medium transition-colors cursor-pointer ${
                        isBlocked
                          ? 'text-emerald-500 hover:text-emerald-600'
                          : 'text-slate-400 hover:text-rose-500'
                      }`}
                    >
                      <Ban className="w-4 h-4" />
                      <span>{isBlocked ? 'Unblock User' : 'Block User'}</span>
                    </button>
                  </div>
                )}
              </>
            )}
            </div>
          </div>
        </div>
      </div>

      {/* Story Viewer Overlay */}
      {selectedStoryIndex !== null && stories[selectedStoryIndex] && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-in fade-in">
          <div className="relative w-full max-w-sm rounded-3xl overflow-hidden p-6 text-white text-center shadow-2xl flex flex-col justify-between min-h-[450px]"
            style={{ backgroundColor: stories[selectedStoryIndex].backgroundColor || '#7958F5' }}
          >
            <button
              onClick={() => setSelectedStoryIndex(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-black/40 text-white hover:bg-black/60 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 text-left">
              <Avatar
                src={stories[selectedStoryIndex].authorAvatar}
                name={stories[selectedStoryIndex].authorName}
                size="md"
                className="border-2 border-white"
              />
              <div>
                <span className="font-bold text-sm block">
                  {stories[selectedStoryIndex].authorName}
                </span>
                <span className="text-[10px] text-white/80">Active Story</span>
              </div>
            </div>

            <div className="my-auto py-8 space-y-4">
              {stories[selectedStoryIndex].mediaUrl && (
                stories[selectedStoryIndex].mediaType === 'video' ? (
                  <video
                    src={getOptimizedCloudinaryUrl(stories[selectedStoryIndex].mediaUrl, 'video_stream')}
                    poster={getOptimizedCloudinaryVideoPoster(stories[selectedStoryIndex].mediaUrl)}
                    controls
                    playsInline
                    preload="metadata"
                    className="rounded-2xl max-h-64 mx-auto border-2 border-white/20 shadow-lg bg-black"
                  />
                ) : (
                  <img
                    src={getOptimizedCloudinaryUrl(stories[selectedStoryIndex].mediaUrl, 'story_media')}
                    alt="Story photo"
                    loading="lazy"
                    decoding="async"
                    className="rounded-2xl max-h-64 object-cover mx-auto border-2 border-white/20 shadow-lg"
                  />
                )
              )}
              <p className="text-lg font-bold drop-shadow break-words px-2">
                {stories[selectedStoryIndex].content}
              </p>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-white/20">
              <button
                disabled={selectedStoryIndex === 0}
                onClick={() => setSelectedStoryIndex(prev => (prev !== null && prev > 0 ? prev - 1 : prev))}
                className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-black/20 disabled:opacity-30 cursor-pointer"
              >
                Previous
              </button>

              <span className="text-xs opacity-75 font-medium">
                {selectedStoryIndex + 1} of {stories.length}
              </span>

              <button
                disabled={selectedStoryIndex === stories.length - 1}
                onClick={() => setSelectedStoryIndex(prev => (prev !== null && prev < stories.length - 1 ? prev + 1 : prev))}
                className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-black/20 disabled:opacity-30 cursor-pointer"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Create Story Modal */}
      {isCreateStoryOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in">
          <div className="w-full max-w-md rounded-3xl bg-white dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-[#7958F5]" />
                <span>Post 24-Hour Story</span>
              </h3>
              <button onClick={() => setIsCreateStoryOpen(false)} className="p-1 rounded text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handlePublishStorySubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Story Content or Status
                </label>
                <textarea
                  rows={3}
                  required
                  maxLength={500}
                  placeholder="Share a study tip, daily reflection, or status with followers..."
                  value={newStoryContent}
                  onChange={e => setNewStoryContent(e.target.value)}
                  className="w-full text-xs p-3 rounded-2xl bg-slate-50 dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] text-slate-900 dark:text-white focus:outline-none focus:border-[#7958F5]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Optional Image or Video (Cloudinary)
                </label>
                <div className="space-y-2">
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp,image/gif,video/mp4,video/webm,video/quicktime"
                    disabled={isUploadingStoryMedia}
                    onChange={handleStoryFileChange}
                    className="w-full text-[11px] file:mr-2 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:bg-[#7958F5]/10 file:text-[#7958F5] file:font-semibold file:cursor-pointer text-slate-600 dark:text-slate-300"
                  />
                  {isUploadingStoryMedia && (
                    <p className="text-[11px] text-[#7958F5] font-medium">Uploading media securely...</p>
                  )}
                  {storyUploadError && (
                    <p className="text-[11px] text-rose-500 font-medium">{storyUploadError}</p>
                  )}
                  <input
                    type="url"
                    placeholder="Or paste image URL (https://...)"
                    value={newStoryMediaUrl}
                    onChange={e => {
                      setNewStoryMediaUrl(e.target.value);
                      setNewStoryMediaMeta(undefined);
                    }}
                    className="w-full text-xs py-2 px-3 rounded-xl bg-slate-50 dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] text-slate-900 dark:text-white focus:outline-none focus:border-[#7958F5]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Card Theme Color
                </label>
                <div className="flex items-center gap-2">
                  {['#7958F5', '#24C58A', '#EC4899', '#3B82F6', '#F59E0B'].map(color => (
                    <button
                      type="button"
                      key={color}
                      onClick={() => setNewStoryBgColor(color)}
                      className={`w-7 h-7 rounded-full border-2 transition-transform cursor-pointer ${
                        newStoryBgColor === color ? 'scale-110 border-white ring-2 ring-[#7958F5]' : 'border-transparent'
                      }`}
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <Button variant="ghost" size="sm" onClick={() => setIsCreateStoryOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit" variant="primary" size="sm" disabled={isPublishingStory || !newStoryContent.trim()}>
                  {isPublishingStory ? 'Posting...' : 'Publish Story'}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Safety Report Modal */}
      {showReportModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in">
          <div className="w-full max-w-md rounded-3xl bg-white dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <ShieldAlert className="w-5 h-5 text-rose-500" />
                <span>Report {profile?.displayName}</span>
              </h3>
              <button onClick={() => setShowReportModal(false)} className="p-1 text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            {reportSuccess ? (
              <div className="py-6 text-center space-y-2 text-emerald-500">
                <CheckCircle2 className="w-10 h-10 mx-auto animate-bounce" />
                <p className="text-sm font-bold">Report Submitted</p>
                <p className="text-xs text-slate-400">Our safety team will review this issue.</p>
              </div>
            ) : (
              <form onSubmit={handleSendReport} className="space-y-4 text-xs">
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Reason for Report
                  </label>
                  <select
                    value={reportReason}
                    onChange={e => setReportReason(e.target.value)}
                    className="w-full py-2 px-3 rounded-xl bg-slate-50 dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] text-slate-900 dark:text-white"
                  >
                    <option value="Inappropriate Speech">Inappropriate or Offensive Speech</option>
                    <option value="Harassment or Bullying">Harassment or Bullying</option>
                    <option value="Spam or Advertising">Spam or Unwanted Ads</option>
                    <option value="Impersonation">Impersonation or Fake Account</option>
                    <option value="Other Safety Issue">Other Safety Issue</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Details (Optional)
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Provide context or description of the behavior..."
                    value={reportDetails}
                    onChange={e => setReportDetails(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] text-slate-900 dark:text-white"
                  />
                </div>

                <div className="flex items-center justify-end gap-2 pt-2">
                  <Button variant="ghost" size="sm" onClick={() => setShowReportModal(false)}>
                    Cancel
                  </Button>
                  <Button type="submit" variant="danger" size="sm">
                    Submit Report
                  </Button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {profile && !isSelf && (
        <GiftPickerModal
          isOpen={isGiftModalOpen}
          onClose={() => setIsGiftModalOpen(false)}
          contextType={roomId ? 'voice_room' : 'user_profile'}
          contextId={roomId}
          recipients={[
            {
              uid: profile.uid,
              name: profile.displayName || profile.name || 'Member',
              roleLabel: roomRole,
            },
          ]}
          initialRecipientUid={profile.uid}
          onGiftSent={() => void refreshUserProfile()}
        />
      )}
    </>
  );
};
