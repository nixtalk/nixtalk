import React, { useState, useRef, useCallback, useEffect } from 'react';
import {
  User,
  Settings,
  Flame,
  Clock,
  Edit3,
  ChevronRight,
  LogOut,
  Camera,
  Upload,
  Trash2,
  AlertCircle,
  CheckCircle2,
  ZoomIn,
  ZoomOut,
  RefreshCw,
  FolderOpen,
  RotateCcw,
  UserPlus,
  UserMinus,
  Loader2,
  Gem,
  Radio,
  History,
  Users,
} from 'lucide-react';
import Cropper from 'react-easy-crop';
import { collection, onSnapshot, query, where, limit } from 'firebase/firestore';
import { db } from '../../lib/firebase';
import { UserProfile, UserSocialLinks } from '../../types';
import { MobileShellOverride } from '../layout/MobileTopBar';
import { Avatar } from '../common/Avatar';
import { Button } from '../common/Button';
import { Modal } from '../common/Modal';
import {
  uploadProfilePhoto,
  uploadProfilePhotoToFirestore,
  isStorageUnavailableUploadError,
  removeProfilePhoto,
} from '../../lib/storageService';
import { getCroppedImg, getCroppedPreviewUrl } from '../../lib/cropImage';
import { getCountryByCode } from '../../data/countries';
import {
  subscribeFollowerCounts,
  followUser,
  unfollowUser,
  fetchFollowersList,
  fetchFollowingList,
  subscribeFollowersList,
  subscribeFollowingList,
} from '../../lib/followService';
import {
  claimDailyActivityReward,
  subscribeTransactionHistory,
  DiamondTransaction,
} from '../../lib/rewardService';
import { formatMeasuredPracticeDuration } from '../../lib/learningUtils';
import { SocialProfilesSection } from '../profile/SocialProfilesSection';
import { EditProfileModal } from '../profile/EditProfileModal';

interface ProfileScreenProps {
  currentUser: UserProfile;
  onUpdateProfile: (updated: Partial<UserProfile>) => Promise<void> | void;
  onOpenSettings: () => void;
  onOpenRoadmap?: () => void;
  onSignOut: () => void;
  onMobileShellStateChange?: (state: MobileShellOverride | null) => void;
}

