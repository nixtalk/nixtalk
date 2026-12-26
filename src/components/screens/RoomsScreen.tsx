import React, { useState, useEffect, useRef, useCallback } from 'react';
import { doc, getDoc } from 'firebase/firestore';
import { db, auth } from '../../lib/firebase';
import {
  Radio,
  Plus,
  Users,
  Mic,
  MicOff,
  Hand,
  LogOut,
  MessageSquare,
  Sparkles,
  Search,
  Volume2,
  Crown,
  ShieldAlert,
  X,
  Send,
  MoreVertical,
  UserCheck,
  UserMinus,
  AlertTriangle,
  Info,
  CheckCircle,
  Paperclip,
  Image as ImageIcon,
  Film,
  Wifi,
  WifiOff,
  Maximize2,
  Check,
  Share2,
  RotateCcw,
  SlidersHorizontal,
  Gift,
} from 'lucide-react';
import { VoiceRoom, RoomParticipant, UserProfile, MessageTranslationUiEntry } from '../../types';
import { LANGUAGES } from '../../data/languages';
import { Avatar } from '../common/Avatar';
import { Button } from '../common/Button';
import { Modal } from '../common/Modal';
import { SmartSelect } from '../common/SmartSelect';
import { ScheduledDateTimePicker } from '../common/ScheduledDateTimePicker';
import { Badge } from '../common/Badge';
import { ShareRoomModal } from '../common/ShareRoomModal';
import { VoiceRoomChatMessageCard } from '../voice/VoiceRoomChatMessageCard';
import { RoomDetailsModal } from '../discover/RoomDetailsModal';
import { followUser, unfollowUser } from '../../lib/followService';
import {
  translateText,
  getCachedTranslation,
  resolveEffectiveTranslationLanguage,
} from '../../lib/translationService';
import { getSupportedLanguageOptions, resolveSupportedLanguage } from '../../lib/languageUtils';
import { computeContentHash } from '../../lib/translationPolicy';
import {
  createVoiceRoom,
  createScheduledVoiceRoom,
  subscribeToActiveVoiceRooms,
  subscribeToScheduledVoiceRooms,
  toggleRoomInterest,
  startScheduledRoom,
  rescheduleScheduledRoom,
  cancelScheduledRoom,
  formatScheduledRoomTimes,
  getBrowserTimeZone,
  zonedDateTimeToUtcIso,
  validateIanaTimeZone,
  subscribeToVoiceRoom,
  joinVoiceRoom,
  leaveVoiceRoom,
  raiseHandInRoom,
  lowerHandInRoom,
  promoteToSpeaker,
  demoteToListener,
  promoteToCoHost,
  demoteCoHost,
  transferRoomHost,
  promoteToModerator,
  demoteToModerator,
  inviteListenerToStage,
  acceptStageInvitation,
  declineStageInvitation,
  muteSpeakerByHost,
  unmuteSpeakerByHost,
  kickParticipantFromRoom,
  setUserMicrophoneStatus,
  endVoiceRoom,
  sendRoomChatMessage,
  subscribeToRoomChatMessages,
  fetchOlderRoomChatMessages,
  convertFirestoreRoomToUIRoom,
  requestToSpeak,
  acceptSpeakerRequest,
  rejectSpeakerRequest,
  startRoomHeartbeat,
  sendRoomBeaconLeave,
  getPendingSpeakerRequests,
  isRoomVisibleInPublicDiscovery,
  FirestoreVoiceRoom,
  RoomMessageItem,
} from '../../lib/voiceRoomService';
import { uploadMediaSigned, uploadMessageAttachment, deleteOrphanedAttachment, detectAttachmentType } from '../../lib/storageService';
import { LiveKitAudioClient, LiveKitConnectionStatus } from '../../lib/livekitService';
import { ReportModal } from '../voice/ReportModal';
import { LanguageGuidanceDrawer } from '../voice/LanguageGuidanceDrawer';
import { ROOM_CATEGORIES, getCategoryByName } from '../../data/roomCategories';
import { matchesCategoryFilter } from '../../data/categories';
import { fetchDiscoverRooms } from '../../lib/discoverService';
import { ParticipantProfileModal } from '../common/ParticipantProfileModal';
import { startActiveSession, stopActiveSession } from '../../lib/activeSessionService';
import { getCountryFlag } from '../../data/countries';
import { getAppBaseUrl, APP_CONFIG } from '../../lib/appConfig';
import { Portal } from '../common/Portal';
import { MicrophoneTestModal } from '../common/MicrophoneTestModal';
import {
  useUsersLiveMap,
  resolveLiveAvatarUrl,
  resolveLiveDisplayName,
} from '../../hooks/useUserPresence';
import { GiftPickerModal } from '../economy/GiftPickerModal';
import { EconomyHubModal } from '../economy/EconomyHubModal';
import { useAuth } from '../../context/AuthContext';

interface RoomsScreenProps {
  rooms?: VoiceRoom[];
  currentUser: UserProfile;
  selectedRoomId?: string | null;
  onClearSelectedRoom?: () => void;
  initialCategoryFilter?: string | null;
  onClearCategoryFilter?: () => void;
  openCreateModalSignal?: number;
  onActiveRoomsCountChange?: (count: number) => void;
  onCreateRoom?: (roomData: {
    title: string;
    topic: string;
    language: string;
    level: VoiceRoom['level'];
    maxParticipants: number;
  }) => void;
  onStartChatWithUser?: (targetUser: any) => void;
  onActiveRoomChange?: (inRoom: boolean) => void;
}

