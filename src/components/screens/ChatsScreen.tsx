import React, { useState, useEffect, useLayoutEffect, useRef, useMemo } from 'react';
import { MessageItem } from '../chat/MessageItem';
import {
  Search,
  Send,
  Paperclip,
  Users,
  Check,
  CheckCheck,
  Languages,
  ArrowLeft,
  Image as ImageIcon,
  Camera,
  Volume2,
  Info,
  Clock,
  AlertCircle,
  MoreVertical,
  Shield,
  UserPlus,
  Sparkles,
  BookmarkPlus,
  Lock,
  UserCheck,
  Bell,
  BellOff,
  Archive,
  Trash2,
  Ban,
  Flag,
  X,
  Video,
  Play,
  FileText,
  RefreshCw,
  Download,
  ExternalLink,
  CornerUpLeft,
  Mic,
  Square,
  StopCircle,
  Phone,
  Pin,
  PinOff,
  Eye,
  EyeOff,
  History,
  Image as WallpaperIcon,
  CheckCircle2,
  MessageSquare,
  KeyRound,
  CheckSquare,
  Plus,
  Compass,
  Gift,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { VoiceMessage } from '../chat/VoiceMessage';
import { NaturalVoiceRecorder } from '../chat/NaturalVoiceRecorder';
import { MediaSharingSheet } from '../chat/MediaSharingSheet';
import { CameraCaptureModal } from '../chat/CameraCaptureModal';
import { MultiMediaPreviewSheet } from '../chat/MultiMediaPreviewSheet';
import { ImageLightboxModal } from '../chat/ImageLightboxModal';
import { ForwardMessageModal } from '../chat/ForwardMessageModal';
import { MessageInfoModal } from '../chat/MessageInfoModal';
import { StatusIndicator as StatusIndicatorComponent } from '../common/StatusIndicator';
import { UserProfileDetailsModal } from '../profile/UserProfileDetailsModal';
import { ConversationInvitationComposer } from '../common/ConversationInvitationComposer';
import { GroupCreationWizardModal } from '../chat/GroupCreationWizardModal';
import { GroupInfoManageModal } from '../chat/GroupInfoManageModal';
import { JoinGroupByCodeModal } from '../chat/JoinGroupByCodeModal';
import {
  UserProfile,
  Conversation,
  MessagePrivacyPolicy,
  MessageTranslationUiEntry,
} from '../../types';
import {
  translateText,
  getCachedTranslation,
  resolveEffectiveTranslationLanguage,
} from '../../lib/translationService';
import { computeContentHash } from '../../lib/translationPolicy';
import { Avatar } from '../common/Avatar';
import { Button } from '../common/Button';
import { Modal } from '../common/Modal';
import { EmptyState } from '../common/EmptyState';
import { Badge } from '../common/Badge';
import { ConversationFeedbackModal } from '../learning/ConversationFeedbackModal';
import {
  FirestoreConversation,
  FirestoreMessage,
  MessagingPermissionDetails,
  subscribeToUserConversations,
  fetchUserConversationsPage,
  subscribeToMessages,
  sendTextMessage,
  markConversationAsRead,
  getVisibleConversationUnreadCount,
  checkMessagingPermission,
  acknowledgeMessagesDelivered,
  markMessagesAsRead,
  deleteMessageForMe,
  deleteMessageForEveryone,
  clearConversationMessages,
  deleteConversationForUser,
  archiveConversation,
  toggleMuteConversation,
  blockUser,
  unblockUser,
  reportUser,
  getFriendlyErrorMessage,
  togglePinConversation,
  toggleUnreadStatus,
  updateRetentionPolicy,
  updateDisappearingMessagesSetting,
  getConversationDisappearingState,
  filterActiveTemporaryMessages,
  updateChatWallpaper,
  canUserSendMessageInGroup,
  isTemporarySessionLocked,
  getEffectiveTemporarySessionUiState,
  getEffectiveGroupRole,
  startTemporarySession,
  extendTemporarySession,
  closeTemporarySession,
  clearTemporarySession,
  getOrCreateDirectConversation,
  generateClientMessageId,
  reconcileConversationMessages,
  toggleStarMessage,
  togglePinConversationMessage,
} from '../../lib/messagingService';
import {
  MediaQueueItem,
  MediaQueueSource,
  appendFilesToMediaQueue,
  removeMediaQueueItem,
  revokeMediaQueueUrls,
  revokeSafeObjectUrl,
  collectConversationImageGallery,
} from '../../lib/mediaQueueHelpers';
import {
  ChatListFilter,
  LONG_PRESS_DURATION_MS,
  getTimestampMillis,
  isConversationDeletedForUser,
  isConversationArchivedForUser,
  isConversationMutedForUser,
  isConversationPinnedForUser,
  filterAndSortConversations,
  toggleConversationSelection,
  shouldCancelLongPress,
  clampContextMenuPosition,
  getMenuDismissalUpdates,
} from '../../lib/chatUiHelpers';
import {
  revokeConversationPermission,
  subscribePairPermission,
  subscribePairRelationshipState,
} from '../../lib/invitationService';
import { doc, onSnapshot } from 'firebase/firestore';
import { db } from '../../lib/firebase';
import { uploadMessageAttachment, detectAttachmentType, deleteOrphanedAttachment } from '../../lib/storageService';
import { initiateCall, FirestoreCall } from '../../lib/callService';
import { WhatsAppCallModal } from '../calling/WhatsAppCallModal';
import { followUser, subscribeFollowStatus } from '../../lib/followService';
import { getUserProfile } from '../../lib/userService';
import {
  useUsersLiveMap,
  resolveLiveAvatarUrl,
  resolveLiveDisplayName,
} from '../../hooks/useUserPresence';
import { getMicrophoneStream, parseMediaError } from '../../lib/mediaDeviceService';
import { GiftPickerModal } from '../economy/GiftPickerModal';
import { EconomyHubModal } from '../economy/EconomyHubModal';
import { ChatWallpaperLayer } from '../chat/ChatWallpaperLayer';
import { ChatWallpaperPickerModal } from '../chat/ChatWallpaperPickerModal';
import { resolveEffectiveChatWallpaper, clampWallpaperDim } from '../../data/chatWallpapers';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';

// Helper timestamp converter
const getMillis = getTimestampMillis;

interface ChatsScreenProps {
  currentUser: UserProfile;
  initialConversations?: Conversation[];
  externalConversations?: FirestoreConversation[];
  externalConversationsLoaded?: boolean;
  externalConversationsError?: string | null;
  selectedConversationId?: string | null;
  onClearSelectedConversation?: () => void;
  onJoinRoom?: (roomId: string) => void;
  onTabChange?: (tab: any) => void;
  onMobileViewChange?: (view: 'list' | 'chat') => void;
}

export const ChatsScreen: React.FC<ChatsScreenProps> = ({
  currentUser,
  initialConversations = [],
  externalConversations,
  externalConversationsLoaded,
  externalConversationsError,
  selectedConversationId,
  onClearSelectedConversation,
  onJoinRoom,
  onTabChange,
  onMobileViewChange,
}) => {
  const { refreshUserProfile, updateProfileData } = useAuth();
  const { theme } = useTheme();
  const isDarkTheme = theme === 'dark';
  // Real-time Firestore state
  const [conversations, setConversations] = useState<FirestoreConversation[]>(
    () => externalConversations ?? []
  );
  const [conversationLimit, setConversationLimit] = useState(60);
  const [hasMoreConversations, setHasMoreConversations] = useState(false);
  const [loadingMoreConversations, setLoadingMoreConversations] = useState(false);
  const extraPagedConversationsRef = useRef<FirestoreConversation[]>([]);
  const lastConvCursorRef = useRef<any>(null);
  const [loadingConversations, setLoadingConversations] = useState(
    () => (externalConversations !== undefined ? !externalConversationsLoaded : true)
  );
  const [convError, setConvError] = useState<string | null>(
    () => externalConversationsError ?? null
  );

  const [activeConvId, setActiveConvId] = useState<string | null>(selectedConversationId || null);
  const [messages, setMessages] = useState<FirestoreMessage[]>([]);
  const [loadingMessages, setLoadingMessages] = useState(false);
  const [msgError, setMsgError] = useState<string | null>(null);

  // Input & Composer state
  const [inputText, setInputText] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<ChatListFilter>('all');

  // Conversation List Selection & Row Menu State
  const [selectedConvIds, setSelectedConvIds] = useState<string[]>([]);
  const [convRowMenu, setConvRowMenu] = useState<{ convId: string; left: number; top: number } | null>(null);
  const [isBulkActionLoading, setIsBulkActionLoading] = useState(false);

  // Modals & Navigation state
  const [mobileView, setMobileView] = useState<'list' | 'chat'>('list');
  const [showNewChatMenu, setShowNewChatMenu] = useState(false);
  const [showNewGroupModal, setShowNewGroupModal] = useState(false);
  const [showGroupInfoModal, setShowGroupInfoModal] = useState(false);
  const [showJoinByCodeModal, setShowJoinByCodeModal] = useState(false);
  const [initialJoinCode, setInitialJoinCode] = useState('');
  const [showAttachmentModal, setShowAttachmentModal] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [showGiftModal, setShowGiftModal] = useState(false);
  const [showEconomyHubModal, setShowEconomyHubModal] = useState(false);
  const [translationsByMessageId, setTranslationsByMessageId] = useState<
    Record<string, MessageTranslationUiEntry>
  >({});
  const autoTranslatedMsgKeysRef = useRef<Set<string>>(new Set());
  const [feedbackText, setFeedbackText] = useState<string | null>(null);

  // 3-Dot Menu, Message Menu & Confirmation Dialog State
  const [showChatMenu, setShowChatMenu] = useState(false);
  const [openMessageMenuId, setOpenMessageMenuId] = useState<string | null>(null);
  const [chatSearchOpen, setChatSearchOpen] = useState(false);
  const [chatSearchQuery, setChatSearchQuery] = useState('');
  const [reportModalOpen, setReportModalOpen] = useState(false);
  const [reportReason, setReportReason] = useState('Spam or harassment');
  const [reportSuccess, setReportSuccess] = useState(false);
  const [menuNotice, setMenuNotice] = useState<string | null>(null);
  const [activeCallSession, setActiveCallSession] = useState<{ call: FirestoreCall; isCaller: boolean } | null>(null);
  const [replyToMessage, setReplyToMessage] = useState<FirestoreMessage | null>(null);
  const [swipeMessageId, setSwipeMessageId] = useState<string | null>(null);
  const [swipeOffset, setSwipeOffset] = useState(0);
  const [videoFullscreenAttachment, setVideoFullscreenAttachment] = useState<NonNullable<FirestoreMessage['attachment']> | null>(null);
  const [docPreviewAttachment, setDocPreviewAttachment] = useState<NonNullable<FirestoreMessage['attachment']> | null>(null);
  const [lightboxUrl, setLightboxUrl] = useState<string | null>(null);
  const [showCameraModal, setShowCameraModal] = useState(false);
  const [showMediaPreviewSheet, setShowMediaPreviewSheet] = useState(false);
  const [mediaQueue, setMediaQueue] = useState<MediaQueueItem[]>([]);
  const [mediaQueueCaption, setMediaQueueCaption] = useState('');
  const [mediaQueueRejection, setMediaQueueRejection] = useState<string | null>(null);
  const [isSendingMediaQueue, setIsSendingMediaQueue] = useState(false);
  const [forwardTargetMessage, setForwardTargetMessage] = useState<FirestoreMessage | null>(null);
  const [infoTargetMessage, setInfoTargetMessage] = useState<FirestoreMessage | null>(null);

  // Advanced Settings State
  const [showWallpaperModal, setShowWallpaperModal] = useState(false);
  const [showRetentionModal, setShowRetentionModal] = useState(false);
  const [showOptInSessionControls, setShowOptInSessionControls] = useState(false);
  const [customRetentionInput, setCustomRetentionInput] = useState('120');
  const [isUpdatingRetention, setIsUpdatingRetention] = useState(false);
  const [retentionError, setRetentionError] = useState<string | null>(null);
  const [isPinning, setIsPinning] = useState(false);
  const [isUpdatingWallpaper, setIsUpdatingWallpaper] = useState(false);

  // Deep-link group invite code support (?joinGroup=CODE or #chats?joinGroup=CODE)
  useEffect(() => {
    try {
      const href = window.location.href;
      const match = href.match(/[?&]joinGroup=([A-Za-z0-9]+)/i);
      if (match?.[1]) {
        setInitialJoinCode(match[1].toUpperCase());
        setShowJoinByCodeModal(true);
      }
    } catch {}
  }, []);

  const handleTogglePin = async () => {
    if (!activeConvId || !currentUser.uid) return;
    const isCurrentlyPinned = activeConv?.pinnedBy?.[currentUser.uid] || false;
    setIsPinning(true);
    try {
      await togglePinConversation(activeConvId, currentUser.uid, !isCurrentlyPinned);
      setShowChatMenu(false);
    } catch (err) {
      console.error('Failed to toggle pin:', err);
    } finally {
      setIsPinning(false);
    }
  };

  const handleToggleUnreadManual = async () => {
    if (!activeConvId || !currentUser.uid) return;
    const isCurrentlyUnread = activeConv?.unreadBy?.[currentUser.uid] || false;
    try {
      await toggleUnreadStatus(activeConvId, currentUser.uid, !isCurrentlyUnread);
      setShowChatMenu(false);
    } catch (err) {
      console.error('Failed to toggle unread:', err);
    }
  };

  const handleSaveDisappearingSetting = async (enabled: boolean, minutes?: number | null) => {
    if (!activeConvId || !currentUser.uid || isUpdatingRetention) return;
    const targetConv = conversations.find(c => c.id === activeConvId);
    if (
      targetConv?.isGroup &&
      getEffectiveGroupRole(targetConv, currentUser.uid) !== 'owner' &&
      getEffectiveGroupRole(targetConv, currentUser.uid) !== 'admin'
    ) {
      setRetentionError('Only group admins can change Disappearing Messages.');
      return;
    }

    setIsUpdatingRetention(true);
    setRetentionError(null);
    try {
      const result = await updateDisappearingMessagesSetting({
        conversationId: activeConvId,
        enabled,
        minutes: enabled ? minutes || 1440 : null,
        actor: {
          uid: currentUser.uid,
          displayName: currentUser.displayName || currentUser.name || 'You',
          photoURL: currentUser.photoURL || currentUser.avatar || '',
        },
        participantUids: targetConv?.participantUids,
        conversationName: targetConv?.isGroup ? targetConv.name : undefined,
      });
      setShowRetentionModal(false);
      setShowChatMenu(false);
      if (!enabled) {
        setShowOptInSessionControls(false);
      }
      if (result.changed) {
        setMenuNotice(
          result.enabled
            ? `Disappearing Messages turned ON (${result.minutes && result.minutes >= 1440 ? `${Math.round(result.minutes / 1440)}d` : result.minutes && result.minutes >= 60 ? `${Math.round(result.minutes / 60)}h` : `${result.minutes}m`}). Applies to new messages only.`
            : 'Disappearing Messages turned OFF. New messages will be saved normally.'
        );
        setTimeout(() => setMenuNotice(null), 4000);
      }
    } catch (err: any) {
      console.error('Failed to update Disappearing Messages:', err);
      setRetentionError(getFriendlyErrorMessage(err) || 'Could not update Disappearing Messages setting.');
    } finally {
      setIsUpdatingRetention(false);
    }
  };

  const handleUpdateRetention = async (minutes: number) => {
    await handleSaveDisappearingSetting(minutes > 0, minutes > 0 ? minutes : null);
  };

  const handleUpdateWallpaper = async (overrideValue: string) => {
    const val = (overrideValue ?? '').trim();
    if (!activeConvId || !currentUser.uid) return;
    setIsUpdatingWallpaper(true);
    try {
      if (currentUser.uid === 'user_current') {
        setConversations(prev =>
          prev.map(conv =>
            conv.id === activeConvId
              ? {
                  ...conv,
                  wallpaperBy: {
                    ...(conv.wallpaperBy || {}),
                    [currentUser.uid]: val,
                  },
                }
              : conv
          )
        );
      } else {
        await updateChatWallpaper(activeConvId, currentUser.uid, val);
      }
      setShowWallpaperModal(false);
      setShowChatMenu(false);
    } catch (err: any) {
      console.error('Failed to update wallpaper:', err);
      setMenuNotice(err?.message || 'Unable to update wallpaper.');
      setTimeout(() => setMenuNotice(null), 4000);
    } finally {
      setIsUpdatingWallpaper(false);
    }
  };

  // Generic Confirmation Dialog State
  const [confirmModal, setConfirmModal] = useState<{
    isOpen: boolean;
    title: string;
    description: string;
    confirmLabel: string;
    confirmVariant: 'danger' | 'warning' | 'primary';
    onConfirm: () => Promise<void> | void;
  }>({
    isOpen: false,
    title: '',
    description: '',
    confirmLabel: 'Confirm',
    confirmVariant: 'primary',
    onConfirm: () => {},
  });

  // Group creation state (managed via GroupCreationWizardModal)
  const convListScrollRef = useRef<HTMLDivElement>(null);
  const savedListScrollTopRef = useRef<number>(0);
  const chatMenuRef = useRef<HTMLDivElement>(null);
  const newChatMenuRef = useRef<HTMLDivElement>(null);
  const convRowMenuRef = useRef<HTMLDivElement>(null);
  const mobileViewRef = useRef<'list' | 'chat'>('list');
  mobileViewRef.current = mobileView;
  const activeConvIdRef = useRef<string | null>(activeConvId);
  activeConvIdRef.current = activeConvId;
  const pushedChatHistoryRef = useRef<boolean>(false);
  const longPressTimerRef = useRef<number | null>(null);
  const longPressStartRef = useRef<{ x: number; y: number; convId: string } | null>(null);
  const suppressNextRowClickRef = useRef<string | null>(null);

  const serverMessagesByConvRef = useRef<Record<string, FirestoreMessage[]>>({});
  const pendingMessagesByConvRef = useRef<Record<string, Record<string, FirestoreMessage>>>({});
  const activeUploadTasksRef = useRef<Record<string, any>>({});

  const overlayStateRef = useRef({
    videoFullscreen: false,
    lightbox: false,
    docPreview: false,
    cameraModal: false,
    mediaPreviewSheet: false,
    forwardModal: false,
    infoModal: false,
    selectionCount: 0,
  });
  overlayStateRef.current = {
    videoFullscreen: Boolean(videoFullscreenAttachment),
    lightbox: Boolean(lightboxUrl),
    docPreview: Boolean(docPreviewAttachment),
    cameraModal: showCameraModal,
    mediaPreviewSheet: showMediaPreviewSheet,
    forwardModal: Boolean(forwardTargetMessage),
    infoModal: Boolean(infoTargetMessage),
    selectionCount: selectedConvIds.length,
  };

  const hasAnyMenuOpen = Boolean(showChatMenu || showNewChatMenu || convRowMenu || openMessageMenuId);
  const hasAnyOverlayOrSelection = Boolean(
    hasAnyMenuOpen ||
      lightboxUrl ||
      videoFullscreenAttachment ||
      docPreviewAttachment ||
      showCameraModal ||
      showMediaPreviewSheet ||
      forwardTargetMessage ||
      infoTargetMessage ||
      selectedConvIds.length > 0
  );

  // Scoped pointerdown & Escape listeners: attached only while a menu/overlay/selection is open and cleaned up immediately on close/unmount
  useEffect(() => {
    if (!hasAnyMenuOpen && !hasAnyOverlayOrSelection) return;

    const handlePointerDown = hasAnyMenuOpen
      ? (e: PointerEvent) => {
          const target = e.target as Element | null;
          if (showNewChatMenu && (!newChatMenuRef.current || !target || !newChatMenuRef.current.contains(target))) {
            setShowNewChatMenu(false);
          }
          const updates = getMenuDismissalUpdates({
            showChatMenu,
            inChatMenu: Boolean(chatMenuRef.current && target && chatMenuRef.current.contains(target)),
            convRowMenuId: convRowMenu?.convId || null,
            inConvRowMenu: Boolean(
              convRowMenuRef.current && target && convRowMenuRef.current.contains(target)
            ),
            onSameConvRowTrigger: Boolean(
              convRowMenu && target?.closest?.(`[data-conv-row-menu-trigger="${convRowMenu.convId}"]`)
            ),
            openMessageMenuId,
            inMessageMenu: Boolean(target?.closest?.('[data-message-menu-container]')),
          });
          if (updates.closeChatMenu) setShowChatMenu(false);
          if (updates.closeConvRowMenu) setConvRowMenu(null);
          if (updates.closeMessageMenu) setOpenMessageMenuId(null);
        }
      : null;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (showNewChatMenu) setShowNewChatMenu(false);
        if (showChatMenu) setShowChatMenu(false);
        if (convRowMenu) setConvRowMenu(null);
        if (openMessageMenuId) setOpenMessageMenuId(null);
        if (lightboxUrl) setLightboxUrl(null);
        if (videoFullscreenAttachment) setVideoFullscreenAttachment(null);
        if (docPreviewAttachment) setDocPreviewAttachment(null);
        if (forwardTargetMessage) setForwardTargetMessage(null);
        if (infoTargetMessage) setInfoTargetMessage(null);
        if (selectedConvIds.length > 0) setSelectedConvIds([]);
      }
    };

    if (handlePointerDown) {
      document.addEventListener('pointerdown', handlePointerDown);
    }
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      if (handlePointerDown) {
        document.removeEventListener('pointerdown', handlePointerDown);
      }
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [
    hasAnyMenuOpen,
    hasAnyOverlayOrSelection,
    showNewChatMenu,
    showChatMenu,
    convRowMenu,
    openMessageMenuId,
    lightboxUrl,
    videoFullscreenAttachment,
    docPreviewAttachment,
    forwardTargetMessage,
    infoTargetMessage,
    selectedConvIds.length,
  ]);

  // Reset transient per-chat UI state on conversation switch (background uploads remain isolated to their targetConvId)
  useEffect(() => {
    setOpenMessageMenuId(null);
    setReplyToMessage(null);
    setChatSearchOpen(false);
    setChatSearchQuery('');
    setShowChatMenu(false);
    setConvRowMenu(null);
    setMenuNotice(null);
    setSendErrorNotice(null);
    setAttachmentError(null);
    setSwipeMessageId(null);
    setSwipeOffset(0);
    setTranslationsByMessageId({});
    autoTranslatedMsgKeysRef.current.clear();
  }, [activeConvId]);

  // Android / mobile hardware back navigation support (pushes one history state per open mobile chat)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const isMobile = window.innerWidth < 1024;
    if (mobileView === 'chat' && isMobile && !pushedChatHistoryRef.current) {
      try {
        window.history.pushState({ nixtalkMobileChat: true }, '', window.location.href);
        pushedChatHistoryRef.current = true;
      } catch {
        // ignore history API failures in restricted frames
      }
    }
  }, [mobileView]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const handleMobilePopState = () => {
      const current = overlayStateRef.current;
      if (current.videoFullscreen) {
        setVideoFullscreenAttachment(null);
        return;
      }
      if (current.lightbox) {
        setLightboxUrl(null);
        return;
      }
      if (current.docPreview) {
        setDocPreviewAttachment(null);
        return;
      }
      if (current.cameraModal) {
        setShowCameraModal(false);
        return;
      }
      if (current.mediaPreviewSheet) {
        setShowMediaPreviewSheet(false);
        return;
      }
      if (current.forwardModal) {
        setForwardTargetMessage(null);
        return;
      }
      if (current.infoModal) {
        setInfoTargetMessage(null);
        return;
      }
      if (current.selectionCount > 0) {
        setSelectedConvIds([]);
        return;
      }
      if (mobileViewRef.current === 'chat') {
        pushedChatHistoryRef.current = false;
        setMobileView('list');
      }
    };
    window.addEventListener('popstate', handleMobilePopState);
    return () => window.removeEventListener('popstate', handleMobilePopState);
  }, []);

  // Attachment & Lightbox state
  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);
  const documentInputRef = useRef<HTMLInputElement>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [filePreviewUrl, setFilePreviewUrl] = useState<string | null>(null);
  const [fileProgress, setFileProgress] = useState(0);
  const [isUploadingFile, setIsUploadingFile] = useState(false);
  const [attachmentError, setAttachmentError] = useState<string | null>(null);
  const uploadTaskRef = useRef<any>(null);
  const retryingIdsRef = useRef<Set<string>>(new Set());
  const latestMessagesRef = useRef<FirestoreMessage[]>([]);
  const failedPayloadsRef = useRef<Record<string, {
    conversationId: string;
    clean: string;
    file?: File | null;
    localPreviewUrl?: string | null;
    attachmentData?: FirestoreMessage['attachment'] | null;
    otherUid?: string;
    replyTo?: FirestoreMessage['replyTo'];
    clientMessageId: string;
  }>>({});

  // Sync reconciled server + pending messages into state when targetConvId is active
  const syncConversationMessagesState = (targetConvId: string) => {
    if (activeConvIdRef.current !== targetConvId) return;
    const serverMsgs = serverMessagesByConvRef.current[targetConvId] || [];
    const pendingMap = pendingMessagesByConvRef.current[targetConvId] || {};
    const merged = reconcileConversationMessages(serverMsgs, Object.values(pendingMap));
    latestMessagesRef.current = merged;
    setMessages(merged);
  };

  // Voice Recording state
  const [isRecordingVoice, setIsRecordingVoice] = useState(false);

  const startVoiceRecording = () => {
    setAttachmentError(null);
    setIsRecordingVoice(true);
  };

  const enqueueFilesToQueue = (files: File[], source: MediaQueueSource) => {
    if (!files || files.length === 0) return;
    setAttachmentError(null);
    setMediaQueue(prev => {
      const res = appendFilesToMediaQueue({
        existing: prev,
        files,
        source,
      });

      const messages: string[] = [];
      if (res.rejected.length > 0) {
        messages.push(
          res.rejected.length === 1
            ? res.rejected[0].reason
            : `${res.rejected.length} files skipped (${res.rejected[0].reason})`
        );
      }
      if (res.truncatedCount > 0) {
        messages.push(`Queue limit reached (max 20 items). ${res.truncatedCount} extra file(s) skipped.`);
      }
      if (messages.length > 0) {
        const msg = messages.join(' ');
        setMediaQueueRejection(msg);
        if (res.nextQueue.length === 0) {
          setAttachmentError(msg);
        }
      } else {
        setMediaQueueRejection(null);
      }

      if (res.nextQueue.length > 0) {
        setShowAttachmentModal(false);
        setShowMediaPreviewSheet(true);
      }
      return res.nextQueue;
    });
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    const items = e.clipboardData?.items;
    if (!items) return;

    const pastedFiles: File[] = [];
    for (let i = 0; i < items.length; i++) {
      const item = items[i];
      if (item.kind === 'file' && item.type.startsWith('image/')) {
        const file = item.getAsFile();
        if (file) {
          const ext = file.type.split('/')[1] || 'png';
          pastedFiles.push(
            new File([file], `pasted_screenshot_${Date.now()}_${i}.${ext}`, { type: file.type })
          );
        }
      }
    }

    if (pastedFiles.length > 0) {
      e.preventDefault();
      enqueueFilesToQueue(pastedFiles, 'paste');
    }
  };

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const handledSelectedPropRef = useRef<string | null>(null);

  // Sync selectedConversationId prop when explicit new selection is requested from outside (e.g. user profile card)
  useEffect(() => {
    if (selectedConversationId && handledSelectedPropRef.current !== selectedConversationId) {
      handledSelectedPropRef.current = selectedConversationId;
      setActiveConvId(selectedConversationId);
      setMobileView('chat');
    }
  }, [selectedConversationId]);

  useEffect(() => {
    onMobileViewChange?.(mobileView);
  }, [mobileView, onMobileViewChange]);

  useEffect(() => {
    return () => {
      onMobileViewChange?.('list');
    };
  }, [onMobileViewChange]);

  const hasExternalConversations = externalConversations !== undefined;

  // 1a. Reset per-user state on account switch
  useEffect(() => {
    if (!hasExternalConversations) {
      setConversations([]);
    }
    Object.values(activeUploadTasksRef.current).forEach(task => {
      try { task?.cancel?.(); } catch {}
    });
    activeUploadTasksRef.current = {};
    serverMessagesByConvRef.current = {};
    pendingMessagesByConvRef.current = {};
    Object.values(failedPayloadsRef.current).forEach(p => {
      if (p.localPreviewUrl) URL.revokeObjectURL(p.localPreviewUrl);
    });
    failedPayloadsRef.current = {};
    setSelectedConvIds([]);
    setConvRowMenu(null);
    setMessages([]);
    setActiveConvId(selectedConversationId || null);
    setPartnerProfile(null);
    setPartnerUid(null);
    setPermissionStatus(null);
    setSendErrorNotice(null);
    setTranslationsByMessageId({});
    autoTranslatedMsgKeysRef.current.clear();
  }, [currentUser.uid, hasExternalConversations]);

  const effectiveTranslationTarget = useMemo(
    () => resolveEffectiveTranslationLanguage(currentUser),
    [
      currentUser.preferredTranslationLanguage,
      currentUser.preferredTranslationLanguageCode,
      currentUser.explanationLanguage,
      currentUser.explanationLanguageCode,
      currentUser.nativeLanguages,
      currentUser.nativeLanguageCode,
    ]
  );

  // Invalidate displayed translations cleanly if message text was edited or user changed preferred language,
  // and hydrate any valid UID-scoped cached translations automatically.
  useEffect(() => {
    if (!currentUser.uid || !activeConvId) return;
    setTranslationsByMessageId(prev => {
      const next: Record<string, MessageTranslationUiEntry> = {};
      let changed = false;

      for (const msg of messages) {
        if (!msg.id || !msg.content || msg.isDeleted || msg.messageType === 'system' || msg.callInfo) {
          if (prev[msg.id]) changed = true;
          continue;
        }
        const currentHash = computeContentHash(msg.content.trim());
        const existing = prev[msg.id];
        if (
          existing &&
          existing.contentHash === currentHash &&
          existing.targetLanguage === effectiveTranslationTarget.name
        ) {
          next[msg.id] = existing;
          continue;
        }
        if (existing) changed = true;

        const cached = getCachedTranslation(currentUser.uid, {
          text: msg.content,
          targetLanguage: effectiveTranslationTarget.name,
          contentType: 'chat',
          scopeType: 'conversation',
          conversationId: activeConvId,
          messageId: msg.id,
        });
        if (cached) {
          next[msg.id] = {
            status: 'success',
            visible: true,
            contentHash: currentHash,
            targetLanguage: effectiveTranslationTarget.name,
            result: cached,
          };
          changed = true;
        }
      }

      if (!changed && Object.keys(prev).length === Object.keys(next).length) {
        return prev;
      }
      return next;
    });
  }, [messages, activeConvId, currentUser.uid, effectiveTranslationTarget.name]);

  const handleTranslateMessage = async (msg: FirestoreMessage, force = false) => {
    if (!currentUser.uid || !activeConvId || !msg.id || !msg.content?.trim() || msg.isDeleted) {
      return;
    }
    const targetLangName = effectiveTranslationTarget.name;
    const contentHash = computeContentHash(msg.content.trim());

    setTranslationsByMessageId(prev => ({
      ...prev,
      [msg.id]: {
        status: 'loading',
        visible: true,
        contentHash,
        targetLanguage: targetLangName,
        result: prev[msg.id]?.result,
      },
    }));

    try {
      const result = await translateText({
        uid: currentUser.uid,
        skipCache: force,
        request: {
          text: msg.content,
          targetLanguage: targetLangName,
          contentType: 'chat',
          scopeType: 'conversation',
          conversationId: activeConvId,
          messageId: msg.id,
          forceTranslate: force,
        },
      });

      setTranslationsByMessageId(prev => ({
        ...prev,
        [msg.id]: {
          status: 'success',
          visible: true,
          contentHash,
          targetLanguage: targetLangName,
          result,
        },
      }));
    } catch (err: any) {
      setTranslationsByMessageId(prev => ({
        ...prev,
        [msg.id]: {
          status: 'error',
          visible: true,
          contentHash,
          targetLanguage: targetLangName,
          error: err?.message || 'Unable to translate this message right now. Please try again.',
        },
      }));
    }
  };

  const handleToggleTranslationVisibility = (msgId: string) => {
    setTranslationsByMessageId(prev => {
      const entry = prev[msgId];
      if (!entry) return prev;
      return {
        ...prev,
        [msgId]: {
          ...entry,
          visible: !entry.visible,
        },
      };
    });
  };

  const handleDismissTranslationError = (msgId: string) => {
    setTranslationsByMessageId(prev => {
      const next = { ...prev };
      delete next[msgId];
      return next;
    });
  };

  // Optional non-blocking auto-translation for incoming chat messages when explicitly enabled in user settings
  useEffect(() => {
    if (
      currentUser.autoTranslateMessages !== true ||
      !currentUser.uid ||
      currentUser.uid === 'user_current' ||
      !activeConvId ||
      messages.length === 0
    ) {
      return;
    }

    const candidates = messages
      .filter(m => {
        if (!m.id || m.isDeleted || m.messageType === 'system' || m.callInfo) return false;
        if (m.senderId === currentUser.uid) return false;
        if (!m.content || !m.content.trim()) return false;
        const hash = computeContentHash(m.content.trim());
        const key = `${currentUser.uid}:${activeConvId}:${m.id}:${hash}:${effectiveTranslationTarget.code}`;
        if (autoTranslatedMsgKeysRef.current.has(key)) return false;
        const existing = translationsByMessageId[m.id];
        if (
          existing &&
          existing.contentHash === hash &&
          existing.targetLanguage === effectiveTranslationTarget.name &&
          (existing.status === 'success' || existing.status === 'loading')
        ) {
          return false;
        }
        return true;
      })
      .slice(-8);

    if (candidates.length === 0) return;

    let cancelled = false;
    const prioritized = [...candidates].reverse();
    (async () => {
      const BATCH_SIZE = 4;
      for (let i = 0; i < prioritized.length; i += BATCH_SIZE) {
        if (cancelled) break;
        const batch = prioritized.slice(i, i + BATCH_SIZE);
        await Promise.all(
          batch.map(candidate => {
            const hash = computeContentHash(candidate.content.trim());
            const key = `${currentUser.uid}:${activeConvId}:${candidate.id}:${hash}:${effectiveTranslationTarget.code}`;
            autoTranslatedMsgKeysRef.current.add(key);
            return handleTranslateMessage(candidate, false);
          })
        );
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [
    currentUser.autoTranslateMessages,
    currentUser.uid,
    activeConvId,
    messages,
    effectiveTranslationTarget.code,
    effectiveTranslationTarget.name,
  ]);

  // 1b. Sync shared global conversation subscription from App.tsx when provided (avoids duplicate Firestore listener)
  useEffect(() => {
    if (!hasExternalConversations || !currentUser.uid || currentUser.uid === 'user_current') {
      return;
    }
    const convs = externalConversations || [];
    setConversations(convs);
    setLoadingConversations(!externalConversationsLoaded);
    setConvError(externalConversationsError || null);
    if (externalConversationsLoaded) {
      setActiveConvId(prev => {
        if (prev && convs.some(c => c.id === prev)) return prev;
        if (selectedConversationId && convs.some(c => c.id === selectedConversationId)) {
          return selectedConversationId;
        }
        const isDesktop = typeof window !== 'undefined' && window.innerWidth >= 1024;
        if (!isDesktop) return null;
        const visibleConvs = convs.filter(c => !isConversationDeletedForUser(c, currentUser.uid));
        return visibleConvs.length > 0 ? visibleConvs[0].id : (convs.length > 0 ? convs[0].id : null);
      });
    }
  }, [
    hasExternalConversations,
    externalConversations,
    externalConversationsLoaded,
    externalConversationsError,
    currentUser.uid,
    selectedConversationId,
  ]);

  // 1c. Standalone / Demo fallback conversation subscription when App.tsx externalConversations is not passed
  useEffect(() => {
    if (hasExternalConversations && currentUser.uid && currentUser.uid !== 'user_current') {
      return;
    }

    if (!currentUser.uid) {
      setConversations([]);
      setLoadingConversations(true);
      return;
    }

    if (currentUser.uid === 'user_current') {
      const mockConvs: FirestoreConversation[] = initialConversations.map(c => ({
        id: c.id,
        isGroup: c.isGroup,
        name: c.name,
        photoURL: c.avatar,
        topic: c.topic,
        targetLanguage: c.targetLanguage,
        participantUids: ['user_current', 'user_other'],
        participants: {
          user_current: {
            displayName: currentUser.displayName || currentUser.name || 'You',
          },
          user_other: {
            displayName: c.name,
            photoURL: c.avatar,
          },
        },
        adminUids: [],
        lastMessage: c.lastMessage,
        lastMessageTime: { toMillis: () => Date.now() },
        unreadCounts: { user_current: c.unreadCount },
      }));
      setConversations(mockConvs);
      if (mockConvs.length > 0 && !activeConvId) {
        setActiveConvId(mockConvs[0].id);
      }
      setLoadingConversations(false);
      return;
    }

    setLoadingConversations(prev => (conversations.length === 0 ? true : prev));
    setConvError(null);

    const unsubscribe = subscribeToUserConversations(
      currentUser.uid,
      (convs, meta) => {
        const mergedMap = new Map<string, FirestoreConversation>();
        for (const c of extraPagedConversationsRef.current) mergedMap.set(c.id, c);
        for (const c of convs) mergedMap.set(c.id, c);
        const merged = Array.from(mergedMap.values()).sort((a, b) => {
          const timeA = a.updatedAt?.toMillis ? a.updatedAt.toMillis() : a.updatedAt?.seconds ? a.updatedAt.seconds * 1000 : 0;
          const timeB = b.updatedAt?.toMillis ? b.updatedAt.toMillis() : b.updatedAt?.seconds ? b.updatedAt.seconds * 1000 : 0;
          return timeB - timeA;
        });
        setConversations(merged);
        if (extraPagedConversationsRef.current.length === 0) {
          lastConvCursorRef.current = meta?.lastDoc ?? null;
          setHasMoreConversations((meta?.rawCount ?? convs.length) >= conversationLimit);
        }
        setLoadingConversations(false);
        setActiveConvId(prev => {
          if (prev && merged.some(c => c.id === prev)) return prev;
          if (selectedConversationId && merged.some(c => c.id === selectedConversationId)) return selectedConversationId;
          const isDesktop = typeof window !== 'undefined' && window.innerWidth >= 1024;
          if (!isDesktop) return null;
          const visibleConvs = merged.filter(c => !isConversationDeletedForUser(c, currentUser.uid));
          return visibleConvs.length > 0 ? visibleConvs[0].id : (merged.length > 0 ? merged[0].id : null);
        });
      },
      err => {
        console.error('Failed to subscribe to conversations:', err);
        setConvError('Unable to load conversations.');
        setLoadingConversations(false);
      },
      conversationLimit
    );

    return () => unsubscribe();
  }, [hasExternalConversations, currentUser.uid, initialConversations, conversationLimit]);

  const handleLoadMoreConversations = async () => {
    if (loadingMoreConversations || !currentUser?.uid) return;
    if (conversationLimit < 500) {
      setConversationLimit(prev => Math.min(500, prev + 60));
      return;
    }
    if (!lastConvCursorRef.current) {
      setHasMoreConversations(false);
      return;
    }
    setLoadingMoreConversations(true);
    try {
      const page = await fetchUserConversationsPage(currentUser.uid, 60, lastConvCursorRef.current);
      if (page.conversations.length > 0) {
        const seen = new Set(extraPagedConversationsRef.current.map(c => c.id));
        const fresh = page.conversations.filter(c => !seen.has(c.id));
        extraPagedConversationsRef.current = [...extraPagedConversationsRef.current, ...fresh];
        setConversations(prev => {
          const map = new Map<string, FirestoreConversation>();
          for (const c of prev) map.set(c.id, c);
          for (const c of page.conversations) {
            if (!map.has(c.id)) map.set(c.id, c);
          }
          return Array.from(map.values()).sort((a, b) => {
            const timeA = a.updatedAt?.toMillis ? a.updatedAt.toMillis() : a.updatedAt?.seconds ? a.updatedAt.seconds * 1000 : 0;
            const timeB = b.updatedAt?.toMillis ? b.updatedAt.toMillis() : b.updatedAt?.seconds ? b.updatedAt.seconds * 1000 : 0;
            return timeB - timeA;
          });
        });
      }
      lastConvCursorRef.current = page.lastDoc;
      setHasMoreConversations(page.hasMore);
    } catch (err) {
      console.error('Failed to load more conversations:', err);
    } finally {
      setLoadingMoreConversations(false);
    }
  };

  // Compute activeClearedAtMillis so message subscription only rebuilds when clearedAt changes, NOT on every conversation list update
  const activeConv = conversations.find(c => c.id === activeConvId);
  const activeClearedAt = activeConv?.clearedAt?.[currentUser.uid];
  const activeClearedAtMillis = getMillis(activeClearedAt);

  // 2. Subscribe to Messages of Active Conversation
  useEffect(() => {
    if (!activeConvId) {
      setMessages([]);
      return;
    }

    let isCurrent = true;
    setLoadingMessages(true);
    setMsgError(null);

    // If demo mode
    if (!currentUser.uid || currentUser.uid === 'user_current') {
      const conv = initialConversations.find(c => c.id === activeConvId);
      if (conv) {
        setMessages(
          conv.messages.map(m => ({
            id: m.id,
            conversationId: activeConvId,
            senderId: m.senderId,
            senderName: m.senderName,
            senderPhotoURL: m.senderAvatar,
            content: m.content,
            timestamp: { toMillis: () => Date.now() },
            status: ((m as any).status as any) || 'read',
            deliveredTo: [m.senderId],
            readBy: [m.senderId],
          }))
        );
      }
      setLoadingMessages(false);
      return;
    }

    const currentSubConvId = activeConvId;
    const unsubscribe = subscribeToMessages(
      currentSubConvId,
      msgs => {
        if (!isCurrent) return;
        serverMessagesByConvRef.current[currentSubConvId] = msgs;

        // Clean up any optimistic/pending entries that are now confirmed in Firestore
        const pendingMap = pendingMessagesByConvRef.current[currentSubConvId];
        if (pendingMap) {
          const confirmedIds = new Set<string>();
          for (const m of msgs) {
            if (m.id) confirmedIds.add(m.id);
            if (m.clientMessageId) confirmedIds.add(m.clientMessageId);
          }
          for (const [key, pending] of Object.entries(pendingMap)) {
            const pClientId = pending.clientMessageId || pending.id;
            if (confirmedIds.has(pending.id) || (pClientId && confirmedIds.has(pClientId))) {
              delete pendingMap[key];
              const failedEntry = failedPayloadsRef.current[key];
              if (failedEntry?.localPreviewUrl) {
                URL.revokeObjectURL(failedEntry.localPreviewUrl);
              }
              delete failedPayloadsRef.current[key];
            }
          }
        }

        const merged = reconcileConversationMessages(
          msgs,
          Object.values(pendingMessagesByConvRef.current[currentSubConvId] || {})
        );
        latestMessagesRef.current = merged;
        setMessages(merged);
        setLoadingMessages(false);

        // Acknowledge delivery for all incoming messages, and only mark seen when chat panel is visibly open
        if (currentUser.uid && currentUser.uid !== 'user_current') {
          acknowledgeMessagesDelivered(currentSubConvId, currentUser.uid, msgs);
          const isDesktop = typeof window !== 'undefined' && window.innerWidth >= 1024;
          const isChatPanelVisible = isDesktop || mobileViewRef.current === 'chat';
          if (isChatPanelVisible && (typeof document === 'undefined' || document.visibilityState === 'visible')) {
            markMessagesAsRead(
              currentSubConvId,
              currentUser.uid,
              msgs,
              currentUser.sendReadReceipts !== false
            );
          }
        }
      },
      err => {
        if (!isCurrent) return;
        console.error('Failed to subscribe to messages:', err);
        setMsgError('Could not sync messages in real time.');
        setLoadingMessages(false);
      },
      activeClearedAt
    );

    return () => {
      isCurrent = false;
      unsubscribe();
    };
  }, [activeConvId, currentUser.uid, currentUser.sendReadReceipts, activeClearedAtMillis]);

  // Real-time client TTL sweep: remove messages immediately when their expiresAt timestamp passes
  useEffect(() => {
    const now = Date.now();
    let nextExpiryMs = Infinity;
    for (const msg of messages) {
      if (typeof msg.expiresAt === 'number' && msg.expiresAt > now) {
        if (msg.expiresAt < nextExpiryMs) nextExpiryMs = msg.expiresAt;
      }
    }
    if (!Number.isFinite(nextExpiryMs)) return;

    const delayMs = Math.min(2_147_000_000, Math.max(50, nextExpiryMs - now + 25));
    const timerId = window.setTimeout(() => {
      setMessages(prev => {
        const filtered = filterActiveTemporaryMessages(prev, Date.now());
        latestMessagesRef.current = filtered;
        return filtered;
      });
    }, delayMs);

    return () => window.clearTimeout(timerId);
  }, [messages]);

  // Mark messages read right when mobile user opens the chat panel or switches back to tab
  useEffect(() => {
    if (!activeConvId || !currentUser.uid || currentUser.uid === 'user_current') return;
    const isDesktop = typeof window !== 'undefined' && window.innerWidth >= 1024;
    const isChatPanelVisible = isDesktop || mobileView === 'chat';
    if (!isChatPanelVisible) return;

    const triggerRead = () => {
      if (typeof document === 'undefined' || document.visibilityState === 'visible') {
        markMessagesAsRead(
          activeConvId,
          currentUser.uid,
          latestMessagesRef.current,
          currentUser.sendReadReceipts !== false
        );
      }
    };
    triggerRead();

    document.addEventListener('visibilitychange', triggerRead);
    window.addEventListener('focus', triggerRead);
    return () => {
      document.removeEventListener('visibilitychange', triggerRead);
      window.removeEventListener('focus', triggerRead);
    };
  }, [activeConvId, mobileView, currentUser.uid, currentUser.sendReadReceipts]);

  // Preserve conversation list scrollTop smoothly when navigating back from mobile chat view
  useLayoutEffect(() => {
    if (mobileView === 'list' && convListScrollRef.current) {
      convListScrollRef.current.scrollTop = savedListScrollTopRef.current;
    }
  }, [mobileView]);

  // Messaging Permission & Direct Partner State
  const [permissionStatus, setPermissionStatus] = useState<MessagingPermissionDetails | null>(null);
  const [permissionRefreshKey, setPermissionRefreshKey] = useState(0);
  const [checkingPermission, setCheckingPermission] = useState(false);
  const [partnerProfile, setPartnerProfile] = useState<UserProfile | null>(null);
  const [isFollowingPartner, setIsFollowingPartner] = useState(false);
  const [sendErrorNotice, setSendErrorNotice] = useState<string | null>(null);
  // Track partner for presence & block state
  const [partnerUid, setPartnerUid] = useState<string | null>(null);
  const [iBlockedPartner, setIBlockedPartner] = useState(false);
  const [partnerBlockedMe, setPartnerBlockedMe] = useState(false);

  const trackedPresenceUids = useMemo(() => {
    if (!currentUser.uid || currentUser.uid === 'user_current') {
      return [];
    }
    const uids = new Set<string>();
    conversations.forEach(c => {
      if (!c.isGroup) {
        const other = c.participantUids.find(id => id !== currentUser.uid);
        if (other) uids.add(other);
      }
    });
    if (partnerUid) uids.add(partnerUid);
    return Array.from(uids);
  }, [conversations, currentUser.uid, partnerUid]);
  const liveUsersMap = useUsersLiveMap(trackedPresenceUids);
  const partnerIsOnline = partnerUid ? Boolean(liveUsersMap[partnerUid]?.isOnline) : false;

  // Subscribe to real-time block state bi-directionally
  useEffect(() => {
    if (!partnerUid || !currentUser.uid || currentUser.uid === 'user_current') {
      setIBlockedPartner(false);
      setPartnerBlockedMe(false);
      return;
    }

    const myBlockRef = doc(db, 'users', currentUser.uid, 'blocks', partnerUid);
    const partnerBlockRef = doc(db, 'users', partnerUid, 'blocks', currentUser.uid);

    const unsub1 = onSnapshot(myBlockRef, snap => {
      setIBlockedPartner(snap.exists());
    }, () => setIBlockedPartner(false));

    const unsub2 = onSnapshot(partnerBlockRef, snap => {
      setPartnerBlockedMe(snap.exists());
    }, () => setPartnerBlockedMe(false));

    return () => {
      unsub1();
      unsub2();
    };
  }, [partnerUid, currentUser.uid]);

  // Subscribe to live follow state so Follow CTA reflects actual Firestore relationship
  useEffect(() => {
    if (!partnerUid || !currentUser.uid || currentUser.uid === 'user_current') {
      setIsFollowingPartner(false);
      return;
    }
    const unsubFollow = subscribeFollowStatus(currentUser.uid, partnerUid, isFollowing => {
      setIsFollowingPartner(isFollowing);
    });
    return () => unsubFollow();
  }, [partnerUid, currentUser.uid]);

  const handleUnblockPartner = async () => {
    if (!partnerUid || !currentUser.uid) return;
    try {
      await unblockUser(currentUser.uid, partnerUid);
      setMenuNotice('User unblocked successfully.');
      setTimeout(() => setMenuNotice(null), 3000);
    } catch (err: any) {
      setMenuNotice(`Failed to unblock: ${getFriendlyErrorMessage(err)}`);
      setTimeout(() => setMenuNotice(null), 3500);
    }
  };

  const activeConvIsGroup = Boolean(activeConv?.isGroup);
  const activeConvOtherUid = useMemo(() => {
    if (!activeConv || activeConv.isGroup) return null;
    return activeConv.participantUids.find(id => id !== currentUser.uid) || null;
  }, [activeConv?.id, activeConv?.isGroup, activeConv?.participantUids, currentUser.uid]);

  // Check permissions and load partner profile whenever active conversation or partner changes (never re-runs on message typing/unread updates)
  useEffect(() => {
    setSendErrorNotice(null);
    if (!activeConvId || !currentUser.uid || currentUser.uid === 'user_current') {
      setPermissionStatus({ allowed: true, policy: 'everyone' });
      setPartnerProfile(null);
      setPartnerUid(null);
      return;
    }

    if (activeConvIsGroup || !activeConvOtherUid) {
      setPermissionStatus({ allowed: true, policy: 'everyone' });
      setPartnerProfile(null);
      setPartnerUid(null);
      return;
    }

    const otherUid = activeConvOtherUid;
    setPartnerUid(otherUid);

    let isSubscribed = true;
    setCheckingPermission(true);

    // 1. Fetch partner's profile for presence and privacy policy
    getUserProfile(otherUid)
      .then(profile => {
        if (isSubscribed && profile) {
          setPartnerProfile(profile);
        }
      })
      .catch(() => {});

    // 2. Evaluate messaging permissions with authoritative backend / client Firestore
    checkMessagingPermission(otherUid)
      .then(res => {
        if (isSubscribed) {
          setPermissionStatus(res);
          if (res.allowed) setSendErrorNotice(null);
        }
      })
      .catch(err => {
        console.warn('Permission evaluation error:', err);
        if (isSubscribed) {
          setPermissionStatus({
            allowed: false,
            status: 'recipient_restricted',
            reason: 'Unable to verify communication permissions right now.',
            policy: 'nobody',
          });
        }
      })
      .finally(() => {
        if (isSubscribed) setCheckingPermission(false);
      });

    return () => {
      isSubscribed = false;
    };
  }, [activeConvId, activeConvIsGroup, activeConvOtherUid, currentUser.uid, permissionRefreshKey]);

  // Real-time pair permission, pair invitation, and partner profile listeners
  useEffect(() => {
    if (!partnerUid || !currentUser.uid || currentUser.uid === 'user_current') return;
    const unsubPerm = subscribePairPermission(
      currentUser.uid,
      partnerUid,
      () => {
        setPermissionRefreshKey(k => k + 1);
      },
      () => {}
    );
    const unsubRel = subscribePairRelationshipState(
      currentUser.uid,
      partnerUid,
      () => {
        setPermissionRefreshKey(k => k + 1);
      },
      () => {}
    );
    const unsubPartner = onSnapshot(
      doc(db, 'users', partnerUid),
      snap => {
        if (snap.exists()) {
          setPartnerProfile({ id: snap.id, ...(snap.data() as any) } as UserProfile);
          setPermissionRefreshKey(k => k + 1);
        }
      },
      () => {}
    );
    return () => {
      unsubPerm();
      unsubRel();
      unsubPartner();
    };
  }, [partnerUid, currentUser.uid]);

  // Auto-scroll to bottom when new messages arrive or switching chats (not on progress/read ticks)
  const lastRenderedMessageId = messages.length > 0 ? messages[messages.length - 1]?.id : null;
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeConvId, messages.length, lastRenderedMessageId]);

  const handleOpenNewGroupModal = () => {
    setShowNewGroupModal(true);
  };

  const handleFileSelect = (
    e: React.ChangeEvent<HTMLInputElement>,
    source: MediaQueueSource = 'gallery'
  ) => {
    const pickedFiles = e.target.files ? Array.from(e.target.files) : [];
    if (e.target) e.target.value = '';
    if (pickedFiles.length === 0) return;
    enqueueFilesToQueue(pickedFiles, source);
  };

  const handleRemoveQueueItem = (itemId: string) => {
    setMediaQueue(prev => {
      const { nextQueue, removedItem } = removeMediaQueueItem(prev, itemId);
      if (removedItem?.previewUrl) {
        revokeSafeObjectUrl(removedItem.previewUrl);
      }
      if (nextQueue.length === 0) {
        setShowMediaPreviewSheet(false);
        setMediaQueueCaption('');
        setMediaQueueRejection(null);
      }
      return nextQueue;
    });
  };

  const handleCancelMediaQueue = () => {
    revokeMediaQueueUrls(mediaQueue);
    setMediaQueue([]);
    setMediaQueueCaption('');
    setMediaQueueRejection(null);
    setShowMediaPreviewSheet(false);
  };

  const handleUpdateQueueItemDuration = (itemId: string, durationSec: number) => {
    setMediaQueue(prev =>
      prev.map(item => (item.id === itemId ? { ...item, durationSec } : item))
    );
  };

  const handleClearAttachment = (preserveObjectUrl = false) => {
    if (!preserveObjectUrl && filePreviewUrl) {
      URL.revokeObjectURL(filePreviewUrl);
    }
    setSelectedFile(null);
    setFilePreviewUrl(null);
    setFileProgress(0);
    setAttachmentError(null);
  };

  const handleCopyMessage = async (msg: FirestoreMessage) => {
    const text = msg.content?.trim();
    if (!text) return;
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
      } else if (typeof document !== 'undefined') {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      setMenuNotice('Message copied to clipboard.');
      setTimeout(() => setMenuNotice(null), 2500);
    } catch {
      setMenuNotice('Could not copy message automatically.');
      setTimeout(() => setMenuNotice(null), 2500);
    }
  };

  const handleToggleStarMessage = async (msg: FirestoreMessage) => {
    if (!activeConvId || !currentUser.uid || currentUser.uid === 'user_current') return;
    const currentlyStarred = Boolean(msg.starredBy?.includes(currentUser.uid));
    try {
      await toggleStarMessage(activeConvId, msg.id, currentUser.uid, currentlyStarred);
      setMenuNotice(currentlyStarred ? 'Removed star from message.' : 'Message starred.');
      setTimeout(() => setMenuNotice(null), 2500);
    } catch (err: any) {
      setMenuNotice(getFriendlyErrorMessage(err));
      setTimeout(() => setMenuNotice(null), 3500);
    }
  };

  const handleTogglePinMessage = async (msg: FirestoreMessage) => {
    if (!activeConvId || !currentUser.uid || currentUser.uid === 'user_current') return;
    const isCurrentlyPinned = activeConversation?.pinnedMessage?.messageId === msg.id;
    try {
      await togglePinConversationMessage(
        activeConvId,
        currentUser.uid,
        isCurrentlyPinned ? null : msg
      );
      setMenuNotice(isCurrentlyPinned ? 'Message unpinned.' : 'Message pinned in chat.');
      setTimeout(() => setMenuNotice(null), 2500);
    } catch (err: any) {
      setMenuNotice(getFriendlyErrorMessage(err));
      setTimeout(() => setMenuNotice(null), 3500);
    }
  };

  const handleForwardToConversations = async (
    targetConvs: FirestoreConversation[],
    msg: FirestoreMessage
  ): Promise<{ succeeded: number; failed: Array<{ name: string; reason: string }> }> => {
    let succeeded = 0;
    const failed: Array<{ name: string; reason: string }> = [];
    for (const targetConv of targetConvs) {
      const targetName = targetConv.isGroup
        ? targetConv.name
        : getDirectChatPartner(targetConv).displayName;
      const otherUid = !targetConv.isGroup
        ? targetConv.participantUids.find(id => id !== currentUser.uid)
        : undefined;
      try {
        await sendTextMessage(
          targetConv.id,
          {
            uid: currentUser.uid,
            displayName: currentUser.displayName || currentUser.name || 'You',
            photoURL: currentUser.photoURL || currentUser.avatar || '',
          },
          msg.content || '',
          otherUid,
          msg.attachment || null,
          undefined,
          generateClientMessageId()
        );
        succeeded += 1;
      } catch (err: any) {
        failed.push({ name: targetName, reason: getFriendlyErrorMessage(err) });
      }
    }
    if (succeeded > 0) {
      setMenuNotice(
        `Forwarded message to ${succeeded} ${succeeded === 1 ? 'chat' : 'chats'}.`
      );
      setTimeout(() => setMenuNotice(null), 3000);
    }
    return { succeeded, failed };
  };

  const handleSendMediaQueue = async () => {
    const targetConvId = activeConvId;
    if (!targetConvId || mediaQueue.length === 0 || isSendingMediaQueue) return;

    const targetConv = conversations.find(c => c.id === targetConvId);
    let otherUid = !targetConv?.isGroup
      ? targetConv?.participantUids.find(id => id !== currentUser.uid)
      : undefined;
    if (!otherUid && !targetConv && targetConvId.startsWith('direct_') && currentUser.uid) {
      const suffix = targetConvId.slice('direct_'.length);
      if (suffix.startsWith(`${currentUser.uid}_`)) {
        otherUid = suffix.slice(currentUser.uid.length + 1);
      } else if (suffix.endsWith(`_${currentUser.uid}`)) {
        otherUid = suffix.slice(0, -(currentUser.uid.length + 1));
      }
    }

    if (otherUid && permissionStatus && !permissionStatus.allowed) {
      setSendErrorNotice(permissionStatus.reason || 'You do not have permission to message this user.');
      return;
    }

    const itemsToSend = [...mediaQueue];
    const captionText = mediaQueueCaption.trim();

    setMediaQueue([]);
    setMediaQueueCaption('');
    setMediaQueueRejection(null);
    setShowMediaPreviewSheet(false);
    setSendErrorNotice(null);
    setAttachmentError(null);

    if (!currentUser.uid || currentUser.uid === 'user_current') {
      const localMsgs: FirestoreMessage[] = itemsToSend.map((item, idx) => ({
        id: item.clientMessageId,
        clientMessageId: item.clientMessageId,
        conversationId: targetConvId,
        senderId: 'user_current',
        senderName: currentUser.displayName || currentUser.name || 'You',
        content: idx === 0 ? captionText : '',
        timestamp: { toMillis: () => Date.now() + idx },
        status: 'sent',
        deliveredTo: [],
        readBy: ['user_current'],
        attachment: {
          type: item.kind,
          url: item.previewUrl,
          name: item.name,
          size: item.formattedSize,
          ...(item.durationSec ? { duration: String(Math.round(item.durationSec)) } : {}),
        },
      }));
      setMessages(prev => [...prev, ...localMsgs]);
      return;
    }

    setIsSendingMediaQueue(true);
    setIsUploadingFile(true);

    const replySnapshot = replyToMessage
      ? {
          messageId: replyToMessage.id,
          content: replyToMessage.content,
          senderName: replyToMessage.senderName,
        }
      : undefined;
    setReplyToMessage(null);

    if (!pendingMessagesByConvRef.current[targetConvId]) {
      pendingMessagesByConvRef.current[targetConvId] = {};
    }

    itemsToSend.forEach((item, idx) => {
      const itemCaption = idx === 0 ? captionText : '';
      failedPayloadsRef.current[item.clientMessageId] = {
        conversationId: targetConvId,
        clean: itemCaption,
        file: item.file,
        localPreviewUrl: item.previewUrl || null,
        attachmentData: null,
        otherUid,
        replyTo: idx === 0 ? replySnapshot : undefined,
        clientMessageId: item.clientMessageId,
      };
      pendingMessagesByConvRef.current[targetConvId][item.clientMessageId] = {
        id: item.clientMessageId,
        clientMessageId: item.clientMessageId,
        isOptimistic: true,
        conversationId: targetConvId,
        senderId: currentUser.uid,
        senderName: currentUser.displayName || 'You',
        content: itemCaption,
        timestamp: { toMillis: () => Date.now() + idx },
        status: 'uploading',
        uploadProgress: 0,
        deliveredTo: [],
        readBy: [currentUser.uid],
        attachment: {
          type: item.kind,
          url: item.previewUrl || '',
          name: item.name,
          size: item.formattedSize,
        },
        replyTo: idx === 0 ? replySnapshot : undefined,
      };
    });
    syncConversationMessagesState(targetConvId);

    try {
      if (!targetConv && targetConvId.startsWith('direct_') && otherUid) {
        await getOrCreateDirectConversation(
          {
            uid: currentUser.uid,
            displayName: currentUser.displayName || currentUser.name || 'You',
            photoURL: currentUser.photoURL || currentUser.avatar || '',
          },
          {
            uid: otherUid,
            displayName: 'Language Partner',
          }
        );
      }

      // Controlled concurrency (2 parallel uploads) preserves reliability and respects rate limits
      let cursor = 0;
      const workerCount = Math.min(2, itemsToSend.length);

      const uploadSingleQueueItem = async (item: MediaQueueItem, idx: number) => {
        const cId = item.clientMessageId;
        let uploadedData: FirestoreMessage['attachment'] | null = null;
        try {
          uploadedData = await uploadMessageAttachment(
            item.file,
            targetConvId,
            percent => {
              const entry = pendingMessagesByConvRef.current[targetConvId]?.[cId];
              if (entry) {
                pendingMessagesByConvRef.current[targetConvId][cId] = {
                  ...entry,
                  status: 'uploading',
                  uploadProgress: percent,
                };
                syncConversationMessagesState(targetConvId);
              }
            },
            task => {
              activeUploadTasksRef.current[cId] = task;
            }
          );

          if (failedPayloadsRef.current[cId]) {
            failedPayloadsRef.current[cId].attachmentData = uploadedData;
          }

          const entryBeforeSend = pendingMessagesByConvRef.current[targetConvId]?.[cId];
          if (entryBeforeSend) {
            pendingMessagesByConvRef.current[targetConvId][cId] = {
              ...entryBeforeSend,
              status: 'sending',
              uploadProgress: 100,
              attachment: uploadedData || entryBeforeSend.attachment,
            };
            syncConversationMessagesState(targetConvId);
          }

          const savedMsg = await sendTextMessage(
            targetConvId,
            {
              uid: currentUser.uid,
              displayName: currentUser.displayName || currentUser.name || 'You',
              photoURL: currentUser.photoURL || currentUser.avatar || '',
            },
            idx === 0 ? captionText : '',
            otherUid,
            uploadedData,
            idx === 0 ? replySnapshot : undefined,
            cId
          );

          const serverList = serverMessagesByConvRef.current[targetConvId] || [];
          const alreadyInSnapshot = serverList.some(
            m => m.id === savedMsg.id || (m.clientMessageId && m.clientMessageId === cId)
          );
          if (alreadyInSnapshot) {
            delete pendingMessagesByConvRef.current[targetConvId]?.[cId];
            if (item.previewUrl) revokeSafeObjectUrl(item.previewUrl);
          } else {
            pendingMessagesByConvRef.current[targetConvId][cId] = {
              ...savedMsg,
              clientMessageId: cId,
              isOptimistic: false,
            };
          }
          delete failedPayloadsRef.current[cId];
          syncConversationMessagesState(targetConvId);
        } catch (err: any) {
          const errMsg = String(err?.message || '').toLowerCase();
          const isPermanentDenied =
            errMsg.includes('permission') ||
            errMsg.includes('permission_denied') ||
            errMsg.includes('restricted') ||
            errMsg.includes('blocked') ||
            errMsg.includes('forbidden');
          if (isPermanentDenied && uploadedData?.url) {
            void deleteOrphanedAttachment(targetConvId, uploadedData.url, {
              publicId: uploadedData.publicId,
              resourceType: uploadedData.resourceType,
            });
            if (failedPayloadsRef.current[cId]) {
              failedPayloadsRef.current[cId].attachmentData = null;
            }
          }
          const entry = pendingMessagesByConvRef.current[targetConvId]?.[cId];
          if (entry) {
            pendingMessagesByConvRef.current[targetConvId][cId] = {
              ...entry,
              status: 'failed',
            };
          }
          syncConversationMessagesState(targetConvId);
          if (activeConvIdRef.current === targetConvId) {
            setSendErrorNotice(getFriendlyErrorMessage(err));
          }
        } finally {
          delete activeUploadTasksRef.current[cId];
        }
      };

      await Promise.all(
        Array.from({ length: workerCount }, async () => {
          while (cursor < itemsToSend.length) {
            const idx = cursor++;
            await uploadSingleQueueItem(itemsToSend[idx], idx);
          }
        })
      );
    } finally {
      setIsSendingMediaQueue(false);
      if (Object.keys(activeUploadTasksRef.current).length === 0) {
        setIsUploadingFile(false);
      }
    }
  };

  const handleSend = async (e?: React.FormEvent, overrideFile?: File) => {
    if (e) e.preventDefault();
    const targetConvId = activeConvId;
    if (!targetConvId) return;
    const fileToUpload = overrideFile || selectedFile;
    const clean = inputText.trim();
    if (!clean && !fileToUpload) return;

    const targetConv = conversations.find(c => c.id === targetConvId);
    let otherUid = !targetConv?.isGroup
      ? targetConv?.participantUids.find(id => id !== currentUser.uid)
      : undefined;
    if (!otherUid && !targetConv && targetConvId.startsWith('direct_') && currentUser.uid) {
      const suffix = targetConvId.slice('direct_'.length);
      if (suffix.startsWith(`${currentUser.uid}_`)) {
        otherUid = suffix.slice(currentUser.uid.length + 1);
      } else if (suffix.endsWith(`_${currentUser.uid}`)) {
        otherUid = suffix.slice(0, -(currentUser.uid.length + 1));
      }
    }

    // Authoritative pre-check guard
    if (otherUid && permissionStatus && !permissionStatus.allowed) {
      setSendErrorNotice(permissionStatus.reason || 'You do not have permission to message this user.');
      return;
    }

    setSendErrorNotice(null);
    setAttachmentError(null);

    if (!currentUser.uid || currentUser.uid === 'user_current') {
      const formattedSize = fileToUpload
        ? fileToUpload.size >= 1024 * 1024
          ? `${(fileToUpload.size / (1024 * 1024)).toFixed(1)} MB`
          : `${Math.round(fileToUpload.size / 1024)} KB`
        : undefined;

      const localPreview = overrideFile ? URL.createObjectURL(overrideFile) : (filePreviewUrl || '');
      if (activeConvId === targetConvId) {
        setMessages(prev => [
          ...prev,
          {
            id: `msg_${Date.now()}`,
            conversationId: targetConvId,
            senderId: 'user_current',
            senderName: currentUser.displayName || currentUser.name || 'You',
            content: clean,
            timestamp: { toMillis: () => Date.now() },
            status: 'sent',
            deliveredTo: [],
            readBy: ['user_current'],
            attachment: fileToUpload ? {
              type: detectAttachmentType(fileToUpload).type,
              url: localPreview,
              name: fileToUpload.name,
              size: formattedSize,
            } : null,
          },
        ]);
        setInputText('');
        setReplyToMessage(null);
        handleClearAttachment(Boolean(localPreview));
      }
      return;
    }

    const clientMessageId = generateClientMessageId();
    const localPreviewUrl = overrideFile
      ? URL.createObjectURL(overrideFile)
      : filePreviewUrl;
    const replySnapshot = replyToMessage
      ? {
          messageId: replyToMessage.id,
          content: replyToMessage.content,
          senderName: replyToMessage.senderName,
        }
      : undefined;

    const optimisticAttachment = fileToUpload
      ? {
          type: detectAttachmentType(fileToUpload).type,
          url: localPreviewUrl || '',
          name: fileToUpload.name,
          size:
            fileToUpload.size >= 1024 * 1024
              ? `${(fileToUpload.size / (1024 * 1024)).toFixed(1)} MB`
              : `${Math.max(1, Math.round(fileToUpload.size / 1024))} KB`,
        }
      : null;

    failedPayloadsRef.current[clientMessageId] = {
      conversationId: targetConvId,
      clean,
      file: fileToUpload,
      localPreviewUrl,
      attachmentData: null,
      otherUid,
      replyTo: replySnapshot,
      clientMessageId,
    };

    const optimisticMsg: FirestoreMessage = {
      id: clientMessageId,
      clientMessageId,
      isOptimistic: true,
      conversationId: targetConvId,
      senderId: currentUser.uid,
      senderName: currentUser.displayName || 'You',
      content: clean,
      timestamp: { toMillis: () => Date.now() },
      status: fileToUpload ? 'uploading' : 'sending',
      uploadProgress: fileToUpload ? 0 : undefined,
      deliveredTo: [],
      readBy: [currentUser.uid],
      attachment: optimisticAttachment,
      replyTo: replySnapshot,
    };

    if (!pendingMessagesByConvRef.current[targetConvId]) {
      pendingMessagesByConvRef.current[targetConvId] = {};
    }
    pendingMessagesByConvRef.current[targetConvId][clientMessageId] = optimisticMsg;

    if (activeConvIdRef.current === targetConvId) {
      syncConversationMessagesState(targetConvId);
      setInputText('');
      setReplyToMessage(null);
      handleClearAttachment(true);
    }

    let uploadedAttachmentData: FirestoreMessage['attachment'] | null = null;
    setIsSending(true);
    try {
      if (fileToUpload) {
        if (!targetConv && targetConvId.startsWith('direct_') && otherUid) {
          await getOrCreateDirectConversation(
            {
              uid: currentUser.uid,
              displayName: currentUser.displayName || currentUser.name || 'You',
              photoURL: currentUser.photoURL || currentUser.avatar || '',
            },
            {
              uid: otherUid,
              displayName: 'Language Partner',
            }
          );
        }
        setIsUploadingFile(true);
        setFileProgress(0);
        try {
          uploadedAttachmentData = await uploadMessageAttachment(
            fileToUpload,
            targetConvId,
            percent => {
              setFileProgress(percent);
              const entry = pendingMessagesByConvRef.current[targetConvId]?.[clientMessageId];
              if (entry) {
                pendingMessagesByConvRef.current[targetConvId][clientMessageId] = {
                  ...entry,
                  status: 'uploading',
                  uploadProgress: percent,
                };
                syncConversationMessagesState(targetConvId);
              }
            },
            task => {
              uploadTaskRef.current = task;
              activeUploadTasksRef.current[clientMessageId] = task;
            }
          );
          if (failedPayloadsRef.current[clientMessageId]) {
            failedPayloadsRef.current[clientMessageId].attachmentData = uploadedAttachmentData;
          }
          const entry = pendingMessagesByConvRef.current[targetConvId]?.[clientMessageId];
          if (entry) {
            pendingMessagesByConvRef.current[targetConvId][clientMessageId] = {
              ...entry,
              status: 'sending',
              uploadProgress: 100,
              attachment: uploadedAttachmentData || entry.attachment,
            };
            syncConversationMessagesState(targetConvId);
          }
        } finally {
          delete activeUploadTasksRef.current[clientMessageId];
          uploadTaskRef.current = null;
          if (Object.keys(activeUploadTasksRef.current).length === 0) {
            setIsUploadingFile(false);
          }
        }
      }

      const savedMsg = await sendTextMessage(
        targetConvId,
        {
          uid: currentUser.uid,
          displayName: currentUser.displayName || currentUser.name || 'You',
          photoURL: currentUser.photoURL || currentUser.avatar || '',
        },
        clean,
        otherUid,
        uploadedAttachmentData,
        replySnapshot,
        clientMessageId
      );

      const serverList = serverMessagesByConvRef.current[targetConvId] || [];
      const alreadyInSnapshot = serverList.some(
        m => m.id === savedMsg.id || (m.clientMessageId && m.clientMessageId === clientMessageId)
      );

      if (alreadyInSnapshot) {
        if (pendingMessagesByConvRef.current[targetConvId]) {
          delete pendingMessagesByConvRef.current[targetConvId][clientMessageId];
        }
        if (localPreviewUrl) {
          URL.revokeObjectURL(localPreviewUrl);
        }
      } else {
        if (!pendingMessagesByConvRef.current[targetConvId]) {
          pendingMessagesByConvRef.current[targetConvId] = {};
        }
        pendingMessagesByConvRef.current[targetConvId][clientMessageId] = {
          ...savedMsg,
          clientMessageId,
          isOptimistic: false,
        };
      }

      delete failedPayloadsRef.current[clientMessageId];
      syncConversationMessagesState(targetConvId);
    } catch (err: any) {
      const errMsg = String(err?.message || '').toLowerCase();
      const isPermanentDenied =
        errMsg.includes('permission') ||
        errMsg.includes('permission_denied') ||
        errMsg.includes('restricted') ||
        errMsg.includes('blocked') ||
        errMsg.includes('forbidden');

      if (isPermanentDenied && uploadedAttachmentData?.url) {
        void deleteOrphanedAttachment(targetConvId, uploadedAttachmentData.url, {
          publicId: uploadedAttachmentData.publicId,
          resourceType: uploadedAttachmentData.resourceType,
        });
        if (failedPayloadsRef.current[clientMessageId]) {
          failedPayloadsRef.current[clientMessageId].attachmentData = null;
        }
      }

      const entry = pendingMessagesByConvRef.current[targetConvId]?.[clientMessageId];
      if (entry) {
        pendingMessagesByConvRef.current[targetConvId][clientMessageId] = {
          ...entry,
          status: 'failed',
        };
      }
      syncConversationMessagesState(targetConvId);
      if (activeConvIdRef.current === targetConvId) {
        setSendErrorNotice(getFriendlyErrorMessage(err));
      }
    } finally {
      setIsSending(false);
    }
  };

  const handleDismissFailedMessage = (msg: FirestoreMessage) => {
    const key = msg.clientMessageId || msg.id;
    const task = activeUploadTasksRef.current[key];
    if (task && typeof task.cancel === 'function') {
      try { task.cancel(); } catch {}
    }
    delete activeUploadTasksRef.current[key];

    const payload = failedPayloadsRef.current[key] || failedPayloadsRef.current[msg.id];
    const convId = payload?.conversationId || msg.conversationId || activeConvIdRef.current || '';
    if (payload?.attachmentData?.url) {
      void deleteOrphanedAttachment(payload.conversationId, payload.attachmentData.url, {
        publicId: payload.attachmentData.publicId,
        resourceType: payload.attachmentData.resourceType,
      });
    }
    if (payload?.localPreviewUrl) {
      URL.revokeObjectURL(payload.localPreviewUrl);
    }
    delete failedPayloadsRef.current[key];
    delete failedPayloadsRef.current[msg.id];
    if (convId && pendingMessagesByConvRef.current[convId]) {
      delete pendingMessagesByConvRef.current[convId][key];
      delete pendingMessagesByConvRef.current[convId][msg.id];
      syncConversationMessagesState(convId);
    } else {
      setMessages(prev => prev.filter(m => m.id !== msg.id && m.clientMessageId !== key));
    }
  };

  const handleRetryMessage = async (msg: FirestoreMessage) => {
    const retryKey = msg.clientMessageId || msg.id;
    if (
      retryingIdsRef.current.has(retryKey) ||
      msg.status === 'sending' ||
      msg.status === 'uploading'
    ) {
      return; // Prevent concurrent retries from creating duplicate uploads/messages
    }
    const payload = failedPayloadsRef.current[retryKey] || failedPayloadsRef.current[msg.id];
    if (!payload || !currentUser.uid || currentUser.uid === 'user_current') {
      setSendErrorNotice('Could not locate original message payload to retry.');
      return;
    }

    const stableClientId = payload.clientMessageId || retryKey;
    const targetConvId = payload.conversationId;
    retryingIdsRef.current.add(stableClientId);
    setSendErrorNotice(null);
    setAttachmentError(null);

    const needsUpload = Boolean(!payload.attachmentData && payload.file);
    if (!pendingMessagesByConvRef.current[targetConvId]) {
      pendingMessagesByConvRef.current[targetConvId] = {};
    }
    const existingPending = pendingMessagesByConvRef.current[targetConvId][stableClientId] || msg;
    pendingMessagesByConvRef.current[targetConvId][stableClientId] = {
      ...existingPending,
      id: stableClientId,
      clientMessageId: stableClientId,
      isOptimistic: true,
      status: needsUpload ? 'uploading' : 'sending',
      uploadProgress: needsUpload ? 0 : undefined,
    };
    syncConversationMessagesState(targetConvId);

    try {
      let attachmentData = payload.attachmentData || null;
      if (!attachmentData && payload.file) {
        setIsUploadingFile(true);
        setFileProgress(0);
        try {
          attachmentData = await uploadMessageAttachment(
            payload.file,
            targetConvId,
            percent => {
              setFileProgress(percent);
              const entry = pendingMessagesByConvRef.current[targetConvId]?.[stableClientId];
              if (entry) {
                pendingMessagesByConvRef.current[targetConvId][stableClientId] = {
                  ...entry,
                  status: 'uploading',
                  uploadProgress: percent,
                };
                syncConversationMessagesState(targetConvId);
              }
            },
            task => {
              uploadTaskRef.current = task;
              activeUploadTasksRef.current[stableClientId] = task;
            }
          );
          payload.attachmentData = attachmentData;
          const entry = pendingMessagesByConvRef.current[targetConvId]?.[stableClientId];
          if (entry) {
            pendingMessagesByConvRef.current[targetConvId][stableClientId] = {
              ...entry,
              status: 'sending',
              uploadProgress: 100,
              attachment: attachmentData || entry.attachment,
            };
            syncConversationMessagesState(targetConvId);
          }
        } finally {
          delete activeUploadTasksRef.current[stableClientId];
          uploadTaskRef.current = null;
          if (Object.keys(activeUploadTasksRef.current).length === 0) {
            setIsUploadingFile(false);
          }
        }
      }

      const savedMsg = await sendTextMessage(
        targetConvId,
        {
          uid: currentUser.uid,
          displayName: currentUser.displayName || currentUser.name || 'You',
          photoURL: currentUser.photoURL || currentUser.avatar || '',
        },
        payload.clean,
        payload.otherUid,
        attachmentData,
        payload.replyTo,
        stableClientId
      );

      const serverList = serverMessagesByConvRef.current[targetConvId] || [];
      const alreadyInSnapshot = serverList.some(
        m => m.id === savedMsg.id || (m.clientMessageId && m.clientMessageId === stableClientId)
      );

      if (alreadyInSnapshot) {
        delete pendingMessagesByConvRef.current[targetConvId][stableClientId];
        if (payload.localPreviewUrl) {
          URL.revokeObjectURL(payload.localPreviewUrl);
        }
      } else {
        pendingMessagesByConvRef.current[targetConvId][stableClientId] = {
          ...savedMsg,
          clientMessageId: stableClientId,
          isOptimistic: false,
        };
      }

      delete failedPayloadsRef.current[retryKey];
      delete failedPayloadsRef.current[msg.id];
      syncConversationMessagesState(targetConvId);
    } catch (err: any) {
      const errMsg = String(err?.message || '').toLowerCase();
      const isPermanentDenied =
        errMsg.includes('permission') ||
        errMsg.includes('permission_denied') ||
        errMsg.includes('restricted') ||
        errMsg.includes('blocked') ||
        errMsg.includes('forbidden');

      if (isPermanentDenied && payload.attachmentData?.url) {
        void deleteOrphanedAttachment(targetConvId, payload.attachmentData.url, {
          publicId: payload.attachmentData.publicId,
          resourceType: payload.attachmentData.resourceType,
        });
        payload.attachmentData = null;
      }

      const entry = pendingMessagesByConvRef.current[targetConvId]?.[stableClientId];
      if (entry) {
        pendingMessagesByConvRef.current[targetConvId][stableClientId] = {
          ...entry,
          status: 'failed',
        };
      }
      syncConversationMessagesState(targetConvId);
      if (activeConvIdRef.current === targetConvId) {
        setSendErrorNotice(getFriendlyErrorMessage(err));
      }
    } finally {
      retryingIdsRef.current.delete(stableClientId);
    }
  };

  const handleFollowPartner = async () => {
    const activeConv = conversations.find(c => c.id === activeConvId);
    if (!activeConv) return;
    const otherUid = activeConv.participantUids.find(id => id !== currentUser.uid);
    if (!otherUid || !currentUser.uid) return;

    try {
      await followUser(
        currentUser.uid,
        currentUser,
        otherUid,
        partnerProfile || { displayName: getDirectChatPartner(activeConv).displayName }
      );
      setIsFollowingPartner(true);
      // Re-evaluate permissions
      const updated = await checkMessagingPermission(otherUid);
      setPermissionStatus(updated);
    } catch (fErr: any) {
      console.warn('Error following partner:', fErr);
      setMenuNotice(getFriendlyErrorMessage(fErr) || 'Could not update follow status right now.');
      setTimeout(() => setMenuNotice(null), 3500);
    }
  };

  const handleInitiateCall = async (type: 'audio' | 'video') => {
    if (!activeConv || activeConv.isGroup) return;
    const targetUid = partnerUid || activeConv.participantUids.find(id => id !== currentUser.uid);
    if (!targetUid) return;

    if (iBlockedPartner) {
      setMenuNotice('You have blocked this user. Unblock them to start a voice or video call.');
      setTimeout(() => setMenuNotice(null), 4000);
      return;
    }
    if (partnerBlockedMe) {
      setMenuNotice('You cannot call this user.');
      setTimeout(() => setMenuNotice(null), 4000);
      return;
    }

    const perm = await checkMessagingPermission(targetUid);
    setPermissionStatus(perm);
    if (!perm.allowed) {
      setMenuNotice(
        perm.reason ||
          'You cannot make voice or video calls because this user restricted direct communication.'
      );
      setTimeout(() => setMenuNotice(null), 4500);
      return;
    }

    const partner = getDirectChatPartner(activeConv);
    const targetName = partnerProfile?.displayName || partner.displayName || 'Language Partner';
    const targetAvatar = partnerProfile?.photoURL || partner.photoURL || '';

    try {
      setMenuNotice(`Calling ${targetName}...`);
      setTimeout(() => setMenuNotice(null), 3000);

      // Initiate signaling document and launch real WhatsApp call experience
      const { call } = await initiateCall(currentUser, {
        uid: targetUid,
        displayName: targetName,
        photoURL: targetAvatar,
      }, type);

      setActiveCallSession({ call, isCaller: true });
    } catch (err: any) {
      console.error('[Call Error]:', err);
      setMenuNotice(getFriendlyErrorMessage(err));
      setTimeout(() => setMenuNotice(null), 4500);
    }
  };

  // Find active conversation object
  const activeConversation = conversations.find(c => c.id === activeConvId);

  // Get other participant profile for direct conversation header (live Firestore profile authoritative over frozen snapshot)
  const getDirectChatPartner = (conv: FirestoreConversation) => {
    const otherUid = conv.participantUids.find(id => id !== currentUser.uid) || '';
    if (!otherUid) return { uid: '', displayName: conv.name, photoURL: conv.photoURL };
    const p = conv.participants?.[otherUid];
    const snapshotAvatar = typeof p?.photoURL === 'string' ? p.photoURL : (conv.photoURL || '');
    const snapshotName = p?.displayName || conv.name;
    return {
      uid: otherUid,
      displayName: resolveLiveDisplayName(liveUsersMap, otherUid, snapshotName),
      photoURL: resolveLiveAvatarUrl(liveUsersMap, otherUid, snapshotAvatar),
    };
  };

  // Filter conversations by deleted state, archived state, search, and tab
  const { conversations: filteredConversations, archivedCount } = useMemo(
    () =>
      filterAndSortConversations({
        conversations,
        uid: currentUser.uid,
        searchQuery,
        filterType,
        getPartnerName: conv => getDirectChatPartner(conv).displayName,
      }),
    [conversations, currentUser.uid, searchQuery, filterType, liveUsersMap]
  );

  const selectedConvs = useMemo(
    () => conversations.filter(c => selectedConvIds.includes(c.id)),
    [conversations, selectedConvIds]
  );
  const isSelectionMode = selectedConvIds.length > 0;

  const openConversationRow = (conv: FirestoreConversation) => {
    if (convListScrollRef.current) {
      savedListScrollTopRef.current = convListScrollRef.current.scrollTop;
    }
    setActiveConvId(conv.id);
    setMobileView('chat');
    const unreadCountVal = getVisibleConversationUnreadCount(conv, currentUser.uid);
    if (currentUser.uid && currentUser.uid !== 'user_current' && unreadCountVal > 0) {
      markConversationAsRead(conv.id, currentUser.uid);
    }
  };

  const openRowContextMenuAt = (convId: string, clientX: number, clientY: number) => {
    const vw = typeof window !== 'undefined' ? window.innerWidth : 1024;
    const vh = typeof window !== 'undefined' ? window.innerHeight : 768;
    const pos = clampContextMenuPosition(clientX, clientY, 224, 340, vw, vh);
    setConvRowMenu({ convId, ...pos });
  };

  const handleRowPin = async (conv: FirestoreConversation) => {
    if (!currentUser.uid) return;
    setConvRowMenu(null);
    const nextPinned = !isConversationPinnedForUser(conv, currentUser.uid);
    try {
      await togglePinConversation(conv.id, currentUser.uid, nextPinned);
    } catch (err) {
      setMenuNotice(getFriendlyErrorMessage(err));
      setTimeout(() => setMenuNotice(null), 3000);
    }
  };

  const handleRowUnread = async (conv: FirestoreConversation) => {
    if (!currentUser.uid) return;
    setConvRowMenu(null);
    const hasUnread = getVisibleConversationUnreadCount(conv, currentUser.uid) > 0;
    try {
      if (hasUnread) {
        await markConversationAsRead(conv.id, currentUser.uid);
        await toggleUnreadStatus(conv.id, currentUser.uid, false);
      } else {
        await toggleUnreadStatus(conv.id, currentUser.uid, true);
      }
    } catch (err) {
      setMenuNotice(getFriendlyErrorMessage(err));
      setTimeout(() => setMenuNotice(null), 3000);
    }
  };

  const handleRowMute = async (conv: FirestoreConversation) => {
    if (!currentUser.uid) return;
    setConvRowMenu(null);
    const nextMuted = !isConversationMutedForUser(conv, currentUser.uid);
    try {
      await toggleMuteConversation(conv.id, currentUser.uid, nextMuted);
      setMenuNotice(nextMuted ? 'Notifications muted.' : 'Notifications unmuted.');
      setTimeout(() => setMenuNotice(null), 3000);
    } catch (err) {
      setMenuNotice(getFriendlyErrorMessage(err));
      setTimeout(() => setMenuNotice(null), 3000);
    }
  };

  const handleRowArchive = async (conv: FirestoreConversation) => {
    if (!currentUser.uid) return;
    setConvRowMenu(null);
    const nextArchived = !isConversationArchivedForUser(conv, currentUser.uid);
    try {
      await archiveConversation(conv.id, currentUser.uid, nextArchived);
      if (nextArchived && activeConvId === conv.id && typeof window !== 'undefined' && window.innerWidth < 768) {
        setMobileView('list');
      }
      setMenuNotice(nextArchived ? 'Chat archived.' : 'Chat moved back to Chats.');
      setTimeout(() => setMenuNotice(null), 3000);
    } catch (err) {
      setMenuNotice(getFriendlyErrorMessage(err));
      setTimeout(() => setMenuNotice(null), 3000);
    }
  };

  const handleRowClear = (conv: FirestoreConversation) => {
    setConvRowMenu(null);
    if (!currentUser.uid) return;
    setConfirmModal({
      isOpen: true,
      title: 'Clear Chat Messages',
      description: 'Clear message history in this conversation for your view? Other participants will still see their copy of the conversation.',
      confirmLabel: 'Clear Messages',
      confirmVariant: 'warning',
      onConfirm: async () => {
        await clearConversationMessages(conv.id, currentUser.uid);
        setMenuNotice('Chat cleared.');
        setTimeout(() => setMenuNotice(null), 3000);
      },
    });
  };

  const handleRowDelete = (conv: FirestoreConversation) => {
    setConvRowMenu(null);
    if (!currentUser.uid) return;
    setConfirmModal({
      isOpen: true,
      title: 'Delete Chat',
      description: 'Delete this chat? It will be removed from your chat list and prior message history will be hidden for you. It will NOT block the user. If a new message is received, the conversation will reappear.',
      confirmLabel: 'Delete Chat',
      confirmVariant: 'danger',
      onConfirm: async () => {
        await deleteConversationForUser(conv.id, currentUser.uid);
        if (activeConvId === conv.id) {
          setActiveConvId(null);
          setMobileView('list');
        }
        setSelectedConvIds(prev => prev.filter(id => id !== conv.id));
        setMenuNotice('Chat deleted from your list.');
        setTimeout(() => setMenuNotice(null), 3000);
      },
    });
  };

  const runBulkAction = async (fn: (conv: FirestoreConversation) => Promise<void>) => {
    if (!currentUser.uid || selectedConvs.length === 0 || isBulkActionLoading) return;
    setIsBulkActionLoading(true);
    try {
      await Promise.all(selectedConvs.map(fn));
      setSelectedConvIds([]);
    } catch (err) {
      setMenuNotice(getFriendlyErrorMessage(err));
      setTimeout(() => setMenuNotice(null), 3000);
    } finally {
      setIsBulkActionLoading(false);
    }
  };

  const handleBulkPin = () => {
    const allPinned = selectedConvs.every(c => isConversationPinnedForUser(c, currentUser.uid));
    return runBulkAction(c => togglePinConversation(c.id, currentUser.uid, !allPinned));
  };

  const handleBulkUnread = () => {
    const anyUnread = selectedConvs.some(c => getVisibleConversationUnreadCount(c, currentUser.uid) > 0);
    return runBulkAction(async c => {
      if (anyUnread) {
        await markConversationAsRead(c.id, currentUser.uid);
        await toggleUnreadStatus(c.id, currentUser.uid, false);
      } else {
        await toggleUnreadStatus(c.id, currentUser.uid, true);
      }
    });
  };

  const handleBulkMute = () => {
    const allMuted = selectedConvs.every(c => isConversationMutedForUser(c, currentUser.uid));
    return runBulkAction(c => toggleMuteConversation(c.id, currentUser.uid, !allMuted));
  };

  const handleBulkArchive = () => {
    const allArchived = selectedConvs.every(c => isConversationArchivedForUser(c, currentUser.uid));
    return runBulkAction(c => archiveConversation(c.id, currentUser.uid, !allArchived));
  };

  const handleBulkDelete = () => {
    if (!currentUser.uid || selectedConvs.length === 0) return;
    const count = selectedConvs.length;
    const targets = [...selectedConvs];
    setConfirmModal({
      isOpen: true,
      title: `Delete ${count} ${count === 1 ? 'Chat' : 'Chats'}`,
      description: `Delete ${count} selected ${count === 1 ? 'chat' : 'chats'}? They will be removed from your chat list and prior history will be hidden for you. Other participants are unaffected, and no user is blocked.`,
      confirmLabel: `Delete ${count === 1 ? 'Chat' : 'Chats'}`,
      confirmVariant: 'danger',
      onConfirm: async () => {
        setIsBulkActionLoading(true);
        try {
          await Promise.all(targets.map(c => deleteConversationForUser(c.id, currentUser.uid)));
          if (activeConvId && targets.some(c => c.id === activeConvId)) {
            setActiveConvId(null);
            setMobileView('list');
          }
          setSelectedConvIds([]);
        } finally {
          setIsBulkActionLoading(false);
        }
      },
    });
  };

  const formatTimestamp = (ts: any): string => {
    if (!ts) return 'Just now';
    let date: Date;
    if (ts.toDate) {
      date = ts.toDate();
    } else if (ts.toMillis) {
      date = new Date(ts.toMillis());
    } else if (ts.seconds) {
      date = new Date(ts.seconds * 1000);
    } else {
      date = new Date();
    }
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const activeRowMenuConv = convRowMenu
    ? conversations.find(c => c.id === convRowMenu.convId) || null
    : null;

  return (
    <div className="flex-1 flex flex-col lg:flex-row h-full min-h-0 overflow-hidden bg-slate-50 dark:bg-[#100D2B]">
      {/* Left Column: Conversation List */}
      <div
        className={`w-full lg:w-80 xl:w-96 flex flex-col bg-white dark:bg-[#18143F] border-r border-slate-200 dark:border-[#2B2363] shrink-0 h-full min-h-0 ${
          mobileView === 'chat' ? 'hidden lg:flex' : 'flex'
        }`}
      >
        {/* Top Header OR Contextual Multi-Select Action Bar */}
        {isSelectionMode ? (
          <div className="p-3 sm:p-3.5 border-b border-slate-200 dark:border-[#2B2363] bg-[#5141A8] text-white space-y-2 shrink-0">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <button
                  type="button"
                  onClick={() => setSelectedConvIds([])}
                  aria-label="Exit chat selection"
                  className="min-w-[44px] min-h-[44px] -ml-1 flex items-center justify-center rounded-xl hover:bg-white/15 cursor-pointer shrink-0"
                >
                  <X className="w-5 h-5" />
                </button>
                <span className="text-sm font-bold tabular-nums truncate">
                  {selectedConvIds.length} selected
                </span>
              </div>

              <div className="flex items-center gap-0.5 shrink-0">
                <button
                  type="button"
                  disabled={isBulkActionLoading}
                  onClick={handleBulkPin}
                  title={selectedConvs.every(c => isConversationPinnedForUser(c, currentUser.uid)) ? 'Unpin selected' : 'Pin selected'}
                  aria-label="Pin or unpin selected chats"
                  className="min-w-[42px] min-h-[42px] flex items-center justify-center rounded-xl hover:bg-white/15 cursor-pointer disabled:opacity-50"
                >
                  <Pin className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  disabled={isBulkActionLoading}
                  onClick={handleBulkUnread}
                  title={selectedConvs.some(c => getVisibleConversationUnreadCount(c, currentUser.uid) > 0) ? 'Mark selected as read' : 'Mark selected as unread'}
                  aria-label="Toggle read or unread on selected chats"
                  className="min-w-[42px] min-h-[42px] flex items-center justify-center rounded-xl hover:bg-white/15 cursor-pointer disabled:opacity-50"
                >
                  {selectedConvs.some(c => getVisibleConversationUnreadCount(c, currentUser.uid) > 0) ? (
                    <Eye className="w-4 h-4" />
                  ) : (
                    <EyeOff className="w-4 h-4" />
                  )}
                </button>
                <button
                  type="button"
                  disabled={isBulkActionLoading}
                  onClick={handleBulkMute}
                  title={selectedConvs.every(c => isConversationMutedForUser(c, currentUser.uid)) ? 'Unmute selected' : 'Mute selected'}
                  aria-label="Mute or unmute selected chats"
                  className="min-w-[42px] min-h-[42px] flex items-center justify-center rounded-xl hover:bg-white/15 cursor-pointer disabled:opacity-50"
                >
                  {selectedConvs.every(c => isConversationMutedForUser(c, currentUser.uid)) ? (
                    <Bell className="w-4 h-4" />
                  ) : (
                    <BellOff className="w-4 h-4" />
                  )}
                </button>
                <button
                  type="button"
                  disabled={isBulkActionLoading}
                  onClick={handleBulkArchive}
                  title={selectedConvs.every(c => isConversationArchivedForUser(c, currentUser.uid)) ? 'Unarchive selected' : 'Archive selected'}
                  aria-label="Archive or unarchive selected chats"
                  className="min-w-[42px] min-h-[42px] flex items-center justify-center rounded-xl hover:bg-white/15 cursor-pointer disabled:opacity-50"
                >
                  <Archive className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  disabled={isBulkActionLoading}
                  onClick={handleBulkDelete}
                  title="Delete selected chats"
                  aria-label="Delete selected chats"
                  className="min-w-[42px] min-h-[42px] flex items-center justify-center rounded-xl hover:bg-rose-500/80 cursor-pointer disabled:opacity-50"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="p-3 sm:p-4 border-b border-slate-100 dark:border-[#2B2363]/80 space-y-2.5 shrink-0 relative" ref={newChatMenuRef}>
            <div className="hidden lg:flex items-center justify-between gap-2">
              <h2 className="text-xl font-bold text-[#25213D] dark:text-white tracking-tight">
                Chats
              </h2>
              <button
                type="button"
                onClick={() => setShowNewChatMenu(prev => !prev)}
                aria-label="New chat or group"
                aria-expanded={showNewChatMenu}
                className="min-w-[40px] min-h-[40px] px-3 rounded-xl bg-[#7655F6] hover:bg-[#6240E8] text-white text-xs font-semibold inline-flex items-center gap-1.5 shadow-xs transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>New</span>
              </button>
            </div>

            {/* Search Box + Mobile Single '+' Action Trigger */}
            <div className="flex items-center gap-2">
              <div className="relative flex-1 min-w-0">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search chats..."
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  className="w-full min-h-[44px] md:min-h-[38px] pl-9 pr-4 py-2 text-sm rounded-xl bg-slate-100 dark:bg-[#130F35] border border-transparent focus:border-[#7655F6] focus:outline-none text-[#25213D] dark:text-white placeholder-slate-400"
                />
              </div>
              <button
                type="button"
                onClick={() => setShowNewChatMenu(prev => !prev)}
                aria-label="New chat or group"
                aria-expanded={showNewChatMenu}
                className="lg:hidden min-w-[44px] min-h-[44px] rounded-xl bg-[#7655F6] hover:bg-[#6240E8] text-white flex items-center justify-center shadow-xs transition-colors cursor-pointer shrink-0"
              >
                <Plus className="w-5 h-5" />
              </button>
            </div>

            {showNewChatMenu && (
              <div className="absolute right-3 sm:right-4 top-14 sm:top-14 w-56 bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] rounded-2xl shadow-xl z-50 p-1.5 text-xs">
                {onTabChange && (
                  <button
                    type="button"
                    onClick={() => {
                      setShowNewChatMenu(false);
                      onTabChange('discover');
                    }}
                    className="w-full min-h-[44px] flex items-center gap-2.5 px-3 py-2 text-[#25213D] dark:text-slate-100 hover:bg-[#F5F3FF] dark:hover:bg-[#221B54] rounded-xl font-medium cursor-pointer"
                  >
                    <Compass className="w-4 h-4 text-[#7655F6]" />
                    <span>New Chat (Find Partners)</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setShowNewChatMenu(false);
                    handleOpenNewGroupModal();
                  }}
                  className="w-full min-h-[44px] flex items-center gap-2.5 px-3 py-2 text-[#25213D] dark:text-slate-100 hover:bg-[#F5F3FF] dark:hover:bg-[#221B54] rounded-xl font-medium cursor-pointer"
                >
                  <Users className="w-4 h-4 text-[#7655F6]" />
                  <span>New Group</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowNewChatMenu(false);
                    setShowJoinByCodeModal(true);
                  }}
                  className="w-full min-h-[44px] flex items-center gap-2.5 px-3 py-2 text-[#25213D] dark:text-slate-100 hover:bg-[#F5F3FF] dark:hover:bg-[#221B54] rounded-xl font-medium cursor-pointer"
                >
                  <KeyRound className="w-4 h-4 text-emerald-500" />
                  <span>Join by Invite Code</span>
                </button>
              </div>
            )}

            {/* Clean Filter Tabs */}
            <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-[#130F35] rounded-xl text-xs font-medium overflow-x-auto no-scrollbar">
              {(
                [
                  { id: 'all', label: 'All' },
                  { id: 'unread', label: 'Unread' },
                  { id: 'groups', label: 'Groups' },
                  { id: 'archived', label: archivedCount > 0 ? `Archived (${archivedCount})` : 'Archived' },
                ] as const
              ).map(tab => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilterType(tab.id)}
                  className={`flex-1 px-2.5 py-2 min-h-[44px] md:min-h-[38px] rounded-lg text-center transition-colors cursor-pointer whitespace-nowrap ${
                    filterType === tab.id
                      ? 'bg-white dark:bg-[#221B54] text-[#25213D] dark:text-white shadow-xs font-semibold'
                      : 'text-slate-500 dark:text-slate-400 hover:text-[#25213D] dark:hover:text-slate-200'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Conversation List Scroll Area */}
        <div
          ref={convListScrollRef}
          className="flex-1 min-h-0 overflow-y-auto scroll-touch divide-y divide-slate-100 dark:divide-[#2B2363]/50"
        >
          {loadingConversations ? (
            <div className="p-8 text-center text-xs text-slate-400">
              <div className="w-6 h-6 border-2 border-[#7655F6] border-t-transparent rounded-full animate-spin mx-auto mb-2" />
              Loading chats...
            </div>
          ) : convError ? (
            <div className="p-8 text-center text-xs text-rose-500 dark:text-rose-400">
              {convError}
            </div>
          ) : filteredConversations.length === 0 ? (
            <div className="p-6 sm:p-8 flex flex-col items-center justify-center text-center space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-[#F5F3FF] dark:bg-[#221B54] text-[#7655F6] flex items-center justify-center">
                <MessageSquare className="w-6 h-6" />
              </div>
              <div className="space-y-1 max-w-[240px]">
                <p className="text-sm font-semibold text-[#25213D] dark:text-white">
                  {filterType === 'archived'
                    ? 'No archived chats'
                    : filterType === 'unread'
                    ? 'All caught up'
                    : filterType === 'groups'
                    ? 'No study groups yet'
                    : searchQuery
                    ? 'No matching chats'
                    : 'No conversations yet'}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  {filterType === 'all' && !searchQuery
                    ? 'Connect with a language partner in Discover or start a study group.'
                    : 'Try another filter or search term.'}
                </p>
              </div>
              {filterType === 'archived' ? (
                <button
                  type="button"
                  onClick={() => setFilterType('all')}
                  className="min-h-[44px] px-4 rounded-xl text-xs font-semibold text-[#7655F6] hover:bg-[#F5F3FF] dark:hover:bg-[#221B54] cursor-pointer"
                >
                  Back to All Chats
                </button>
              ) : filterType === 'all' && !searchQuery ? (
                <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                  {onTabChange && (
                    <Button
                      variant="primary"
                      size="sm"
                      leftIcon={<Compass className="w-4 h-4" />}
                      onClick={() => onTabChange('discover')}
                      className="min-h-[44px]"
                    >
                      Explore Partners
                    </Button>
                  )}
                  <Button
                    variant="outline"
                    size="sm"
                    leftIcon={<Users className="w-4 h-4" />}
                    onClick={handleOpenNewGroupModal}
                    className="min-h-[44px]"
                  >
                    New Group
                  </Button>
                </div>
              ) : null}
            </div>
          ) : (
            filteredConversations.map((conv) => {
              const isSelected = conv.id === activeConvId;
              const isRowChecked = selectedConvIds.includes(conv.id);
              const isDirect = !conv.isGroup;
              const partner = isDirect ? getDirectChatPartner(conv) : null;
              const title = isDirect ? partner?.displayName || 'Language Partner' : conv.name;
              const avatarSrc = isDirect ? partner?.photoURL : conv.photoURL;
              const unread = conv.unreadCounts?.[currentUser.uid || ''] || 0;
              const isManualUnread = conv.unreadBy?.[currentUser.uid || ''] || false;
              const isPinned = isConversationPinnedForUser(conv, currentUser.uid);
              const isMuted = isConversationMutedForUser(conv, currentUser.uid);

              return (
                <div
                  key={conv.id}
                  onTouchStart={e => {
                    const touch = e.touches[0];
                    if (!touch) return;
                    if (longPressTimerRef.current) {
                      window.clearTimeout(longPressTimerRef.current);
                    }
                    longPressStartRef.current = { x: touch.clientX, y: touch.clientY, convId: conv.id };
                    longPressTimerRef.current = window.setTimeout(() => {
                      longPressTimerRef.current = null;
                      suppressNextRowClickRef.current = conv.id;
                      setSelectedConvIds(prev => (prev.includes(conv.id) ? prev : [...prev, conv.id]));
                      try {
                        if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
                          navigator.vibrate(18);
                        }
                      } catch {}
                    }, LONG_PRESS_DURATION_MS);
                  }}
                  onTouchMove={e => {
                    const start = longPressStartRef.current;
                    const touch = e.touches[0];
                    if (!start || !touch || !longPressTimerRef.current) return;
                    if (shouldCancelLongPress(start.x, start.y, touch.clientX, touch.clientY)) {
                      window.clearTimeout(longPressTimerRef.current);
                      longPressTimerRef.current = null;
                    }
                  }}
                  onTouchEnd={() => {
                    if (longPressTimerRef.current) {
                      window.clearTimeout(longPressTimerRef.current);
                      longPressTimerRef.current = null;
                    }
                  }}
                  onTouchCancel={() => {
                    if (longPressTimerRef.current) {
                      window.clearTimeout(longPressTimerRef.current);
                      longPressTimerRef.current = null;
                    }
                  }}
                  onContextMenu={e => {
                    e.preventDefault();
                    e.stopPropagation();
                    openRowContextMenuAt(conv.id, e.clientX, e.clientY);
                  }}
                  onClick={() => {
                    if (suppressNextRowClickRef.current === conv.id) {
                      suppressNextRowClickRef.current = null;
                      return;
                    }
                    if (isSelectionMode) {
                      setSelectedConvIds(prev => toggleConversationSelection(prev, conv.id));
                      return;
                    }
                    openConversationRow(conv);
                  }}
                  className={`group/row flex items-center gap-3 px-3.5 py-3 transition-colors cursor-pointer relative select-none ${
                    isRowChecked
                      ? 'bg-[#7655F6]/14 dark:bg-[#2F2570]'
                      : isSelected
                      ? 'bg-[#F5F3FF] dark:bg-[#221B54]'
                      : 'hover:bg-slate-50 dark:hover:bg-[#1f194d]/40'
                  }`}
                >
                  <div className="relative shrink-0">
                    <Avatar
                      src={avatarSrc}
                      name={title}
                      size="md"
                      flag={isDirect ? '💬' : '👥'}
                      isOnline={isDirect && partner?.uid ? Boolean(liveUsersMap[partner.uid]?.isOnline) : false}
                    />
                    {isRowChecked && (
                      <span className="absolute -bottom-0.5 -right-0.5 w-5 h-5 rounded-full bg-[#7655F6] text-white border-2 border-white dark:border-[#18143F] flex items-center justify-center shadow-sm">
                        <Check className="w-3 h-3 stroke-[3]" />
                      </span>
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-baseline gap-1.5 mb-0.5">
                      <div className="flex items-center gap-1 min-w-0">
                        <h4 className="text-sm font-semibold text-[#25213D] dark:text-white truncate">
                          {title}
                        </h4>
                        {isPinned && <Pin className="w-3 h-3 text-[#7655F6] fill-current shrink-0" />}
                        {isMuted && <BellOff className="w-3 h-3 text-slate-400 shrink-0" />}
                      </div>
                      <span className="text-[11px] text-slate-400 shrink-0 tabular-nums">
                        {formatTimestamp(conv.lastMessageTime || conv.updatedAt)}
                      </span>
                    </div>

                    <div className="flex justify-between items-center gap-2">
                      <p className={`text-xs truncate ${unread > 0 || isManualUnread ? 'text-[#25213D] dark:text-white font-semibold' : 'text-slate-500 dark:text-slate-400'}`}>
                        {conv.lastMessage || 'Start chatting...'}
                      </p>
                      {(unread > 0 || isManualUnread) && (
                        <span className={`shrink-0 tabular-nums ${unread > 0 ? 'min-w-[20px] h-5 px-1.5 bg-[#7655F6] text-white text-[10px] font-bold rounded-full flex items-center justify-center' : 'w-2.5 h-2.5 bg-[#7655F6] rounded-full'}`}>
                          {unread > 0 ? unread : ''}
                        </span>
                      )}
                    </div>
                  </div>

                  {!isSelectionMode && (
                    <button
                      type="button"
                      data-conv-row-menu-trigger={conv.id}
                      onClick={e => {
                        e.stopPropagation();
                        if (convRowMenu?.convId === conv.id) {
                          setConvRowMenu(null);
                          return;
                        }
                        const rect = e.currentTarget.getBoundingClientRect();
                        openRowContextMenuAt(conv.id, rect.right - 224, rect.bottom + 4);
                      }}
                      onTouchStart={e => e.stopPropagation()}
                      aria-label={`Options for ${title}`}
                      title="Conversation options"
                      className="min-w-[44px] min-h-[44px] sm:min-w-[36px] sm:min-h-[36px] -mr-1.5 flex items-center justify-center rounded-xl text-slate-400 hover:text-[#25213D] dark:hover:text-white hover:bg-slate-200/70 dark:hover:bg-[#2E256D] transition-colors cursor-pointer shrink-0"
                    >
                      <MoreVertical className="w-4 h-4" />
                    </button>
                  )}
                </div>
              );
            })
          )}
          {!hasExternalConversations && hasMoreConversations && (
            <div className="px-3 py-2 flex justify-center">
              <button
                type="button"
                onClick={handleLoadMoreConversations}
                disabled={loadingMoreConversations}
                className="w-full py-2 rounded-xl text-xs font-medium text-[#7958F5] dark:text-[#A58DFB] bg-[#7958F5]/10 hover:bg-[#7958F5]/20 disabled:opacity-50 transition-colors cursor-pointer"
              >
                {loadingMoreConversations ? 'Loading conversations...' : 'Load more conversations'}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Conversation Row Contextual Menu (3-dot button & Desktop Right-Click) */}
      {convRowMenu && activeRowMenuConv && (
        <div
          ref={convRowMenuRef}
          style={{ left: convRowMenu.left, top: convRowMenu.top }}
          onClick={e => e.stopPropagation()}
          className="fixed z-50 w-56 bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] rounded-2xl shadow-2xl p-1.5 text-xs text-slate-700 dark:text-slate-200"
        >
          <button
            type="button"
            onClick={() => {
              setConvRowMenu(null);
              openConversationRow(activeRowMenuConv);
            }}
            className="w-full min-h-[40px] flex items-center gap-2.5 px-3 py-2 hover:bg-slate-100 dark:hover:bg-[#221B54] rounded-xl cursor-pointer"
          >
            <MessageSquare className="w-3.5 h-3.5 text-[#7958F5]" />
            <span>Open Chat</span>
          </button>

          <button
            type="button"
            onClick={() => handleRowUnread(activeRowMenuConv)}
            className="w-full min-h-[40px] flex items-center gap-2.5 px-3 py-2 hover:bg-slate-100 dark:hover:bg-[#221B54] rounded-xl cursor-pointer"
          >
            {getVisibleConversationUnreadCount(activeRowMenuConv, currentUser.uid) > 0 ? (
              <>
                <Eye className="w-3.5 h-3.5 text-emerald-500" />
                <span>Mark as Read</span>
              </>
            ) : (
              <>
                <EyeOff className="w-3.5 h-3.5 text-[#7958F5]" />
                <span>Mark as Unread</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => handleRowPin(activeRowMenuConv)}
            className="w-full min-h-[40px] flex items-center gap-2.5 px-3 py-2 hover:bg-slate-100 dark:hover:bg-[#221B54] rounded-xl cursor-pointer"
          >
            {isConversationPinnedForUser(activeRowMenuConv, currentUser.uid) ? (
              <>
                <PinOff className="w-3.5 h-3.5 text-amber-400" />
                <span>Unpin Chat</span>
              </>
            ) : (
              <>
                <Pin className="w-3.5 h-3.5 text-[#7958F5]" />
                <span>Pin Chat</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => handleRowMute(activeRowMenuConv)}
            className="w-full min-h-[40px] flex items-center gap-2.5 px-3 py-2 hover:bg-slate-100 dark:hover:bg-[#221B54] rounded-xl cursor-pointer"
          >
            {isConversationMutedForUser(activeRowMenuConv, currentUser.uid) ? (
              <>
                <Bell className="w-3.5 h-3.5 text-emerald-500" />
                <span>Unmute Notifications</span>
              </>
            ) : (
              <>
                <BellOff className="w-3.5 h-3.5 text-amber-400" />
                <span>Mute Notifications</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => handleRowArchive(activeRowMenuConv)}
            className="w-full min-h-[40px] flex items-center gap-2.5 px-3 py-2 hover:bg-slate-100 dark:hover:bg-[#221B54] rounded-xl cursor-pointer"
          >
            <Archive className="w-3.5 h-3.5 text-purple-500" />
            <span>
              {isConversationArchivedForUser(activeRowMenuConv, currentUser.uid)
                ? 'Unarchive Chat'
                : 'Archive Chat'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              const id = activeRowMenuConv.id;
              setConvRowMenu(null);
              setSelectedConvIds(prev => (prev.includes(id) ? prev : [...prev, id]));
            }}
            className="w-full min-h-[40px] flex items-center gap-2.5 px-3 py-2 hover:bg-slate-100 dark:hover:bg-[#221B54] rounded-xl cursor-pointer"
          >
            <CheckSquare className="w-3.5 h-3.5 text-slate-400" />
            <span>Select Chats</span>
          </button>

          <div className="h-px bg-slate-100 dark:bg-[#2B2363] my-1 mx-2" />

          <button
            type="button"
            onClick={() => handleRowClear(activeRowMenuConv)}
            className="w-full min-h-[40px] flex items-center gap-2.5 px-3 py-2 hover:bg-slate-100 dark:hover:bg-[#221B54] rounded-xl cursor-pointer"
          >
            <Clock className="w-3.5 h-3.5 text-amber-500" />
            <span>Clear Chat Messages</span>
          </button>

          <button
            type="button"
            onClick={() => handleRowDelete(activeRowMenuConv)}
            className="w-full min-h-[40px] flex items-center gap-2.5 px-3 py-2 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 rounded-xl cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Delete Chat</span>
          </button>
        </div>
      )}

      {/* Right Column: Active Chat Panel */}
      <div
        className={`flex-1 flex flex-col h-full min-h-0 min-w-0 bg-white dark:bg-[#130F35] ${
          mobileView === 'list' ? 'hidden lg:flex' : 'flex'
        }`}
      >
        {activeConversation ? (
          <>
            {/* Chat Top Header */}
            <div className="px-2.5 sm:px-5 pt-[calc(0.5rem+env(safe-area-inset-top,0px))] sm:pt-[calc(0.875rem+env(safe-area-inset-top,0px))] pb-2 sm:pb-3.5 border-b border-slate-200 dark:border-[#2B2363] flex items-center justify-between gap-2 bg-white dark:bg-[#18143F] shrink-0">
              <div className="flex items-center gap-2 sm:gap-3 min-w-0">
                <button
                  type="button"
                  onClick={() => {
                    const hadPushedChatState =
                      pushedChatHistoryRef.current &&
                      typeof window !== 'undefined' &&
                      Boolean(window.history.state?.nixtalkMobileChat);
                    pushedChatHistoryRef.current = false;
                    setMobileView('list');
                    if (hadPushedChatState) {
                      window.history.back();
                    }
                  }}
                  className="lg:hidden min-w-[44px] min-h-[44px] -ml-1 flex items-center justify-center rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer shrink-0"
                  aria-label="Back to conversations"
                >
                  <ArrowLeft className="w-5 h-5" />
                </button>

                <div
                  className="flex items-center gap-2.5 sm:gap-3 min-w-0 cursor-pointer group"
                  onClick={() => {
                    if (activeConversation.isGroup) {
                      setShowGroupInfoModal(true);
                    } else {
                      setShowProfileModal(true);
                    }
                  }}
                  title="View user details & profile"
                >
                  <Avatar
                    src={
                      !activeConversation.isGroup
                        ? getDirectChatPartner(activeConversation)?.photoURL
                        : activeConversation.photoURL
                    }
                    name={
                      !activeConversation.isGroup
                        ? getDirectChatPartner(activeConversation)?.displayName || 'Partner'
                        : activeConversation.name
                    }
                    size="sm"
                    flag={activeConversation.isGroup ? '👥' : '💬'}
                    isOnline={!activeConversation.isGroup && partnerIsOnline}
                  />

                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="text-sm font-bold text-slate-900 dark:text-white truncate group-hover:text-[#7958F5] transition-colors">
                        {!activeConversation.isGroup
                          ? getDirectChatPartner(activeConversation)?.displayName || 'Language Partner'
                          : activeConversation.name}
                      </h3>
                      {activeConversation.isGroup && (
                        <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-500 shrink-0">
                          {activeConversation.participantUids.length} members
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                        {activeConversation.isGroup ? (
                          activeConversation.topic || 'Group Chat'
                        ) : (
                          <>
                            <span>{partnerIsOnline ? 'Online' : 'Offline'}</span>
                            <span className="hidden min-[400px]:inline"> · Tap for profile</span>
                          </>
                        )}
                      </p>
                      {(() => {
                        const dState = getConversationDisappearingState(activeConversation);
                        if (!dState.enabled) return null;
                        return (
                          <button
                            type="button"
                            onClick={e => {
                              e.stopPropagation();
                              setRetentionError(null);
                              setShowOptInSessionControls(false);
                              setShowRetentionModal(true);
                            }}
                            title="View or change Disappearing Messages (ON/OFF)"
                            className="inline-flex items-center gap-1 text-[11px] font-semibold transition-colors cursor-pointer text-amber-600 dark:text-amber-300 hover:underline"
                          >
                            <Clock className="w-3 h-3 shrink-0" />
                            <span>
                              {`Disappearing: ${dState.label}`}
                            </span>
                          </button>
                        );
                      })()}
                    </div>
                  </div>
                </div>
              </div>

              {/* Header Right Actions */}
              <div className="flex items-center gap-0.5 sm:gap-1.5 relative shrink-0">
                {!activeConversation.isGroup && (() => {
                  const isCallLocked =
                    iBlockedPartner ||
                    partnerBlockedMe ||
                    (permissionStatus !== null && !permissionStatus.allowed);
                  return (
                    <>
                      <button
                        onClick={() => handleInitiateCall('audio')}
                        className={`min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl transition-colors cursor-pointer ${
                          isCallLocked
                            ? 'text-slate-300 dark:text-slate-600 hover:bg-amber-500/10 hover:text-amber-500'
                            : 'text-[#7655F6] hover:bg-[#F5F3FF] dark:hover:bg-[#221B54]'
                        }`}
                        title={isCallLocked ? 'Voice call restricted by privacy settings' : 'Audio Call'}
                        aria-label="Audio Call"
                      >
                        <Phone className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
                      </button>
                      <button
                        onClick={() => handleInitiateCall('video')}
                        className={`min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl transition-colors cursor-pointer ${
                          isCallLocked
                            ? 'text-slate-300 dark:text-slate-600 hover:bg-amber-500/10 hover:text-amber-500'
                            : 'text-[#7655F6] hover:bg-[#F5F3FF] dark:hover:bg-[#221B54]'
                        }`}
                        title={isCallLocked ? 'Video call restricted by privacy settings' : 'Video Call'}
                        aria-label="Video Call"
                      >
                        <Video className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
                      </button>
                    </>
                  );
                })()}

                {activeConversation.isGroup && (
                  <button
                    onClick={() => setShowGroupInfoModal(true)}
                    className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                    title="Group details"
                    aria-label="Group details"
                  >
                    <Info className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
                  </button>
                )}

                {/* 3-Dot Conversation Menu */}
                <div className="relative" ref={chatMenuRef}>
                  <button
                    type="button"
                    onClick={() => setShowChatMenu(prev => !prev)}
                    className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                    title="More conversation options"
                    aria-label="More conversation options"
                    aria-expanded={showChatMenu}
                  >
                    <MoreVertical className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
                  </button>

                  {showChatMenu && (
                    <div
                      onClick={() => setShowChatMenu(false)}
                      className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex items-end justify-center p-3 sm:p-0 sm:bg-transparent sm:backdrop-blur-none sm:static"
                    >
                      <div
                        onClick={e => e.stopPropagation()}
                        className="w-full max-w-sm sm:max-w-none sm:w-56 max-h-[75vh] overflow-y-auto bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] rounded-3xl sm:rounded-2xl shadow-2xl sm:shadow-xl sm:absolute sm:right-0 sm:top-full sm:mt-2 z-50 p-2 sm:p-1.5 text-xs mb-safe"
                      >
                        <div className="w-10 h-1 bg-slate-300 dark:bg-slate-600 rounded-full mx-auto mb-2 sm:hidden" />
                        <button
                          onClick={() => {
                            setChatSearchOpen(true);
                            setShowChatMenu(false);
                          }}
                          className="w-full min-h-[44px] sm:min-h-[36px] flex items-center gap-2.5 px-3 py-2 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-[#221B54] rounded-xl cursor-pointer"
                        >
                          <Search className="w-4 h-4 sm:w-3.5 sm:h-3.5 text-slate-400" />
                          <span>Search in Chat</span>
                        </button>

                        <button
                          onClick={handleTogglePin}
                          disabled={isPinning}
                          className="w-full min-h-[44px] sm:min-h-[36px] flex items-center gap-2.5 px-3 py-2 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-[#221B54] rounded-xl cursor-pointer"
                        >
                          {activeConversation.pinnedBy?.[currentUser.uid] ? (
                            <>
                              <PinOff className="w-4 h-4 sm:w-3.5 sm:h-3.5 text-amber-400" />
                              <span>Unpin Chat</span>
                            </>
                          ) : (
                            <>
                              <Pin className="w-4 h-4 sm:w-3.5 sm:h-3.5 text-[#7655F6]" />
                              <span>Pin Chat</span>
                            </>
                          )}
                        </button>

                        <button
                          onClick={handleToggleUnreadManual}
                          className="w-full min-h-[44px] sm:min-h-[36px] flex items-center gap-2.5 px-3 py-2 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-[#221B54] rounded-xl cursor-pointer"
                        >
                          {activeConversation.unreadBy?.[currentUser.uid] ? (
                            <>
                              <Eye className="w-4 h-4 sm:w-3.5 sm:h-3.5 text-emerald-400" />
                              <span>Mark as Read</span>
                            </>
                          ) : (
                            <>
                              <EyeOff className="w-4 h-4 sm:w-3.5 sm:h-3.5 text-[#7655F6]" />
                              <span>Mark as Unread</span>
                            </>
                          )}
                        </button>

                        <button
                          onClick={() => {
                            setRetentionError(null);
                            setShowRetentionModal(true);
                            setShowChatMenu(false);
                          }}
                          className="w-full min-h-[44px] sm:min-h-[36px] flex items-center justify-between gap-2 px-3 py-2 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-[#221B54] rounded-xl cursor-pointer"
                        >
                          <span className="flex items-center gap-2.5">
                            <History className="w-4 h-4 sm:w-3.5 sm:h-3.5 text-blue-400" />
                            <span>Disappearing Messages</span>
                          </span>
                          {(() => {
                            const dState = getConversationDisappearingState(activeConversation);
                            return (
                              <span
                                className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                                  dState.enabled
                                    ? 'bg-amber-500/15 text-amber-600 dark:text-amber-300'
                                    : 'bg-slate-100 dark:bg-[#221B54] text-slate-500 dark:text-slate-400'
                                }`}
                              >
                                {dState.enabled ? 'ON' : 'OFF'}
                              </span>
                            );
                          })()}
                        </button>

                        <button
                          onClick={() => {
                            setShowWallpaperModal(true);
                            setShowChatMenu(false);
                          }}
                          className="w-full min-h-[44px] sm:min-h-[36px] flex items-center gap-2.5 px-3 py-2 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-[#221B54] rounded-xl cursor-pointer"
                        >
                          <WallpaperIcon className="w-4 h-4 sm:w-3.5 sm:h-3.5 text-pink-400" />
                          <span>Chat Wallpaper</span>
                        </button>

                        <div className="h-px bg-slate-100 dark:bg-[#2B2363] my-1 mx-2" />

                        <button
                          onClick={async () => {
                            setShowChatMenu(false);
                            if (!activeConvId || !currentUser.uid) return;
                            const isMuted = (activeConversation as any)?.mutedBy?.[currentUser.uid];
                            await toggleMuteConversation(activeConvId, currentUser.uid, !isMuted);
                            setMenuNotice(!isMuted ? 'Notifications muted for this chat.' : 'Notifications unmuted.');
                            setTimeout(() => setMenuNotice(null), 3000);
                          }}
                          className="w-full min-h-[44px] sm:min-h-[36px] flex items-center gap-2.5 px-3 py-2 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-[#221B54] rounded-xl cursor-pointer"
                        >
                          {(activeConversation as any)?.mutedBy?.[currentUser.uid] ? (
                            <>
                              <Bell className="w-4 h-4 sm:w-3.5 sm:h-3.5 text-emerald-400" />
                              <span>Unmute Notifications</span>
                            </>
                          ) : (
                            <>
                              <BellOff className="w-4 h-4 sm:w-3.5 sm:h-3.5 text-amber-400" />
                              <span>Mute Notifications</span>
                            </>
                          )}
                        </button>

                        <button
                          onClick={async () => {
                            setShowChatMenu(false);
                            if (!activeConvId || !currentUser.uid) return;
                            const isArchived = (activeConversation as any)?.archivedBy?.[currentUser.uid];
                            await archiveConversation(activeConvId, currentUser.uid, !isArchived);
                            setMenuNotice(!isArchived ? 'Chat archived.' : 'Chat unarchived.');
                            setTimeout(() => setMenuNotice(null), 3000);
                          }}
                          className="w-full min-h-[44px] sm:min-h-[36px] flex items-center gap-2.5 px-3 py-2 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-[#221B54] rounded-xl cursor-pointer"
                        >
                          <Archive className="w-4 h-4 sm:w-3.5 sm:h-3.5 text-purple-400" />
                          <span>
                            {(activeConversation as any)?.archivedBy?.[currentUser.uid]
                              ? 'Unarchive Chat'
                              : 'Archive Chat'}
                          </span>
                        </button>

                        <button
                          onClick={() => {
                            setShowChatMenu(false);
                            if (!activeConvId || !currentUser.uid) return;
                            setConfirmModal({
                              isOpen: true,
                              title: 'Clear Chat Messages',
                              description: 'Clear message history in this conversation for your view? Other participants will still see their copy of the conversation.',
                              confirmLabel: 'Clear Messages',
                              confirmVariant: 'warning',
                              onConfirm: async () => {
                                if (!activeConvId || !currentUser.uid) return;
                                await clearConversationMessages(activeConvId, currentUser.uid);
                                setMenuNotice('Chat cleared.');
                                setTimeout(() => setMenuNotice(null), 3000);
                              },
                            });
                          }}
                          className="w-full min-h-[44px] sm:min-h-[36px] flex items-center gap-2.5 px-3 py-2 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-[#221B54] rounded-xl cursor-pointer"
                        >
                          <Clock className="w-4 h-4 sm:w-3.5 sm:h-3.5 text-amber-500" />
                          <span>Clear Chat Messages</span>
                        </button>

                        <button
                          onClick={() => {
                            setShowChatMenu(false);
                            if (!activeConvId || !currentUser.uid) return;
                            setConfirmModal({
                              isOpen: true,
                              title: 'Delete Chat',
                              description: 'Delete this chat? It will be removed from your chat list and prior message history will be hidden for you. It will NOT block the user. If a new message is received, the conversation will reappear.',
                              confirmLabel: 'Delete Chat',
                              confirmVariant: 'danger',
                              onConfirm: async () => {
                                if (!activeConvId || !currentUser.uid) return;
                                const targetId = activeConvId;
                                await deleteConversationForUser(targetId, currentUser.uid);
                                setActiveConvId(null);
                                setMobileView('list');
                                setMenuNotice('Chat deleted.');
                                setTimeout(() => setMenuNotice(null), 3000);
                              },
                            });
                          }}
                          className="w-full min-h-[44px] sm:min-h-[36px] flex items-center gap-2.5 px-3 py-2 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 rounded-xl cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
                          <span>Delete Chat</span>
                        </button>

                        {!activeConversation.isGroup &&
                          permissionStatus?.allowed &&
                          permissionStatus.permissionSource === 'invitation_permission' && (
                            <button
                              onClick={() => {
                                setShowChatMenu(false);
                                const partner = getDirectChatPartner(activeConversation);
                                if (!partner?.uid || !currentUser.uid) return;
                                setConfirmModal({
                                  isOpen: true,
                                  title: 'Revoke Chat Permission',
                                  description: `Revoke invitation-based chat & call permission with ${partner.displayName || 'this user'}? Prior message history stays visible as read-only, and your global privacy settings will not change.`,
                                  confirmLabel: 'Revoke Permission',
                                  confirmVariant: 'warning',
                                  onConfirm: async () => {
                                    await revokeConversationPermission(partner.uid, {
                                      uid: currentUser.uid,
                                      displayName: currentUser.displayName || currentUser.name || 'NixTalk Member',
                                      photoURL: currentUser.photoURL || currentUser.avatar || '',
                                    });
                                    setPermissionRefreshKey(k => k + 1);
                                    setMenuNotice('Private chat permission revoked. History remains read-only.');
                                    setTimeout(() => setMenuNotice(null), 4000);
                                  },
                                });
                              }}
                              className="w-full min-h-[44px] sm:min-h-[36px] flex items-center gap-2.5 px-3 py-2 text-amber-600 dark:text-amber-400 hover:bg-amber-50 dark:hover:bg-amber-950/30 rounded-xl cursor-pointer"
                            >
                              <Lock className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
                              <span>Revoke Chat Permission</span>
                            </button>
                          )}

                        {!activeConversation.isGroup && (
                          <button
                            onClick={() => {
                              setShowChatMenu(false);
                              const partner = getDirectChatPartner(activeConversation);
                              if (partner?.uid && currentUser.uid) {
                                if (iBlockedPartner) {
                                  handleUnblockPartner();
                                } else {
                                  setConfirmModal({
                                    isOpen: true,
                                    title: `Block ${partner.displayName || 'User'}`,
                                    description: `Are you sure you want to block ${partner.displayName || 'this user'}? You won't receive direct messages from them.`,
                                    confirmLabel: 'Block User',
                                    confirmVariant: 'danger',
                                    onConfirm: async () => {
                                      if (!partner.uid || !currentUser.uid) return;
                                      await blockUser(currentUser.uid, partner.uid);
                                      setMenuNotice(`Blocked ${partner.displayName || 'user'}.`);
                                      setTimeout(() => setMenuNotice(null), 3000);
                                    },
                                  });
                                }
                              }
                            }}
                            className={`w-full min-h-[44px] sm:min-h-[36px] flex items-center gap-2.5 px-3 py-2 rounded-xl cursor-pointer ${
                              iBlockedPartner
                                ? 'text-emerald-600 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-950/30'
                                : 'text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30'
                            }`}
                          >
                            <Ban className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
                            <span>{iBlockedPartner ? 'Unblock User' : 'Block User'}</span>
                          </button>
                        )}

                        <button
                          onClick={() => {
                            setShowChatMenu(false);
                            setReportModalOpen(true);
                          }}
                          className="w-full min-h-[44px] sm:min-h-[36px] flex items-center gap-2.5 px-3 py-2 text-amber-600 dark:text-amber-400 hover:bg-amber-50 dark:hover:bg-amber-950/30 rounded-xl cursor-pointer"
                        >
                          <Flag className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
                          <span>Report Chat / User</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Notice or In-Chat Search Bar */}
            {menuNotice && (
              <div className="px-4 py-2 bg-[#7958F5]/10 text-[#7958F5] dark:text-[#a58dff] text-xs font-semibold flex items-center justify-between border-b border-[#7958F5]/20">
                <span>{menuNotice}</span>
                <button onClick={() => setMenuNotice(null)} className="cursor-pointer">✕</button>
              </div>
            )}

            {chatSearchOpen && (
              <div className="px-4 py-2 bg-slate-100 dark:bg-[#18143F] border-b border-slate-200 dark:border-[#2B2363] flex items-center gap-2">
                <Search className="w-4 h-4 text-slate-400 shrink-0" />
                <input
                  type="text"
                  placeholder="Filter messages in this conversation..."
                  value={chatSearchQuery}
                  onChange={e => setChatSearchQuery(e.target.value)}
                  className="flex-1 bg-transparent text-xs text-slate-900 dark:text-white focus:outline-none"
                  autoFocus
                />
                {chatSearchQuery && (
                  <button
                    onClick={() => setChatSearchQuery('')}
                    className="text-xs text-slate-400 hover:text-slate-600 cursor-pointer"
                  >
                    Clear
                  </button>
                )}
                <button
                  onClick={() => {
                    setChatSearchOpen(false);
                    setChatSearchQuery('');
                  }}
                  className="text-xs font-bold text-slate-500 hover:text-slate-700 cursor-pointer ml-1"
                >
                  Close
                </button>
              </div>
            )}

            {/* Disappearing Messages Active Banner */}
            {(() => {
              const dState = getConversationDisappearingState(activeConversation);
              if (!dState.enabled) return null;
              return (
                <div className="px-4 py-2 bg-amber-500/10 border-b border-amber-500/20 text-[11px] text-amber-800 dark:text-amber-200 flex items-center justify-between gap-2 flex-wrap">
                  <span className="flex items-center gap-1.5 font-medium">
                    <Clock className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                    <span>
                      <strong>Disappearing Messages ON ({dState.label})</strong> — New messages auto-expire after{' '}
                      {dState.label}. Messages sent before this change keep their previous state.
                    </span>
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setRetentionError(null);
                      setShowOptInSessionControls(false);
                      setShowRetentionModal(true);
                    }}
                    className="font-bold underline cursor-pointer shrink-0"
                  >
                    Turn OFF / Edit
                  </button>
                </div>
              );
            })()}

            {/* Pinned Message Banner */}
            {activeConversation?.pinnedMessage && (
              <div className="px-4 py-2 bg-[#7958F5]/8 dark:bg-[#7958F5]/15 border-b border-[#7958F5]/20 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => {
                    const el = document.querySelector(
                      `[data-message-id="${activeConversation.pinnedMessage?.messageId}"]`
                    );
                    el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                  }}
                  className="flex-1 min-w-0 flex items-center gap-2 text-left cursor-pointer"
                >
                  <Pin className="w-3.5 h-3.5 text-[#7958F5] shrink-0" />
                  <div className="min-w-0">
                    <p className="text-[10px] font-bold text-[#7958F5] truncate">
                      Pinned · {activeConversation.pinnedMessage.senderName}
                    </p>
                    <p className="text-xs text-slate-700 dark:text-slate-200 truncate">
                      {activeConversation.pinnedMessage.content ||
                        (activeConversation.pinnedMessage.attachmentType
                          ? `${activeConversation.pinnedMessage.attachmentType} attachment`
                          : 'Pinned message')}
                    </p>
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    togglePinConversationMessage(activeConversation.id, currentUser.uid, null)
                  }
                  aria-label="Unpin message"
                  title="Unpin message"
                  className="min-w-[34px] min-h-[34px] flex items-center justify-center rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}

            {/* Temporary Session Live Status Banner: shown ONLY when a session is actively running or explicitly locked in Disappearing mode */}
            {(() => {
              const sessUi = getEffectiveTemporarySessionUiState(activeConversation);
              if (!sessUi.showBanner || !activeConversation.temporarySession) return null;
              return (
              <div
                className={`px-4 py-2 border-b text-xs flex flex-wrap items-center justify-between gap-2 ${
                  sessUi.isSessionLocked
                    ? 'bg-rose-500/10 border-rose-500/25 text-rose-700 dark:text-rose-300'
                    : 'bg-[#7958F5]/10 border-[#7958F5]/25 text-[#7958F5] dark:text-[#c0b0ff]'
                }`}
              >
                <div className="flex items-center gap-2 font-semibold">
                  <Clock className="w-3.5 h-3.5 shrink-0" />
                  {sessUi.isSessionLocked ? (
                    <span>Temporary session ended — messaging paused until restarted.</span>
                  ) : (
                    <span>
                      Temporary Session active until{' '}
                      {new Date(activeConversation.temporarySession.endsAt).toLocaleTimeString([], {
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </span>
                  )}
                </div>

                {(!activeConversation.isGroup ||
                  getEffectiveGroupRole(activeConversation, currentUser.uid) === 'owner' ||
                  getEffectiveGroupRole(activeConversation, currentUser.uid) === 'admin') && (
                  <div className="flex items-center gap-1.5">
                    {sessUi.isSessionLocked ? (
                      <>
                        <Button
                          variant="primary"
                          size="sm"
                          onClick={() =>
                            startTemporarySession(activeConversation.id, 60, {
                              uid: currentUser.uid,
                              displayName: currentUser.displayName || 'Member',
                            })
                          }
                          className="text-[11px] h-7 px-2.5"
                        >
                          Restart (1h)
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() =>
                            clearTemporarySession(
                              activeConversation.id,
                              {
                                uid: currentUser.uid,
                                displayName: currentUser.displayName || 'Member',
                                photoURL: currentUser.photoURL || '',
                              },
                              activeConversation.participantUids,
                              activeConversation.name
                            )
                          }
                          className="text-[11px] h-7 px-2.5"
                        >
                          Resume Normal Chat
                        </Button>
                      </>
                    ) : (
                      <>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() =>
                            extendTemporarySession(
                              activeConversation.id,
                              activeConversation.temporarySession!,
                              30
                            )
                          }
                          className="text-[11px] h-7 px-2.5"
                        >
                          +30m
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() =>
                            sessUi.disappearingEnabled
                              ? closeTemporarySession(
                                  activeConversation.id,
                                  activeConversation.temporarySession,
                                  {
                                    uid: currentUser.uid,
                                    displayName: currentUser.displayName || 'Member',
                                    photoURL: currentUser.photoURL || '',
                                  },
                                  activeConversation.participantUids,
                                  activeConversation.name
                                )
                              : clearTemporarySession(
                                  activeConversation.id,
                                  {
                                    uid: currentUser.uid,
                                    displayName: currentUser.displayName || 'Member',
                                    photoURL: currentUser.photoURL || '',
                                  },
                                  activeConversation.participantUids,
                                  activeConversation.name
                                )
                          }
                          className="text-[11px] h-7 px-2.5 border-rose-300/60 text-rose-600 dark:text-rose-400"
                        >
                          End Session
                        </Button>
                      </>
                    )}
                  </div>
                )}
              </div>
              );
            })()}

            {/* Messages Area with Curated SVG/Gradient Wallpaper Engine */}
            {(() => {
              const effectiveWp = resolveEffectiveChatWallpaper({
                conversationWallpaper: activeConversation?.wallpaperBy?.[currentUser.uid],
                userDefaultWallpaper: currentUser.chatWallpaperDefault,
                userWallpaperDim: currentUser.chatWallpaperDim,
                conversationMeta: activeConversation
                  ? {
                      category: activeConversation.category,
                      topic: activeConversation.topic,
                      targetLanguage: activeConversation.targetLanguage,
                      isGroup: activeConversation.isGroup,
                    }
                  : null,
              });
              return (
                <div className="relative flex-1 min-h-0 flex flex-col overflow-hidden">
                  <ChatWallpaperLayer
                    preset={effectiveWp.preset}
                    dimPercent={effectiveWp.dimPercent}
                    isDark={isDarkTheme}
                    className="absolute inset-0"
                  />
                  <div className="relative z-10 flex-1 min-h-0 overflow-y-auto scroll-touch p-3 sm:p-4 space-y-3 sm:space-y-4">
                    {loadingMessages ? (
                      <div className="h-full flex items-center justify-center">
                        <div className="w-8 h-8 border-4 border-[#7958F5] border-t-transparent rounded-full animate-spin" />
                      </div>
                    ) : messages.length === 0 ? (
                      <div className="h-full flex flex-col items-center justify-center text-center p-8 space-y-3">
                        <div className="p-4 rounded-3xl bg-[#7958F5]/10 text-[#7958F5]">
                          <MessageSquare className="w-10 h-10" />
                        </div>
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white">No messages yet</h3>
                        <p className="text-sm text-slate-500 dark:text-slate-400 max-w-[240px]">
                          Start the conversation by sending a friendly greeting or language note!
                        </p>
                      </div>
                    ) : (
                      messages
                        .filter(m => {
                          const isDeletedForMe = m.deletedFor?.includes(currentUser.uid);
                          if (isDeletedForMe) return false;
                          if (chatSearchQuery && !m.content?.toLowerCase().includes(chatSearchQuery.toLowerCase())) return false;
                          return true;
                        })
                        .map((msg) => {
                          const isMine = msg.senderId === currentUser.uid || (currentUser.uid === 'user_current' && msg.senderId === 'user_current');

                          return (
                            <MessageItem
                              key={msg.id}
                              msg={msg}
                              isMine={isMine}
                              currentUser={currentUser}
                              activeConversation={activeConversation!}
                              swipeMessageId={swipeMessageId}
                              swipeOffset={swipeOffset}
                              onSwipeStart={(id, x) => {
                                setSwipeMessageId(id);
                                (msg as any).startX = x;
                              }}
                              onSwipeMove={(diff) => setSwipeOffset(diff)}
                              onSwipeEnd={(triggered) => {
                                if (triggered) setReplyToMessage(msg);
                                setSwipeMessageId(null);
                                setSwipeOffset(0);
                              }}
                              onOpenMenu={(id) => setOpenMessageMenuId(id)}
                              openMessageMenuId={openMessageMenuId}
                              setReplyToMessage={setReplyToMessage}
                              setLightboxUrl={setLightboxUrl}
                              setConfirmModal={setConfirmModal}
                              setMessages={setMessages}
                              activeConvId={activeConvId}
                              formatTimestamp={formatTimestamp}
                              onRetryMessage={handleRetryMessage}
                              onDismissFailedMessage={handleDismissFailedMessage}
                              onExplainMessage={text => setFeedbackText(text)}
                              onVideoFullscreen={att => setVideoFullscreenAttachment(att)}
                              onDocumentPreview={att => setDocPreviewAttachment(att)}
                              onCopyMessage={handleCopyMessage}
                              onForwardMessage={m => setForwardTargetMessage(m)}
                              onTogglePinMessage={handleTogglePinMessage}
                              onToggleStarMessage={handleToggleStarMessage}
                              onMessageInfo={m => setInfoTargetMessage(m)}
                              isPinned={activeConversation?.pinnedMessage?.messageId === msg.id}
                              translationEntry={translationsByMessageId[msg.id] || null}
                              onTranslateMessage={handleTranslateMessage}
                              onToggleTranslationVisibility={handleToggleTranslationVisibility}
                              onDismissTranslationError={handleDismissTranslationError}
                            />
                          );
                        })
                    )}
                    <div ref={messagesEndRef} />
                  </div>
                </div>
              );
            })()}

            {/* Message Composer & Permission Guard */}
            {iBlockedPartner ? (
              <div className="p-4 border-t border-slate-200 dark:border-[#2B2363] bg-slate-50 dark:bg-[#18143F] flex items-center justify-between gap-3 text-xs animate-in fade-in">
                <div className="flex items-center gap-2.5 text-slate-700 dark:text-slate-300 min-w-0">
                  <div className="w-8 h-8 rounded-xl bg-rose-500/10 text-rose-600 dark:text-rose-400 flex items-center justify-center shrink-0">
                    <Ban className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-semibold text-slate-900 dark:text-white truncate">
                      You have blocked this user
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      Unblock to send direct messages or initiate voice/video calls.
                    </p>
                  </div>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleUnblockPartner}
                  className="shrink-0 text-xs border-slate-300 dark:border-[#2B2363]"
                >
                  Unblock User
                </Button>
              </div>
            ) : partnerBlockedMe ? (
              <div className="p-4 border-t border-slate-200 dark:border-[#2B2363] bg-slate-50 dark:bg-[#18143F] flex items-center justify-center gap-2.5 text-xs text-slate-500 dark:text-slate-400 animate-in fade-in">
                <Ban className="w-4 h-4 text-slate-400 shrink-0" />
                <span className="font-semibold">You cannot reply to this conversation.</span>
              </div>
            ) : permissionStatus && !permissionStatus.allowed ? (
              <div className="p-4 border-t border-slate-200 dark:border-[#2B2363] bg-slate-50 dark:bg-[#18143F] space-y-3 text-xs animate-in fade-in">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 text-slate-700 dark:text-slate-300 min-w-0">
                    <div className="w-8 h-8 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
                      <Lock className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-semibold text-slate-900 dark:text-white truncate">
                        Direct Messages, Voice & Video Calls Restricted
                      </p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">
                        {permissionStatus.reason || 'This user has restricted direct messages, voice calls, and video calls.'}
                      </p>
                    </div>
                  </div>

                  {(permissionStatus.policy === 'mutual_followers' || permissionStatus.policy === 'followers') && (
                    <Button
                      variant="primary"
                      size="sm"
                      leftIcon={isFollowingPartner ? <UserCheck className="w-3.5 h-3.5" /> : <UserPlus className="w-3.5 h-3.5" />}
                      onClick={handleFollowPartner}
                      className="shrink-0 self-start sm:self-auto text-xs"
                      disabled={isFollowingPartner}
                    >
                      {isFollowingPartner ? 'Following' : 'Follow to Chat & Call'}
                    </Button>
                  )}
                </div>

                {permissionStatus.canSendInvitation !== false && partnerUid && (
                  <ConversationInvitationComposer
                    currentUser={currentUser}
                    targetUser={{
                      uid: partnerUid,
                      displayName: partnerProfile?.displayName || getDirectChatPartner(activeConversation).displayName || 'Partner',
                      photoURL: partnerProfile?.photoURL || getDirectChatPartner(activeConversation).photoURL || '',
                    }}
                    permissionDetails={permissionStatus}
                    compact
                    onPermissionChanged={() => setPermissionRefreshKey(k => k + 1)}
                  />
                )}
              </div>
            ) : getEffectiveTemporarySessionUiState(activeConversation).showLockedComposer ? (
              <div className="p-4 border-t border-slate-200 dark:border-[#2B2363] bg-rose-500/5 dark:bg-[#18143F] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs animate-in fade-in">
                <div className="flex items-center gap-2.5 text-slate-700 dark:text-slate-300 min-w-0">
                  <div className="w-8 h-8 rounded-xl bg-rose-500/10 text-rose-500 flex items-center justify-center shrink-0">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900 dark:text-white">
                      Temporary Session Ended
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      New messages are locked because this timed session has finished.
                    </p>
                  </div>
                </div>
                {(!activeConversation.isGroup ||
                  getEffectiveGroupRole(activeConversation, currentUser.uid) === 'owner' ||
                  getEffectiveGroupRole(activeConversation, currentUser.uid) === 'admin') && (
                  <div className="flex items-center gap-2 shrink-0">
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() =>
                        startTemporarySession(activeConversation.id, 60, {
                          uid: currentUser.uid,
                          displayName: currentUser.displayName || 'Member',
                        })
                      }
                      className="shrink-0 text-xs"
                    >
                      Start New Session (1h)
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() =>
                        clearTemporarySession(
                          activeConversation.id,
                          {
                            uid: currentUser.uid,
                            displayName: currentUser.displayName || 'Member',
                            photoURL: currentUser.photoURL || '',
                          },
                          activeConversation.participantUids,
                          activeConversation.name
                        )
                      }
                      className="shrink-0 text-xs"
                    >
                      Resume Normal Chat
                    </Button>
                  </div>
                )}
              </div>
            ) : activeConversation.isGroup &&
              !canUserSendMessageInGroup(
                getConversationDisappearingState(activeConversation).enabled
                  ? activeConversation
                  : { ...activeConversation, retentionMode: 'saved' },
                currentUser.uid
              ).allowed ? (
              <div className="p-4 border-t border-slate-200 dark:border-[#2B2363] bg-slate-50 dark:bg-[#18143F] flex items-center justify-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                <Shield className="w-4 h-4 text-[#7958F5] shrink-0" />
                <span className="font-semibold">
                  {
                    canUserSendMessageInGroup(
                      getConversationDisappearingState(activeConversation).enabled
                        ? activeConversation
                        : { ...activeConversation, retentionMode: 'saved' },
                      currentUser.uid
                    ).reason
                  }
                </span>
              </div>
            ) : (
              <form
                onSubmit={handleSend}
                onPaste={handlePaste}
                className="px-2.5 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom,0px))] sm:px-3.5 sm:pt-3.5 sm:pb-[calc(0.875rem+env(safe-area-inset-bottom,0px))] border-t border-slate-200 dark:border-[#2B2363] bg-white dark:bg-[#18143F] flex flex-col gap-2 shrink-0"
              >
                {/* Hidden Multi-Select File Inputs (sr-only for reliable mobile Safari trigger) */}
                <input
                  type="file"
                  ref={fileInputRef}
                  multiple
                  accept="image/jpeg,image/png,image/webp,image/gif,image/heic,image/heif,image/avif,.jpg,.jpeg,.png,.webp,.gif,.heic,.heif,.avif"
                  className="sr-only"
                  onChange={e => handleFileSelect(e, 'gallery')}
                />
                <input
                  type="file"
                  ref={videoInputRef}
                  multiple
                  accept="video/*,video/mp4,video/quicktime,video/webm,video/x-matroska,.mp4,.mov,.mkv,.webm,.m4v,.3gp"
                  className="sr-only"
                  onChange={e => handleFileSelect(e, 'video')}
                />
                <input
                  type="file"
                  ref={cameraInputRef}
                  accept="image/jpeg,image/png,image/webp,image/gif,image/heic,image/heif"
                  capture="environment"
                  className="sr-only"
                  onChange={e => handleFileSelect(e, 'camera')}
                />
                <input
                  type="file"
                  ref={documentInputRef}
                  multiple
                  accept=".pdf,.doc,.docx,.txt,.csv,.zip,.ppt,.pptx,.xls,.xlsx"
                  className="sr-only"
                  onChange={e => handleFileSelect(e, 'document')}
                />

                {/* Reply Preview Banner */}
                {replyToMessage && (
                  <div className="p-2.5 rounded-xl bg-[#7958F5]/5 border border-[#7958F5]/20 flex items-center justify-between gap-3 animate-in slide-in-from-bottom-2">
                    <div className="flex items-center gap-2.5 min-w-0 flex-1 border-l-4 border-[#7958F5] pl-2">
                      <div className="min-w-0 flex-1">
                        <p className="text-[10px] font-bold text-[#7958F5] uppercase tracking-wider">
                          Replying to {replyToMessage.senderName}
                        </p>
                        <p className="text-xs text-slate-600 dark:text-slate-300 truncate">
                          {replyToMessage.content || (replyToMessage.attachment ? 'Media attachment' : 'Message')}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setReplyToMessage(null)}
                      className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-800 cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                )}

                {/* Attachment Preview Banner */}
                {selectedFile && (
                  <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] flex items-center justify-between gap-3 animate-in fade-in">
                    <div className="flex items-center gap-2.5 min-w-0 flex-1">
                      {selectedFile.type.startsWith('video') ? (
                        <div className="w-10 h-10 rounded-lg bg-indigo-500/10 text-indigo-500 flex items-center justify-center shrink-0">
                          <Video className="w-5 h-5" />
                        </div>
                      ) : selectedFile.type.startsWith('audio') ? (
                        <div className="w-10 h-10 rounded-lg bg-[#7958F5]/10 text-[#7958F5] flex items-center justify-center shrink-0">
                          <Volume2 className="w-5 h-5" />
                        </div>
                      ) : selectedFile.type.includes('pdf') || selectedFile.name.endsWith('.pdf') || selectedFile.name.endsWith('.doc') || selectedFile.name.endsWith('.docx') || selectedFile.name.endsWith('.txt') ? (
                        <div className="w-10 h-10 rounded-lg bg-emerald-500/10 text-emerald-500 flex items-center justify-center shrink-0">
                          <FileText className="w-5 h-5" />
                        </div>
                      ) : filePreviewUrl ? (
                        <img
                          src={filePreviewUrl}
                          alt="Preview"
                          className="w-10 h-10 rounded-lg object-cover border border-slate-200 dark:border-[#2B2363] shrink-0"
                        />
                      ) : (
                        <div className="w-10 h-10 rounded-lg bg-[#7958F5]/10 text-[#7958F5] flex items-center justify-center shrink-0">
                          <ImageIcon className="w-5 h-5" />
                        </div>
                      )}

                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-semibold text-slate-900 dark:text-white truncate">
                          {selectedFile.name}
                        </p>
                        <p className="text-[10px] text-slate-400">
                          {selectedFile.size >= 1024 * 1024
                            ? `${(selectedFile.size / (1024 * 1024)).toFixed(1)} MB`
                            : `${Math.round(selectedFile.size / 1024)} KB`}
                          {isUploadingFile && ` • Uploading (${fileProgress}%)`}
                        </p>
                        {isUploadingFile && (
                          <div className="w-full h-1 bg-slate-200 dark:bg-slate-800 rounded-full mt-1 overflow-hidden">
                            <div
                              className="h-full bg-[#7958F5] transition-all duration-200"
                              style={{ width: `${fileProgress}%` }}
                            />
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-col gap-1 items-end shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          if (uploadTaskRef.current && typeof uploadTaskRef.current.cancel === 'function') {
                            uploadTaskRef.current.cancel();
                          }
                          handleClearAttachment();
                        }}
                        className={`p-1.5 rounded-lg text-slate-400 hover:text-rose-500 dark:hover:text-rose-400 hover:bg-slate-200 dark:hover:bg-slate-800 cursor-pointer transition-colors`}
                        title={isUploadingFile ? "Cancel upload" : "Remove attachment"}
                      >
                        <X className="w-4 h-4" />
                      </button>
                      {isUploadingFile && (
                        <span className="text-[9px] font-bold text-[#7958F5] uppercase tracking-tighter">Cancel</span>
                      )}
                    </div>
                  </div>
                )}

                {/* Natural Voice Message Recorder */}
                {isRecordingVoice ? (
                  <NaturalVoiceRecorder
                    onSendVoice={(voiceFile) => {
                      setIsRecordingVoice(false);
                      handleSend(undefined, voiceFile);
                    }}
                    onCancel={() => {
                      setIsRecordingVoice(false);
                    }}
                  />
                ) : null}

                {attachmentError && (
                  <div className="p-2 rounded-xl bg-rose-500/10 border border-rose-500/20 text-xs text-rose-600 dark:text-rose-400 flex items-center justify-between">
                    <span>{attachmentError}</span>
                    <button
                      type="button"
                      onClick={() => setAttachmentError(null)}
                      className="font-bold text-slate-400 hover:text-slate-600 cursor-pointer"
                    >
                      ×
                    </button>
                  </div>
                )}

                {sendErrorNotice && (
                  <div className="p-2.5 rounded-xl bg-rose-500/10 border border-rose-500/20 text-xs text-rose-600 dark:text-rose-400 flex items-center justify-between">
                    <span className="flex-1">{sendErrorNotice}</span>
                    <button
                      type="button"
                      onClick={() => handleSend()}
                      className="text-xs font-bold text-rose-600 dark:text-rose-300 underline ml-2 cursor-pointer flex items-center gap-1"
                    >
                      <RefreshCw className="w-3 h-3" />
                      <span>Retry</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setSendErrorNotice(null)}
                      className="font-bold ml-2 text-slate-400 hover:text-slate-600 cursor-pointer"
                    >
                      ×
                    </button>
                  </div>
                )}

                {(() => {
                  const convFailedMsgs = messages.filter(
                    m => m.senderId === currentUser.uid && m.status === 'failed'
                  );
                  if (convFailedMsgs.length === 0) return null;
                  return (
                    <div className="p-2.5 rounded-xl bg-rose-500/10 border border-rose-500/20 text-xs text-rose-600 dark:text-rose-300 flex items-center justify-between gap-2">
                      <span>
                        {convFailedMsgs.length}{' '}
                        {convFailedMsgs.length === 1 ? 'message' : 'messages'} failed to send.
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          convFailedMsgs.forEach(fm => {
                            void handleRetryMessage(fm);
                          });
                        }}
                        className="px-2.5 py-1 rounded-lg bg-rose-600 hover:bg-rose-700 text-white font-bold text-[11px] inline-flex items-center gap-1 cursor-pointer shrink-0"
                      >
                        <RefreshCw className="w-3 h-3" />
                        <span>Retry Failed</span>
                      </button>
                    </div>
                  );
                })()}

                <div className="flex flex-wrap min-[420px]:flex-nowrap items-center gap-1.5 sm:gap-2">
                  <button
                    type="button"
                    onClick={() => setShowAttachmentModal(true)}
                    disabled={isRecordingVoice}
                    className="min-w-[44px] min-h-[44px] flex items-center justify-center text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer disabled:opacity-50 shrink-0"
                    title="Attach photo, video, camera shot, voice note or document"
                    aria-label="Attach file"
                  >
                    <Paperclip className="w-5 h-5" />
                  </button>

                  <button
                    type="button"
                    onClick={startVoiceRecording}
                    disabled={isRecordingVoice}
                    className="min-w-[44px] min-h-[44px] flex items-center justify-center text-slate-400 hover:text-[#7958F5] dark:hover:text-[#a085ff] rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer disabled:opacity-50 shrink-0"
                    title="Record voice message"
                    aria-label="Record voice message"
                  >
                    <Mic className="w-5 h-5" />
                  </button>

                  {!activeConversation.isGroup && (
                    <button
                      type="button"
                      onClick={() => setShowGiftModal(true)}
                      disabled={isRecordingVoice}
                      className="min-w-[44px] min-h-[44px] flex items-center justify-center text-amber-500 hover:text-amber-600 rounded-xl hover:bg-amber-500/10 transition-colors cursor-pointer disabled:opacity-50 shrink-0"
                      title="Send Virtual Gift"
                      aria-label="Send Virtual Gift"
                    >
                      <Gift className="w-5 h-5" />
                    </button>
                  )}

                  <div className="flex items-center gap-1.5 flex-1 w-full min-[420px]:w-auto min-[420px]:contents">
                    <input
                      type="text"
                      placeholder="Type a message..."
                      value={inputText}
                      onChange={e => setInputText(e.target.value)}
                      disabled={isRecordingVoice}
                      className="flex-1 min-w-0 min-h-[44px] py-2 px-3 sm:px-3.5 text-sm rounded-xl bg-slate-100 dark:bg-[#130F35] border border-transparent focus:border-[#7958F5] dark:focus:border-[#7958F5] focus:outline-none text-slate-900 dark:text-white placeholder-slate-400"
                    />

                    <Button
                      type="submit"
                      variant="primary"
                      size="md"
                      disabled={(!inputText.trim() && !selectedFile) || isRecordingVoice}
                      rightIcon={<Send className="w-4 h-4" />}
                      aria-label="Send message"
                      className="min-w-[44px] min-h-[44px] px-2.5 sm:px-3.5 text-xs gap-0 sm:gap-1.5 shrink-0"
                    >
                      <span className="hidden sm:inline">Send</span>
                    </Button>
                  </div>
                </div>
              </form>
            )}
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center p-8">
            <EmptyState
              icon={<Users className="w-8 h-8" />}
              title="No Conversation Selected"
              description="Choose a conversation from the left panel, create a group, or message partners from Discover and Voice Rooms."
            />
          </div>
        )}
      </div>

      {/* Modal: 3-Step Privacy-Respecting Group Creation Wizard */}
      <GroupCreationWizardModal
        isOpen={showNewGroupModal}
        onClose={() => setShowNewGroupModal(false)}
        currentUser={currentUser}
        onGroupCreated={convId => {
          setActiveConvId(convId);
          setMobileView('chat');
          setMenuNotice('Group conversation created.');
          setTimeout(() => setMenuNotice(null), 3500);
        }}
      />

      {/* Modal: Join Group by Invite Code */}
      <JoinGroupByCodeModal
        isOpen={showJoinByCodeModal}
        onClose={() => setShowJoinByCodeModal(false)}
        currentUser={currentUser}
        initialCode={initialJoinCode}
        onJoinedConversation={convId => {
          setActiveConvId(convId);
          setMobileView('chat');
        }}
      />

      {/* Modal: Group Info, Roles, Join Requests, Invite Links & QR Code */}
      {activeConversation && activeConversation.isGroup && (
        <GroupInfoManageModal
          isOpen={showGroupInfoModal}
          onClose={() => setShowGroupInfoModal(false)}
          conversation={activeConversation}
          currentUser={currentUser}
          onNotice={msg => {
            setMenuNotice(msg);
            setTimeout(() => setMenuNotice(null), 3500);
          }}
          onLeftGroup={() => {
            setActiveConvId(null);
            setMobileView('list');
            setMenuNotice('You left the group.');
            setTimeout(() => setMenuNotice(null), 3500);
          }}
        />
      )}

      {/* Redesigned Mobile-First Media Sharing Sheet */}
      <MediaSharingSheet
        isOpen={showAttachmentModal}
        onClose={() => setShowAttachmentModal(false)}
        onPickGallery={() => fileInputRef.current?.click()}
        onOpenCamera={() => setShowCameraModal(true)}
        onPickVideos={() => videoInputRef.current?.click()}
        onStartVoiceNote={startVoiceRecording}
        onPickDocuments={() => documentInputRef.current?.click()}
        queuedCount={mediaQueue.length}
        onOpenQueuePreview={() => setShowMediaPreviewSheet(true)}
      />

      {/* In-App Live Camera Capture Modal */}
      <CameraCaptureModal
        isOpen={showCameraModal}
        onClose={() => setShowCameraModal(false)}
        onSendPhoto={file => {
          setShowCameraModal(false);
          void handleSend(undefined, file);
        }}
        onAddToQueue={file => {
          setShowCameraModal(false);
          enqueueFilesToQueue([file], 'camera');
        }}
        onFallbackNativeCamera={() => cameraInputRef.current?.click()}
      />

      {/* Multi-Media Preview & Send Queue Sheet */}
      <MultiMediaPreviewSheet
        isOpen={showMediaPreviewSheet}
        items={mediaQueue}
        caption={mediaQueueCaption}
        onCaptionChange={setMediaQueueCaption}
        onRemoveItem={handleRemoveQueueItem}
        onUpdateItemDuration={handleUpdateQueueItemDuration}
        onAddMorePhotos={() => fileInputRef.current?.click()}
        onAddMoreVideos={() => videoInputRef.current?.click()}
        onAddMoreCamera={() => {
          setShowMediaPreviewSheet(false);
          setShowCameraModal(true);
        }}
        onAddMoreDocuments={() => documentInputRef.current?.click()}
        onSendAll={handleSendMediaQueue}
        onCancel={handleCancelMediaQueue}
        isSendingBatch={isSendingMediaQueue}
        rejectionNotice={mediaQueueRejection}
        onDismissRejection={() => setMediaQueueRejection(null)}
      />

      {/* Forward Message Modal */}
      <ForwardMessageModal
        isOpen={Boolean(forwardTargetMessage)}
        message={forwardTargetMessage}
        conversations={conversations}
        currentUid={currentUser.uid}
        getPartnerInfo={getDirectChatPartner}
        onClose={() => setForwardTargetMessage(null)}
        onForwardToConversations={handleForwardToConversations}
      />

      {/* Message Info Modal */}
      <MessageInfoModal
        isOpen={Boolean(infoTargetMessage)}
        message={infoTargetMessage}
        conversation={activeConversation || null}
        currentUid={currentUser.uid}
        onClose={() => setInfoTargetMessage(null)}
      />

      {/* Immersive Lightbox Viewer with Zoom & Adjacent Image Navigation */}
      {lightboxUrl && (() => {
        const gallery = collectConversationImageGallery(messages);
        const foundIdx = gallery.findIndex(item => item.url === lightboxUrl);
        const viewerImages =
          foundIdx >= 0 ? gallery : [{ url: lightboxUrl, name: 'Image', messageId: 'single' }];
        const activeIdx = foundIdx >= 0 ? foundIdx : 0;
        return (
          <ImageLightboxModal
            images={viewerImages}
            currentIndex={activeIdx}
            onIndexChange={idx => {
              const target = viewerImages[idx];
              if (target?.url) setLightboxUrl(target.url);
            }}
            onClose={() => setLightboxUrl(null)}
          />
        );
      })()}

      {/* Fullscreen Video Player Modal */}
      {videoFullscreenAttachment && (
        <div
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex flex-col animate-in fade-in"
          onClick={() => setVideoFullscreenAttachment(null)}
        >
          <div
            className="px-4 py-3 flex items-center justify-between gap-3 border-b border-white/10 text-white shrink-0"
            onClick={e => e.stopPropagation()}
          >
            <div className="min-w-0">
              <p className="text-sm font-semibold truncate">
                {videoFullscreenAttachment.name || 'Video'}
              </p>
              {videoFullscreenAttachment.size && (
                <p className="text-[11px] text-white/65 tabular-nums">
                  {videoFullscreenAttachment.size}
                </p>
              )}
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <a
                href={videoFullscreenAttachment.url}
                download={videoFullscreenAttachment.name || 'video.mp4'}
                target="_blank"
                rel="noopener noreferrer"
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors"
                title="Download / Open video"
                aria-label="Download or open video"
              >
                <Download className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={() => setVideoFullscreenAttachment(null)}
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
                title="Close full screen player"
                aria-label="Close full screen video"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div
            className="flex-1 min-h-0 flex items-center justify-center p-2 sm:p-6"
            onClick={e => e.stopPropagation()}
          >
            <video
              src={videoFullscreenAttachment.url}
              controls
              autoPlay
              playsInline
              className="max-h-[82vh] max-w-full w-auto h-auto rounded-xl shadow-2xl bg-black"
            />
          </div>
        </div>
      )}

      {/* In-App Document Preview Modal (PDF, TXT, CSV) */}
      <Modal
        isOpen={Boolean(docPreviewAttachment)}
        onClose={() => setDocPreviewAttachment(null)}
        title={docPreviewAttachment?.name || 'Document Preview'}
        description={docPreviewAttachment?.size || 'Document preview'}
        maxWidth="xl"
      >
        {docPreviewAttachment && (
          <div className="space-y-3">
            <div className="flex items-center justify-end gap-2">
              <a
                href={docPreviewAttachment.url}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[38px] px-3 py-1.5 rounded-xl border border-slate-200 dark:border-[#2B2363] text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-[#221B54] inline-flex items-center gap-1.5"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Open in New Tab</span>
              </a>
              <a
                href={docPreviewAttachment.url}
                download={docPreviewAttachment.name || 'document'}
                className="min-h-[38px] px-3 py-1.5 rounded-xl bg-[#7958F5] hover:bg-[#6846e3] text-white text-xs font-semibold inline-flex items-center gap-1.5"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download</span>
              </a>
            </div>
            <iframe
              src={docPreviewAttachment.url}
              title={docPreviewAttachment.name || 'Document preview'}
              className="w-full h-[65vh] rounded-xl border border-slate-200 dark:border-[#2B2363] bg-white"
            />
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              If your mobile browser blocks inline document preview, tap Open in New Tab or Download above.
            </p>
          </div>
        )}
      </Modal>

      {/* AI Language Explanation & Save to Vocabulary Modal */}
      {feedbackText && (
        <ConversationFeedbackModal
          isOpen={Boolean(feedbackText)}
          onClose={() => setFeedbackText(null)}
          selectedText={feedbackText}
          targetLanguage={activeConversation?.targetLanguage || 'Spanish'}
          nativeLanguage={effectiveTranslationTarget.name}
          userId={currentUser.uid}
        />
      )}

      {/* Report Modal */}
      <Modal
        isOpen={reportModalOpen}
        onClose={() => {
          setReportModalOpen(false);
          setReportSuccess(false);
        }}
        title="Report Safety or Terms Violation"
        description="Help keep NixTalk safe for language learners worldwide."
      >
        {reportSuccess ? (
          <div className="py-6 text-center space-y-3">
            <div className="w-12 h-12 bg-emerald-500/10 text-emerald-500 rounded-full flex items-center justify-center mx-auto">
              <Check className="w-6 h-6" />
            </div>
            <h4 className="font-bold text-slate-900 dark:text-white">Report Received</h4>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Thank you for submitting your report. Our trust & safety team will review this interaction.
            </p>
            <Button
              variant="primary"
              size="sm"
              onClick={() => {
                setReportModalOpen(false);
                setReportSuccess(false);
              }}
              className="mt-2"
            >
              Done
            </Button>
          </div>
        ) : (
          <div className="space-y-4 py-2">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Reason for report:
              </label>
              <select
                value={reportReason}
                onChange={e => setReportReason(e.target.value)}
                className="w-full text-xs p-2.5 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] text-slate-900 dark:text-white focus:outline-none"
              >
                <option value="Spam or harassment">Spam or unwanted messages</option>
                <option value="Inappropriate content">Inappropriate or abusive content</option>
                <option value="Impersonation">Fake account / Impersonation</option>
                <option value="Other">Other policy violation</option>
              </select>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setReportModalOpen(false)}
              >
                Cancel
              </Button>
              <Button
                variant="primary"
                size="sm"
                onClick={async () => {
                  if (!activeConvId || !currentUser.uid || !activeConversation) return;
                  const partner = !activeConversation.isGroup ? getDirectChatPartner(activeConversation) : null;
                  try {
                    await reportUser(
                      currentUser.uid,
                      partner?.uid || activeConvId,
                      partner ? 'user' : 'conversation',
                      reportReason
                    );
                    setReportSuccess(true);
                  } catch (err) {
                    setMenuNotice('Failed to submit report. Please try again later.');
                    setTimeout(() => setMenuNotice(null), 4000);
                  }
                }}
                className="bg-amber-600 hover:bg-amber-700 text-white"
              >
                Submit Report
              </Button>
            </div>
          </div>
        )}
      </Modal>

      {/* Disappearing Messages ON/OFF & Temporary Session Modal */}
      <Modal
        isOpen={showRetentionModal}
        onClose={() => {
          setShowRetentionModal(false);
          setRetentionError(null);
        }}
        title="Disappearing Messages & Sessions"
        description="Turn Disappearing Messages ON or OFF for new messages, or manage timed temporary sessions."
        maxWidth="sm"
      >
        {(() => {
          const dState = getConversationDisappearingState(activeConversation);
          const canEditRetention =
            !activeConversation?.isGroup ||
            getEffectiveGroupRole(activeConversation, currentUser.uid) === 'owner' ||
            getEffectiveGroupRole(activeConversation, currentUser.uid) === 'admin';
          const presets = [
            { label: '1 Hour', value: 60 },
            { label: '24 Hours', value: 24 * 60 },
            { label: '7 Days', value: 7 * 24 * 60 },
          ];

          return (
            <div className="space-y-4 py-2 text-xs">
              {/* Current Synced Status + Explicit ON/OFF Toggle */}
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <div className="font-bold text-slate-900 dark:text-white">
                      Current Status
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      {dState.enabled
                        ? `ON — New messages expire after ${dState.label}`
                        : 'OFF — New messages are saved normally'}
                    </p>
                  </div>
                  <span
                    className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${
                      dState.enabled
                        ? 'bg-amber-500/15 text-amber-600 dark:text-amber-300 border border-amber-500/30'
                        : 'bg-slate-200 dark:bg-[#221B54] text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {dState.enabled ? `ON · ${dState.label}` : 'OFF'}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    disabled={!canEditRetention || isUpdatingRetention}
                    onClick={() => handleSaveDisappearingSetting(false, null)}
                    className={`py-2.5 px-3 rounded-xl font-bold border transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
                      !dState.enabled
                        ? 'bg-[#7958F5] text-white border-[#7958F5] shadow-xs'
                        : 'bg-white dark:bg-[#18143F] text-slate-700 dark:text-slate-200 border-slate-200 dark:border-[#2B2363] hover:border-[#7958F5]'
                    }`}
                  >
                    Turn OFF
                  </button>
                  <button
                    type="button"
                    disabled={!canEditRetention || isUpdatingRetention}
                    onClick={() => handleSaveDisappearingSetting(true, dState.minutes || 1440)}
                    className={`py-2.5 px-3 rounded-xl font-bold border transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
                      dState.enabled
                        ? 'bg-amber-500 text-white border-amber-500 shadow-xs'
                        : 'bg-white dark:bg-[#18143F] text-slate-700 dark:text-slate-200 border-slate-200 dark:border-[#2B2363] hover:border-amber-500'
                    }`}
                  >
                    Turn ON
                  </button>
                </div>

                {!canEditRetention && (
                  <p className="text-[11px] text-amber-600 dark:text-amber-300 font-medium">
                    Only group admins can change Disappearing Messages in this group.
                  </p>
                )}
              </div>

              {retentionError && (
                <div className="p-2.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-600 dark:text-rose-300 text-[11px] font-medium">
                  {retentionError}
                </div>
              )}

              {/* Duration Options */}
              <div className="space-y-2">
                <div className="font-bold text-slate-900 dark:text-white">
                  Expiration Timer for New Messages
                </div>
                <div className="flex flex-col gap-2">
                  {presets.map((opt) => {
                    const isSelected = dState.enabled && dState.minutes === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        disabled={!canEditRetention || isUpdatingRetention}
                        onClick={() => handleSaveDisappearingSetting(true, opt.value)}
                        className={`flex items-center justify-between p-3 rounded-xl border transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
                          isSelected
                            ? 'bg-amber-500/10 border-amber-500 text-amber-700 dark:text-amber-300'
                            : 'bg-slate-50 dark:bg-[#130F35] border-slate-200 dark:border-[#2B2363] text-slate-700 dark:text-slate-300 hover:border-[#7958F5]/50'
                        }`}
                      >
                        <span className="text-xs font-semibold">{opt.label} (Disappearing ON)</span>
                        {isSelected && <CheckCircle2 className="w-4 h-4 text-amber-500" />}
                      </button>
                    );
                  })}

                  <div className="flex items-center gap-2 pt-1">
                    <input
                      type="number"
                      min={5}
                      max={43200}
                      disabled={!canEditRetention || isUpdatingRetention}
                      value={customRetentionInput}
                      onChange={e => setCustomRetentionInput(e.target.value)}
                      placeholder="Custom minutes (5 - 43200)"
                      className="flex-1 px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] text-slate-900 dark:text-white disabled:opacity-50"
                    />
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      disabled={!canEditRetention || isUpdatingRetention}
                      isLoading={isUpdatingRetention}
                      onClick={() =>
                        handleSaveDisappearingSetting(
                          true,
                          Math.min(43200, Math.max(5, Math.round(Number(customRetentionInput) || 60)))
                        )
                      }
                    >
                      Apply (mins)
                    </Button>
                  </div>
                </div>
              </div>

              {/* Clear Explanation of Existing vs Future Messages */}
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] space-y-1.5 text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
                <div className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                  <Info className="w-3.5 h-3.5 text-[#7958F5] shrink-0" />
                  <span>What happens to messages when you change this?</span>
                </div>
                <ul className="list-disc pl-4 space-y-1">
                  <li>
                    <strong>Future messages only:</strong> Enabling, changing the timer, or turning Disappearing Messages OFF applies only to newly sent messages.
                  </li>
                  <li>
                    <strong>Earlier messages stay unchanged:</strong> Existing saved messages do not gain a timer, and existing disappearing messages keep their original expiration timestamp.
                  </li>
                  <li>
                    <strong>Turning OFF is safe:</strong> Already-expired messages are never restored, and existing messages are never deleted when Disappearing Messages is turned OFF.
                  </li>
                </ul>
              </div>

              {activeConversation && (() => {
                const modalSessUi = getEffectiveTemporarySessionUiState(activeConversation);
                if (!modalSessUi.disappearingEnabled) return null;
                return (
                <div className="pt-3 border-t border-slate-100 dark:border-[#2B2363] space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <label className="flex items-center gap-2 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={modalSessUi.hasActiveSession || showOptInSessionControls}
                        disabled={modalSessUi.hasActiveSession}
                        onChange={e => setShowOptInSessionControls(e.target.checked)}
                        className="w-3.5 h-3.5 accent-[#7958F5] cursor-pointer"
                      />
                      <span className="font-bold text-slate-900 dark:text-white text-xs">
                        Timed Temporary Session (Opt-in)
                      </span>
                    </label>
                    {modalSessUi.hasActiveSession ? (
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-semibold">
                        Active
                      </span>
                    ) : (
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 font-semibold">
                        Off
                      </span>
                    )}
                  </div>

                  {modalSessUi.hasActiveSession ? (
                    <div className="flex gap-2">
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={async () => {
                          await extendTemporarySession(
                            activeConversation.id,
                            activeConversation.temporarySession!,
                            30
                          );
                          setShowRetentionModal(false);
                        }}
                        className="flex-1 text-xs"
                      >
                        Extend +30m
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={async () => {
                          await clearTemporarySession(
                            activeConversation.id,
                            {
                              uid: currentUser.uid,
                              displayName: currentUser.displayName || 'Member',
                              photoURL: currentUser.photoURL || '',
                            },
                            activeConversation.participantUids,
                            activeConversation.name
                          );
                          setShowOptInSessionControls(false);
                          setShowRetentionModal(false);
                        }}
                        className="flex-1 border-rose-300/60 text-rose-600 dark:text-rose-400 text-xs"
                      >
                        End & Return to Saved Chat
                      </Button>
                    </div>
                  ) : showOptInSessionControls ? (
                    <div className="space-y-2 pt-1">
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">
                        Start a timed 1-hour temporary session window for this conversation.
                      </p>
                      <Button
                        type="button"
                        variant="primary"
                        size="sm"
                        onClick={async () => {
                          await startTemporarySession(activeConversation.id, 60, {
                            uid: currentUser.uid,
                            displayName: currentUser.displayName || 'Member',
                          });
                          setShowOptInSessionControls(false);
                          setShowRetentionModal(false);
                        }}
                        className="w-full text-xs"
                      >
                        Start 1-Hour Temporary Session
                      </Button>
                    </div>
                  ) : null}
                </div>
                );
              })()}

              <p className="text-[10px] text-amber-700 dark:text-amber-300 leading-relaxed bg-amber-500/10 p-2.5 rounded-xl border border-amber-500/20">
                Privacy note: Disappearing messages are enforced at the database layer and synced across Desktop and Android when expired, but cannot prevent OS screenshots.
              </p>
            </div>
          );
        })()}
      </Modal>

      {/* Curated Chat Wallpaper Picker Modal */}
      <ChatWallpaperPickerModal
        isOpen={showWallpaperModal}
        onClose={() => setShowWallpaperModal(false)}
        mode="conversation"
        currentWallpaperValue={
          activeConversation?.wallpaperBy?.[currentUser.uid] ||
          currentUser.chatWallpaperDefault ||
          'auto_context'
        }
        currentDimPercent={clampWallpaperDim(currentUser.chatWallpaperDim)}
        conversationMeta={
          activeConversation
            ? {
                category: activeConversation.category,
                topic: activeConversation.topic,
                targetLanguage: activeConversation.targetLanguage,
                isGroup: activeConversation.isGroup,
              }
            : null
        }
        isSaving={isUpdatingWallpaper}
        onSelectWallpaper={async presetId => {
          await handleUpdateWallpaper(presetId);
        }}
        onUpdateDimPercent={
          currentUser.uid !== 'user_current'
            ? async dimPercent => {
                await updateProfileData({ chatWallpaperDim: clampWallpaperDim(dimPercent) });
              }
            : undefined
        }
        onClearWallpaper={async () => {
          await handleUpdateWallpaper('');
        }}
      />

      {/* Accessible NixTalk Confirmation Modal */}
      <Modal
        isOpen={confirmModal.isOpen}
        onClose={() => setConfirmModal(prev => ({ ...prev, isOpen: false }))}
        title={confirmModal.title}
        description={confirmModal.description}
        maxWidth="sm"
      >
        <div className="flex justify-end gap-2.5 pt-4">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setConfirmModal(prev => ({ ...prev, isOpen: false }))}
          >
            Cancel
          </Button>
          <Button
            variant={confirmModal.confirmVariant === 'danger' ? 'primary' : 'primary'}
            size="sm"
            onClick={async () => {
              const fn = confirmModal.onConfirm;
              setConfirmModal(prev => ({ ...prev, isOpen: false }));
              try {
                await fn();
              } catch (err: any) {
                setMenuNotice(err?.message || 'Operation failed.');
                setTimeout(() => setMenuNotice(null), 3000);
              }
            }}
            className={
              confirmModal.confirmVariant === 'danger'
                ? 'bg-rose-600 hover:bg-rose-700 text-white'
                : confirmModal.confirmVariant === 'warning'
                ? 'bg-amber-600 hover:bg-amber-700 text-white'
                : 'bg-[#7958F5] hover:bg-[#6846e3] text-white'
            }
          >
            {confirmModal.confirmLabel}
          </Button>
        </div>
      </Modal>

      {/* User Profile Details Modal */}
      <UserProfileDetailsModal
        isOpen={showProfileModal}
        onClose={() => setShowProfileModal(false)}
        user={
          partnerProfile ||
          (activeConversation && !activeConversation.isGroup
            ? ({
                uid: getDirectChatPartner(activeConversation).uid,
                displayName: getDirectChatPartner(activeConversation).displayName,
                photoURL: getDirectChatPartner(activeConversation).photoURL,
              } as any)
            : null)
        }
        currentUser={currentUser}
        onStartCall={handleInitiateCall}
        onBlockToggle={
          iBlockedPartner
            ? handleUnblockPartner
            : () => {
                const partner = activeConversation ? getDirectChatPartner(activeConversation) : null;
                if (partner?.uid && currentUser.uid) {
                  blockUser(currentUser.uid, partner.uid);
                  setMenuNotice(`Blocked ${partner.displayName || 'user'}.`);
                  setTimeout(() => setMenuNotice(null), 3000);
                }
              }
        }
        onReport={() => setReportModalOpen(true)}
        iBlockedPartner={iBlockedPartner}
        partnerBlockedMe={partnerBlockedMe}
        permissionStatus={permissionStatus}
        onPermissionChanged={() => setPermissionRefreshKey(k => k + 1)}
      />

      {/* WhatsApp Voice & Video Call Experience */}
      {activeCallSession && (
        <WhatsAppCallModal
          call={activeCallSession.call}
          isCaller={activeCallSession.isCaller}
          currentUser={currentUser}
          onClose={() => setActiveCallSession(null)}
        />
      )}

      {activeConversation && !activeConversation.isGroup && (
        <GiftPickerModal
          isOpen={showGiftModal}
          onClose={() => setShowGiftModal(false)}
          contextType="private_chat"
          contextId={activeConvId || undefined}
          recipients={[
            {
              uid: getDirectChatPartner(activeConversation).uid,
              name:
                partnerProfile?.displayName ||
                getDirectChatPartner(activeConversation).displayName ||
                'Partner',
            },
          ]}
          initialRecipientUid={getDirectChatPartner(activeConversation).uid}
          onGiftSent={() => void refreshUserProfile()}
          onOpenWallet={() => setShowEconomyHubModal(true)}
        />
      )}

      <EconomyHubModal
        isOpen={showEconomyHubModal}
        onClose={() => setShowEconomyHubModal(false)}
        initialTab="packages"
        onProfileRefreshRequested={() => void refreshUserProfile()}
      />
    </div>
  );
};