export const ProfileScreen: React.FC<ProfileScreenProps> = ({
  currentUser,
  onUpdateProfile,
  onOpenSettings,
  onSignOut,
  onMobileShellStateChange,
}) => {
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isPhotoModalOpen, setIsPhotoModalOpen] = useState(false);
  const [isWalletModalOpen, setIsWalletModalOpen] = useState(false);
  const [isActivityModalOpen, setIsActivityModalOpen] = useState(false);

  // Real-time follower counts
  const [counts, setCounts] = useState({
    followersCount: currentUser.followersCount || 0,
    followingCount: currentUser.followingCount || 0,
  });

  // Daily activity reward status & transaction history
  const [rewardMsg, setRewardMsg] = useState<string | null>(null);
  const [isClaimingReward, setIsClaimingReward] = useState(false);
  const [transactions, setTransactions] = useState<DiamondTransaction[]>([]);
  const [hostedRooms, setHostedRooms] = useState<any[]>([]);

  // Photo cropping and management state
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState<any>(null);
  const [livePreviewUrl, setLivePreviewUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [photoLoading, setPhotoLoading] = useState(false);
  const [photoError, setPhotoError] = useState<string | null>(null);
  const [photoSuccess, setPhotoSuccess] = useState<string | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [showRemoveConfirm, setShowRemoveConfirm] = useState(false);

  // User list modal state
  const [isUserListModalOpen, setIsUserListModalOpen] = useState(false);
  const [userListType, setUserListType] = useState<'followers' | 'following'>('followers');
  const [userList, setUserList] = useState<any[]>([]);
  const [isUserListLoading, setIsUserListLoading] = useState(false);
  const [userListLastDoc, setUserListLastDoc] = useState<any | null>(null);
  const [hasMoreUsers, setHasMoreUsers] = useState(false);

  const onOpenSettingsRef = useRef(onOpenSettings);
  onOpenSettingsRef.current = onOpenSettings;

  // Register MobileTopBar actions (Profile title + Edit + Settings gear icons)
  useEffect(() => {
    if (!onMobileShellStateChange) return;
    onMobileShellStateChange({
      title: 'Profile',
      rightAction: (
        <div className="flex items-center">
          <button
            type="button"
            onClick={() => setIsEditModalOpen(true)}
            aria-label="Edit Profile"
            className="w-11 h-11 rounded-xl flex items-center justify-center text-[#25213D] dark:text-slate-100 active:bg-[#F5F3FF] dark:active:bg-[#221B54] transition-colors cursor-pointer"
          >
            <Edit3 className="w-[19px] h-[19px]" />
          </button>
          <button
            type="button"
            onClick={() => onOpenSettingsRef.current()}
            aria-label="Settings"
            className="w-11 h-11 rounded-xl flex items-center justify-center text-[#25213D] dark:text-slate-100 active:bg-[#F5F3FF] dark:active:bg-[#221B54] transition-colors cursor-pointer"
          >
            <Settings className="w-[19px] h-[19px]" />
          </button>
        </div>
      ),
    });
    return () => onMobileShellStateChange(null);
  }, [onMobileShellStateChange]);

  const handleOpenUserList = async (type: 'followers' | 'following', isLoadMore = false) => {
    if (!currentUser.uid) return;

    if (!isLoadMore) {
      setUserListType(type);
      setIsUserListModalOpen(true);
      setIsUserListLoading(true);
      setUserList([]);
      setUserListLastDoc(null);
    } else {
      setIsUserListLoading(true);
    }

    try {
      const fetchLimit = 20;
      const res =
        type === 'followers'
          ? await fetchFollowersList(currentUser.uid, fetchLimit, isLoadMore ? userListLastDoc : undefined)
          : await fetchFollowingList(currentUser.uid, fetchLimit, isLoadMore ? userListLastDoc : undefined);

      if (isLoadMore) {
        setUserList(prev => [...prev, ...res.items]);
      } else {
        setUserList(res.items);
      }

      setUserListLastDoc(res.lastDoc);
      setHasMoreUsers(res.items.length === fetchLimit);
    } catch (err) {
      console.error('Failed to fetch user list:', err);
    } finally {
      setIsUserListLoading(false);
    }
  };

  const handleToggleFollow = async (user: any) => {
    if (!currentUser.uid || !user.uid) return;
    const isFollowing = userListType === 'following' || (userListType === 'followers' && user.isFollowingBack);

    try {
      if (isFollowing) {
        await unfollowUser(currentUser.uid, user.uid);
        if (userListType === 'following') {
          setUserList(prev => prev.filter(u => u.uid !== user.uid));
        } else {
          setUserList(prev => prev.map(u => (u.uid === user.uid ? { ...u, isFollowingBack: false } : u)));
        }
      } else {
        await followUser(currentUser.uid, currentUser, user.uid, user);
        if (userListType === 'followers') {
          setUserList(prev => prev.map(u => (u.uid === user.uid ? { ...u, isFollowingBack: true } : u)));
        }
      }
    } catch (err) {
      console.error('Follow toggle error:', err);
    }
  };

  // Real follower count, diamond transactions, and hosted streams subscriptions
  useEffect(() => {
    if (!currentUser?.uid) return;
    const unsubCounts = subscribeFollowerCounts(currentUser.uid, c => {
      setCounts(c);
    });
    const unsubTx = subscribeTransactionHistory(currentUser.uid, list => {
      setTransactions(list);
    });
    const roomsQuery = query(
      collection(db, 'rooms'),
      where('hostUserId', '==', currentUser.uid),
      limit(30)
    );
    const unsubRooms = onSnapshot(
      roomsQuery,
      snapshot => {
        const list = snapshot.docs.map(d => ({ id: d.id, ...d.data() }));
        list.sort((a: any, b: any) => {
          const aTime = a.createdAt?.toMillis?.() || (a.createdAt ? new Date(a.createdAt).getTime() : 0) || 0;
          const bTime = b.createdAt?.toMillis?.() || (b.createdAt ? new Date(b.createdAt).getTime() : 0) || 0;
          return bTime - aTime;
        });
        setHostedRooms(list);
      },
      err => {
        console.warn('[ProfileScreen]: Hosted rooms listener notice:', err);
      }
    );
    return () => {
      unsubCounts();
      unsubTx();
      unsubRooms();
    };
  }, [currentUser?.uid]);

  // Subscribe to lists if modal is open for real-time updates
  useEffect(() => {
    if (!isUserListModalOpen || !currentUser.uid) return;
    const unsub =
      userListType === 'followers'
        ? subscribeFollowersList(currentUser.uid, setUserList)
        : subscribeFollowingList(currentUser.uid, setUserList);
    return () => unsub();
  }, [isUserListModalOpen, userListType, currentUser.uid]);

  const handleUpdateSocialLinks = async (updatedSocialLinks: UserSocialLinks) => {
    await onUpdateProfile({
      socialLinks: updatedSocialLinks,
    });
  };

  const handleClaimDailyReward = async () => {
    if (!currentUser.uid) return;
    setIsClaimingReward(true);
    setRewardMsg(null);
    try {
      const res = await claimDailyActivityReward();
      setRewardMsg(res.message);
    } catch {
      setRewardMsg('Failed to claim daily reward.');
    } finally {
      setIsClaimingReward(false);
    }
  };

  // Handle native file selection for photo editing & cropping
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPhotoError(null);
    setPhotoSuccess(null);
    const file = e.target.files?.[0];
    if (!file) return;

    const lowerMime = (file.type || '').toLowerCase();
    const ext = file.name.split('.').pop()?.toLowerCase() || '';
    if (lowerMime === 'image/svg+xml' || ext === 'svg') {
      setPhotoError('SVG files are not supported. Please select a JPG, PNG, or WebP image.');
      return;
    }

    const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
    if (!validTypes.includes(lowerMime)) {
      setPhotoError('Unsupported file format. Please select a JPG, JPEG, PNG, or WebP image.');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setPhotoError('File is too large. Maximum allowed size is 5 MB.');
      return;
    }

    if (imageSrc && imageSrc.startsWith('blob:')) {
      URL.revokeObjectURL(imageSrc);
    }

    const objectUrl = URL.createObjectURL(file);
    setImageSrc(objectUrl);
    setZoom(1);
    setCrop({ x: 0, y: 0 });
    setLivePreviewUrl(null);
    e.target.value = '';
  };

  const onCropComplete = useCallback(
    async (_croppedArea: any, croppedPixels: any) => {
      setCroppedAreaPixels(croppedPixels);
      if (imageSrc) {
        try {
          const preview = await getCroppedPreviewUrl(imageSrc, croppedPixels);
          setLivePreviewUrl(preview);
        } catch {
          // Non-critical preview error
        }
      }
    },
    [imageSrc]
  );

  const handleSaveCroppedPhoto = async (allowFallback = true) => {
    if (!imageSrc || !croppedAreaPixels || !currentUser.uid || photoLoading) return;
    setPhotoLoading(true);
    setPhotoError(null);
    setPhotoSuccess(null);
    setUploadProgress(10);

    try {
      const croppedFile = await getCroppedImg(imageSrc, croppedAreaPixels);
      let result;
      try {
        result = await uploadProfilePhoto(
          currentUser.uid,
          croppedFile,
          allowFallback,
          percent => setUploadProgress(percent)
        );
      } catch (primaryErr: any) {
        if (allowFallback && isStorageUnavailableUploadError(primaryErr)) {
          result = await uploadProfilePhotoToFirestore(
            currentUser.uid,
            croppedFile,
            percent => setUploadProgress(percent)
          );
        } else {
          throw primaryErr;
        }
      }

      await onUpdateProfile({
        photoURL: result.downloadURL,
        avatar: result.downloadURL,
      });

      setPhotoSuccess('Profile photo updated.');

      if (imageSrc.startsWith('blob:')) {
        URL.revokeObjectURL(imageSrc);
      }
      setImageSrc(null);
      setZoom(1);
      setCrop({ x: 0, y: 0 });
      setLivePreviewUrl(null);

      setTimeout(() => {
        setIsPhotoModalOpen(false);
        setPhotoSuccess(null);
        setUploadProgress(0);
      }, 1000);
    } catch (err: any) {
      console.error('[Photo Save Error]:', err);
      setPhotoError(err?.message || 'Failed to upload photo. Please check your connection and try again.');
    } finally {
      setPhotoLoading(false);
    }
  };

  const handleRemovePhotoSubmit = async () => {
    if (photoLoading) return;
    setPhotoLoading(true);
    setPhotoError(null);
    try {
      await removeProfilePhoto();
      await onUpdateProfile({
        photoURL: '',
        avatar: '',
      });
      setPhotoSuccess('Profile photo removed.');
      setShowRemoveConfirm(false);
      if (imageSrc && imageSrc.startsWith('blob:')) {
        URL.revokeObjectURL(imageSrc);
      }
      setImageSrc(null);
      setLivePreviewUrl(null);
      setTimeout(() => {
        setIsPhotoModalOpen(false);
        setPhotoSuccess(null);
      }, 900);
    } catch (err: any) {
      setPhotoError(err?.message || 'Failed to remove photo.');
    } finally {
      setPhotoLoading(false);
    }
  };

  const handleClosePhotoModal = () => {
    if (imageSrc && imageSrc.startsWith('blob:')) {
      URL.revokeObjectURL(imageSrc);
    }
    setImageSrc(null);
    setZoom(1);
    setCrop({ x: 0, y: 0 });
    setCroppedAreaPixels(null);
    setLivePreviewUrl(null);
    setPhotoError(null);
    setPhotoSuccess(null);
    setShowRemoveConfirm(false);
    setIsPhotoModalOpen(false);
  };

  const displayName = currentUser.displayName || currentUser.name || 'Member';
  const avatarUrl = currentUser.photoURL || currentUser.avatar || '';
  const countryMeta = getCountryByCode(currentUser.countryCode || 'PK');
  const countryFlag = currentUser.countryFlag || countryMeta?.flag || '🌐';
  const countryName = currentUser.countryName || countryMeta?.name || '';
  const nativeLangs = currentUser.nativeLanguages?.length ? currentUser.nativeLanguages : ['English'];
  const learningLangs = (currentUser.learningLanguages?.length ? currentUser.learningLanguages : ['Spanish']).map(
    l => (typeof l === 'string' ? l : (l as any).language)
  );
  const practiceText = formatMeasuredPracticeDuration(
    (currentUser.totalActiveTimeMillis || 0) > 0
      ? Math.round((currentUser.totalActiveTimeMillis || 0) / 60000)
      : Math.round((currentUser.hoursSpoken || 0) * 60),
    { suffix: '', zeroLabel: '0 min' }
  );
  const liveHostedRoom = hostedRooms.some(r => r.status === 'active' || r.status === 'empty_grace_period');

  return (
    <div className="flex-1 flex flex-col h-full min-h-0 overflow-y-auto scroll-touch bg-[#F8FAFC] dark:bg-[#100D2B] px-4 py-4 sm:p-6 lg:p-8">
      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/jpg,image/png,image/webp"
        onChange={handleFileChange}
        className="hidden"
      />

      <div className="max-w-3xl mx-auto w-full space-y-4 sm:space-y-5">
        {/* Desktop Header */}
        <div className="hidden md:flex items-center justify-between gap-4 pb-3 border-b border-slate-200 dark:border-[#2B2363]">
          <div>
            <h1 className="text-xl font-bold text-[#25213D] dark:text-white tracking-tight">
              Profile
            </h1>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              leftIcon={<Edit3 className="w-4 h-4" />}
              onClick={() => setIsEditModalOpen(true)}
            >
              Edit Profile
            </Button>
            <Button
              variant="outline"
              size="sm"
              leftIcon={<Settings className="w-4 h-4" />}
              onClick={onOpenSettings}
            >
              Settings
            </Button>
            <Button
              variant="ghost"
              size="sm"
              leftIcon={<LogOut className="w-4 h-4" />}
              onClick={onSignOut}
              className="text-slate-600 dark:text-slate-300"
            >
              Sign Out
            </Button>
          </div>
        </div>

        {/* Identity Section */}
        <section className="p-4 sm:p-6 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] space-y-4">
          <div className="flex items-start gap-4">
            <button
              type="button"
              onClick={() => setIsPhotoModalOpen(true)}
              aria-label="Change Profile Photo"
              className="relative group shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7655F6] rounded-full transition-transform active:scale-95"
            >
              <Avatar
                src={avatarUrl}
                name={displayName}
                size="xl"
                isOnline={currentUser.showOnlineStatus !== false}
              />
              <span className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-[#7655F6] text-white flex items-center justify-center shadow-sm border-2 border-white dark:border-[#18143F] group-hover:bg-[#6240E8] transition-colors">
                <Camera className="w-3.5 h-3.5" />
              </span>
            </button>

            <div className="min-w-0 flex-1 pt-0.5">
              <div>
                <div className="min-w-0">
                  <h2 className="text-lg sm:text-xl font-bold text-[#25213D] dark:text-white truncate">
                    {displayName}
                  </h2>
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    {currentUser.username && (
                      <>
                        <span className="font-medium text-slate-600 dark:text-slate-300">
                          @{currentUser.username.replace(/^@+/, '')}
                        </span>
                        <span aria-hidden="true">·</span>
                      </>
                    )}
                    <span className="inline-flex items-center gap-1">
                      <span>{countryFlag}</span>
                      <span>{countryName}</span>
                    </span>
                  </div>
                </div>
              </div>

              {/* Languages Summary (Clean unboxed typography) */}
              <div className="mt-3 space-y-1 text-xs">
                <div className="text-slate-600 dark:text-slate-300">
                  <span className="text-slate-500 dark:text-slate-400">Native: </span>
                  <span className="font-semibold text-[#25213D] dark:text-white">
                    {nativeLangs.join(', ')}
                  </span>
                </div>
                <div className="text-slate-600 dark:text-slate-300">
                  <span className="text-slate-500 dark:text-slate-400">Learning: </span>
                  <span className="font-semibold text-[#7655F6] dark:text-[#a085ff]">
                    {learningLangs
                      .map(lang => `${lang} (${currentUser.proficiencyLevels?.[lang] || 'B1'})`)
                      .join(' · ')}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {currentUser.bio && (
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed pt-3 border-t border-slate-100 dark:border-[#2B2363]">
              {currentUser.bio}
            </p>
          )}

          {/* Activity Summary */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-3 border-t border-slate-100 dark:border-[#2B2363]">
            <div className="py-2 px-2 rounded-xl flex items-center gap-2.5">
              <Flame className="w-4 h-4 text-[#7655F6] shrink-0" />
              <div className="min-w-0">
                <div className="text-sm font-bold text-[#25213D] dark:text-white tabular-nums leading-tight">
                  {currentUser.streakDays ?? 0}d
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">Streak</div>
              </div>
            </div>

            <div className="py-2 px-2 rounded-xl flex items-center gap-2.5">
              <Clock className="w-4 h-4 text-[#7655F6] shrink-0" />
              <div className="min-w-0">
                <div className="text-sm font-bold text-[#25213D] dark:text-white tabular-nums leading-tight truncate">
                  {practiceText}
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">Practiced</div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => handleOpenUserList('followers')}
              className="min-h-[44px] py-2 px-2 rounded-xl hover:bg-slate-50 dark:hover:bg-[#221B54] transition-colors flex items-center gap-2.5 text-left cursor-pointer"
            >
              <Users className="w-4 h-4 text-slate-400 shrink-0" />
              <div className="min-w-0">
                <div className="text-sm font-bold text-[#25213D] dark:text-white tabular-nums leading-tight">
                  {counts.followersCount}
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">Followers</div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => handleOpenUserList('following')}
              className="min-h-[44px] py-2 px-2 rounded-xl hover:bg-slate-50 dark:hover:bg-[#221B54] transition-colors flex items-center gap-2.5 text-left cursor-pointer"
            >
              <User className="w-4 h-4 text-slate-400 shrink-0" />
              <div className="min-w-0">
                <div className="text-sm font-bold text-[#25213D] dark:text-white tabular-nums leading-tight">
                  {counts.followingCount}
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">Following</div>
              </div>
            </button>
          </div>
        </section>

        {/* Goals & Interests (Compact, readable, no nested cards or tag pill walls) */}
        {((currentUser.learningGoals && currentUser.learningGoals.length > 0) ||
          (currentUser.interests && currentUser.interests.length > 0)) && (
          <section className="p-4 sm:p-6 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] space-y-4">
            {currentUser.learningGoals && currentUser.learningGoals.length > 0 && (
              <div>
                <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1.5">
                  Learning Goals
                </h3>
                <p className="text-sm font-medium text-[#25213D] dark:text-slate-100 leading-relaxed">
                  {currentUser.learningGoals.join(' · ')}
                </p>
              </div>
            )}

            {currentUser.interests && currentUser.interests.length > 0 && (
              <div
                className={
                  currentUser.learningGoals?.length
                    ? 'pt-3 border-t border-slate-100 dark:border-[#2B2363]'
                    : ''
                }
              >
                <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1.5">
                  Interests
                </h3>
                <p className="text-sm font-medium text-[#25213D] dark:text-slate-100 leading-relaxed">
                  {currentUser.interests.join(' · ')}
                </p>
              </div>
            )}
          </section>
        )}

        {/* Social Links */}
        <SocialProfilesSection
          socialLinks={currentUser.socialLinks}
          isOwner={true}
          onUpdateSocialLinks={handleUpdateSocialLinks}
        />

        {/* Wallet & Activity Navigation Rows */}
        <section className="rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] divide-y divide-slate-100 dark:divide-[#2B2363] overflow-hidden">
          <button
            type="button"
            onClick={() => setIsWalletModalOpen(true)}
            className="w-full min-h-[60px] px-4 sm:px-6 py-3.5 flex items-center justify-between gap-3 hover:bg-slate-50 dark:hover:bg-[#221B54] transition-colors text-left cursor-pointer"
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
                <Gem className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <div className="text-sm font-semibold text-[#25213D] dark:text-white">
                  Diamonds Wallet
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  Daily practice rewards &amp; transaction history
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <span className="text-sm font-bold text-amber-600 dark:text-amber-400 tabular-nums">
                {currentUser.diamondsBalance || 0} 💎
              </span>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </div>
          </button>

          <button
            type="button"
            onClick={() => setIsActivityModalOpen(true)}
            className="w-full min-h-[60px] px-4 sm:px-6 py-3.5 flex items-center justify-between gap-3 hover:bg-slate-50 dark:hover:bg-[#221B54] transition-colors text-left cursor-pointer"
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-[#F5F3FF] dark:bg-[#221B54] text-[#7655F6] dark:text-[#a085ff] flex items-center justify-center shrink-0">
                <Radio className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <div className="text-sm font-semibold text-[#25213D] dark:text-white">
                  Hosted Voice Rooms
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  {liveHostedRoom ? 'Live room active' : 'Recent voice room history'}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 tabular-nums">
                {hostedRooms.length}
              </span>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </div>
          </button>
        </section>
      </div>

      {/* Edit Profile Modal (Full LANGUAGES catalog & clean fields) */}
      <EditProfileModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        currentUser={currentUser}
        onUpdateProfile={onUpdateProfile}
        onOpenPhotoModal={() => setIsPhotoModalOpen(true)}
      />

      {/* Diamonds Wallet Modal */}
      <Modal
        isOpen={isWalletModalOpen}
        onClose={() => setIsWalletModalOpen(false)}
        title="Diamonds Wallet"
        maxWidth="md"
      >
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-3 p-4 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363]">
            <div>
              <div className="text-xs text-slate-500 dark:text-slate-400">Current Balance</div>
              <div className="text-2xl font-bold text-[#25213D] dark:text-white tabular-nums mt-0.5">
                {currentUser.diamondsBalance || 0} 💎
              </div>
            </div>
            <Button
              variant="primary"
              size="sm"
              isLoading={isClaimingReward}
              onClick={handleClaimDailyReward}
            >
              Claim Daily Reward
            </Button>
          </div>

          {rewardMsg && (
            <div className="px-3.5 py-2.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs font-medium text-amber-700 dark:text-amber-300">
              {rewardMsg}
            </div>
          )}

          <div className="space-y-2">
            <h4 className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              Recent Transactions
            </h4>
            {transactions.length === 0 ? (
              <p className="text-xs text-slate-500 dark:text-slate-400 py-4 text-center">
                No diamond transactions yet. Earn diamonds from daily active practice (30+ mins).
              </p>
            ) : (
              <div className="divide-y divide-slate-100 dark:divide-[#2B2363] max-h-64 overflow-y-auto">
                {transactions.slice(0, 12).map(tx => {
                  const isPositive = tx.amount >= 0;
                  const dateLabel = tx.timestamp?.toDate?.()
                    ? tx.timestamp.toDate().toLocaleDateString()
                    : 'Recent';
                  return (
                    <div key={tx.id} className="py-2.5 flex items-center justify-between gap-3 text-xs">
                      <div className="min-w-0">
                        <div className="font-semibold text-[#25213D] dark:text-slate-200 truncate">
                          {tx.description || tx.type.replace('_', ' ')}
                        </div>
                        <div className="text-[11px] text-slate-400 tabular-nums">{dateLabel}</div>
                      </div>
                      <span
                        className={`font-bold tabular-nums shrink-0 ${
                          isPositive ? 'text-[#24C58A]' : 'text-rose-500'
                        }`}
                      >
                        {isPositive ? `+${tx.amount}` : tx.amount} 💎
                      </span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </Modal>

      {/* Hosted Voice Rooms Activity Modal */}
      <Modal
        isOpen={isActivityModalOpen}
        onClose={() => setIsActivityModalOpen(false)}
        title="Hosted Voice Rooms"
        maxWidth="md"
      >
        <div className="space-y-3 max-h-[65vh] overflow-y-auto">
          {hostedRooms.length === 0 ? (
            <p className="text-xs text-slate-500 dark:text-slate-400 py-6 text-center">
              You have not hosted any voice rooms yet. Start a Voice Room anytime to practice live speaking.
            </p>
          ) : (
            <div className="divide-y divide-slate-100 dark:divide-[#2B2363]">
              {hostedRooms.slice(0, 10).map(room => {
                const isLive = room.status === 'active' || room.status === 'empty_grace_period';
                const createdStr = room.createdAt?.toDate?.()
                  ? room.createdAt.toDate().toLocaleDateString()
                  : typeof room.createdAt === 'string'
                  ? new Date(room.createdAt).toLocaleDateString()
                  : 'Recent';
                return (
                  <div key={room.id} className="py-3 flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 text-sm font-semibold text-[#25213D] dark:text-white truncate">
                        <span>{room.languageFlag || '🎙️'}</span>
                        <span className="truncate">{room.title || 'Language Voice Room'}</span>
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 flex items-center gap-2">
                        <span>{room.language || 'Language'}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{createdStr}</span>
                      </div>
                    </div>
                    <span
                      className={`text-xs font-semibold shrink-0 flex items-center gap-1 ${
                        isLive ? 'text-[#24C58A]' : 'text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      {isLive ? <Radio className="w-3.5 h-3.5" /> : <History className="w-3.5 h-3.5" />}
                      {isLive ? 'Live' : 'Ended'}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </Modal>

      {/* Interactive Profile Photo Cropping & Management Modal */}
      <Modal
        isOpen={isPhotoModalOpen}
        onClose={handleClosePhotoModal}
        title="Profile Photo"
      >
        <div className="space-y-4 max-h-[80vh] overflow-y-auto pr-1">
          {photoLoading && (
            <div className="p-3.5 rounded-2xl bg-[#F5F3FF] dark:bg-[#221B54] space-y-2">
              <div className="flex items-center justify-between text-xs font-semibold text-[#7655F6] dark:text-[#a085ff]">
                <span>Uploading photo...</span>
                <span className="tabular-nums">{uploadProgress}%</span>
              </div>
              <div className="w-full bg-slate-200 dark:bg-[#2B2363] h-2 rounded-full overflow-hidden">
                <div
                  className="bg-[#7655F6] h-full transition-all duration-300 ease-out"
                  style={{ width: `${Math.max(10, uploadProgress)}%` }}
                />
              </div>
            </div>
          )}

          {photoError && (
            <div className="p-3.5 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/50 text-rose-600 dark:text-rose-400 text-xs space-y-2">
              <div className="flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <div className="flex-1">
                  <span className="font-medium block leading-relaxed">{photoError}</span>
                </div>
              </div>
              {imageSrc && (
                <div className="flex justify-end pt-1">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => handleSaveCroppedPhoto(true)}
                    leftIcon={<RotateCcw className="w-3.5 h-3.5 text-rose-500" />}
                    className="text-xs"
                  >
                    Retry Upload
                  </Button>
                </div>
              )}
            </div>
          )}

          {photoSuccess && (
            <div className="p-3.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900/50 text-emerald-600 dark:text-emerald-400 text-xs flex items-center gap-2.5">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span className="font-semibold">{photoSuccess}</span>
            </div>
          )}

          {!imageSrc ? (
            <div className="space-y-4 py-2 text-center">
              <div className="flex flex-col items-center justify-center p-6 sm:p-8 bg-slate-50 dark:bg-[#130F35] rounded-2xl border border-dashed border-slate-300 dark:border-[#2B2363]">
                <Avatar src={avatarUrl} name={displayName} size="xl" className="mb-3 shadow-xs" />
                <h4 className="text-sm font-bold text-[#25213D] dark:text-white mb-1">
                  Choose a Photo
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 max-w-xs mb-5 leading-relaxed">
                  Select a JPG, PNG, or WebP photo (max 5 MB).
                </p>

                <Button
                  type="button"
                  variant="primary"
                  size="sm"
                  leftIcon={<FolderOpen className="w-4 h-4" />}
                  onClick={() => fileInputRef.current?.click()}
                >
                  Choose Photo
                </Button>
              </div>

              {avatarUrl && !showRemoveConfirm && (
                <div className="pt-2 flex justify-between items-center border-t border-slate-200 dark:border-[#2B2363]">
                  <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                    Remove current photo?
                  </span>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => setShowRemoveConfirm(true)}
                    className="text-rose-500 hover:text-rose-600 border-rose-200 dark:border-rose-900/50"
                    leftIcon={<Trash2 className="w-3.5 h-3.5" />}
                  >
                    Remove Photo
                  </Button>
                </div>
              )}

              {showRemoveConfirm && (
                <div className="p-4 rounded-2xl bg-rose-50 dark:bg-rose-950/25 border border-rose-200 dark:border-rose-900/50 space-y-3 text-left">
                  <p className="text-xs font-semibold text-rose-700 dark:text-rose-300">
                    Are you sure you want to remove your profile photo?
                  </p>
                  <div className="flex gap-2 justify-end">
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => setShowRemoveConfirm(false)}
                    >
                      Cancel
                    </Button>
                    <Button
                      type="button"
                      variant="danger"
                      size="sm"
                      isLoading={photoLoading}
                      onClick={handleRemovePhotoSubmit}
                    >
                      Remove Photo
                    </Button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-medium text-slate-600 dark:text-slate-300">
                  Drag to position and adjust zoom
                </p>
                <div className="flex items-center gap-1">
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    leftIcon={<RotateCcw className="w-3.5 h-3.5" />}
                    onClick={() => {
                      setCrop({ x: 0, y: 0 });
                      setZoom(1);
                    }}
                  >
                    Reset
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    leftIcon={<RefreshCw className="w-3.5 h-3.5" />}
                    onClick={() => fileInputRef.current?.click()}
                    className="text-[#7655F6] dark:text-[#a085ff]"
                  >
                    Change
                  </Button>
                </div>
              </div>

              <div className="relative w-full h-64 sm:h-72 bg-slate-950 rounded-2xl overflow-hidden border border-slate-800">
                <Cropper
                  image={imageSrc}
                  crop={crop}
                  zoom={zoom}
                  aspect={1}
                  cropShape="round"
                  showGrid={true}
                  objectFit="cover"
                  onCropChange={setCrop}
                  onZoomChange={setZoom}
                  onCropComplete={onCropComplete}
                />
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200/80 dark:border-[#2B2363] flex items-center justify-between gap-4">
                <div className="flex-1 space-y-1">
                  <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-300 font-semibold">
                    <span>Zoom</span>
                    <span className="tabular-nums">{Math.round(zoom * 100)}%</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setZoom(z => Math.max(1, +(z - 0.2).toFixed(2)))}
                      className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl text-slate-500 hover:text-[#25213D] dark:hover:text-white cursor-pointer shrink-0"
                      aria-label="Zoom Out"
                    >
                      <ZoomOut className="w-4 h-4" />
                    </button>
                    <input
                      type="range"
                      value={zoom}
                      min={1}
                      max={3}
                      step={0.05}
                      aria-label="Zoom level"
                      onChange={e => setZoom(Number(e.target.value))}
                      className="w-full accent-[#7655F6] cursor-pointer h-2 bg-slate-200 dark:bg-[#2B2363] rounded-lg"
                    />
                    <button
                      type="button"
                      onClick={() => setZoom(z => Math.min(3, +(z + 0.2).toFixed(2)))}
                      className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl text-slate-500 hover:text-[#25213D] dark:hover:text-white cursor-pointer shrink-0"
                      aria-label="Zoom In"
                    >
                      <ZoomIn className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="flex flex-col items-center shrink-0">
                  <div className="w-12 h-12 rounded-full overflow-hidden ring-2 ring-[#7655F6] bg-slate-200 dark:bg-slate-800">
                    {livePreviewUrl ? (
                      <img src={livePreviewUrl} alt="Cropped Preview" className="w-full h-full object-cover" />
                    ) : (
                      <Avatar src={avatarUrl} name={displayName} size="sm" />
                    )}
                  </div>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-200 dark:border-[#2B2363] flex items-center justify-end gap-3">
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={handleClosePhotoModal}
                  disabled={photoLoading}
                >
                  Cancel
                </Button>
                <Button
                  type="button"
                  variant="primary"
                  size="sm"
                  isLoading={photoLoading}
                  disabled={!imageSrc || !croppedAreaPixels || photoLoading}
                  onClick={() => handleSaveCroppedPhoto(true)}
                  leftIcon={<Upload className="w-4 h-4" />}
                >
                  Save Photo
                </Button>
              </div>
            </div>
          )}
        </div>
      </Modal>

      {/* Follower/Following List Modal */}
      <Modal
        isOpen={isUserListModalOpen}
        onClose={() => setIsUserListModalOpen(false)}
        title={userListType === 'followers' ? 'Followers' : 'Following'}
        maxWidth="md"
      >
        <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-1">
          {isUserListLoading ? (
            <div className="py-12 flex flex-col items-center justify-center space-y-3">
              <Loader2 className="w-7 h-7 text-[#7655F6] animate-spin" />
              <p className="text-xs text-slate-500 font-medium">Loading...</p>
            </div>
          ) : userList.length === 0 ? (
            <div className="py-12 text-center space-y-2">
              <div className="w-12 h-12 rounded-full bg-slate-100 dark:bg-[#130F35] flex items-center justify-center mx-auto text-slate-400">
                <User className="w-5 h-5" />
              </div>
              <p className="text-sm text-slate-500 font-medium">No {userListType} yet.</p>
            </div>
          ) : (
            <div className="divide-y divide-slate-100 dark:divide-[#2B2363]">
              {userList.map(user => {
                const isFollowing = userListType === 'following' || user.isFollowingBack;
                return (
                  <div key={user.uid} className="py-3 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <Avatar src={user.photoURL} name={user.displayName} size="md" />
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="font-semibold text-sm text-[#25213D] dark:text-white truncate">
                            {user.displayName}
                          </span>
                          <span className="text-xs">{user.countryFlag}</span>
                        </div>
                        <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 truncate">
                          {user.learningLanguages?.[0] || 'Language Learner'} ·{' '}
                          {user.proficiencyLevels?.[user.learningLanguages?.[0] || ''] || 'B1'}
                        </div>
                      </div>
                    </div>

                    <Button
                      variant={isFollowing ? 'outline' : 'primary'}
                      size="sm"
                      leftIcon={
                        isFollowing ? <UserMinus className="w-3.5 h-3.5" /> : <UserPlus className="w-3.5 h-3.5" />
                      }
                      onClick={() => handleToggleFollow(user)}
                    >
                      {isFollowing ? 'Unfollow' : 'Follow'}
                    </Button>
                  </div>
                );
              })}

              {hasMoreUsers && (
                <div className="py-4 flex justify-center">
                  <Button
                    variant="ghost"
                    size="sm"
                    isLoading={isUserListLoading}
                    onClick={() => handleOpenUserList(userListType, true)}
                    className="text-[#7655F6]"
                  >
                    Load More
                  </Button>
                </div>
              )}
            </div>
          )}
        </div>
      </Modal>
    </div>
  );
};