export const RoomsScreen: React.FC<RoomsScreenProps> = ({
  rooms: fallbackRooms = [],
  currentUser,
  selectedRoomId,
  onClearSelectedRoom,
  initialCategoryFilter,
  onClearCategoryFilter,
  openCreateModalSignal,
  onActiveRoomsCountChange,
  onStartChatWithUser,
  onActiveRoomChange,
}) => {
  const { refreshUserProfile } = useAuth();
  const isAuthenticatedUser = Boolean(currentUser?.uid && currentUser.uid !== 'user_current');
  // Remote Firestore active rooms
  const [activeVoiceRooms, setActiveVoiceRooms] = useState<FirestoreVoiceRoom[]>([]);
  const [discoverApiRooms, setDiscoverApiRooms] = useState<FirestoreVoiceRoom[]>([]);
  const [loadingRooms, setLoadingRooms] = useState(true);

  // Filters
  const [selectedLanguage, setSelectedLanguage] = useState<string>('All');
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState<string>('All');
  const [availabilityFilter, setAvailabilityFilter] = useState<'All' | 'Open Seats' | 'Live Speaking'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [isRoomFilterOpen, setIsRoomFilterOpen] = useState(false);

  // Active in-room state
  const [activeRoomId, setActiveRoomId] = useState<string | null>(null);
  const [currentRoomState, setCurrentRoomState] = useState<FirestoreVoiceRoom | null>(null);
  const [isConnectingLiveKit, setIsConnectingLiveKit] = useState(false);
  const [livekitStatus, setLivekitStatus] = useState<LiveKitConnectionStatus>({
    isConfigured: false,
    isConnected: false,
    isConnecting: false,
    connectionState: 'disconnected',
    canPublishAudio: false,
    isMicrophoneEnabled: false,
    participantMuteMap: {},
    activeSpeakers: [],
    networkQuality: 'disconnected',
    participantQualityMap: {},
    error: null,
  });

  // In-room UI toggles
  const [showRoomChat, setShowRoomChat] = useState(false);
  const [showGuidance, setShowGuidance] = useState(false);
  const [roomChatInput, setRoomChatInput] = useState('');
  const [roomMessages, setRoomMessages] = useState<RoomMessageItem[]>([]);
  const [hasMoreOlderRoomMessages, setHasMoreOlderRoomMessages] = useState(false);
  const [loadingOlderRoomMessages, setLoadingOlderRoomMessages] = useState(false);
  const olderRoomMessagesRef = useRef<RoomMessageItem[]>([]);
  const [openRoomMsgMenuId, setOpenRoomMsgMenuId] = useState<string | null>(null);
  const [roomTranslationsById, setRoomTranslationsById] = useState<
    Record<string, MessageTranslationUiEntry>
  >({});
  const [roomTranslationOverrideByRoomId, setRoomTranslationOverrideByRoomId] = useState<
    Record<string, string>
  >({});
  const autoTranslatedRoomMsgKeysRef = useRef<Set<string>>(new Set());

  // Media Attachments for Room Chat
  const [pendingAttachment, setPendingAttachment] = useState<{
    type: 'image' | 'video';
    url: string;
    name: string;
    size: string;
    publicId?: string;
    resourceType?: string;
  } | null>(null);
  const [isProcessingMedia, setIsProcessingMedia] = useState(false);
  const [isSendingMessage, setIsSendingMessage] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [previewImageUrl, setPreviewImageUrl] = useState<string | null>(null);
  const [roomEndedNotice, setRoomEndedNotice] = useState<string | null>(null);
  const [roomActionNotice, setRoomActionNotice] = useState<string | null>(null);
  const [processingRequestUids, setProcessingRequestUids] = useState<Set<string>>(new Set());
  const [micNotice, setMicNotice] = useState<string | null>(null);
  const [showMicTestModal, setShowMicTestModal] = useState(false);
  const [chatError, setChatError] = useState<string | null>(null);
  const [isLeavingRoom, setIsLeavingRoom] = useState(false);
  const [isEndingRoom, setIsEndingRoom] = useState(false);
  const [dismissedPromptRoomId, setDismissedPromptRoomId] = useState<string | null>(null);
  const [isEnablingMic, setIsEnablingMic] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [menuPosition, setMenuPosition] = useState<{ top: number; right: number } | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const menuTriggerRef = useRef<HTMLButtonElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Confirmation Modals for Exit
  const [showEndRoomConfirm, setShowEndRoomConfirm] = useState(false);
  const [showLeaveRoomConfirm, setShowLeaveRoomConfirm] = useState(false);

  // Moderation & Safety
  const [reportingUser, setReportingUser] = useState<{ uid: string; displayName: string } | null>(null);
  const [moderatingUserUid, setModeratingUserUid] = useState<string | null>(null);

  // Participant Social Profile Modal
  const [selectedParticipantUid, setSelectedParticipantUid] = useState<string | null>(null);
  const [selectedParticipantRole, setSelectedParticipantRole] = useState<'Host' | 'Co-Host' | 'Moderator' | 'Speaker' | 'Listener'>('Listener');
  const [isRoomGiftModalOpen, setIsRoomGiftModalOpen] = useState(false);
  const [isRoomWalletOpen, setIsRoomWalletOpen] = useState(false);

  // Create Room Modal State
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [createMode, setCreateMode] = useState<'instant' | 'scheduled'>('instant');
  const [scheduledDate, setScheduledDate] = useState<string>('');
  const [scheduledTime, setScheduledTime] = useState<string>('');
  const [scheduledTimeZone, setScheduledTimeZone] = useState<string>(() => getBrowserTimeZone());
  const [scheduledRooms, setScheduledRooms] = useState<FirestoreVoiceRoom[]>([]);
  const [selectedScheduledRoomDetails, setSelectedScheduledRoomDetails] = useState<FirestoreVoiceRoom | null>(null);
  const [newTitle, setNewTitle] = useState('');
  const [newTopic, setNewTopic] = useState('');
  const [newLang, setNewLang] = useState('Spanish');
  const [newCategory, setNewCategory] = useState<string>('Language Practice');
  const [newVisibility, setNewVisibility] = useState<'public' | 'followers_only' | 'private'>('public');
  const [selectedInterestTags, setSelectedInterestTags] = useState<string[]>(['Vocabulary', 'Pronunciation']);
  const [customTagInput, setCustomTagInput] = useState('');
  const [newLevel, setNewLevel] = useState<VoiceRoom['level']>('All Levels');
  const [newMaxParticipants, setNewMaxParticipants] = useState(25);
  const [createSubmitting, setCreateSubmitting] = useState(false);
  const [formError, setFormError] = useState('');
  const [isAdvancedOpen, setIsAdvancedOpen] = useState(false);

  const handleCategoryChange = (categoryName: string) => {
    setNewCategory(categoryName);
    const catDef = getCategoryByName(categoryName);
    setSelectedInterestTags(catDef.defaultInterestTags.slice(0, 3));
  };

  const currentCategoryDef = getCategoryByName(newCategory);
  const titleSuggestions = currentCategoryDef.suggestedTitles.map(t =>
    t.replace('{language}', newLang)
  );
  const topicSuggestions = currentCategoryDef.suggestedTopics.map(t =>
    t.replace('{language}', newLang)
  );

  // LiveKit Client Ref & Exit Lifecycle Refs
  const livekitRef = useRef<LiveKitAudioClient | null>(null);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const activeRoomIdRef = useRef<string | null>(null);
  const currentUserUidRef = useRef<string | null>(currentUser?.uid || null);
  const cachedIdTokenRef = useRef<string | null>(null);
  const isExplicitLeaveRef = useRef<boolean>(false);

  useEffect(() => {
    currentUserUidRef.current = currentUser?.uid || null;
  }, [currentUser?.uid]);

  useEffect(() => {
    activeRoomIdRef.current = activeRoomId;
    if (!activeRoomId) return;
    auth.currentUser
      ?.getIdToken()
      .then(tok => {
        cachedIdTokenRef.current = tok;
      })
      .catch(() => {});
  }, [activeRoomId]);

  const languageFilters = ['All', 'Spanish', 'Japanese', 'English', 'French', 'German'];

  // Apply category filter handed off from Discover screen
  useEffect(() => {
    if (initialCategoryFilter) {
      setSelectedCategoryFilter(initialCategoryFilter);
      onClearCategoryFilter?.();
    }
  }, [initialCategoryFilter, onClearCategoryFilter]);

  // Open Create/Schedule Room modal when triggered from Discover
  useEffect(() => {
    if (openCreateModalSignal && openCreateModalSignal > 0) {
      setIsCreateModalOpen(true);
    }
  }, [openCreateModalSignal]);

  // 1. Subscribe to active & scheduled rooms in Firestore + merge server-authorized rooms (authenticated users only)
  useEffect(() => {
    if (!isAuthenticatedUser || !currentUser?.uid) {
      setActiveVoiceRooms([]);
      setDiscoverApiRooms([]);
      setScheduledRooms([]);
      setLoadingRooms(false);
      return;
    }

    setLoadingRooms(true);
    setActiveVoiceRooms([]);
    setDiscoverApiRooms([]);
    setScheduledRooms([]);

    const unsubscribeActive = subscribeToActiveVoiceRooms(
      rooms => {
        setActiveVoiceRooms(rooms);
        setLoadingRooms(false);
      },
      err => {
        console.warn('Firestore voice rooms listener notice:', err);
        setLoadingRooms(false);
      }
    );

    const unsubscribeScheduled = subscribeToScheduledVoiceRooms(
      sRooms => {
        setScheduledRooms(sRooms);
      }
    );

    let active = true;
    fetchDiscoverRooms({ includeScheduled: true })
      .then(res => {
        if (!active) return;
        setDiscoverApiRooms((res.activeRooms || []) as FirestoreVoiceRoom[]);
        if (Array.isArray(res.scheduledRooms) && res.scheduledRooms.length > 0) {
          setScheduledRooms(prev => {
            const map = new Map<string, FirestoreVoiceRoom>();
            for (const r of prev) map.set(r.id, r);
            for (const r of res.scheduledRooms) map.set(r.id, r as FirestoreVoiceRoom);
            return Array.from(map.values());
          });
        }
      })
      .catch(() => {});

    return () => {
      active = false;
      unsubscribeActive();
      unsubscribeScheduled();
    };
  }, [isAuthenticatedUser, currentUser?.uid]);

  // Auto-join room when passed selectedRoomId from Discover screen
  useEffect(() => {
    if (selectedRoomId) {
      handleJoinRoom(selectedRoomId, '');
      if (onClearSelectedRoom) {
        onClearSelectedRoom();
      }
    }
  }, [selectedRoomId]);

  // 2. Subscribe to active room details when inside a room (authenticated users only)
  useEffect(() => {
    if (!activeRoomId || !isAuthenticatedUser || !currentUser?.uid) {
      setCurrentRoomState(null);
      olderRoomMessagesRef.current = [];
      setRoomMessages([]);
      setHasMoreOlderRoomMessages(false);
      setLoadingOlderRoomMessages(false);
      return;
    }

    olderRoomMessagesRef.current = [];
    setHasMoreOlderRoomMessages(false);
    setLoadingOlderRoomMessages(false);

    startActiveSession(currentUser.uid, 'voice_room');

    const unsubRoom = subscribeToVoiceRoom(activeRoomId, room => {
      if (!room || room.status === 'ended' || room.status === 'closed' || room.status === 'closing') {
        setRoomEndedNotice('This room has ended or was closed by the host.');
        if (livekitRef.current) {
          livekitRef.current.disconnect().catch(() => {});
          livekitRef.current = null;
        }
        setActiveRoomId(null);
        setCurrentRoomState(null);
        setShowRoomChat(false);
        setShowGuidance(false);
        setModeratingUserUid(null);
        setLivekitStatus({
          isConfigured: false,
          isConnected: false,
          isConnecting: false,
          connectionState: 'disconnected',
          canPublishAudio: false,
          isMicrophoneEnabled: false,
          participantMuteMap: {},
          activeSpeakers: [],
          networkQuality: 'disconnected',
          participantQualityMap: {},
          error: null,
        });
        return;
      }
      setCurrentRoomState(room);
    });

    const unsubMessages = subscribeToRoomChatMessages(activeRoomId, msgs => {
      const isReadingHistory = olderRoomMessagesRef.current.length > 0;
      if (!isReadingHistory) {
        setHasMoreOlderRoomMessages(msgs.length >= 100);
        setRoomMessages(msgs);
        setTimeout(() => {
          messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
        }, 50);
      } else {
        const liveIds = new Set(msgs.map(m => m.id));
        const uniqueOlder = olderRoomMessagesRef.current.filter(m => !liveIds.has(m.id));
        setRoomMessages([...uniqueOlder, ...msgs]);
      }
    }, 100);

    return () => {
      if (currentUser?.uid) {
        stopActiveSession(currentUser.uid);
      }
      unsubRoom();
      unsubMessages();
    };
  }, [activeRoomId, isAuthenticatedUser, currentUser?.uid]);

  const handleLoadOlderRoomMessages = useCallback(async () => {
    if (!activeRoomId || loadingOlderRoomMessages || roomMessages.length === 0) return;
    const oldest = roomMessages[0];
    if (!oldest?.timestamp) {
      setHasMoreOlderRoomMessages(false);
      return;
    }
    setLoadingOlderRoomMessages(true);
    try {
      const { messages: older, hasMore } = await fetchOlderRoomChatMessages(
        activeRoomId,
        oldest.timestamp,
        50
      );
      if (older.length > 0) {
        const existingIds = new Set([
          ...olderRoomMessagesRef.current.map(m => m.id),
          ...roomMessages.map(m => m.id),
        ]);
        const freshOlder = older.filter(m => !existingIds.has(m.id));
        if (freshOlder.length > 0) {
          olderRoomMessagesRef.current = [...freshOlder, ...olderRoomMessagesRef.current];
          setRoomMessages(prev => {
            const seen = new Set(prev.map(m => m.id));
            return [...freshOlder.filter(m => !seen.has(m.id)), ...prev];
          });
        }
      }
      setHasMoreOlderRoomMessages(hasMore);
    } catch (err) {
      console.error('Failed to load earlier room messages:', err);
    } finally {
      setLoadingOlderRoomMessages(false);
    }
  }, [activeRoomId, loadingOlderRoomMessages, roomMessages]);

  // Current active room object
  const activeRoom: VoiceRoom | null = currentRoomState
    ? convertFirestoreRoomToUIRoom(currentRoomState)
    : null;

  // Notify App shell when user enters/exits an active room so mobile top/bottom chrome hides cleanly
  useEffect(() => {
    onActiveRoomChange?.(Boolean(activeRoomId));
  }, [activeRoomId, onActiveRoomChange]);

  useEffect(() => {
    return () => {
      onActiveRoomChange?.(false);
    };
  }, [onActiveRoomChange]);

  // Live profile sync for all room hosts, speakers, listeners, pending requesters, and chat senders
  const pendingSpeakerRequests = React.useMemo(
    () =>
      getPendingSpeakerRequests(
        currentRoomState?.requestToSpeakMap,
        currentRoomState?.speakerUids
      ),
    [currentRoomState?.requestToSpeakMap, currentRoomState?.speakerUids]
  );

  const watchedLiveUids = React.useMemo(
    () =>
      isAuthenticatedUser
        ? [
            ...activeVoiceRooms.map(r => r.hostUserId),
            ...scheduledRooms.map(r => r.hostUserId),
            ...(activeRoom?.speakers.map(s => s.id) || []),
            ...(activeRoom?.listeners.map(l => l.id) || []),
            ...pendingSpeakerRequests.map(req => req.uid),
            ...roomMessages.map(m => m.senderId),
          ]
        : [],
    [isAuthenticatedUser, activeVoiceRooms, scheduledRooms, activeRoom, pendingSpeakerRequests, roomMessages]
  );

  const liveUsersMap = useUsersLiveMap(watchedLiveUids);

  // Determine user's current stage role & governance privileges
  const effectiveHostUid = currentRoomState?.isHostless
    ? null
    : (currentRoomState?.currentHostUid || currentRoomState?.hostUserId || activeRoom?.host.id || null);
  const isPrimaryHost = Boolean(
    activeRoom && currentUser?.uid && currentRoomState?.hostUserId === currentUser.uid
  );
  const isActingHost = Boolean(
    activeRoom && currentUser?.uid && effectiveHostUid === currentUser.uid
  );
  const isCoHost = Boolean(
    activeRoom && currentUser?.uid && (currentRoomState?.coHostUids || []).includes(currentUser.uid)
  );
  const isModerator = Boolean(
    activeRoom && currentUser?.uid && (currentRoomState?.moderatorUids || []).includes(currentUser.uid)
  );
  const isHostless = Boolean(currentRoomState?.isHostless);
  const isHost = isActingHost;
  const canModerateStage = isPrimaryHost || isActingHost || isCoHost || isModerator;
  const canManageRoles = isPrimaryHost || isActingHost;
  const isSpeaker =
    activeRoom && currentRoomState && currentUser?.uid
      ? (currentRoomState.speakerUids || []).includes(currentUser.uid)
      : false;
  const isHandRaised =
    activeRoom && currentRoomState && currentUser?.uid
      ? (currentRoomState.handRaisedUids || []).includes(currentUser.uid)
      : false;
  const isMutedByHost =
    activeRoom && currentRoomState && currentUser?.uid
      ? (currentRoomState.mutedSpeakerUids || []).includes(currentUser.uid)
      : false;
  
  // 3. Heartbeat for Presence
  useEffect(() => {
    if (!activeRoomId || !currentUser?.uid || !currentRoomState) return;

    const isUserHost = effectiveHostUid === currentUser.uid;
    const isUserSpeaker = (currentRoomState.speakerUids || []).includes(currentUser.uid);
    const role = isUserHost ? 'host' : isUserSpeaker ? 'speaker' : 'listener';

    const stopHeartbeat = startRoomHeartbeat(activeRoomId, currentUser.uid, role);
    return () => stopHeartbeat();
  }, [activeRoomId, currentUser?.uid, effectiveHostUid, currentRoomState?.speakerUids]);

  // Handle sudden browser window close, page reload, Back button, or component unmount
  useEffect(() => {
    if (!activeRoomId || !currentUser?.uid) return;

    const triggerImmediateExit = () => {
      const rid = activeRoomIdRef.current;
      const uid = currentUserUidRef.current;
      if (!rid || !uid || isExplicitLeaveRef.current) return;
      isExplicitLeaveRef.current = true;
      activeRoomIdRef.current = null;
      sendRoomBeaconLeave(rid, cachedIdTokenRef.current);
      if (livekitRef.current) {
        livekitRef.current.disconnect().catch(() => {});
        livekitRef.current = null;
      }
      leaveVoiceRoom(rid, uid).catch(() => {});
    };

    const handlePopState = () => {
      const rid = activeRoomIdRef.current;
      if (!rid) return;
      if (!window.location.hash.includes(rid)) {
        triggerImmediateExit();
        setActiveRoomId(null);
        setCurrentRoomState(null);
        setShowRoomChat(false);
        setShowGuidance(false);
        setModeratingUserUid(null);
      }
    };

    window.addEventListener('beforeunload', triggerImmediateExit);
    window.addEventListener('pagehide', triggerImmediateExit);
    window.addEventListener('popstate', handlePopState);

    return () => {
      window.removeEventListener('beforeunload', triggerImmediateExit);
      window.removeEventListener('pagehide', triggerImmediateExit);
      window.removeEventListener('popstate', handlePopState);
    };
  }, [activeRoomId, currentUser?.uid]);

  // Safety net: if RoomsScreen unmounts while still in a room (e.g. sign out), release server membership
  useEffect(() => {
    return () => {
      const rid = activeRoomIdRef.current;
      const uid = currentUserUidRef.current;
      if (rid && uid && !isExplicitLeaveRef.current) {
        isExplicitLeaveRef.current = true;
        sendRoomBeaconLeave(rid, cachedIdTokenRef.current);
        if (livekitRef.current) {
          livekitRef.current.disconnect().catch(() => {});
          livekitRef.current = null;
        }
        leaveVoiceRoom(rid, uid).catch(() => {});
      }
    };
  }, []);

  // 4. Handle role changes (Listener -> Speaker) requiring audio publish elevation
  useEffect(() => {
    const needsElevation =
      (isHost || isSpeaker) &&
      livekitStatus.isConnected &&
      !livekitStatus.canPublishAudio &&
      !livekitStatus.isConnecting;

    if (needsElevation && activeRoomId && !isConnectingLiveKit) {
      if (livekitRef.current?.isUsingWebRtcMesh()) {
        livekitRef.current.upgradeRoleToSpeaker().catch(() => {});
      } else {
        console.log('[LiveKit]: Role elevated to speaker. Reconnecting to obtain publishing permissions.');
        handleJoinRoom(activeRoomId, '');
      }
    }
  }, [isHost, isSpeaker, livekitStatus.isConnected, livekitStatus.canPublishAudio, livekitStatus.isConnecting, activeRoomId, isConnectingLiveKit]);

  // Merge server-discovered rooms + real-time Firestore rooms; demo fallback strictly ONLY in Demo Preview Mode
  const mergedFirestoreRooms = React.useMemo(() => {
    const map = new Map<string, FirestoreVoiceRoom>();
    for (const r of discoverApiRooms) {
      if (isRoomVisibleInPublicDiscovery(r.id, r, currentUser.uid)) {
        map.set(r.id, r);
      }
    }
    for (const r of activeVoiceRooms) {
      if (isRoomVisibleInPublicDiscovery(r.id, r, currentUser.uid)) {
        map.set(r.id, { ...map.get(r.id), ...r });
      }
    }
    return Array.from(map.values());
  }, [discoverApiRooms, activeVoiceRooms, currentUser.uid]);

  const displayRooms: VoiceRoom[] = isAuthenticatedUser
    ? mergedFirestoreRooms.map(convertFirestoreRoomToUIRoom)
    : mergedFirestoreRooms.length > 0
    ? mergedFirestoreRooms.map(convertFirestoreRoomToUIRoom)
    : fallbackRooms;

  useEffect(() => {
    onActiveRoomsCountChange?.(displayRooms.length);
  }, [displayRooms.length, onActiveRoomsCountChange]);

  const filteredRooms = displayRooms.filter(room => {
    const matchesLang =
      selectedLanguage === 'All' ||
      room.language.toLowerCase().includes(selectedLanguage.toLowerCase());

    const matchesCategory =
      selectedCategoryFilter === 'All' ||
      matchesCategoryFilter(room, selectedCategoryFilter);

    const matchesAvailability =
      availabilityFilter === 'All' ||
      (availabilityFilter === 'Open Seats' && room.participantsCount < room.maxParticipants) ||
      (availabilityFilter === 'Live Speaking' && room.speakersCount > 0);

    const q = searchQuery.toLowerCase().trim();
    const matchesSearch =
      !q ||
      room.title.toLowerCase().includes(q) ||
      room.topic.toLowerCase().includes(q) ||
      room.language.toLowerCase().includes(q) ||
      (room.category && room.category.toLowerCase().includes(q)) ||
      (room.purpose && room.purpose.toLowerCase().includes(q)) ||
      (room.interestTags && room.interestTags.some(t => t.toLowerCase().includes(q))) ||
      (room.tags && room.tags.some(t => t.toLowerCase().includes(q)));

    return matchesLang && matchesCategory && matchesAvailability && matchesSearch;
  });

  // Handle clicking outside the action menu
  useEffect(() => {
    if (!isMenuOpen) return;
    const handleClickOutside = (event: MouseEvent) => {
      if (
        menuRef.current && 
        !menuRef.current.contains(event.target as Node) &&
        menuTriggerRef.current &&
        !menuTriggerRef.current.contains(event.target as Node)
      ) {
        setIsMenuOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsMenuOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isMenuOpen]);

  // Dismiss Voice Room message action menu on outside pointerdown or Escape
  useEffect(() => {
    if (!openRoomMsgMenuId) return;
    const handlePointerDown = (e: PointerEvent) => {
      const target = e.target as Element | null;
      if (!target?.closest?.('[data-room-message-menu-container]')) {
        setOpenRoomMsgMenuId(null);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenRoomMsgMenuId(null);
    };
    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [openRoomMsgMenuId]);

  const globalRoomTranslationTarget = React.useMemo(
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

  const activeRoomTranslationOverride =
    activeRoomId ? roomTranslationOverrideByRoomId[activeRoomId] || '' : '';

  const effectiveRoomTranslationTarget = React.useMemo(() => {
    if (activeRoomTranslationOverride) {
      const resolved = resolveSupportedLanguage(activeRoomTranslationOverride);
      if (resolved) {
        return {
          name: resolved.name,
          code: resolved.code,
          flag: resolved.flag,
          dir: resolved.dir,
        };
      }
    }
    return globalRoomTranslationTarget;
  }, [activeRoomTranslationOverride, globalRoomTranslationTarget]);

  const roomTranslationOptions = React.useMemo(() => getSupportedLanguageOptions(), []);

  // Reset per-user room translation state when switching rooms or accounts
  useEffect(() => {
    setOpenRoomMsgMenuId(null);
    setRoomTranslationsById({});
    autoTranslatedRoomMsgKeysRef.current.clear();
  }, [activeRoomId, currentUser.uid]);

  // Hydrate UID-scoped cached translations for room messages & invalidate stale content
  useEffect(() => {
    if (!currentUser.uid || !activeRoomId) return;
    setRoomTranslationsById(prev => {
      const next: Record<string, MessageTranslationUiEntry> = {};
      let changed = false;

      for (const msg of roomMessages) {
        if (!msg.id || !msg.content?.trim()) {
          if (prev[msg.id]) changed = true;
          continue;
        }
        const currentHash = computeContentHash(msg.content.trim());
        const existing = prev[msg.id];
        if (
          existing &&
          existing.contentHash === currentHash &&
          existing.targetLanguage === effectiveRoomTranslationTarget.name
        ) {
          next[msg.id] = existing;
          continue;
        }
        if (existing) changed = true;

        const cached = getCachedTranslation(currentUser.uid, {
          text: msg.content,
          targetLanguage: effectiveRoomTranslationTarget.name,
          contentType: 'voice_room',
          scopeType: 'voice_room',
          roomId: activeRoomId,
          messageId: msg.id,
        });
        if (cached) {
          next[msg.id] = {
            status: 'success',
            visible: true,
            contentHash: currentHash,
            targetLanguage: effectiveRoomTranslationTarget.name,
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
  }, [roomMessages, activeRoomId, currentUser.uid, effectiveRoomTranslationTarget.name]);

  const handleTranslateRoomMessage = async (msg: RoomMessageItem, force = false) => {
    if (!currentUser.uid || !activeRoomId || !msg.id || !msg.content?.trim()) {
      return;
    }
    const targetLangName = effectiveRoomTranslationTarget.name;
    const contentHash = computeContentHash(msg.content.trim());

    setRoomTranslationsById(prev => ({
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
          contentType: 'voice_room',
          scopeType: 'voice_room',
          roomId: activeRoomId,
          messageId: msg.id,
          forceTranslate: force,
        },
      });

      setRoomTranslationsById(prev => ({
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
      setRoomTranslationsById(prev => ({
        ...prev,
        [msg.id]: {
          status: 'error',
          visible: true,
          contentHash,
          targetLanguage: targetLangName,
          error: err?.message || 'Unable to translate this room message right now. Please try again.',
        },
      }));
    }
  };

  const handleToggleRoomTranslationVisibility = (msgId: string) => {
    setRoomTranslationsById(prev => {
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

  const handleDismissRoomTranslationError = (msgId: string) => {
    setRoomTranslationsById(prev => {
      const next = { ...prev };
      delete next[msgId];
      return next;
    });
  };

  // Optional non-blocking auto-translation for incoming Voice Room chat messages when enabled
  useEffect(() => {
    if (
      currentUser.autoTranslateMessages !== true ||
      !showRoomChat ||
      !currentUser.uid ||
      currentUser.uid === 'user_current' ||
      !activeRoomId ||
      roomMessages.length === 0
    ) {
      return;
    }

    const candidates = roomMessages
      .filter(m => {
        if (!m.id || m.senderId === currentUser.uid || !m.content?.trim()) return false;
        const hash = computeContentHash(m.content.trim());
        const key = `${currentUser.uid}:${activeRoomId}:${m.id}:${hash}:${effectiveRoomTranslationTarget.code}`;
        if (autoTranslatedRoomMsgKeysRef.current.has(key)) return false;
        const existing = roomTranslationsById[m.id];
        if (
          existing &&
          existing.contentHash === hash &&
          existing.targetLanguage === effectiveRoomTranslationTarget.name &&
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
            const key = `${currentUser.uid}:${activeRoomId}:${candidate.id}:${hash}:${effectiveRoomTranslationTarget.code}`;
            autoTranslatedRoomMsgKeysRef.current.add(key);
            return handleTranslateRoomMessage(candidate, false);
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
    showRoomChat,
    activeRoomId,
    roomMessages,
    effectiveRoomTranslationTarget.code,
    effectiveRoomTranslationTarget.name,
  ]);

  // Clear stale authorization-related microphone notices when role changes
  useEffect(() => {
    if ((isHost || isSpeaker) && micNotice?.includes('Host approval')) {
      setMicNotice(null);
    }
  }, [isHost, isSpeaker, micNotice]);

  // Handler: Join Room
  const handleJoinRoom = async (targetRoomId: string, _roomTitle: string) => {
    try {
      setRoomActionNotice(null);
      setMicNotice(null);
      setIsConnectingLiveKit(true);
      
      // Clean up previous connection if it exists to prevent leaks
      if (livekitRef.current) {
        await livekitRef.current.disconnect().catch(() => {});
        livekitRef.current = null;
      }

      // 1. Authoritative Room Lookup: never grant host permissions merely based on room ID prefix
      let isUserHost = false;
      let isExistingSpeaker = false;
      const targetRoom = activeVoiceRooms.find(r => r.id === targetRoomId);
      if (targetRoom) {
        isUserHost =
          targetRoom.hostUserId === currentUser.uid ||
          (!targetRoom.isHostless && targetRoom.currentHostUid === currentUser.uid);
        isExistingSpeaker = (targetRoom.speakerUids || []).includes(currentUser.uid);
      } else {
        const roomSnap = await getDoc(doc(db, 'rooms', targetRoomId));
        if (roomSnap.exists()) {
          const roomData = roomSnap.data();
          if (roomData.status === 'ended' || roomData.status === 'closed' || roomData.status === 'closing') {
            setRoomEndedNotice('This voice room has ended or was closed by the host.');
            setIsConnectingLiveKit(false);
            return;
          }
          isUserHost =
            roomData.hostUserId === currentUser.uid ||
            (!roomData.isHostless && roomData.currentHostUid === currentUser.uid);
          isExistingSpeaker = (roomData.speakerUids || []).includes(currentUser.uid);
        } else if (!targetRoomId.startsWith('call_') && targetRoomId !== 'room_1' && targetRoomId !== 'room_2') {
          setRoomEndedNotice('Voice room not found. The invitation link may be invalid, expired, or closed.');
          setIsConnectingLiveKit(false);
          return;
        }
      }

      isExplicitLeaveRef.current = false;
      activeRoomIdRef.current = targetRoomId;
      setActiveRoomId(targetRoomId);
      auth.currentUser
        ?.getIdToken()
        .then(tok => {
          cachedIdTokenRef.current = tok;
        })
        .catch(() => {});

      // Keep address bar in sync with active room for page refresh resilience
      try {
        if (!window.location.hash.includes(targetRoomId)) {
          window.history.replaceState(null, '', `/#rooms?room=${encodeURIComponent(targetRoomId)}`);
        }
      } catch {}

      // 2. Join in Firestore
      await joinVoiceRoom(targetRoomId, currentUser, isUserHost);

      // 3. Initialize and connect LiveKit / WebRTC Mesh audio client
      const client = new LiveKitAudioClient(status => {
        setLivekitStatus(status);
      });
      livekitRef.current = client;

      const canSpeakImmediately = isUserHost || isExistingSpeaker;
      await client.connectToRoom({
        roomId: targetRoomId,
        userId: currentUser.uid,
        userName: currentUser.displayName || currentUser.name || 'NixTalk Learner',
        role: isUserHost ? 'host' : isExistingSpeaker ? 'speaker' : 'listener',
      });

      // Unlock browser audio output cleanly inside join gesture
      client.unlockAudio().catch(() => {});

      // Automatically activate host / speaker mic on stage entry
      if (canSpeakImmediately && client.getStatus().isConnected) {
        const micStarted = await client.setMicrophoneEnabled(true, currentUser.uid, true).catch(() => false);
        if (micStarted) {
          setUserMicrophoneStatus(targetRoomId, currentUser.uid, false).catch(() => {});
        }
      }
    } catch (err: any) {
      console.error('Failed to join voice room:', err);
      setRoomActionNotice(`Could not join voice room: ${err?.message || 'Network error'}`);
      activeRoomIdRef.current = null;
      setActiveRoomId(null);
      setCurrentRoomState(null);
    } finally {
      setIsConnectingLiveKit(false);
    }
  };

  // Handler: Leave Room
  const handleLeaveRoom = async () => {
    const roomIdToLeave = activeRoomId;
    if (!roomIdToLeave || isLeavingRoom) return;

    setIsLeavingRoom(true);
    setRoomActionNotice(null);
    setShowLeaveRoomConfirm(false);
    isExplicitLeaveRef.current = true;
    activeRoomIdRef.current = null;

    // Clean up address bar room parameter
    try {
      window.history.replaceState(null, '', '#rooms');
    } catch {}

    // 1. Disconnect LiveKit / WebRTC first so local microphone and remote tracks are cleanly stopped immediately
    if (livekitRef.current) {
      try {
        await livekitRef.current.disconnect();
      } catch (lkErr) {
        console.warn('Error disconnecting LiveKit on leave:', lkErr);
      }
      livekitRef.current = null;
    }

    // 2. Clear local UI state so the user returns to Discovery without UI lag
    setActiveRoomId(null);
    setCurrentRoomState(null);
    setShowRoomChat(false);
    setShowGuidance(false);
    setModeratingUserUid(null);
    setMicNotice(null);
    setLivekitStatus({
      isConfigured: false,
      isConnected: false,
      isConnecting: false,
      connectionState: 'disconnected',
      canPublishAudio: false,
      isMicrophoneEnabled: false,
      participantMuteMap: {},
      activeSpeakers: [],
      networkQuality: 'disconnected',
      participantQualityMap: {},
      error: null,
    });
    setIsLeavingRoom(false);

    // 3. Update room membership in Firestore first, then notify server to free peer slot / close if empty
    try {
      await leaveVoiceRoom(roomIdToLeave, currentUser.uid);
    } catch (e) {
      console.warn('Error updating room leave in Firestore:', e);
    }
    sendRoomBeaconLeave(roomIdToLeave, cachedIdTokenRef.current);
  };

  // Handler: Toggle Mic
  const handleToggleMic = async () => {
    if (!activeRoomId) return;
    setMicNotice(null);

    // Authorization logic:
    // 1. If host: always allowed to toggle mic
    // 2. If speaker (explicitly joined stage): allowed to toggle mic
    // 3. Else (listener): restricted to request-to-speak flow
    // In Sandbox Mode (unconfigured), we allow the host/speaker to unmute for local feedback.
    const canSpeak = isHost || isSpeaker;

    if (!canSpeak) {
      setMicNotice('You are currently a listener in the audience. Click "Raise Hand to Speak" to request microphone access from the host.');
      return;
    }
    
    // Host can always unmute themselves even if they were accidentally added to mutedSpeakerUids
    if (isMutedByHost && !isHost) {
      setMicNotice('Your microphone was muted by the room host. Please wait for the host to unmute you.');
      return;
    }

    if (livekitRef.current) {
      setIsEnablingMic(true);
      livekitRef.current.unlockAudio().catch(() => {});
      try {
        const nextState = !livekitStatus.isMicrophoneEnabled;
        const success = await livekitRef.current.setMicrophoneEnabled(nextState, currentUser.uid, isHost || isSpeaker);
        
        if (success) {
          setMicNotice(null);
          // Persist the mute state in Firestore so others (and our own avatar badge) see it
          await setUserMicrophoneStatus(activeRoomId, currentUser.uid, !nextState);
        } else if (nextState) {
          const errMsg = livekitRef.current.getStatus().error;
          setMicNotice(errMsg || 'Failed to enable microphone. Check your browser permissions.');
        }
      } catch (err: any) {
        console.error('[Mic Toggle Error]:', err);
        setMicNotice(err?.message || 'An unexpected error occurred while toggling the microphone.');
      } finally {
        setIsEnablingMic(false);
      }
    } else {
      setMicNotice('Voice system not initialized. Please try re-joining the room.');
    }
  };

  // Handler: Raise/Lower Hand
  const handleToggleHand = async () => {
    if (!activeRoomId) return;
    try {
      if (isHandRaised) {
        await lowerHandInRoom(activeRoomId, currentUser.uid);
      } else {
        await requestToSpeak(activeRoomId, currentUser);
      }
    } catch (err: any) {
      console.error('Error toggling hand:', err);
    }
  };

  const handleAcceptSpeakerReq = async (uid: string) => {
    if (!activeRoomId || !canModerateStage || processingRequestUids.has(uid)) return;
    const currentSpeakersCount = currentRoomState?.speakerUids?.length || 0;
    const maxSeats = currentRoomState?.maxParticipants || 25;
    if (currentSpeakersCount >= maxSeats) {
      setRoomActionNotice(`Stage capacity reached (${currentSpeakersCount}/${maxSeats} max speakers).`);
      return;
    }

    setProcessingRequestUids(prev => new Set(prev).add(uid));
    try {
      await acceptSpeakerRequest(activeRoomId, uid);
    } catch (err: any) {
      setRoomActionNotice(`Failed to accept speaker request: ${err?.message}`);
    } finally {
      setProcessingRequestUids(prev => {
        const next = new Set(prev);
        next.delete(uid);
        return next;
      });
    }
  };

  const handleRejectSpeakerReq = async (uid: string) => {
    if (!activeRoomId || !canModerateStage || processingRequestUids.has(uid)) return;
    setProcessingRequestUids(prev => new Set(prev).add(uid));
    try {
      await rejectSpeakerRequest(activeRoomId, uid);
    } catch (err: any) {
      setRoomActionNotice(`Failed to reject speaker request: ${err?.message}`);
    } finally {
      setProcessingRequestUids(prev => {
        const next = new Set(prev);
        next.delete(uid);
        return next;
      });
    }
  };

  // Phase 3 Speaker Consent Workflow
  const currentUserRequest = currentRoomState?.requestToSpeakMap?.[currentUser.uid];
  const isSpeakerRequestAccepted = currentUserRequest?.status === 'accepted';
  const showSpeakerConsentPrompt =
    Boolean(isSpeakerRequestAccepted) &&
    dismissedPromptRoomId !== activeRoomId &&
    !livekitStatus.isMicrophoneEnabled;

  const handleAllowMicAndSpeak = async () => {
    if (!activeRoomId) return;
    setIsEnablingMic(true);
    setMicNotice(null);
    try {
      if (livekitRef.current) {
        const success = await livekitRef.current.setMicrophoneEnabled(true, currentUser.uid, true);
        if (success) {
          setDismissedPromptRoomId(activeRoomId);
          setMicNotice(null);
        } else {
          const err = livekitRef.current.getStatus().error;
          setMicNotice(err || 'Failed to enable microphone. Click the lock icon in your address bar to check permissions.');
        }
      }
    } catch (err: any) {
      setMicNotice(`Microphone error: ${err?.message || 'Access denied'}`);
    } finally {
      setIsEnablingMic(false);
    }
  };

  const handleDeclineMicPrompt = () => {
    setDismissedPromptRoomId(activeRoomId);
  };

  // Share Room State & Handler
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [shareModalTab, setShareModalTab] = useState<'share' | 'invite'>('share');

  const handleTriggerShareRoom = async () => {
    if (!activeRoom) return;
    const baseUrl = getAppBaseUrl();
    const shareUrl = `${baseUrl}?room=${encodeURIComponent(activeRoom.id)}#rooms`;
    const inviteText = `Join me on NixTalk for a live ${activeRoom.language} conversation in "${activeRoom.title}"!`;

    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: `NixTalk: ${activeRoom.title}`,
          text: inviteText,
          url: shareUrl,
        });
        return;
      } catch (err: any) {
        if (err?.name === 'AbortError') {
          // User cancelled native share sheet naturally
          return;
        }
      }
    }
    // Fallback to share modal dialog
    setIsShareModalOpen(true);
  };

  // Stage Invitation Checks for Listener
  const isInvitedToStage = Boolean(
    activeRoom &&
      currentRoomState &&
      (currentRoomState.invitedListenerUids || []).includes(currentUser.uid) &&
      !isSpeaker &&
      !isHost
  );

  const handleAcceptStageInvitation = async () => {
    if (!activeRoomId) return;
    try {
      await acceptStageInvitation(activeRoomId, currentUser);
      if (livekitRef.current) {
        await livekitRef.current.setMicrophoneEnabled(true, currentUser.uid);
      }
    } catch (err: any) {
      setRoomActionNotice(`Could not join stage: ${err?.message}`);
    }
  };

  const handleDeclineStageInvitation = async () => {
    if (!activeRoomId) return;
    try {
      await declineStageInvitation(activeRoomId, currentUser.uid);
    } catch (err: any) {
      console.error('Error declining stage invitation:', err);
    }
  };

  // Handler: Host & Staff Moderation Actions
  const handlePromoteSpeaker = async (uid: string) => {
    if (!activeRoomId || !canModerateStage) return;
    const currentSpeakersCount = currentRoomState?.speakerUids?.length || 0;
    const maxSeats = currentRoomState?.maxParticipants || 25;

    if (currentSpeakersCount >= maxSeats) {
      setRoomActionNotice(`Stage capacity reached (${currentSpeakersCount}/${maxSeats} max speakers). Demote a speaker to free a seat.`);
      return;
    }

    try {
      await inviteListenerToStage(activeRoomId, uid);
      setModeratingUserUid(null);
    } catch (err: any) {
      setRoomActionNotice(`Failed to send stage invitation: ${err?.message}`);
    }
  };

  const handleDemoteListener = async (uid: string) => {
    if (!activeRoomId || !canModerateStage) return;
    try {
      await demoteToListener(activeRoomId, uid);
      setModeratingUserUid(null);
    } catch (err: any) {
      setRoomActionNotice(`Failed to move to audience: ${err?.message}`);
    }
  };

  const handleMuteSpeaker = async (uid: string, currentlyMuted: boolean) => {
    if (!activeRoomId || !canModerateStage) return;
    try {
      if (currentlyMuted) {
        await unmuteSpeakerByHost(activeRoomId, uid);
      } else {
        await muteSpeakerByHost(activeRoomId, uid);
      }
      setModeratingUserUid(null);
    } catch (err: any) {
      setRoomActionNotice(`Failed to mute/unmute: ${err?.message}`);
    }
  };

  const handleKickParticipant = async (uid: string) => {
    if (!activeRoomId || !canModerateStage) return;
    try {
      await kickParticipantFromRoom(activeRoomId, uid);
      setModeratingUserUid(null);
    } catch (err: any) {
      setRoomActionNotice(`Failed to remove participant: ${err?.message}`);
    }
  };

  const handleToggleCoHost = async (uid: string, isCurrentlyCoHost: boolean) => {
    if (!activeRoomId || !canManageRoles) return;
    try {
      if (isCurrentlyCoHost) {
        await demoteCoHost(activeRoomId, uid);
      } else {
        await promoteToCoHost(activeRoomId, uid);
      }
      setModeratingUserUid(null);
    } catch (err: any) {
      setRoomActionNotice(`Failed to update Co-Host role: ${err?.message}`);
    }
  };

  const handleToggleModerator = async (uid: string, isCurrentlyMod: boolean) => {
    if (!activeRoomId || !canManageRoles) return;
    try {
      if (isCurrentlyMod) {
        await demoteToModerator(activeRoomId, uid);
      } else {
        await promoteToModerator(activeRoomId, uid);
      }
      setModeratingUserUid(null);
    } catch (err: any) {
      setRoomActionNotice(`Failed to update Moderator role: ${err?.message}`);
    }
  };

  const handleTransferHost = async (uid: string) => {
    if (!activeRoomId || !canManageRoles) return;
    try {
      await transferRoomHost(activeRoomId, uid);
      setModeratingUserUid(null);
      setRoomActionNotice('Host controls transferred successfully.');
    } catch (err: any) {
      setRoomActionNotice(`Failed to transfer host controls: ${err?.message}`);
    }
  };

  const handleEndRoomConfirmed = async () => {
    const roomIdToEnd = activeRoomId;
    if (!roomIdToEnd || !canManageRoles || isEndingRoom) return;

    setIsEndingRoom(true);
    setShowEndRoomConfirm(false);
    setRoomActionNotice(null);
    isExplicitLeaveRef.current = true;
    activeRoomIdRef.current = null;

    try {
      window.history.replaceState(null, '', '#rooms');
    } catch {}

    try {
      // 1. Immediately transition room to canonical 'closed' in Firestore and request backend cleanup
      await endVoiceRoom(roomIdToEnd);

      // 2. Disconnect host audio session
      if (livekitRef.current) {
        await livekitRef.current.disconnect();
        livekitRef.current = null;
      }

      // 3. Clear active room UI state and notify user
      setActiveRoomId(null);
      setCurrentRoomState(null);
      setShowRoomChat(false);
      setShowGuidance(false);
      setModeratingUserUid(null);
      setRoomEndedNotice('You have ended and closed the voice room.');
      setLivekitStatus({
        isConfigured: false,
        isConnected: false,
        isConnecting: false,
        connectionState: 'disconnected',
        canPublishAudio: false,
        isMicrophoneEnabled: false,
        participantMuteMap: {},
        activeSpeakers: [],
        networkQuality: 'disconnected',
        participantQualityMap: {},
        error: null,
      });
    } catch (err: any) {
      console.error('Failed to end room:', err);
      setRoomActionNotice(`Failed to end room: ${err?.message || 'Network error'}`);
    } finally {
      setIsEndingRoom(false);
    }
  };

  // Handler: Media File Selected for Chat Attachment (Images & Videos up to 10MB)
  const handleFileSelected = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setChatError(null);

    // Reject SVG and unsupported formats immediately before requesting an upload signature
    const lowerMime = (file.type || '').toLowerCase().trim().split(';')[0];
    const ext = file.name.split('.').pop()?.toLowerCase() || '';
    if (lowerMime === 'image/svg+xml' || ext === 'svg') {
      setChatError('SVG files are not supported for security reasons. Please select a JPG, PNG, WebP, or GIF image instead.');
      if (fileInputRef.current) fileInputRef.current.value = '';
      return;
    }

    const detected = detectAttachmentType(file);
    const isImage = detected.isSupported && detected.type === 'image';
    const isVideo = detected.isSupported && detected.type === 'video';

    if (!isImage && !isVideo) {
      setChatError(detected.rejectionReason || 'Unsupported format. Please select an image (JPG, PNG, WebP, GIF) or video (MP4, WebM).');
      if (fileInputRef.current) fileInputRef.current.value = '';
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      setChatError('Media file size exceeds the 10MB limit.');
      if (fileInputRef.current) fileInputRef.current.value = '';
      return;
    }

    setIsProcessingMedia(true);
    setUploadProgress(0);

    const formattedSize =
      file.size > 1024 * 1024
        ? `${(file.size / (1024 * 1024)).toFixed(1)} MB`
        : `${Math.round(file.size / 1024)} KB`;

    // Show local preview immediately using object URL
    const localUrl = URL.createObjectURL(file);
    setPendingAttachment({
      type: isVideo ? 'video' : 'image',
      url: localUrl,
      name: file.name,
      size: formattedSize,
    });

    try {
      if (!activeRoomId) {
        throw new Error('Join an active voice room before uploading media.');
      }
      const result = await uploadMessageAttachment(file, activeRoomId, (progress) => {
        setUploadProgress(progress);
      });
      
      // Update pending attachment with the uploaded URL and metadata
      setPendingAttachment({
        type: (result.type === 'video' ? 'video' : 'image') as 'image' | 'video',
        url: result.url,
        name: result.name || file.name,
        size: result.size || formattedSize,
        ...(result.publicId ? { publicId: result.publicId } : {}),
        ...(result.resourceType ? { resourceType: result.resourceType } : {}),
      });
      // Clean up the temporary local object URL
      URL.revokeObjectURL(localUrl);
    } catch (err: any) {
      console.error('[Media Upload Error]:', err);
      setChatError(`Failed to upload media: ${err?.message || 'Network error'}`);
      setPendingAttachment(null);
      URL.revokeObjectURL(localUrl);
      if (fileInputRef.current) fileInputRef.current.value = '';
    } finally {
      setIsProcessingMedia(false);
      setUploadProgress(0);
    }
  };

  // Handler: Send In-Room Chat Message
  const handleSendChat = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeRoomId || isProcessingMedia || isSendingMessage || (!roomChatInput.trim() && !pendingAttachment)) return;

    setIsSendingMessage(true);
    setChatError(null);

    try {
      await sendRoomChatMessage(
        activeRoomId,
        currentUser,
        roomChatInput.trim(),
        pendingAttachment || undefined
      );
      setRoomChatInput('');
      setPendingAttachment(null);
      if (fileInputRef.current) fileInputRef.current.value = '';
    } catch (err: any) {
      console.error('[Chat Send Error]:', err);
      setChatError(`Failed to send message: ${err?.message || 'Room is no longer active.'}`);
    } finally {
      setIsSendingMessage(false);
    }
  };

  // Handler: Create Voice Room Form
  const handleCreateSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) {
      setFormError('Please enter a room title.');
      return;
    }
    if (createMode === 'scheduled' && (!scheduledDate || !scheduledTime)) {
      setFormError('Please select both a date and time for the scheduled room.');
      return;
    }

    setCreateSubmitting(true);
    setFormError('');

    try {
      if (createMode === 'scheduled') {
        const hostTimeZone = validateIanaTimeZone(scheduledTimeZone);
        const normalizedStartIso = zonedDateTimeToUtcIso(
          scheduledDate,
          scheduledTime,
          hostTimeZone
        );
        await createScheduledVoiceRoom(
          {
            title: newTitle.trim(),
            topic: newTopic.trim() || `Discussion about ${newCategory}`,
            language: newLang,
            category: newCategory,
            interestTags: selectedInterestTags,
            level: newLevel,
            maxParticipants: newMaxParticipants,
            scheduledStartTime: normalizedStartIso,
            scheduledTimeZone: hostTimeZone,
            visibility: newVisibility,
          },
          currentUser
        );

        setIsCreateModalOpen(false);
        setNewTitle('');
        setNewTopic('');
        setScheduledDate('');
        setScheduledTime('');
        setNewVisibility('public');
        setRoomActionNotice('Scheduled room created! Interested members can see it in upcoming sessions.');
      } else {
        const newRoomId = await createVoiceRoom(
          {
            title: newTitle.trim(),
            topic: newTopic.trim() || `Discussion about ${newCategory}`,
            language: newLang,
            category: newCategory,
            purpose: newCategory,
            interestTags: selectedInterestTags,
            level: newLevel,
            maxParticipants: newMaxParticipants,
            visibility: newVisibility,
          },
          currentUser
        );

        setIsCreateModalOpen(false);
        setNewTitle('');
        setNewTopic('');
        setNewVisibility('public');

        // Auto-join newly created room as host
        await handleJoinRoom(newRoomId, newTitle.trim());
      }
    } catch (err: any) {
      console.error('Failed to create voice room:', err);
      setFormError(err?.message || 'Failed to create room in Firestore.');
    } finally {
      setCreateSubmitting(false);
    }
  };

  return (
    <div
      className={`flex-1 flex flex-col h-full min-h-0 overflow-hidden bg-slate-50 dark:bg-[#100D2B] ${
        activeRoom ? 'p-0 sm:p-4 lg:p-8' : 'p-3 sm:p-4 lg:p-8'
      }`}
    >
      {/* Immersive Active Voice Room View */}
      {activeRoom ? (
        <div className="flex-1 flex flex-col min-h-0 max-w-7xl mx-auto w-full bg-white dark:bg-[#18143F] rounded-none sm:rounded-3xl border-0 sm:border border-slate-200 dark:border-[#2B2363] shadow-xl overflow-hidden animate-in fade-in duration-200">
          {/* Room Top Header */}
          <div className="px-3.5 sm:px-6 py-2.5 sm:py-3.5 pt-safe border-b border-slate-100 dark:border-[#2B2363] flex items-center justify-between gap-2.5 bg-slate-50/90 dark:bg-[#130F35]/90 backdrop-blur-xs shrink-0 relative">
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
                <span className="text-base sm:text-xl shrink-0">{activeRoom.languageFlag}</span>
                <h2 className="text-sm sm:text-lg font-bold text-slate-900 dark:text-white truncate max-w-full">
                  {activeRoom.title}
                </h2>
                <Badge variant="primary" size="xs">
                  {activeRoom.level}
                </Badge>
                {isPrimaryHost ? (
                  <Badge variant="success" size="xs">Host</Badge>
                ) : isActingHost ? (
                  <Badge variant="success" size="xs">Acting Host</Badge>
                ) : isCoHost ? (
                  <Badge variant="primary" size="xs">Co-Host</Badge>
                ) : isModerator ? (
                  <Badge variant="neutral" size="xs">Moderator</Badge>
                ) : null}
                {isHostless && (
                  <Badge variant="warning" size="xs">Hostless</Badge>
                )}
              </div>
              <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
                {activeRoom.topic}
              </p>
            </div>

            <div className="relative shrink-0">
              <Button
                ref={menuTriggerRef}
                variant="outline"
                size="sm"
                className="min-w-[44px] min-h-[44px] sm:min-w-[36px] sm:min-h-[36px] p-2 flex items-center justify-center"
                onClick={() => {
                  const rect = menuTriggerRef.current?.getBoundingClientRect();
                  if (rect) {
                    setMenuPosition({ top: rect.bottom + 8, right: Math.max(8, window.innerWidth - rect.right) });
                  }
                  setIsMenuOpen(!isMenuOpen);
                }}
                aria-label="Room Actions"
              >
                <MoreVertical className="w-4 h-4" />
              </Button>
              {isMenuOpen && menuPosition && (
                <Portal>
                  <div 
                    ref={menuRef}
                    style={{ 
                      top: `${menuPosition.top}px`, 
                      right: `${menuPosition.right}px` 
                    }}
                    className="fixed w-56 bg-white dark:bg-[#130F35] rounded-2xl border border-slate-200 dark:border-[#2B2363] shadow-2xl z-[1000] overflow-hidden py-1 animate-in fade-in zoom-in-95 origin-top-right"
                  >
                    <div className="px-4 py-2 border-b border-slate-100 dark:border-[#2B2363] mb-1">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Room Actions</p>
                    </div>
                    <button
                      className="w-full text-left px-4 py-2.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-[#2B2363] flex items-center gap-2 cursor-pointer"
                      onClick={() => {
                        setIsMenuOpen(false);
                        setIsShareModalOpen(true);
                        setShareModalTab('share');
                      }}
                    >
                      <Share2 className="w-3.5 h-3.5 text-[#7958F5]" />
                      Share Room
                    </button>
                    <button
                      className="w-full text-left px-4 py-2.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-[#2B2363] flex items-center gap-2 cursor-pointer"
                      onClick={() => {
                        setIsMenuOpen(false);
                        setIsShareModalOpen(true);
                        setShareModalTab('invite');
                      }}
                    >
                      <Users className="w-3.5 h-3.5 text-[#7958F5]" />
                      Invite Friends
                    </button>
                    <div className="h-px bg-slate-100 dark:bg-[#2B2363] my-1" />
                    <button
                      className="w-full text-left px-4 py-2.5 text-xs font-medium text-rose-500 hover:bg-slate-50 dark:hover:bg-[#2B2363] flex items-center gap-2 cursor-pointer"
                      onClick={() => {
                        setIsMenuOpen(false);
                        setShowLeaveRoomConfirm(true);
                      }}
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      Leave Room
                    </button>
                    {canManageRoles && (
                      <button
                        className="w-full text-left px-4 py-2.5 text-xs font-medium text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-900/20 flex items-center gap-2 cursor-pointer"
                        onClick={() => {
                          setIsMenuOpen(false);
                          setShowEndRoomConfirm(true);
                        }}
                      >
                        <X className="w-3.5 h-3.5" />
                        End Room for Everyone
                      </button>
                    )}
                  </div>
                </Portal>
              )}
            </div>
          </div>

          {/* Hostless Mode / Host Disconnect Notice */}
          {(isHostless || currentRoomState?.hostDisconnectedAt) && (
            <div className="bg-amber-500/10 border-b border-amber-500/20 px-4 sm:px-6 py-2 flex items-center gap-2 text-[11px] font-medium text-amber-700 dark:text-amber-300 animate-in fade-in slide-in-from-top-1">
              <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
              <p>
                {isHostless ? (
                  <>
                    <strong>Hostless Mode — Waiting for Host:</strong> The host left without reassigning host controls. Stage conversation continues safely while waiting for the host to return.
                  </>
                ) : (
                  <>
                    <strong>Host disconnected unexpectedly.</strong> The room will remain active while they attempt to rejoin.
                  </>
                )}
              </p>
            </div>
          )}

          {/* WebRTC Audio Status Banner */}
          <div
            className={`border-b px-3.5 sm:px-6 py-2 flex items-center justify-between gap-2 text-[11px] sm:text-xs transition-colors shrink-0 ${
              livekitStatus.isConnected
                ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-600 dark:text-emerald-400'
                : !livekitStatus.isConfigured
                ? 'bg-amber-500/10 border-amber-500/20 text-amber-700 dark:text-amber-300'
                : 'bg-rose-500/10 border-rose-500/20 text-rose-700 dark:text-rose-300'
            }`}
          >
            <div className="flex items-center gap-2 min-w-0">
              {livekitStatus.isConnected ? (
                <>
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping shrink-0" />
                  <span className="truncate">
                    <strong>Audio Live:</strong> Mic &amp; room audio synced.
                  </span>
                </>
              ) : !livekitStatus.isConfigured ? (
                <>
                  <WifiOff className="w-4 h-4 shrink-0 text-amber-500" />
                  <span className="truncate">
                    <strong>Initializing:</strong> Setting up audio gateway...
                  </span>
                </>
              ) : (
                <>
                  <AlertTriangle className="w-4 h-4 shrink-0 text-rose-500" />
                  <span className="truncate">
                    <strong>Audio Offline:</strong> {livekitStatus.serverMessage || 'Unable to reach WebRTC gateway.'}
                  </span>
                </>
              )}
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {livekitStatus.isAudioPlaybackBlocked && livekitStatus.isConnected && (
                <button
                  type="button"
                  onClick={() => livekitRef.current?.unlockAudio()}
                  className="px-2.5 py-1 rounded-full bg-amber-500 text-slate-950 font-bold text-[11px] shadow-md flex items-center gap-1 cursor-pointer animate-pulse"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>Tap to Enable Audio</span>
                </button>
              )}
              {livekitStatus.isConfigured && !livekitStatus.isConnected && (
                <Button
                  variant="outline"
                  size="sm"
                  isLoading={isConnectingLiveKit}
                  onClick={() => handleJoinRoom(activeRoomId || '', '')}
                  leftIcon={<RotateCcw className="w-3.5 h-3.5" />}
                  className="min-h-[36px] text-xs"
                >
                  Reconnect
                </Button>
              )}
              <button
                onClick={() => setShowGuidance(!showGuidance)}
                className="flex items-center gap-1 font-semibold hover:underline cursor-pointer shrink-0 min-h-[44px] sm:min-h-[36px] px-2"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Language Guide</span>
                <span className="sm:hidden">Guide</span>
              </button>
            </div>
          </div>

          <div className="flex-1 flex flex-col lg:flex-row overflow-hidden relative min-h-0">
            {/* Main Stage Area (Left/Middle) */}
            <div className="flex-1 flex flex-col overflow-y-auto scroll-touch scrollbar-thin scrollbar-thumb-slate-200 dark:scrollbar-thumb-[#2B2363]">
              {/* Main Stage & Audience */}
              <div className="flex-1 p-3.5 sm:p-6 flex flex-col justify-between space-y-5">
            <div className="space-y-5">
              {/* Room Action Notice Banner */}
              {roomActionNotice && (
                <div className="p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-between gap-3 animate-in fade-in">
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0" />
                    <span className="text-xs font-semibold text-amber-800 dark:text-amber-200">
                      {roomActionNotice}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setRoomActionNotice(null)}
                    className="p-1 text-amber-600 dark:text-amber-400 hover:opacity-75 cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}

              {/* Microphone Error / Permission Notice Banner with Safe Retry */}
              {micNotice && (
                <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/30 flex flex-col gap-4 animate-in fade-in shadow-sm">
                  <div className="flex items-start gap-3 min-w-0">
                    <div className="p-2 rounded-xl bg-rose-500/20 text-rose-600 shrink-0 mt-0.5">
                      <AlertTriangle className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-bold text-rose-900 dark:text-rose-200 mb-1">
                        Microphone Access Required
                      </h4>
                      <div className="text-xs text-rose-800/80 dark:text-rose-300/80 leading-relaxed">
                        {typeof micNotice === 'string' && (micNotice.includes('embedded preview') || micNotice.includes('AI Studio') || micNotice.includes('permission')) ? (
                          <>
                            <p>Hardware access is restricted by your browser's security settings for embedded previews. To use your microphone for real-time voice practice, please open NixTalk in a dedicated browser tab.</p>
                            <div className="mt-3 flex items-center gap-2">
                              <a 
                                href={`${getAppBaseUrl()}?room=${encodeURIComponent(activeRoomId || '')}#rooms`} 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-rose-600 text-white text-xs font-bold hover:bg-rose-700 transition-colors shadow-sm"
                              >
                                <Maximize2 className="w-3.5 h-3.5" />
                                Open in New Tab to Enable Mic
                              </a>
                            </div>
                          </>
                        ) : (
                          micNotice
                        )}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex flex-wrap items-center justify-end gap-2 pt-1 border-t border-rose-500/10">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-rose-700 dark:text-rose-300 hover:bg-rose-500/10"
                      onClick={() => {
                        setMicNotice(null);
                        // If they were a speaker, they can still stay on stage as a silent participant
                        // or we could demote them, but letting them stay is less disruptive.
                      }}
                    >
                      Continue as Listener
                    </Button>

                    {(isSpeaker || isHost) && (
                      <div className="flex flex-wrap items-center gap-2">
                        <Button
                          variant="danger"
                          size="sm"
                          disabled={isEnablingMic}
                          leftIcon={<RotateCcw className="w-3.5 h-3.5" />}
                          onClick={async () => {
                            setMicNotice(null);
                            if (livekitRef.current) {
                              setIsEnablingMic(true);
                              const success = await livekitRef.current.setMicrophoneEnabled(true, currentUser.uid, isHost || isSpeaker);
                              setIsEnablingMic(false);
                              if (success) {
                                setMicNotice(null);
                              } else {
                                const err = livekitRef.current.getStatus().error;
                                setMicNotice(err || 'Microphone activation failed. Please check browser site permissions and retry.');
                              }
                            }
                          }}
                        >
                          {isEnablingMic ? 'Retrying...' : 'Retry Microphone'}
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          leftIcon={<Mic className="w-3.5 h-3.5 text-[#7958F5]" />}
                          onClick={() => setShowMicTestModal(true)}
                          className="border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200"
                        >
                          Test Microphone
                        </Button>
                      </div>
                    )}
                    
                    <button
                      type="button"
                      onClick={() => setMicNotice(null)}
                      className="p-1.5 rounded-lg text-rose-400 hover:text-rose-600 dark:hover:text-rose-200 hover:bg-rose-500/10 transition-colors cursor-pointer"
                      title="Dismiss Notice"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* Speaker Request Approved - In-App Consent Prompt Banner */}
              {showSpeakerConsentPrompt && (
                <div className="p-4 rounded-2xl bg-gradient-to-r from-[#24C58A]/20 via-[#7958F5]/20 to-purple-500/20 border border-[#24C58A]/50 flex flex-col sm:flex-row items-center justify-between gap-3 animate-in fade-in slide-in-from-top-2 shadow-md">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-2xl bg-[#24C58A] text-slate-950 shrink-0">
                      <Mic className="w-5 h-5 animate-pulse" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-slate-900 dark:text-white">
                        Your request to speak has been accepted!
                      </h4>
                      <p className="text-[11px] text-slate-600 dark:text-slate-300 mt-0.5">
                        The host approved your microphone request. Would you like to enable your microphone and start speaking?
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0 w-full sm:w-auto justify-end">
                    <Button variant="ghost" size="sm" onClick={handleDeclineMicPrompt}>
                      Not Now
                    </Button>
                    <Button
                      variant="primary"
                      size="sm"
                      disabled={isEnablingMic}
                      leftIcon={<Mic className="w-3.5 h-3.5" />}
                      onClick={handleAllowMicAndSpeak}
                    >
                      {isEnablingMic ? 'Enabling...' : 'Allow Microphone & Speak'}
                    </Button>
                  </div>
                </div>
              )}

              {/* Listener Stage Invitation Alert Banner */}
              {isInvitedToStage && (
                <div className="p-4 rounded-2xl bg-[#7958F5]/15 border border-[#7958F5]/40 flex flex-col sm:flex-row items-center justify-between gap-3 animate-in fade-in slide-in-from-top-2">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-2xl bg-[#7958F5] text-white shrink-0">
                      <Mic className="w-5 h-5 animate-pulse" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-slate-900 dark:text-white">
                        You are invited to join the stage!
                      </h4>
                      <p className="text-[11px] text-slate-600 dark:text-slate-300 mt-0.5">
                        The host has invited you to speak. Accept to enable your microphone and join the conversation.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0 w-full sm:w-auto justify-end">
                    <Button variant="ghost" size="sm" onClick={handleDeclineStageInvitation}>
                      Decline
                    </Button>
                    <Button
                      variant="primary"
                      size="sm"
                      leftIcon={<Mic className="w-3.5 h-3.5" />}
                      onClick={handleAcceptStageInvitation}
                    >
                      Accept & Speak
                    </Button>
                  </div>
                </div>
              )}

              {/* Actionable Pending Speaker Requests Queue — Top of Stage Above Speakers */}
              {canModerateStage && pendingSpeakerRequests.length > 0 && (
                <div
                  data-testid="host-speaker-requests-queue"
                  className="p-3.5 sm:p-4 rounded-2xl bg-amber-500/12 border-2 border-amber-500/40 space-y-3 shadow-sm animate-in fade-in slide-in-from-top-2"
                >
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="w-7 h-7 rounded-xl bg-amber-500/20 text-amber-600 dark:text-amber-300 flex items-center justify-center shrink-0">
                        <Hand className="w-4 h-4 animate-bounce" />
                      </span>
                      <div className="min-w-0">
                        <h4 className="text-xs sm:text-sm font-bold text-amber-950 dark:text-amber-100 leading-tight">
                          Requests to Speak
                        </h4>
                        <p className="text-[11px] text-amber-800/80 dark:text-amber-300/80">
                          Approve or decline microphone access for listeners
                        </p>
                      </div>
                    </div>
                    <Badge variant="warning" size="xs">
                      {pendingSpeakerRequests.length} Pending
                    </Badge>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                    {pendingSpeakerRequests.map((req, idx) => {
                      const isProcessing = processingRequestUids.has(req.uid);
                      const reqName = resolveLiveDisplayName(liveUsersMap, req.uid, req.displayName);
                      const reqAvatar = resolveLiveAvatarUrl(liveUsersMap, req.uid, req.avatar);
                      return (
                        <div
                          key={req.uid}
                          className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 p-3 rounded-xl bg-white dark:bg-[#18143F] border border-amber-300/60 dark:border-[#2B2363] shadow-xs"
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <span className="text-[10px] font-extrabold px-1.5 py-0.5 rounded-md bg-amber-500/15 text-amber-700 dark:text-amber-300 tabular-nums shrink-0">
                              #{idx + 1}
                            </span>
                            <Avatar
                              src={reqAvatar}
                              name={reqName}
                              size="sm"
                              flag={req.countryFlag}
                              isOnline={Boolean(liveUsersMap[req.uid]?.isOnline)}
                            />
                            <div className="min-w-0">
                              <div className="text-xs font-bold text-slate-900 dark:text-white truncate flex items-center gap-1" title={reqName}>
                                <span className="truncate">{reqName}</span>
                                {req.countryFlag && <span className="shrink-0">{req.countryFlag}</span>}
                              </div>
                              <div className="text-[10px] text-amber-600 dark:text-amber-400 font-medium">
                                Requesting microphone
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center gap-2 shrink-0 w-full sm:w-auto">
                            <Button
                              variant="primary"
                              size="sm"
                              onClick={() => handleAcceptSpeakerReq(req.uid)}
                              disabled={isProcessing}
                              isLoading={isProcessing}
                              leftIcon={!isProcessing ? <Check className="w-3.5 h-3.5" /> : undefined}
                              className="flex-1 sm:flex-none min-h-[44px] sm:min-h-[36px] text-xs font-bold"
                            >
                              Accept
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleRejectSpeakerReq(req.uid)}
                              disabled={isProcessing}
                              leftIcon={<X className="w-3.5 h-3.5 text-rose-500" />}
                              className="flex-1 sm:flex-none min-h-[44px] sm:min-h-[36px] text-xs"
                            >
                              Decline
                            </Button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Speakers Section (Stage) */}
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                      Speakers on Stage
                    </span>
                    <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-[#7958F5]/10 text-[#7958F5] dark:text-[#a58dff]">
                      {activeRoom.speakers.length} / {currentRoomState?.maxParticipants || 25}
                    </span>
                  </div>
                  <span className="text-xs text-slate-400 truncate max-w-[180px]">
                    Host: {resolveLiveDisplayName(liveUsersMap, activeRoom.host.id, activeRoom.host.name)}
                  </span>
                </div>

                {/* Speaker Stage Grid - Balanced 2-col mobile / 3-4 col desktop */}
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-5">
                  {activeRoom.speakers.map(speaker => {
                    const isCurrentUser = speaker.id === currentUser.uid;
                    const speakerName = resolveLiveDisplayName(liveUsersMap, speaker.id, speaker.name);
                    const speakerAvatar = resolveLiveAvatarUrl(liveUsersMap, speaker.id, speaker.avatar);
                    const isSpeakerActingHost = speaker.id === effectiveHostUid;
                    const isSpeakerPrimaryHost = speaker.id === currentRoomState?.hostUserId;
                    const isSpeakerCoHost = (currentRoomState?.coHostUids || []).includes(speaker.id);
                    const isSpeakerMod = (currentRoomState?.moderatorUids || []).includes(speaker.id);
                    const canModerateThisSpeaker =
                      canModerateStage &&
                      !isCurrentUser &&
                      !isSpeakerPrimaryHost &&
                      !isSpeakerActingHost;
                    const isSpeakingNow =
                      livekitStatus.activeSpeakers.includes(speaker.id) ||
                      (isCurrentUser && livekitStatus.isMicrophoneEnabled);
                    const isMuted =
                      speaker.isMuted ||
                      (isCurrentUser && !livekitStatus.isMicrophoneEnabled) ||
                      (livekitStatus.participantMuteMap[speaker.id] ?? false);

                    const netQuality =
                      livekitStatus.participantQualityMap[speaker.id] ||
                      (isCurrentUser ? livekitStatus.networkQuality : 'good');

                    return (
                      <div
                        key={speaker.id}
                        className={`flex flex-col items-center p-3 pt-9 sm:p-4 sm:pt-9 rounded-2xl border relative transition-all duration-200 ${
                          isSpeakingNow
                            ? 'bg-[#24C58A]/10 border-[#24C58A]/50 ring-2 ring-[#24C58A]/30'
                            : 'bg-slate-50 dark:bg-[#130F35] border-slate-200/80 dark:border-[#2B2363]/80'
                        }`}
                      >
                        {/* Host / Co-Host / Moderator Badge */}
                        {isSpeakerActingHost ? (
                          <div
                            className="absolute top-2.5 left-2.5 px-1.5 py-0.5 rounded-md bg-amber-500/15 text-amber-500 flex items-center gap-1 text-[10px] font-bold"
                            title={isSpeakerPrimaryHost ? 'Room Host' : 'Acting Host'}
                          >
                            <Crown className="w-3 h-3" />
                            <span>{isSpeakerPrimaryHost ? 'Host' : 'Acting'}</span>
                          </div>
                        ) : isSpeakerCoHost ? (
                          <div
                            className="absolute top-2.5 left-2.5 px-1.5 py-0.5 rounded-md bg-[#7958F5]/15 text-[#7958F5] dark:text-[#a085ff] text-[10px] font-bold"
                            title="Co-Host"
                          >
                            Co-Host
                          </div>
                        ) : isSpeakerMod ? (
                          <div
                            className="absolute top-2.5 left-2.5 px-1.5 py-0.5 rounded-md bg-sky-500/15 text-sky-600 dark:text-sky-400 text-[10px] font-bold"
                            title="Moderator"
                          >
                            Mod
                          </div>
                        ) : null}

                        {/* Network & Mute Indicators grouped cleanly top-right */}
                        <div className="absolute top-2 right-2 flex items-center gap-1">
                          <div
                            className="p-1 rounded-md text-[10px] text-slate-400"
                            title={`Connection Quality: ${netQuality}`}
                          >
                            {netQuality === 'reconnecting' ? (
                              <WifiOff className="w-3 h-3 text-amber-500 animate-pulse" />
                            ) : netQuality === 'poor' ? (
                              <Wifi className="w-3 h-3 text-amber-500" />
                            ) : (
                              <Wifi className="w-3 h-3 text-emerald-500" />
                            )}
                          </div>
                          <div
                            className={`p-1 rounded-md ${
                              isMuted
                                ? 'bg-rose-500/10 text-rose-500'
                                : 'bg-emerald-500/10 text-emerald-500'
                            }`}
                            title={isMuted ? 'Muted' : 'Mic Live'}
                          >
                            {isMuted ? <MicOff className="w-3.5 h-3.5" /> : <Mic className="w-3.5 h-3.5" />}
                          </div>
                        </div>

                        <div
                          className="cursor-pointer hover:opacity-85 transition-all flex flex-col items-center w-full"
                          onClick={() => {
                            setSelectedParticipantUid(speaker.id);
                            setSelectedParticipantRole(
                              isSpeakerActingHost
                                ? 'Host'
                                : isSpeakerCoHost
                                ? 'Co-Host'
                                : isSpeakerMod
                                ? 'Moderator'
                                : 'Speaker'
                            );
                          }}
                          title={`View ${speakerName}'s Profile`}
                        >
                          <Avatar
                            src={speakerAvatar}
                            name={speakerName}
                            size="lg"
                            flag={speaker.countryFlag || (speaker.countryCode ? getCountryFlag(speaker.countryCode) || undefined : undefined)}
                            isSpeaking={isSpeakingNow}
                          />

                          <div className="mt-2.5 text-center w-full">
                            <div className="text-xs font-bold text-slate-900 dark:text-white truncate">
                              {speakerName} {isCurrentUser && '(You)'}
                            </div>
                            <div
                              className={`text-[11px] font-medium flex items-center justify-center gap-1 mt-0.5 ${
                                isSpeakingNow
                                  ? 'text-[#24C58A]'
                                  : isMuted
                                  ? 'text-slate-400'
                                  : 'text-[#7958F5] dark:text-[#a085ff]'
                              }`}
                            >
                              {isSpeakingNow ? (
                                <>
                                  <Volume2 className="w-3 h-3 animate-pulse" />
                                  <span>Speaking</span>
                                </>
                              ) : isMuted ? (
                                <span>Muted</span>
                              ) : (
                                <span>Stage Ready</span>
                              )}
                            </div>
                          </div>
                        </div>

                        {/* Moderation Dropdown Trigger */}
                        <div className="mt-1.5 flex items-center gap-1">
                          {canModerateThisSpeaker && (
                            <button
                              type="button"
                              onClick={() =>
                                setModeratingUserUid(
                                  moderatingUserUid === speaker.id ? null : speaker.id
                                )
                              }
                              className="min-w-[44px] min-h-[44px] sm:min-w-[36px] sm:min-h-[36px] flex items-center justify-center rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-200 dark:hover:bg-[#2B2363] cursor-pointer"
                              title="Moderation Actions"
                              aria-label={`Moderate ${speakerName}`}
                            >
                              <MoreVertical className="w-4 h-4" />
                            </button>
                          )}
                          {!isCurrentUser && (
                            <button
                              type="button"
                              onClick={() =>
                                setReportingUser({ uid: speaker.id, displayName: speakerName })
                              }
                              className="min-w-[44px] min-h-[44px] sm:min-w-[36px] sm:min-h-[36px] flex items-center justify-center rounded-lg text-slate-400 hover:text-rose-500 cursor-pointer"
                              title="Report User"
                              aria-label={`Report ${speakerName}`}
                            >
                              <ShieldAlert className="w-4 h-4" />
                            </button>
                          )}
                        </div>

                        {/* Host / Staff Moderation Menu for Speaker */}
                        {canModerateThisSpeaker && moderatingUserUid === speaker.id && (
                          <div className="absolute top-12 right-2 left-2 z-20 p-1.5 rounded-xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] shadow-xl text-xs space-y-1 animate-in fade-in zoom-in-95">
                            <button
                              type="button"
                              onClick={() => handleMuteSpeaker(speaker.id, speaker.isMuted)}
                              className="w-full text-left px-2.5 py-2 min-h-[36px] rounded-lg hover:bg-slate-100 dark:hover:bg-[#2B2363] text-slate-700 dark:text-slate-300 cursor-pointer"
                            >
                              {speaker.isMuted ? 'Unmute Mic' : 'Mute Mic'}
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDemoteListener(speaker.id)}
                              className="w-full text-left px-2.5 py-2 min-h-[36px] rounded-lg hover:bg-slate-100 dark:hover:bg-[#2B2363] text-slate-700 dark:text-slate-300 flex items-center gap-1.5 cursor-pointer"
                            >
                              <UserMinus className="w-3.5 h-3.5 shrink-0" />
                              Move to Audience
                            </button>
                            {canManageRoles && (
                              <>
                                <button
                                  type="button"
                                  onClick={() => handleToggleCoHost(speaker.id, isSpeakerCoHost)}
                                  className="w-full text-left px-2.5 py-2 min-h-[36px] rounded-lg hover:bg-slate-100 dark:hover:bg-[#2B2363] text-[#7958F5] dark:text-[#a085ff] cursor-pointer"
                                >
                                  {isSpeakerCoHost ? 'Remove Co-Host' : 'Promote to Co-Host'}
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleToggleModerator(speaker.id, isSpeakerMod)}
                                  className="w-full text-left px-2.5 py-2 min-h-[36px] rounded-lg hover:bg-slate-100 dark:hover:bg-[#2B2363] text-sky-600 dark:text-sky-400 cursor-pointer"
                                >
                                  {isSpeakerMod ? 'Remove Moderator' : 'Make Moderator'}
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleTransferHost(speaker.id)}
                                  className="w-full text-left px-2.5 py-2 min-h-[36px] rounded-lg hover:bg-amber-500/10 text-amber-600 dark:text-amber-400 font-semibold cursor-pointer"
                                >
                                  Make Host
                                </button>
                              </>
                            )}
                            <button
                              type="button"
                              onClick={() => handleKickParticipant(speaker.id)}
                              className="w-full text-left px-2.5 py-2 min-h-[36px] rounded-lg hover:bg-rose-500/10 text-rose-600 dark:text-rose-400 cursor-pointer"
                            >
                              Remove from Room
                            </button>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Audience Section (Listeners) */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                    Listeners & Audience
                  </span>
                  <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                    {activeRoom.listeners.length}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {activeRoom.listeners.length === 0 ? (
                    <p className="text-xs text-slate-400 italic">No other listeners yet.</p>
                  ) : (
                    activeRoom.listeners.map(listener => {
                      const isCurrentUser = listener.id === currentUser.uid;
                      const listenerName = resolveLiveDisplayName(liveUsersMap, listener.id, listener.name);
                      const listenerAvatar = resolveLiveAvatarUrl(liveUsersMap, listener.id, listener.avatar);

                      return (
                        <div
                          key={listener.id}
                          className={`flex items-center gap-2 px-3 py-1.5 min-h-[44px] rounded-2xl border text-xs font-medium transition-colors ${
                            listener.handRaised
                              ? 'bg-amber-500/10 border-amber-500/30 text-amber-700 dark:text-amber-300'
                              : 'bg-slate-100 dark:bg-[#130F35] border-slate-200/60 dark:border-[#2B2363]/60 text-slate-700 dark:text-slate-300'
                          }`}
                        >
                          <div
                            className="flex items-center gap-2 cursor-pointer hover:opacity-85 transition-opacity min-w-0"
                            onClick={() => {
                              setSelectedParticipantUid(listener.id);
                              setSelectedParticipantRole('Listener');
                            }}
                            title={`View ${listenerName}'s Profile`}
                          >
                            <Avatar
                              src={listenerAvatar}
                              name={listenerName}
                              size="xs"
                              flag={listener.countryFlag || (listener.countryCode ? getCountryFlag(listener.countryCode) || undefined : undefined)}
                              isOnline={Boolean(liveUsersMap[listener.id]?.isOnline)}
                            />
                            <span className="truncate max-w-[140px]">
                              {listenerName} {isCurrentUser && '(You)'}
                            </span>
                          </div>

                          {listener.handRaised && (
                            <span className="flex items-center gap-1 text-[11px] text-amber-500 font-bold shrink-0">
                              <Hand className="w-3 h-3" />
                              <span>Raised</span>
                            </span>
                          )}

                          {/* Host or Stage Staff can invite listener to stage */}
                          {canModerateStage && (
                            <button
                              type="button"
                              onClick={() => handlePromoteSpeaker(listener.id)}
                              className="min-w-[44px] min-h-[44px] sm:min-w-[36px] sm:min-h-[36px] flex items-center justify-center rounded-lg hover:bg-slate-200 dark:hover:bg-[#2B2363] text-[#7958F5] dark:text-[#a085ff] cursor-pointer"
                              title="Invite to stage as speaker"
                              aria-label={`Invite ${listenerName} to stage`}
                            >
                              <UserCheck className="w-4 h-4" />
                            </button>
                          )}

                          {!isCurrentUser && (
                            <button
                              type="button"
                              onClick={() =>
                                setReportingUser({
                                  uid: listener.id,
                                  displayName: listenerName,
                                })
                              }
                              className="min-w-[44px] min-h-[44px] sm:min-w-[36px] sm:min-h-[36px] flex items-center justify-center rounded-lg text-slate-400 hover:text-rose-500 cursor-pointer"
                              title="Report User"
                              aria-label={`Report ${listenerName}`}
                            >
                              <ShieldAlert className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            </div>

            {/* In-Room Language Guidance Drawer */}
            <LanguageGuidanceDrawer
              language={activeRoom.language}
              isOpen={showGuidance}
              onClose={() => setShowGuidance(false)}
              onInsertChatPhrase={phrase => {
                setRoomChatInput(phrase);
                setShowRoomChat(true);
              }}
            />

            {/* Room Bottom Control Bar */}
            <div className="mt-4 pt-3.5 pb-safe border-t border-slate-100 dark:border-[#2B2363] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5 sm:gap-4">
              <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                {/* Microphone Toggle (Enabled for Host or Speakers) */}
                <Button
                  variant={livekitStatus.isMicrophoneEnabled ? 'accent' : 'outline'}
                  size="md"
                  leftIcon={
                    livekitStatus.isMicrophoneEnabled ? (
                      <Mic className="w-4 h-4" />
                    ) : (
                      <MicOff className="w-4 h-4" />
                    )
                  }
                  onClick={handleToggleMic}
                  disabled={!isSpeaker && !isHost}
                  className="flex-1 sm:flex-none min-h-[44px]"
                >
                  {isSpeaker || isHost
                    ? livekitStatus.isMicrophoneEnabled
                      ? 'Mic Live'
                      : 'Unmute Mic'
                    : 'Listener (Mic Off)'}
                </Button>

                {/* Hand-Raise Toggle for Listeners */}
                {!isSpeaker && !isHost && (
                  <Button
                    variant={isHandRaised ? 'primary' : 'outline'}
                    size="md"
                    leftIcon={<Hand className="w-4 h-4" />}
                    onClick={handleToggleHand}
                    className="flex-1 sm:flex-none min-h-[44px]"
                  >
                    {isHandRaised ? 'Hand Raised' : 'Raise Hand'}
                  </Button>
                )}
              </div>

              <div className="flex items-center gap-2 sm:gap-3">
                <Button
                  variant="outline"
                  size="md"
                  leftIcon={<Gift className="w-4 h-4 text-amber-500" />}
                  onClick={() => setIsRoomGiftModalOpen(true)}
                  className="flex-1 sm:flex-none min-h-[44px]"
                  title="Send Gift in Voice Room"
                >
                  Gift
                </Button>

                <Button
                  variant="outline"
                  size="md"
                  leftIcon={<Sparkles className="w-4 h-4 text-[#7958F5]" />}
                  onClick={() => setShowGuidance(!showGuidance)}
                  className="flex-1 sm:flex-none min-h-[44px]"
                >
                  Tips
                </Button>

                <Button
                  variant={showRoomChat ? 'primary' : 'outline'}
                  size="md"
                  leftIcon={<MessageSquare className="w-4 h-4" />}
                  onClick={() => setShowRoomChat(!showRoomChat)}
                  className="flex-1 sm:flex-none min-h-[44px]"
                >
                  {showRoomChat ? 'Close Chat' : `Chat${roomMessages.length > 0 ? ` (${roomMessages.length})` : ''}`}
                </Button>
              </div>
            </div>
          </div>
        </div> {/* End Stage Area */}

        {/* Desktop Room Chat Sidebar (Visible on lg+ screens) */}
        {showRoomChat && (
          <aside className="hidden lg:flex w-80 xl:w-96 border-l border-slate-200 dark:border-[#2B2363] bg-slate-50/70 dark:bg-[#130F35]/70 flex-col overflow-hidden shrink-0 animate-in slide-in-from-right duration-200">
            {/* Sidebar Header */}
            <div className="px-4 py-3 border-b border-slate-200 dark:border-[#2B2363] flex items-center justify-between gap-2 shrink-0 bg-white/60 dark:bg-[#18143F]/60 backdrop-blur-xs">
              <div className="flex items-center gap-2 min-w-0">
                <MessageSquare className="w-4 h-4 text-[#7958F5] shrink-0" />
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200 truncate">
                  Room Chat
                </h4>
                {roomMessages.length > 0 && (
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#7958F5]/10 text-[#7958F5] dark:text-[#a085ff] shrink-0">
                    {roomMessages.length}
                  </span>
                )}
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                {activeRoomId && (
                  <select
                    aria-label="Room translation language override"
                    title="Translate messages in this room only (does not change global preference)"
                    value={activeRoomTranslationOverride}
                    onChange={e => {
                      const next = e.target.value;
                      setRoomTranslationOverrideByRoomId(prev => {
                        const updated = { ...prev };
                        if (!next) {
                          delete updated[activeRoomId];
                        } else {
                          updated[activeRoomId] = next;
                        }
                        return updated;
                      });
                    }}
                    className="h-7 max-w-[116px] px-1.5 rounded-md text-[11px] font-medium bg-slate-100 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] text-slate-700 dark:text-slate-200 focus:outline-none focus:border-[#7958F5] cursor-pointer"
                  >
                    <option value="">Default ({globalRoomTranslationTarget.name})</option>
                    {roomTranslationOptions.map(lang => (
                      <option key={lang.id} value={lang.name}>
                        {lang.flag} {lang.name}
                      </option>
                    ))}
                  </select>
                )}
                <button
                  type="button"
                  onClick={() => setShowRoomChat(false)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-200/50 dark:hover:bg-[#2B2363]/50 transition-colors cursor-pointer"
                  title="Close Chat"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Independent Scrollable Message List */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 scrollbar-thin scrollbar-thumb-slate-300 dark:scrollbar-thumb-[#2B2363]">
              {hasMoreOlderRoomMessages && roomMessages.length > 0 && (
                <div className="flex justify-center pb-1">
                  <button
                    type="button"
                    onClick={handleLoadOlderRoomMessages}
                    disabled={loadingOlderRoomMessages}
                    className="px-3 py-1.5 rounded-full text-[11px] font-medium text-[#7958F5] dark:text-[#A58DFB] bg-[#7958F5]/10 hover:bg-[#7958F5]/20 disabled:opacity-50 transition-colors cursor-pointer"
                  >
                    {loadingOlderRoomMessages ? 'Loading earlier messages...' : 'Load earlier messages'}
                  </button>
                </div>
              )}
              {roomMessages.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center p-6 text-slate-400 dark:text-slate-500">
                  <MessageSquare className="w-8 h-8 mb-2 opacity-40 text-[#7958F5]" />
                  <p className="text-xs font-medium">No messages yet.</p>
                  <p className="text-[11px] mt-1">Share vocabulary, practice phrases, or questions with the room!</p>
                </div>
              ) : (
                roomMessages.map(msg => {
                  const senderName = resolveLiveDisplayName(liveUsersMap, msg.senderId, msg.senderName);
                  const senderAvatar = resolveLiveAvatarUrl(liveUsersMap, msg.senderId, msg.senderAvatar);
                  return (
                    <VoiceRoomChatMessageCard
                      key={msg.id}
                      msg={msg}
                      senderName={senderName}
                      senderAvatar={senderAvatar}
                      isMenuOpen={openRoomMsgMenuId === msg.id}
                      onOpenMenu={setOpenRoomMsgMenuId}
                      onPreviewImage={url => setPreviewImageUrl(url)}
                      translationEntry={roomTranslationsById[msg.id] || null}
                      onTranslateMessage={handleTranslateRoomMessage}
                      onToggleTranslationVisibility={handleToggleRoomTranslationVisibility}
                      onDismissTranslationError={handleDismissRoomTranslationError}
                    />
                  );
                })
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Error Message if any */}
            {chatError && (
              <div className="mx-4 mb-2 p-2 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/50 text-[11px] text-rose-600 dark:text-rose-400 flex items-center justify-between animate-in fade-in">
                <span className="truncate pr-2">{chatError}</span>
                <button type="button" onClick={() => setChatError(null)} className="shrink-0 text-rose-400 hover:text-rose-600">
                  <X className="w-3 h-3" />
                </button>
              </div>
            )}

            {/* Pending Attachment Preview (Desktop) */}
            {pendingAttachment && (
              <div className="mx-4 mb-2 p-2 rounded-xl bg-[#7958F5]/10 border border-[#7958F5]/20 flex flex-col gap-1.5 text-xs animate-in fade-in">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 truncate">
                    <ImageIcon className="w-4 h-4 text-[#7958F5] shrink-0" />
                    <span className="font-semibold truncate text-slate-800 dark:text-slate-200">
                      {pendingAttachment.name}
                    </span>
                    <span className="text-[10px] text-slate-400 shrink-0">({pendingAttachment.size})</span>
                  </div>
                  {!isProcessingMedia && (
                    <button
                      type="button"
                      onClick={() => {
                        if (pendingAttachment?.url && !pendingAttachment.url.startsWith('blob:')) {
                          void deleteOrphanedAttachment(activeRoomId || 'room-attachment', pendingAttachment.url, {
                            publicId: pendingAttachment.publicId,
                            resourceType: pendingAttachment.resourceType,
                          });
                        }
                        setPendingAttachment(null);
                        if (fileInputRef.current) fileInputRef.current.value = '';
                      }}
                      className="p-1 text-slate-400 hover:text-rose-500 cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
                {isProcessingMedia && (
                  <div className="w-full bg-slate-200 dark:bg-[#2B2363] h-1.5 rounded-full overflow-hidden">
                    <div
                      className="bg-[#7958F5] h-full transition-all duration-300 ease-out"
                      style={{ width: `${uploadProgress}%` }}
                    />
                  </div>
                )}
              </div>
            )}

            {/* Composer Bar (Desktop) */}
            <div className="p-4 border-t border-slate-200 dark:border-[#2B2363] bg-white/60 dark:bg-[#18143F]/60 shrink-0">
              <form onSubmit={handleSendChat} className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={isProcessingMedia || isSendingMessage}
                  className="p-2 rounded-xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] text-slate-500 hover:text-[#7958F5] transition-colors cursor-pointer shrink-0 disabled:opacity-50"
                  title="Attach Image"
                >
                  <Paperclip className="w-4 h-4" />
                </button>
                <input
                  type="text"
                  placeholder="Type a message..."
                  value={roomChatInput}
                  onChange={e => setRoomChatInput(e.target.value)}
                  disabled={isSendingMessage}
                  className="flex-1 text-xs py-2 px-3 rounded-xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] text-slate-900 dark:text-white focus:outline-none focus:border-[#7958F5]"
                />
                <Button
                  type="submit"
                  variant="primary"
                  size="sm"
                  rightIcon={<Send className="w-3.5 h-3.5" />}
                  disabled={isProcessingMedia || isSendingMessage || (!roomChatInput.trim() && !pendingAttachment)}
                >
                  {isProcessingMedia ? 'Uploading...' : isSendingMessage ? 'Sending...' : 'Send'}
                </Button>
              </form>
            </div>
          </aside>
        )}
      </div> {/* End Main Stage + Desktop Chat Container */}

      {/* Mobile Dedicated Chat Drawer (Below stage, does not obscure speakers) */}
      {showRoomChat && (
        <div className="lg:hidden border-t border-slate-200 dark:border-[#2B2363] bg-slate-50 dark:bg-[#130F35] flex flex-col max-h-[48vh] shrink-0 animate-in slide-in-from-bottom duration-200">
          <div className="px-3.5 py-2 border-b border-slate-200 dark:border-[#2B2363] flex items-center justify-between gap-2 shrink-0 bg-white dark:bg-[#18143F]">
            <div className="flex items-center gap-2 min-w-0">
              <MessageSquare className="w-3.5 h-3.5 text-[#7958F5] shrink-0" />
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200 truncate">
                In-Room Chat
              </h4>
              {roomMessages.length > 0 && (
                <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#7958F5]/10 text-[#7958F5] shrink-0">
                  {roomMessages.length}
                </span>
              )}
            </div>
            <div className="flex items-center gap-1 shrink-0">
              {activeRoomId && (
                <select
                  aria-label="In-room translation language override"
                  title="Translate messages in this room only"
                  value={activeRoomTranslationOverride}
                  onChange={e => {
                    const next = e.target.value;
                    setRoomTranslationOverrideByRoomId(prev => {
                      const updated = { ...prev };
                      if (!next) {
                        delete updated[activeRoomId];
                      } else {
                        updated[activeRoomId] = next;
                      }
                      return updated;
                    });
                  }}
                  className="h-8 max-w-[110px] px-1.5 rounded-md text-[11px] font-medium bg-slate-100 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] text-slate-700 dark:text-slate-200 focus:outline-none cursor-pointer"
                >
                  <option value="">Default ({globalRoomTranslationTarget.name})</option>
                  {roomTranslationOptions.map(lang => (
                    <option key={lang.id} value={lang.name}>
                      {lang.flag} {lang.name}
                    </option>
                  ))}
                </select>
              )}
              <button
                type="button"
                onClick={() => setShowRoomChat(false)}
                className="min-w-[44px] min-h-[44px] flex items-center justify-center text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
                aria-label="Close In-Room Chat"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto scroll-touch p-3 space-y-2.5">
            {hasMoreOlderRoomMessages && roomMessages.length > 0 && (
              <div className="flex justify-center pb-1">
                <button
                  type="button"
                  onClick={handleLoadOlderRoomMessages}
                  disabled={loadingOlderRoomMessages}
                  className="px-3 py-1.5 rounded-full text-[11px] font-medium text-[#7958F5] dark:text-[#A58DFB] bg-[#7958F5]/10 hover:bg-[#7958F5]/20 disabled:opacity-50 transition-colors cursor-pointer"
                >
                  {loadingOlderRoomMessages ? 'Loading earlier messages...' : 'Load earlier messages'}
                </button>
              </div>
            )}
            {roomMessages.length === 0 ? (
              <p className="text-xs text-slate-400 italic text-center py-4">
                No messages yet. Share vocabulary or questions here!
              </p>
            ) : (
              roomMessages.map(msg => {
                const senderName = resolveLiveDisplayName(liveUsersMap, msg.senderId, msg.senderName);
                const senderAvatar = resolveLiveAvatarUrl(liveUsersMap, msg.senderId, msg.senderAvatar);
                return (
                  <VoiceRoomChatMessageCard
                    key={msg.id}
                    msg={msg}
                    senderName={senderName}
                    senderAvatar={senderAvatar}
                    isMenuOpen={openRoomMsgMenuId === msg.id}
                    onOpenMenu={setOpenRoomMsgMenuId}
                    onPreviewImage={url => setPreviewImageUrl(url)}
                    translationEntry={roomTranslationsById[msg.id] || null}
                    onTranslateMessage={handleTranslateRoomMessage}
                    onToggleTranslationVisibility={handleToggleRoomTranslationVisibility}
                    onDismissTranslationError={handleDismissRoomTranslationError}
                    compact
                  />
                );
              })
            )}
            <div ref={messagesEndRef} />
          </div>

          {chatError && (
            <div className="mx-3 mb-2 p-2.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900/50 text-[11px] text-rose-600 dark:text-rose-400 flex items-center justify-between gap-2 animate-in fade-in">
              <span className="break-words flex-1">{chatError}</span>
              <button
                type="button"
                onClick={() => setChatError(null)}
                className="min-w-[36px] min-h-[36px] flex items-center justify-center shrink-0 text-rose-400 hover:text-rose-600"
                aria-label="Dismiss chat error"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          {/* Pending Attachment Preview (Mobile) */}
          {pendingAttachment && (
            <div className="mx-3 mb-2 p-2 rounded-xl bg-[#7958F5]/10 border border-[#7958F5]/20 flex flex-col gap-1 text-xs animate-in fade-in">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 truncate">
                  <ImageIcon className="w-4 h-4 text-[#7958F5] shrink-0" />
                  <span className="font-semibold truncate text-slate-800 dark:text-slate-200">
                    {pendingAttachment.name}
                  </span>
                  <span className="text-[10px] text-slate-400 shrink-0">({pendingAttachment.size})</span>
                </div>
                {!isProcessingMedia && (
                  <button
                    type="button"
                    onClick={() => {
                      if (pendingAttachment?.url && !pendingAttachment.url.startsWith('blob:')) {
                        void deleteOrphanedAttachment(activeRoomId || 'room-attachment', pendingAttachment.url, {
                          publicId: pendingAttachment.publicId,
                          resourceType: pendingAttachment.resourceType,
                        });
                      }
                      setPendingAttachment(null);
                      if (fileInputRef.current) fileInputRef.current.value = '';
                    }}
                    className="min-w-[36px] min-h-[36px] flex items-center justify-center text-slate-400 hover:text-rose-500 cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
              {isProcessingMedia && (
                <div className="w-full bg-slate-200 dark:bg-[#2B2363] h-1.5 rounded-full overflow-hidden">
                  <div
                    className="bg-[#7958F5] h-full transition-all duration-300 ease-out"
                    style={{ width: `${uploadProgress}%` }}
                  />
                </div>
              )}
            </div>
          )}

          {/* Composer (Mobile) */}
          <div className="p-2.5 pb-safe border-t border-slate-200 dark:border-[#2B2363] bg-white dark:bg-[#18143F] shrink-0">
            <form onSubmit={handleSendChat} className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={isProcessingMedia || isSendingMessage}
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl bg-slate-100 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] text-slate-500 hover:text-[#7958F5] transition-colors cursor-pointer shrink-0 disabled:opacity-50"
                title="Attach Image"
              >
                <Paperclip className="w-4 h-4" />
              </button>
              <input
                type="text"
                placeholder="Share vocabulary, questions..."
                value={roomChatInput}
                onChange={e => setRoomChatInput(e.target.value)}
                disabled={isSendingMessage}
                className="flex-1 min-h-[44px] text-sm sm:text-xs py-2 px-3 rounded-xl bg-slate-100 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] text-slate-900 dark:text-white focus:outline-none focus:border-[#7958F5]"
              />
              <Button
                type="submit"
                variant="primary"
                size="sm"
                rightIcon={<Send className="w-3.5 h-3.5" />}
                disabled={isProcessingMedia || isSendingMessage || (!roomChatInput.trim() && !pendingAttachment)}
                className="min-h-[44px] px-3.5 shrink-0"
              >
                {isProcessingMedia ? 'Uploading...' : isSendingMessage ? 'Sending...' : 'Send'}
              </Button>
            </form>
          </div>
        </div>
      )}

      {/* Hidden File Input (Image and Video formats) */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileSelected}
        accept="image/jpeg,image/png,image/webp,image/gif,video/mp4,video/webm"
        className="hidden"
      />
        </div>
      ) : (
        /* Discovery Rooms Grid View */
        <div className="max-w-6xl mx-auto w-full flex-1 overflow-y-auto scroll-touch space-y-4">
          {/* Room Ended Notification Banner */}
          {roomEndedNotice && (
            <div className="p-3.5 rounded-2xl bg-[#7655F6]/10 border border-[#7655F6]/30 flex items-center justify-between gap-3 animate-in fade-in">
              <div className="flex items-center gap-2.5 min-w-0">
                <Info className="w-4 h-4 text-[#7655F6] shrink-0" />
                <span className="text-xs font-semibold text-[#25213D] dark:text-slate-200">
                  {roomEndedNotice}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setRoomEndedNotice(null)}
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer shrink-0"
                aria-label="Dismiss"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Room Action Notice Banner */}
          {roomActionNotice && (
            <div className="p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-between gap-3 animate-in fade-in">
              <div className="flex items-center gap-2.5 min-w-0">
                <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0" />
                <span className="text-xs font-semibold text-amber-800 dark:text-amber-200">
                  {roomActionNotice}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setRoomActionNotice(null)}
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg text-amber-600 dark:text-amber-400 hover:opacity-75 cursor-pointer shrink-0"
                aria-label="Dismiss"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Desktop Header */}
          <div className="hidden md:flex items-center justify-between gap-4 pb-2 border-b border-slate-200 dark:border-[#2B2363]">
            <div>
              <h1 className="text-xl font-bold text-[#25213D] dark:text-white tracking-tight">
                Voice Rooms
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Join a live speaking circle or start your own room
              </p>
            </div>
            <Button
              variant="primary"
              size="sm"
              leftIcon={<Plus className="w-4 h-4" />}
              onClick={() => setIsCreateModalOpen(true)}
              className="min-h-[44px]"
            >
              Start Room
            </Button>
          </div>

          {/* Compact Search + Filter + Start Room Bar */}
          <div className="flex items-center gap-2">
            <div className="relative flex-1 min-w-0">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search rooms or languages..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full min-h-[44px] pl-10 pr-3 py-2 text-sm sm:text-xs rounded-xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] focus:border-[#7655F6] focus:outline-none text-[#25213D] dark:text-white"
              />
            </div>

            <Button
              type="button"
              variant={
                selectedLanguage !== 'All' ||
                selectedCategoryFilter !== 'All' ||
                availabilityFilter !== 'All'
                  ? 'primary'
                  : 'outline'
              }
              size="md"
              leftIcon={<SlidersHorizontal className="w-4 h-4" />}
              onClick={() => setIsRoomFilterOpen(true)}
              className="min-h-[44px] shrink-0"
              aria-label="Filter voice rooms"
            >
              <span className="hidden sm:inline">Filter</span>
            </Button>

            <Button
              type="button"
              variant="primary"
              size="md"
              leftIcon={<Plus className="w-4 h-4" />}
              onClick={() => setIsCreateModalOpen(true)}
              className="md:hidden min-h-[44px] shrink-0"
            >
              Start
            </Button>
          </div>

          {/* Active Filters Indicator Bar */}
          {(selectedLanguage !== 'All' || selectedCategoryFilter !== 'All' || availabilityFilter !== 'All') && (
            <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2 rounded-xl bg-[#7655F6]/10 border border-[#7655F6]/25 text-xs">
              <div className="flex flex-wrap items-center gap-1.5 text-[#25213D] dark:text-slate-200">
                <span className="font-semibold text-[#7655F6] dark:text-[#A085FF]">Filtered:</span>
                {selectedLanguage !== 'All' && <span>{selectedLanguage}</span>}
                {selectedCategoryFilter !== 'All' && <span>· {selectedCategoryFilter}</span>}
                {availabilityFilter !== 'All' && <span>· {availabilityFilter}</span>}
              </div>
              <button
                type="button"
                onClick={() => {
                  setSelectedLanguage('All');
                  setSelectedCategoryFilter('All');
                  setAvailabilityFilter('All');
                }}
                className="text-xs font-semibold text-rose-500 hover:underline cursor-pointer"
              >
                Clear
              </button>
            </div>
          )}

          {/* Upcoming Scheduled Voice Rooms (Compact Strip) */}
          {scheduledRooms.length > 0 && (
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-bold text-[#25213D] dark:text-white">
                <span>Upcoming Scheduled ({scheduledRooms.length})</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                {scheduledRooms.map(sRoom => {
                  const isInterested = (sRoom.interestedUids || []).includes(currentUser.uid);
                  const isHost = sRoom.hostUserId === currentUser.uid || sRoom.currentHostUid === currentUser.uid;
                  const formatted = formatScheduledRoomTimes(
                    sRoom.scheduledStartTime,
                    sRoom.scheduledTimeZone
                  );

                  return (
                    <div
                      key={sRoom.id}
                      className="p-3 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] flex items-center justify-between gap-2.5"
                    >
                      <button
                        type="button"
                        onClick={() => setSelectedScheduledRoomDetails(sRoom)}
                        className="min-w-0 flex-1 text-left cursor-pointer"
                      >
                        <div className="text-[11px] font-semibold text-[#7655F6] dark:text-[#a085ff] truncate">
                          {sRoom.languageFlag} {sRoom.language} · {formatted.localLabel}
                        </div>
                        {formatted.showHostZone && formatted.hostLabel && (
                          <div className="text-[10px] text-slate-500 dark:text-slate-400 truncate">
                            Host time: {formatted.hostLabel}
                          </div>
                        )}
                        <div className="text-xs font-bold text-[#25213D] dark:text-white truncate">
                          {sRoom.title}
                        </div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                          Host: {sRoom.hostName} · {(sRoom.interestedUids || []).length} interested
                        </div>
                      </button>
                      {isHost ? (
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => setSelectedScheduledRoomDetails(sRoom)}
                          className="min-h-[44px] shrink-0 text-xs"
                        >
                          Manage
                        </Button>
                      ) : (
                        <Button
                          type="button"
                          variant={isInterested ? 'primary' : 'outline'}
                          size="sm"
                          onClick={() => toggleRoomInterest(sRoom.id, currentUser.uid, !isInterested)}
                          className="min-h-[44px] shrink-0 text-xs"
                        >
                          {isInterested ? 'Reminding' : 'Remind Me'}
                        </Button>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Compact Voice Rooms Grid (~3 visible above fold on mobile) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {loadingRooms && filteredRooms.length === 0 ? (
              <div className="col-span-full py-12 text-center text-xs text-slate-400">
                Loading live voice rooms...
              </div>
            ) : filteredRooms.length === 0 ? (
              <div className="col-span-full py-12 text-center bg-white dark:bg-[#18143F] rounded-2xl border border-slate-200 dark:border-[#2B2363] p-6 space-y-3">
                <div className="w-11 h-11 rounded-2xl bg-[#7655F6]/10 text-[#7655F6] dark:text-[#a085ff] mx-auto flex items-center justify-center">
                  <Radio className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#25213D] dark:text-white">
                    No voice rooms match your filters
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    Try another filter or open a new speaking circle.
                  </p>
                </div>
                <Button
                  variant="primary"
                  size="sm"
                  leftIcon={<Plus className="w-4 h-4" />}
                  onClick={() => setIsCreateModalOpen(true)}
                  className="min-h-[44px]"
                >
                  Start a Room Now
                </Button>
              </div>
            ) : (
              filteredRooms.map(room => {
                const isFull = room.participantsCount >= room.maxParticipants;
                const hostName = resolveLiveDisplayName(liveUsersMap, room.host.id, room.host.name);
                const hostAvatar = resolveLiveAvatarUrl(liveUsersMap, room.host.id, room.host.avatar);

                return (
                  <div
                    key={room.id}
                    className="flex flex-col justify-between p-3.5 sm:p-4 rounded-2xl bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] hover:border-[#7655F6]/50 transition-colors select-none gap-3"
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-semibold text-[#25213D] dark:text-slate-200 truncate">
                          {room.languageFlag} {room.language} ·{' '}
                          <span className="text-[#7655F6] dark:text-[#a085ff]">{room.level}</span>
                        </span>
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#24C58A] shrink-0">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#24C58A]" />
                          LIVE
                        </span>
                      </div>

                      <h3 className="text-sm sm:text-base font-bold text-[#25213D] dark:text-white tracking-tight line-clamp-1">
                        {room.title}
                      </h3>
                    </div>

                    <div className="flex items-center justify-between gap-3 pt-2 border-t border-slate-100 dark:border-[#2B2363]">
                      <div className="flex items-center gap-2.5 min-w-0 flex-1">
                        <Avatar
                          src={hostAvatar}
                          name={hostName}
                          size="xs"
                          isOnline={Boolean(liveUsersMap[room.host.id]?.isOnline)}
                        />
                        <div className="min-w-0">
                          <div className="text-xs font-semibold text-[#25213D] dark:text-white truncate">
                            {hostName}
                          </div>
                          <div className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                            {room.participantsCount}/{room.maxParticipants} · {room.speakersCount} speaking
                          </div>
                        </div>
                      </div>

                      <Button
                        variant={isFull ? 'outline' : 'primary'}
                        size="sm"
                        onClick={() => handleJoinRoom(room.id, room.title)}
                        disabled={isConnectingLiveKit || isFull}
                        className="min-h-[44px] px-4 shrink-0"
                      >
                        {isFull ? 'Full' : 'Join'}
                      </Button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}

      {/* Room Filter Bottom-Sheet Modal */}
      <Modal
        isOpen={isRoomFilterOpen}
        onClose={() => setIsRoomFilterOpen(false)}
        title="Filter Voice Rooms"
      >
        <div className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block">
              Language
            </label>
            <SmartSelect
              ariaLabel="Filter voice rooms by language"
              value={selectedLanguage}
              onChange={setSelectedLanguage}
              options={[
                { value: 'All', label: 'All Languages' },
                ...LANGUAGES.map(l => ({
                  value: l.name,
                  label: `${l.flag} ${l.name}`,
                })),
              ]}
              className="w-full min-h-[44px] text-sm px-3.5 py-2.5 rounded-xl bg-slate-100 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] text-[#25213D] dark:text-white focus:outline-none focus:border-[#7655F6] focus:ring-2 focus:ring-[#7655F6]/20"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block">
              Topic Category
            </label>
            <SmartSelect
              ariaLabel="Filter voice rooms by topic category"
              value={selectedCategoryFilter}
              onChange={setSelectedCategoryFilter}
              options={[
                { value: 'All', label: 'All Categories' },
                ...ROOM_CATEGORIES.map(cat => ({
                  value: cat.name,
                  label: `${cat.emoji} ${cat.name}`,
                })),
              ]}
              className="w-full min-h-[44px] text-sm px-3.5 py-2.5 rounded-xl bg-slate-100 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] text-[#25213D] dark:text-white focus:outline-none focus:border-[#7655F6] focus:ring-2 focus:ring-[#7655F6]/20"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block">
              Seat Availability
            </label>
            <SmartSelect
              ariaLabel="Filter voice rooms by seat availability"
              value={availabilityFilter}
              onChange={val => setAvailabilityFilter(val as any)}
              options={[
                { value: 'All', label: 'All Seats' },
                { value: 'Open Seats', label: 'Open Seats Available' },
                { value: 'Live Speaking', label: 'Live Speaking On Stage' },
              ]}
              className="w-full min-h-[44px] text-sm px-3.5 py-2.5 rounded-xl bg-slate-100 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] text-[#25213D] dark:text-white focus:outline-none focus:border-[#7655F6] focus:ring-2 focus:ring-[#7655F6]/20"
            />
          </div>

          <div className="pt-2 border-t border-slate-200 dark:border-[#2B2363] flex items-center justify-between gap-2">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="min-h-[44px]"
              onClick={() => {
                setSelectedLanguage('All');
                setSelectedCategoryFilter('All');
                setAvailabilityFilter('All');
              }}
            >
              Reset All
            </Button>
            <Button
              type="button"
              variant="primary"
              size="sm"
              className="min-h-[44px] px-5"
              onClick={() => setIsRoomFilterOpen(false)}
            >
              Apply
            </Button>
          </div>
        </div>
      </Modal>

      {/* Modal: Create Voice Room */}
      <Modal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        title="Start a Live Voice Room"
        description="Host an audio speaking circle for real human conversation practice."
      >
        <form onSubmit={handleCreateSubmit} className="space-y-4">
          {formError && (
            <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-xs text-rose-600 dark:text-rose-400">
              {formError}
            </div>
          )}

          {/* Mode Switcher: Start Now vs Schedule for Later */}
          <div className="flex items-center p-1 bg-slate-100 dark:bg-[#130F35] rounded-2xl border border-slate-200 dark:border-[#2B2363]">
            <button
              type="button"
              onClick={() => setCreateMode('instant')}
              className={`flex-1 min-h-[44px] sm:min-h-[36px] py-2 text-xs font-bold rounded-xl transition-all cursor-pointer ${
                createMode === 'instant'
                  ? 'bg-[#7958F5] text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              🚀 Start Now (Live)
            </button>
            <button
              type="button"
              onClick={() => setCreateMode('scheduled')}
              className={`flex-1 min-h-[44px] sm:min-h-[36px] py-2 text-xs font-bold rounded-xl transition-all cursor-pointer ${
                createMode === 'scheduled'
                  ? 'bg-[#7958F5] text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              📅 Schedule for Later
            </button>
          </div>

          {/* Scheduled Date & Time Picker */}
          {createMode === 'scheduled' && (
            <ScheduledDateTimePicker
              idPrefix="create-room-schedule"
              label="Scheduled Start Date & Time"
              date={scheduledDate}
              time={scheduledTime}
              timeZone={scheduledTimeZone}
              onDateChange={setScheduledDate}
              onTimeChange={setScheduledTime}
              onTimeZoneChange={setScheduledTimeZone}
              required={createMode === 'scheduled'}
            />
          )}

          {/* Language + Category */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Language <span className="text-rose-500">*</span>
              </label>
              <SmartSelect
                ariaLabel="Room language"
                value={newLang}
                onChange={setNewLang}
                options={LANGUAGES.map(l => ({
                  value: l.name,
                  label: `${l.flag} ${l.name}`,
                }))}
                className="w-full min-h-[44px] text-xs px-3 py-2 rounded-xl bg-slate-100 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] text-slate-900 dark:text-white focus:outline-none focus:border-[#7655F6] focus:ring-2 focus:ring-[#7655F6]/20"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Topic Category <span className="text-rose-500">*</span>
              </label>
              <SmartSelect
                ariaLabel="Room topic category"
                value={newCategory}
                onChange={handleCategoryChange}
                options={ROOM_CATEGORIES.map(cat => ({
                  value: cat.name,
                  label: `${cat.emoji} ${cat.name}`,
                }))}
                className="w-full min-h-[44px] text-xs px-3 py-2 rounded-xl bg-slate-100 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] text-slate-900 dark:text-white focus:outline-none focus:border-[#7655F6] focus:ring-2 focus:ring-[#7655F6]/20"
              />
            </div>
          </div>

          {/* Room Title with Clickable Suggestions */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Room Title <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              placeholder="e.g. Let's Share Our Favorite Recipes"
              value={newTitle}
              onChange={e => setNewTitle(e.target.value)}
              className="w-full text-sm px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] text-slate-900 dark:text-white focus:border-[#7958F5] focus:outline-none"
              required
            />
            {/* Clickable Title Suggestions */}
            <div className="mt-2">
              <span className="text-[11px] font-medium text-slate-400 block mb-1">
                Suggested titles for {currentCategoryDef.name} (click to fill):
              </span>
              <div className="flex flex-wrap gap-1.5">
                {titleSuggestions.map(suggestion => (
                  <button
                    key={suggestion}
                    type="button"
                    onClick={() => setNewTitle(suggestion)}
                    className="min-h-[44px] sm:min-h-[34px] text-xs px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-[#130F35] hover:bg-[#7958F5]/10 hover:text-[#7958F5] border border-slate-200 dark:border-[#2B2363] text-slate-600 dark:text-slate-300 transition-colors text-left cursor-pointer"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Room Topic / Discussion Prompt with Suggestions */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Topic / Discussion Prompt <span className="text-slate-400 font-normal">(Optional)</span>
            </label>
            <textarea
              placeholder="What will speakers talk about in this session?"
              value={newTopic}
              onChange={e => setNewTopic(e.target.value)}
              rows={2}
              className="w-full text-sm px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] text-slate-900 dark:text-white focus:border-[#7958F5] focus:outline-none resize-none"
            />
            {/* Clickable Topic Suggestions */}
            <div className="mt-1.5">
              <span className="text-[11px] font-medium text-slate-400 block mb-1">
                Suggested prompts (click to select):
              </span>
              <div className="space-y-1">
                {topicSuggestions.map(prompt => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => setNewTopic(prompt)}
                    className="w-full min-h-[44px] sm:min-h-[34px] text-left text-xs px-2.5 py-2 rounded-lg bg-slate-50 dark:bg-[#130F35] hover:bg-[#24C58A]/10 border border-slate-200/60 dark:border-[#2B2363] text-slate-600 dark:text-slate-300 transition-colors cursor-pointer"
                  >
                    👉 {prompt}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Room Visibility Privacy Control */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Room Visibility
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(
                [
                  { id: 'public' as const, label: 'Public', desc: 'Everyone on NixTalk' },
                  { id: 'followers_only' as const, label: 'Followers Only', desc: 'Followers & stage' },
                  { id: 'private' as const, label: 'Private', desc: 'Invite / link only' },
                ]
              ).map(opt => {
                const selected = newVisibility === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setNewVisibility(opt.id)}
                    className={`p-2.5 rounded-xl border text-left transition-colors cursor-pointer min-h-[54px] ${
                      selected
                        ? 'bg-[#7958F5]/10 border-[#7958F5] text-[#7958F5] dark:text-[#A085FF]'
                        : 'bg-slate-50 dark:bg-[#130F35] border-slate-200 dark:border-[#2B2363] text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <div className="text-xs font-bold">{opt.label}</div>
                    <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5 leading-tight">
                      {opt.desc}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Optional Advanced Settings Accordion */}
          <div className="pt-2 border-t border-slate-200 dark:border-[#2B2363]">
            <button
              type="button"
              onClick={() => setIsAdvancedOpen(!isAdvancedOpen)}
              className="w-full min-h-[44px] flex items-center justify-between text-xs font-semibold text-slate-600 dark:text-slate-300 py-2 cursor-pointer hover:text-[#7958F5]"
            >
              <span>⚙️ Advanced Settings (Optional)</span>
              <span>{isAdvancedOpen ? '▲' : '▼'}</span>
            </button>
            {isAdvancedOpen && (
              <div className="pt-2 pb-1 space-y-3 animate-in fade-in">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    Target Proficiency Level
                  </label>
                  <SmartSelect
                    ariaLabel="Target proficiency level"
                    value={newLevel}
                    onChange={val => setNewLevel(val as VoiceRoom['level'])}
                    options={[
                      { value: 'All Levels', label: 'All Levels' },
                      { value: 'Beginner (A1-A2)', label: 'Beginner (A1-A2)' },
                      { value: 'Intermediate (B1-B2)', label: 'Intermediate (B1-B2)' },
                      { value: 'Advanced (C1-C2)', label: 'Advanced (C1-C2)' },
                      { value: 'Casual Chat', label: 'Casual Chat' },
                    ]}
                    className="w-full min-h-[44px] text-xs px-3 py-2 rounded-xl bg-slate-100 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] text-slate-900 dark:text-white focus:outline-none focus:border-[#7655F6] focus:ring-2 focus:ring-[#7655F6]/20"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Sticky Footer Action Area */}
          <div className="pt-3 border-t border-slate-200 dark:border-[#2B2363] flex items-center justify-end gap-3 sticky bottom-0 bg-white dark:bg-[#18143F] py-2">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => setIsCreateModalOpen(false)}
              disabled={createSubmitting}
            >
              Cancel
            </Button>
            <Button type="submit" variant="primary" size="sm" isLoading={createSubmitting}>
              {createSubmitting ? 'Creating Room...' : createMode === 'scheduled' ? 'Schedule Room' : 'Start Voice Room'}
            </Button>
          </div>
        </form>
      </Modal>

      {/* Safety Report Modal */}
      <ReportModal
        isOpen={Boolean(reportingUser)}
        onClose={() => setReportingUser(null)}
        reporterId={currentUser.uid}
        targetUser={reportingUser}
        roomId={activeRoomId || undefined}
      />

      {/* End Room Confirmation Modal (Host) */}
      <Modal
        isOpen={showEndRoomConfirm}
        onClose={() => setShowEndRoomConfirm(false)}
        title="End Voice Room?"
        description="This will end the room for all active speakers and listeners."
      >
        <div className="space-y-4">
          <p className="text-xs text-slate-600 dark:text-slate-300">
            Are you sure you want to end <strong>"{activeRoom?.title}"</strong>? Everyone currently in the room will be disconnected.
          </p>
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="ghost" size="sm" onClick={() => setShowEndRoomConfirm(false)}>
              Cancel
            </Button>
            <Button variant="danger" size="sm" onClick={handleEndRoomConfirmed}>
              End Room for All
            </Button>
          </div>
        </div>
      </Modal>

      {/* Leave Room Confirmation Modal */}
      <Modal
        isOpen={showLeaveRoomConfirm}
        onClose={() => setShowLeaveRoomConfirm(false)}
        title="Leave Voice Room?"
        description="You will leave the live audio circle."
      >
        <div className="space-y-4">
          <p className="text-xs text-slate-600 dark:text-slate-300">
            Are you sure you want to leave <strong>"{activeRoom?.title}"</strong>?
            {canManageRoles && (
              (currentRoomState?.coHostUids?.length || 0) > 0 || (currentRoomState?.moderatorUids?.length || 0) > 0
                ? ' Host controls will hand off to your designated Co-Host or Moderator. Use "End Room for Everyone" if you want to close it for all participants.'
                : ' The room will stay open in Hostless Mode until you rejoin. Use "End Room for Everyone" to close it immediately.'
            )}
          </p>
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="ghost" size="sm" onClick={() => setShowLeaveRoomConfirm(false)}>
              Stay in Room
            </Button>
            <Button
              variant="danger"
              size="sm"
              onClick={async () => {
                setShowLeaveRoomConfirm(false);
                await handleLeaveRoom();
              }}
            >
              Leave Room
            </Button>
          </div>
        </div>
      </Modal>

      {/* Speaker Consent Modal Prompt */}
      {showSpeakerConsentPrompt && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="w-full max-w-md bg-white dark:bg-[#18143F] border border-slate-200 dark:border-[#2B2363] rounded-3xl shadow-2xl p-6 space-y-5 animate-in zoom-in-95 duration-200">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-[#24C58A]/10 text-[#24C58A] flex items-center justify-center shrink-0">
                <Mic className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  Speaker Request Accepted!
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  The room host accepted your request to join the stage.
                </p>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200/80 dark:border-[#2B2363]/80 text-xs text-slate-700 dark:text-slate-300 space-y-1.5 leading-relaxed">
              <p className="font-semibold text-[#7958F5] dark:text-[#a085ff]">
                Would you like to enable your microphone now?
              </p>
              <p className="text-slate-500 text-[11px]">
                Selecting "Not Now" keeps your microphone muted. You remain an approved speaker on stage and can enable your microphone anytime using the bottom control bar.
              </p>
            </div>

            {micNotice && (
              <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-800 dark:text-amber-200 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0 text-amber-500" />
                <span>{micNotice}</span>
              </div>
            )}

            <div className="flex flex-col sm:flex-row items-center gap-2.5 pt-1">
              <Button
                variant="primary"
                size="md"
                onClick={handleAllowMicAndSpeak}
                leftIcon={<Mic className="w-4 h-4" />}
                className="w-full sm:flex-1 py-3 text-xs font-bold min-h-[44px]"
                isLoading={isEnablingMic}
              >
                Allow Microphone & Speak
              </Button>
              <Button
                variant="outline"
                size="md"
                onClick={handleDeclineMicPrompt}
                className="w-full sm:flex-1 py-3 text-xs min-h-[44px]"
              >
                Not Now
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Room Ended Notice Modal (Real-time listener notification) */}
      {roomEndedNotice && (
        <Modal
          isOpen={Boolean(roomEndedNotice)}
          onClose={() => setRoomEndedNotice(null)}
          title="Voice Room Concluded"
          description="The live voice session has ended."
        >
          <div className="space-y-4">
            <p className="text-sm text-slate-600 dark:text-slate-300">
              {roomEndedNotice}
            </p>
            <div className="flex justify-end pt-2">
              <Button
                variant="primary"
                size="sm"
                onClick={() => setRoomEndedNotice(null)}
              >
                Back to Discovery
              </Button>
            </div>
          </div>
        </Modal>
      )}

      {/* Image Attachment Lightbox Preview Modal */}
      {previewImageUrl && (
        <Modal
          isOpen={Boolean(previewImageUrl)}
          onClose={() => setPreviewImageUrl(null)}
          title="Shared Media Attachment"
        >
          <div className="flex flex-col items-center justify-center p-2">
            <img
              src={previewImageUrl}
              alt="Attachment Full View"
              className="max-h-[70vh] w-auto object-contain rounded-xl border border-slate-200 dark:border-[#2B2363]"
            />
            <div className="mt-4 flex justify-end w-full">
              <Button variant="outline" size="sm" onClick={() => setPreviewImageUrl(null)}>
                Close Preview
              </Button>
            </div>
          </div>
        </Modal>
      )}

      {/* Participant In-Room Social Profile Modal */}
      <ParticipantProfileModal
        participantUid={selectedParticipantUid}
        currentUserId={currentUser.uid}
        currentUserProfile={currentUser}
        roomRole={selectedParticipantRole}
        roomId={activeRoomId || undefined}
        isOpen={Boolean(selectedParticipantUid)}
        onClose={() => setSelectedParticipantUid(null)}
        onOpenDirectMessage={targetUser => {
          setSelectedParticipantUid(null);
          if (onStartChatWithUser) {
            onStartChatWithUser({
              uid: targetUser.uid,
              name: targetUser.displayName || targetUser.name || 'User',
              avatar: targetUser.photoURL || targetUser.avatar || '',
              language: targetUser.nativeLanguages?.[0] || 'English',
              flag: '🌐',
            });
          }
        }}
      />

      {/* Share Room Modal */}
      {activeRoom && (
        <ShareRoomModal
          isOpen={isShareModalOpen}
          initialTab={shareModalTab}
          onClose={() => setIsShareModalOpen(false)}
          currentUser={currentUser}
          room={{
            id: activeRoom.id,
            title: activeRoom.title,
            topic: activeRoom.topic,
            language: activeRoom.language,
            languageFlag: activeRoom.languageFlag,
          }}
        />
      )}

      {/* Microphone Test & Diagnostics Modal */}
      <MicrophoneTestModal
        isOpen={showMicTestModal}
        onClose={() => setShowMicTestModal(false)}
      />

      {/* Voice Room Virtual Gift Picker */}
      {activeRoom && (
        <GiftPickerModal
          isOpen={isRoomGiftModalOpen}
          onClose={() => setIsRoomGiftModalOpen(false)}
          contextType="voice_room"
          contextId={activeRoom.id}
          recipients={(() => {
            const seen = new Set<string>();
            const list: Array<{ uid: string; name: string; roleLabel?: string }> = [];
            const addOption = (uid: string | undefined, name: string | undefined, roleLabel: string) => {
              if (!uid || uid === currentUser.uid || seen.has(uid)) return;
              seen.add(uid);
              list.push({
                uid,
                name: resolveLiveDisplayName(liveUsersMap, uid, name || 'Member'),
                roleLabel,
              });
            };
            addOption(effectiveHostUid || activeRoom.host.id, activeRoom.host.name, 'Host');
            activeRoom.speakers.forEach(s => addOption(s.id, s.name, 'Speaker'));
            activeRoom.listeners.forEach(l => addOption(l.id, l.name, 'Listener'));
            return list;
          })()}
          onGiftSent={() => void refreshUserProfile()}
          onOpenWallet={() => setIsRoomWalletOpen(true)}
        />
      )}

      <RoomDetailsModal
        room={selectedScheduledRoomDetails}
        isOpen={Boolean(selectedScheduledRoomDetails)}
        onClose={() => setSelectedScheduledRoomDetails(null)}
        currentUserId={currentUser.uid}
        liveHostName={
          selectedScheduledRoomDetails
            ? resolveLiveDisplayName(
                liveUsersMap,
                selectedScheduledRoomDetails.hostUserId,
                selectedScheduledRoomDetails.hostName
              )
            : 'Host'
        }
        liveHostAvatar={
          selectedScheduledRoomDetails
            ? resolveLiveAvatarUrl(
                liveUsersMap,
                selectedScheduledRoomDetails.hostUserId,
                selectedScheduledRoomDetails.hostAvatar
              )
            : ''
        }
        isHostOnline={Boolean(
          selectedScheduledRoomDetails
            ? liveUsersMap[selectedScheduledRoomDetails.hostUserId]?.isOnline ?? false
            : false
        )}
        isHostFollowed={false}
        isInterested={Boolean(
          selectedScheduledRoomDetails &&
            (selectedScheduledRoomDetails.interestedUids || []).includes(currentUser.uid)
        )}
        onJoinRoom={id => {
          const title = selectedScheduledRoomDetails?.title || 'Voice Room';
          setSelectedScheduledRoomDetails(null);
          void handleJoinRoom(id, title);
        }}
        onFollowHost={async (hostUid, hostName, hostAvatar, currentlyFollowing) => {
          if (!currentUser.uid || !hostUid) return;
          if (currentlyFollowing) {
            await unfollowUser(currentUser.uid, hostUid).catch(() => {});
          } else {
            await followUser(currentUser.uid, currentUser, hostUid, {
              uid: hostUid,
              displayName: hostName,
              photoURL: hostAvatar || '',
            }).catch(() => {});
          }
        }}
        onViewHostProfile={hostUid => {
          setSelectedScheduledRoomDetails(null);
          setSelectedParticipantUid(hostUid);
        }}
        onToggleReminder={async (room, nextInterested) => {
          await toggleRoomInterest(room.id, currentUser.uid, nextInterested);
        }}
        onStartScheduledRoom={async room => {
          await startScheduledRoom(room.id);
          await handleJoinRoom(room.id, room.title || 'Voice Room');
        }}
        onRescheduleRoom={async (room, newStartIso, timeZone) => {
          await rescheduleScheduledRoom(room.id, currentUser, {
            newStartTimeIso: newStartIso,
            timeZone,
            roomTitle: room.title,
            interestedUids: room.interestedUids,
          });
        }}
        onCancelRoom={async room => {
          await cancelScheduledRoom(room.id, currentUser, {
            roomTitle: room.title,
            interestedUids: room.interestedUids,
          });
        }}
      />

      <EconomyHubModal
        isOpen={isRoomWalletOpen}
        onClose={() => setIsRoomWalletOpen(false)}
        initialTab="packages"
        onProfileRefreshRequested={() => void refreshUserProfile()}
      />
    </div>
  );
};
