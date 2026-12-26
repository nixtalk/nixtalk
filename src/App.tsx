import React, { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import {
  AppTab,
  Conversation,
  VoiceRoom,
  Community,
  UserProfile,
  AppNotification,
  ConversationInvitation,
} from './types';
import {
  currentUserProfile as defaultMockUserProfile,
  initialConversations,
  initialVoiceRooms,
  initialCommunities,
  initialDiscoverUsers,
} from './data/mockData';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Sidebar } from './components/layout/Sidebar';
import { MobileTopBar, MobileShellOverride } from './components/layout/MobileTopBar';
import { MobileBottomNav } from './components/layout/MobileBottomNav';
import { RoomInvitationsBanner } from './components/common/RoomInvitationsBanner';
import { NotificationCenterModal } from './components/common/NotificationCenterModal';
import { AuthScreen } from './components/screens/AuthScreen';
import { EmailVerificationPendingScreen } from './components/screens/EmailVerificationPendingScreen';
import { ForgotPasswordScreen } from './components/screens/ForgotPasswordScreen';
import { ResetPasswordScreen } from './components/screens/ResetPasswordScreen';
import { OnboardingScreen } from './components/screens/OnboardingScreen';
import { ChatsScreen } from './components/screens/ChatsScreen';
import { RoomsScreen } from './components/screens/RoomsScreen';
import { DiscoverScreen } from './components/screens/DiscoverScreen';
import { LearnScreen } from './components/screens/LearnScreen';
import { ProfileScreen } from './components/screens/ProfileScreen';
import { SettingsScreen } from './components/screens/SettingsScreen';
import { AlertCircle, Languages, Lock, LogOut, RefreshCw, X } from 'lucide-react';
import { Button } from './components/common/Button';
import {
  canExecuteProtectedAppEffects,
  parseAuthActionFromUrl,
  ParsedAuthAction,
  resolveAuthGuardState,
  stripAuthActionParamsFromUrl,
} from './lib/authValidation';
import {
  FirestoreConversation,
  getOrCreateDirectConversation,
  subscribeToUserConversations,
  acknowledgeIncomingConversationsDelivered,
  checkMessagingPermission,
  computeTotalUnreadCount,
} from './lib/messagingService';
import { runAutomaticLifecycleReconciliation } from './lib/voiceRoomService';
import {
  markAllNotificationsAsRead,
  registerServiceWorkerAndPush,
  subscribeUserNotifications,
} from './lib/notificationService';
import {
  collectAllUnreadNotificationIds,
  computeUnseenNotificationSummary,
  loadSeenInvitationIds,
  saveSeenInvitationIds,
} from './lib/notificationUiHelpers';
import { subscribeIncomingConversationInvitations } from './lib/invitationService';
import { getLanguageCode } from './lib/languageUtils';
import { getLanguageByName } from './data/languages';
import { subscribeToIncomingCalls, FirestoreCall } from './lib/callService';
import { IncomingCallOverlay } from './components/common/IncomingCallOverlay';
import { realtimeWsClient } from './lib/realtimeWsClient';
import { WhatsAppCallModal } from './components/calling/WhatsAppCallModal';

function AppContent() {
  const {
    user,
    userProfile,
    loading,
    profileLoading,
    profileError,
    retryProfileSync,
    logout,
    updateProfileData,
  } = useAuth();

  const [activeAuthAction, setActiveAuthAction] = useState<ParsedAuthAction>(() =>
    parseAuthActionFromUrl()
  );
  const [authSubView, setAuthSubView] = useState<'auth' | 'forgot-password'>('auth');
  const [forgotPrefillEmail, setForgotPrefillEmail] = useState('');

  const VALID_APP_TABS: AppTab[] = ['chats', 'rooms', 'discover', 'learn', 'coach', 'profile', 'settings'];

  const [activeTab, setActiveTab] = useState<AppTab>(() => {
    try {
      const hash = window.location.hash.replace('#', '') as AppTab;
      if (VALID_APP_TABS.includes(hash)) {
        return hash;
      }
    } catch {
      // ignore
    }
    return 'chats';
  });

  const activeTabRef = useRef<AppTab>(activeTab);
  activeTabRef.current = activeTab;

  const previousTabBeforeCoachRef = useRef<AppTab>('learn');
  const [hasVisitedLearn, setHasVisitedLearn] = useState<boolean>(
    () => activeTab === 'learn' || activeTab === 'coach'
  );
  const [learnTabRequest, setLearnTabRequest] = useState<{
    tab: 'home' | 'progress' | 'coach';
    nonce: number;
  } | null>(() => (activeTab === 'coach' ? { tab: 'coach', nonce: 1 } : null));
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  const requestLearnSubTab = useCallback((tab: 'home' | 'progress' | 'coach') => {
    setHasVisitedLearn(true);
    setLearnTabRequest(prev => ({ tab, nonce: (prev?.nonce ?? 0) + 1 }));
  }, []);

  const handleTabChange = (tab: AppTab) => {
    setIsMobileSidebarOpen(false);
    if (tab === 'coach') {
      if (activeTab !== 'coach') {
        previousTabBeforeCoachRef.current = activeTab === 'settings' ? 'learn' : activeTab;
      }
      requestLearnSubTab('coach');
    } else if (tab === 'learn') {
      setHasVisitedLearn(true);
      if (activeTab === 'coach') {
        requestLearnSubTab('home');
      }
    }
    setActiveTab(tab);
    try {
      if (window.location.hash !== `#${tab}`) {
        window.history.pushState(null, '', `#${tab}`);
      }
    } catch {
      // ignore
    }
  };

  const handleOpenLearningProgress = () => {
    setIsMobileSidebarOpen(false);
    requestLearnSubTab('progress');
    setActiveTab('learn');
    try {
      if (window.location.hash !== '#learn') {
        window.history.pushState(null, '', '#learn');
      }
    } catch {
      // ignore
    }
  };

  const handleEnterCoachFromLearn = useCallback(() => {
    if (activeTabRef.current !== 'coach') {
      previousTabBeforeCoachRef.current = 'learn';
      setActiveTab('coach');
      try {
        if (window.location.hash !== '#coach') {
          window.history.pushState(null, '', '#coach');
        }
      } catch {
        // ignore
      }
    }
  }, []);

  const handleExitNixCoach = useCallback(() => {
    const returnTab = previousTabBeforeCoachRef.current;
    const targetTab: AppTab =
      returnTab && returnTab !== 'coach' ? returnTab : 'learn';
    if (targetTab === 'learn') {
      requestLearnSubTab('home');
    }
    setIsInNixCoach(false);
    setActiveTab(targetTab);
    try {
      if (window.location.hash !== `#${targetTab}`) {
        window.history.pushState(null, '', `#${targetTab}`);
      }
    } catch {
      // ignore
    }
  }, [requestLearnSubTab]);

  useEffect(() => {
    const syncUrlState = () => {
      try {
        const parsedAction = parseAuthActionFromUrl();
        if (parsedAction.mode && parsedAction.oobCode) {
          setActiveAuthAction(parsedAction);
        }
        const hash = window.location.hash.replace('#', '') as AppTab;
        if (VALID_APP_TABS.includes(hash)) {
          setIsMobileSidebarOpen(false);
          if (hash === 'coach') {
            requestLearnSubTab('coach');
          } else if (hash === 'learn') {
            requestLearnSubTab('home');
          }
          setActiveTab(hash);
        }
      } catch {
        // ignore
      }
    };

    window.addEventListener('popstate', syncUrlState);
    window.addEventListener('hashchange', syncUrlState);
    return () => {
      window.removeEventListener('popstate', syncUrlState);
      window.removeEventListener('hashchange', syncUrlState);
    };
  }, []);

  const [selectedConvId, setSelectedConvId] = useState<string | null>(null);
  const [selectedVoiceRoomId, setSelectedVoiceRoomId] = useState<string | null>(null);
  const [discoverRoomCategory, setDiscoverRoomCategory] = useState<string | null>(null);
  const [openCreateRoomSignal, setOpenCreateRoomSignal] = useState<number>(0);
  const [liveActiveRoomsCount, setLiveActiveRoomsCount] = useState<number>(0);
  const [isMobileChatThreadOpen, setIsMobileChatThreadOpen] = useState(false);
  const [isInActiveVoiceRoom, setIsInActiveVoiceRoom] = useState(false);
  const [isInNixCoach, setIsInNixCoach] = useState(false);
  const [mobileSettingsShell, setMobileSettingsShell] = useState<MobileShellOverride | null>(null);
  const [mobileLearnShell, setMobileLearnShell] = useState<MobileShellOverride | null>(null);
  const [mobileProfileShell, setMobileProfileShell] = useState<MobileShellOverride | null>(null);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [notifications, setNotifications] = useState<AppNotification[]>([]);
  const [incomingInvitations, setIncomingInvitations] = useState<ConversationInvitation[]>([]);
  const [seenInvitationIds, setSeenInvitationIds] = useState<Set<string>>(() => new Set());
  const [sessionNewNotifIds, setSessionNewNotifIds] = useState<Set<string>>(() => new Set());
  const [sessionNewInvIds, setSessionNewInvIds] = useState<Set<string>>(() => new Set());
  const [demoMode, setDemoMode] = useState(false);
  const [demoUserProfile, setDemoUserProfile] = useState<UserProfile>(defaultMockUserProfile);
  const [appNotice, setAppNotice] = useState<string | null>(null);
  const [sidebarLearningMetrics, setSidebarLearningMetrics] = useState<{
    todayMinutes: number;
    totalMinutes: number;
    streakDays: number;
  } | null>(null);

  const showAppNotice = (message: string) => {
    setAppNotice(message);
    setTimeout(() => {
      setAppNotice(prev => (prev === message ? null : prev));
    }, 4500);
  };

  // Deep-link voice room auto-join via URL query parameter (?room=ROOM_ID, /rooms/ROOM_ID, #rooms?room=ROOM_ID)
  useEffect(() => {
    try {
      const url = new URL(window.location.href);
      
      // 1. Check standard search parameters (?room= or ?roomId=)
      let roomParam = url.searchParams.get('room') || url.searchParams.get('roomId');

      // 2. Check hash-based parameters (e.g. #rooms?room=ID)
      if (!roomParam && url.hash.includes('?')) {
        const hashQuery = url.hash.split('?')[1];
        const hashParams = new URLSearchParams(hashQuery);
        roomParam = hashParams.get('room') || hashParams.get('roomId');
      }

      // 3. Check if ID is directly in the hash path (e.g. #rooms/ROOM_ID)
      if (!roomParam && url.hash.startsWith('#rooms/')) {
        roomParam = url.hash.replace('#rooms/', '').split('?')[0];
      }

      // 4. Check standard pathname (e.g. /rooms/ROOM_ID)
      if (!roomParam && url.pathname.includes('/rooms/')) {
        const parts = url.pathname.split('/rooms/');
        if (parts[1]) {
          roomParam = parts[1].split('/')[0].split('?')[0];
        }
      }

      if (roomParam && roomParam.length > 3) {
        console.log('[DeepLink]: Captured pending room ID:', roomParam);
        sessionStorage.setItem('pendingRoomId', roomParam);
        localStorage.setItem('pendingRoomId', roomParam);
        setSelectedVoiceRoomId(roomParam);
        setActiveTab('rooms');
        
        // Normalize the URL to #rooms?room=ROOM_ID so refresh retains the room without kicking the user
        try {
          window.history.replaceState(null, '', `/#rooms?room=${encodeURIComponent(roomParam)}`);
        } catch {}
      }
    } catch (err) {
      console.warn('[DeepLink]: Error parsing URL parameters:', err);
    }
  }, []);

  // Prevent any authenticated account (verified or unverified) from lingering in Demo Mode
  useEffect(() => {
    if (user && demoMode) {
      setDemoMode(false);
      setDemoUserProfile(defaultMockUserProfile);
      setConversations([]);
      setRooms([]);
      setCommunities([]);
    }
  }, [user, demoMode]);

  const canRunVerifiedEffects = canExecuteProtectedAppEffects({
    user,
    loading,
    demoMode,
  });

  // Resume room join ONLY after verified sign-in or unauthenticated demo preview
  useEffect(() => {
    const allowedToResume = canRunVerifiedEffects || (!user && demoMode && !loading);
    if (allowedToResume) {
      const pendingRoomId = sessionStorage.getItem('pendingRoomId') || localStorage.getItem('pendingRoomId');
      if (pendingRoomId) {
        setSelectedVoiceRoomId(pendingRoomId);
        setActiveTab('rooms');
        sessionStorage.removeItem('pendingRoomId');
        localStorage.removeItem('pendingRoomId');
      }
    }
  }, [canRunVerifiedEffects, user, demoMode, loading]);

  // Automatic voice room lifecycle reconciliation and Service Worker Push registration
  const [activeCall, setActiveCall] = useState<FirestoreCall | null>(null);
  const [activeCallSession, setActiveCallSession] = useState<{ call: FirestoreCall; isCaller: boolean } | null>(null);
  const activeCallSessionRef = useRef(activeCallSession);
  const handledCallIdsRef = useRef<Set<string>>(new Set());

  useEffect(() => {
    activeCallSessionRef.current = activeCallSession;
  }, [activeCallSession]);

  useEffect(() => {
    if (canRunVerifiedEffects && user?.uid) {
      runAutomaticLifecycleReconciliation(effectiveCurrentUser).catch(() => {});
      registerServiceWorkerAndPush(user.uid).catch(() => {});

      if (typeof window !== 'undefined' && 'Notification' in window && Notification.permission === 'default') {
        Notification.requestPermission().catch(() => {});
      }

      const handleIncoming = (call: FirestoreCall) => {
        if (!call || !call.id || handledCallIdsRef.current.has(call.id)) return;
        if (activeCallSessionRef.current?.call?.id === call.id) return;
        setActiveCall(call);

        if (typeof document !== 'undefined' && document.hidden) {
          if ('Notification' in window && Notification.permission === 'granted') {
            try {
              new Notification(`Incoming ${call.type === 'video' ? 'Video' : 'Voice'} Call`, {
                body: `${call.callerName} is calling you on NixTalk...`,
                icon: call.callerAvatar || '/favicon.ico',
                tag: `call-${call.id}`,
              });
            } catch {}
          }
        }
      };

      // Listen for incoming calls via Firestore & WebSocket simultaneously
      const unsubscribeCalls = subscribeToIncomingCalls(user.uid, handleIncoming);
      const unsubWsIncoming = realtimeWsClient.on('call_incoming', msg => {
        if (msg?.call && msg.call.status === 'incoming') {
          handleIncoming(msg.call as FirestoreCall);
        }
      });
      const unsubWsCallStatus = realtimeWsClient.on('call_status', msg => {
        if (!msg?.callId) return;
        if (msg.status === 'declined' || msg.status === 'ended' || msg.status === 'missed') {
          handledCallIdsRef.current.add(msg.callId);
          setActiveCall(prev => (prev?.id === msg.callId ? null : prev));
        }
      });

      return () => {
        unsubscribeCalls();
        unsubWsIncoming();
        unsubWsCallStatus();
      };
    }
  }, [canRunVerifiedEffects, user?.uid]);

  const handleAcceptCall = (call: FirestoreCall) => {
    handledCallIdsRef.current.add(call.id);
    setActiveCall(null);
    setActiveCallSession({
      call: { ...call, status: 'accepted' },
      isCaller: false,
    });
  };

  const handleDeclineCall = () => {
    if (activeCall?.id) {
      handledCallIdsRef.current.add(activeCall.id);
    }
    setActiveCall(null);
  };

  // App-level state for conversations, rooms, communities, real unread badge
  const [conversations, setConversations] = useState<Conversation[]>(() => demoMode ? initialConversations : []);
  const [firestoreConversations, setFirestoreConversations] = useState<FirestoreConversation[]>([]);
  const [conversationsLoaded, setConversationsLoaded] = useState<boolean>(false);
  const [conversationsError, setConversationsError] = useState<string | null>(null);
  const [liveUnreadCount, setLiveUnreadCount] = useState<number>(0);
  const [rooms, setRooms] = useState<VoiceRoom[]>(() => (demoMode ? initialVoiceRooms : []));
  const [communities, setCommunities] = useState<Community[]>(() =>
    demoMode ? initialCommunities : []
  );

  // Global Firestore conversation, notification, and invitation listeners — STRICTLY verified users only
  useEffect(() => {
    if (!canRunVerifiedEffects || !user?.uid) {
      setLiveUnreadCount(0);
      setFirestoreConversations([]);
      setNotifications([]);
      setIncomingInvitations([]);
      setConversationsLoaded(false);
      setConversationsError(null);
      return;
    }

    setConversationsLoaded(false);
    setConversationsError(null);

    const unsubConvs = subscribeToUserConversations(
      user.uid,
      (fsConvs) => {
        setFirestoreConversations(fsConvs);
        setConversationsLoaded(true);
        setConversationsError(null);
        const unreadSum = computeTotalUnreadCount(fsConvs, user.uid);
        setLiveUnreadCount(unreadSum);
        acknowledgeIncomingConversationsDelivered(user.uid, fsConvs).catch(() => {});
      },
      (err) => {
        console.error('Failed to subscribe to conversations:', err);
        setConversationsError('Unable to load conversations.');
        setConversationsLoaded(true);
      }
    );

    const unsubNotifs = subscribeUserNotifications(
      user.uid,
      items => setNotifications(items),
      () => {}
    );

    const unsubInvitations = subscribeIncomingConversationInvitations(
      user.uid,
      items => setIncomingInvitations(items.filter(i => i.status === 'pending')),
      () => {}
    );

    const handleOnline = () => {
      // Trigger status refresh when coming back online
    };
    window.addEventListener('online', handleOnline);

    return () => {
      unsubConvs();
      unsubNotifs();
      unsubInvitations();
      window.removeEventListener('online', handleOnline);
    };
  }, [canRunVerifiedEffects, user?.uid]);

  useEffect(() => {
    setSeenInvitationIds(loadSeenInvitationIds(user?.uid));
  }, [user?.uid]);

  const notificationUiSummary = useMemo(
    () =>
      computeUnseenNotificationSummary({
        notifications,
        incomingInvitations,
        seenInvitationIds,
        isNotificationsOpen,
      }),
    [notifications, incomingInvitations, seenInvitationIds, isNotificationsOpen]
  );

  // When the user opens the Notification Center (and while it remains open), mark displayed alerts & invitations
  // as seen/read immediately so the bell stops shaking and the badge never retains stale numbers like "6".
  useEffect(() => {
    if (!isNotificationsOpen) {
      setSessionNewNotifIds(new Set());
      setSessionNewInvIds(new Set());
      return;
    }

    const unreadIds = collectAllUnreadNotificationIds(notifications);
    const unseenInvs = incomingInvitations
      .map(i => i.id)
      .filter(id => !seenInvitationIds.has(id));

    if (unreadIds.length > 0) {
      setSessionNewNotifIds(prev => {
        const next = new Set(prev);
        unreadIds.forEach(id => next.add(id));
        return next;
      });
      setNotifications(prev => prev.map(n => (n.read ? n : { ...n, read: true })));
      if (user?.uid && !demoMode) {
        markAllNotificationsAsRead(user.uid, unreadIds).catch(() => {});
      }
    }

    if (unseenInvs.length > 0) {
      setSessionNewInvIds(prev => {
        const next = new Set(prev);
        unseenInvs.forEach(id => next.add(id));
        return next;
      });
      setSeenInvitationIds(prev => {
        const next = new Set(prev);
        unseenInvs.forEach(id => next.add(id));
        if (user?.uid) {
          saveSeenInvitationIds(user.uid, next);
        }
        return next;
      });
    }
  }, [isNotificationsOpen, notifications, incomingInvitations, seenInvitationIds, user?.uid, demoMode]);

  // Active current user profile (synced from real Firestore userProfile, or mock ONLY if demoMode)
  const effectiveCurrentUser: UserProfile = user
    ? (() => {
        const nativeName = userProfile?.nativeLanguages?.[0] || 'English';
        const learningName = userProfile?.learningLanguages?.[0] || 'Spanish';
        const nativeCode = userProfile?.nativeLanguageCode || getLanguageCode(nativeName);
        const targetCode = userProfile?.targetLanguageCode || getLanguageCode(learningName);
        const nativeLangObj = getLanguageByName(nativeName);

        return {
          ...userProfile,
          uid: user.uid,
          id: user.uid,
          email: user.email || '',
          displayName: userProfile?.displayName || user.displayName || 'Learner',
          name: userProfile?.displayName || user.displayName || 'Learner',
          photoURL: userProfile?.photoURL !== undefined ? userProfile.photoURL : (user.photoURL || ''),
          avatar: userProfile?.photoURL !== undefined ? userProfile.photoURL : (user.photoURL || ''),
          bio: userProfile?.bio || '',
          countryCode: userProfile?.countryCode || 'PK',
          countryName: userProfile?.countryName || 'Pakistan',
          countryFlag: userProfile?.countryFlag || '🇵🇰',
          nativeLanguages: userProfile?.nativeLanguages || [nativeName],
          learningLanguages: userProfile?.learningLanguages || [learningName],
          nativeLanguageCode: nativeCode,
          targetLanguageCode: targetCode,
          primaryLearningGoal: userProfile?.primaryLearningGoal || (userProfile?.learningGoals?.[0] || 'Conversation'),
          proficiencyLevels: userProfile?.proficiencyLevels || { [learningName]: 'A1' },
          learningGoals: userProfile?.learningGoals || ['Conversation'],
          interests: userProfile?.interests || ['Culture'],
          hoursSpoken: userProfile?.hoursSpoken || 0,
          streakDays: typeof userProfile?.streakDays === 'number' ? userProfile.streakDays : 0,
          diamondsBalance: userProfile?.spendableDiamondBalance ?? userProfile?.diamondsBalance ?? 0,
          socialLinks: userProfile?.socialLinks,
          onboardingCompleted: Boolean(userProfile?.onboardingCompleted),
          messagePrivacy: userProfile?.messagePrivacy || 'mutual_followers',
          profileVisibility: userProfile?.profileVisibility || 'public',
          sendReadReceipts: userProfile?.sendReadReceipts !== false,
          showOnlineStatus: userProfile?.showOnlineStatus !== false,
          aiProcessing: userProfile?.aiProcessing !== false,
          nativeLanguage: {
            language: nativeName,
            code: nativeCode,
            flag: nativeLangObj?.flag || '🌐',
            level: 'Native',
            isNative: true,
          },
        };
      })()
    : demoMode
    ? demoUserProfile
    : {
        uid: '',
        id: '',
        email: '',
        displayName: '',
        name: '',
        photoURL: '',
        avatar: '',
        bio: '',
        countryCode: 'US',
        countryName: 'United States',
        countryFlag: '🇺🇸',
        nativeLanguages: ['English'],
        learningLanguages: ['Spanish'],
        proficiencyLevels: { Spanish: 'A1' },
        learningGoals: [],
        interests: [],
        hoursSpoken: 0,
        streakDays: 0,
        diamondsBalance: 0,
        onboardingCompleted: false,
      };

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const root = document.documentElement;
    const size = effectiveCurrentUser.textSize || 'normal';
    if (size === 'normal') {
      root.removeAttribute('data-text-size');
    } else {
      root.setAttribute('data-text-size', size);
    }
    if (effectiveCurrentUser.reducedMotion) {
      root.classList.add('reduce-motion');
    } else {
      root.classList.remove('reduce-motion');
    }
  }, [effectiveCurrentUser.textSize, effectiveCurrentUser.reducedMotion]);

  // Total unread messages count (real Firestore count when logged in, mock count in demo mode)
  const totalUnreadCount = user && !demoMode
    ? liveUnreadCount
    : conversations.reduce((acc, c) => acc + c.unreadCount, 0);

  // Handler: Send a new message inside a conversation
  const handleSendMessage = (conversationId: string, content: string) => {
    const now = new Date();
    const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    setConversations(prev => {
      return prev.map(conv => {
        if (conv.id === conversationId) {
          const newMsg = {
            id: `msg_${Date.now()}`,
            senderId: effectiveCurrentUser.uid || 'user_current',
            senderName: effectiveCurrentUser.displayName || effectiveCurrentUser.name || 'You',
            senderAvatar: effectiveCurrentUser.photoURL || effectiveCurrentUser.avatar || '',
            content,
            timestamp: timeString,
            isOutgoing: true,
            status: 'sent' as const,
          };
          return {
            ...conv,
            lastMessage: content,
            lastMessageTime: timeString,
            messages: [...conv.messages, newMsg],
          };
        }
        return conv;
      });
    });
  };

  // Handler: Start chat with a user (from Discover or New Chat modal)
  const handleStartChatWithUser = async (targetUser: {
    uid?: string;
    name: string;
    avatar: string;
    language: string;
    flag: string;
    email?: string;
  }) => {
    if (user && targetUser.uid && targetUser.uid !== user.uid) {
      try {
        const perm = await checkMessagingPermission(targetUser.uid);
        if (!perm.allowed) {
          showAppNotice(
            perm.reason ||
              'You cannot view chats, send messages, or call this user due to their privacy settings.'
          );
          return;
        }

        const convId = await getOrCreateDirectConversation(
          {
            uid: user.uid,
            displayName: effectiveCurrentUser.displayName || effectiveCurrentUser.name || 'Learner',
            photoURL: effectiveCurrentUser.photoURL || effectiveCurrentUser.avatar || '',
            email: user.email || '',
            nativeLanguage: effectiveCurrentUser.nativeLanguages?.[0] || 'English',
          },
          {
            uid: targetUser.uid,
            displayName: targetUser.name,
            photoURL: targetUser.avatar,
            email: targetUser.email || '',
            nativeLanguage: targetUser.language,
          }
        );
        setSelectedConvId(convId);
        setActiveTab('chats');
        return;
      } catch (err: any) {
        showAppNotice(err?.message || 'Unable to start direct conversation due to privacy restrictions.');
        return;
      }
    }

    // Fallback for demo mode
    const existing = conversations.find(c => c.name.toLowerCase() === targetUser.name.toLowerCase());
    if (existing) {
      setSelectedConvId(existing.id);
      setActiveTab('chats');
      return;
    }

    const newId = `conv_${Date.now()}`;
    const newConv: Conversation = {
      id: newId,
      name: targetUser.name,
      avatar: targetUser.avatar,
      isGroup: false,
      targetLanguage: targetUser.language,
      languageFlag: targetUser.flag,
      lastMessage: 'Conversation started! Say hi to your new language partner.',
      lastMessageTime: 'Just now',
      unreadCount: 0,
      isOnline: true,
      topic: `${targetUser.language} Language Practice`,
      messages: [
        {
          id: `msg_init_${Date.now()}`,
          senderId: 'system',
          senderName: 'NixTalk',
          senderAvatar: '',
          content: `You connected with ${targetUser.name}! Practice speaking in ${targetUser.language}.`,
          timestamp: 'Just now',
          isOutgoing: false,
          status: 'read',
        },
      ],
    };

    setConversations([newConv, ...conversations]);
    setSelectedConvId(newId);
    setActiveTab('chats');
  };

  // Handler: Create a new Voice Room
  const handleCreateRoom = (roomData: {
    title: string;
    topic: string;
    language: string;
    level: VoiceRoom['level'];
    maxParticipants: number;
  }) => {
    const flagMap: Record<string, string> = {
      Spanish: '🇪🇸',
      Japanese: '🇯🇵',
      English: '🇬🇧',
      French: '🇫🇷',
      German: '🇩🇪',
    };

    const newRoom: VoiceRoom = {
      id: `room_${Date.now()}`,
      title: roomData.title,
      topic: roomData.topic,
      language: roomData.language,
      languageFlag: flagMap[roomData.language] || '🌐',
      level: roomData.level,
      host: {
        id: effectiveCurrentUser.uid || 'user_current',
        name: effectiveCurrentUser.displayName || effectiveCurrentUser.name || 'You',
        avatar: effectiveCurrentUser.photoURL || effectiveCurrentUser.avatar || '',
        isNative: false,
      },
      participantsCount: 1,
      maxParticipants: roomData.maxParticipants,
      speakersCount: 1,
      tags: ['Conversation', roomData.language],
      speakers: [
        {
          id: effectiveCurrentUser.uid || 'user_current',
          name: `${effectiveCurrentUser.displayName || effectiveCurrentUser.name || 'You'} (Host)`,
          avatar: effectiveCurrentUser.photoURL || effectiveCurrentUser.avatar || '',
          role: 'host',
          isMuted: false,
          isSpeaking: false,
          nativeLang: effectiveCurrentUser.nativeLanguages?.[0] || 'English',
          learningLang: roomData.language,
        },
      ],
      listeners: [],
      messages: [],
    };

    setRooms([newRoom, ...rooms]);
  };

  // Handler: Join / Leave community
  const handleToggleJoinCommunity = (communityId: string) => {
    setCommunities(prev =>
      prev.map(c => {
        if (c.id === communityId) {
          const nextState = !c.isJoined;
          return {
            ...c,
            isJoined: nextState,
            membersCount: nextState ? c.membersCount + 1 : Math.max(0, c.membersCount - 1),
          };
        }
        return c;
      })
    );
  };

  // Handler: Update profile in Cloud Firestore (or local demo state in Preview Mode)
  const handleUpdateProfile = async (updated: Partial<UserProfile>) => {
    if (user) {
      await updateProfileData(updated);
      return;
    }
    if (demoMode) {
      setDemoUserProfile(prev => {
        const nextNative = updated.nativeLanguages || prev.nativeLanguages;
        const nextLearning = updated.learningLanguages || prev.learningLanguages;
        const nextNativeName = nextNative?.[0] || 'English';
        const nextLearningName = nextLearning?.[0] || 'Spanish';
        const nextNativeCode = updated.nativeLanguageCode || getLanguageCode(nextNativeName);
        const nextTargetCode = updated.targetLanguageCode || getLanguageCode(nextLearningName);
        const nativeLangObj = getLanguageByName(nextNativeName);
        return {
          ...prev,
          ...updated,
          displayName: updated.displayName ?? prev.displayName,
          name: updated.displayName ?? updated.name ?? prev.name,
          photoURL: updated.photoURL !== undefined ? updated.photoURL : prev.photoURL,
          avatar:
            updated.avatar !== undefined
              ? updated.avatar
              : updated.photoURL !== undefined
              ? updated.photoURL
              : prev.avatar,
          nativeLanguages: nextNative,
          learningLanguages: nextLearning,
          nativeLanguageCode: nextNativeCode,
          targetLanguageCode: nextTargetCode,
          nativeLanguage: {
            language: nextNativeName,
            code: nextNativeCode,
            flag: nativeLangObj?.flag || '🌐',
            level: 'Native',
            isNative: true,
          },
        };
      });
    }
  };

  // Handler: Reset mock data (Demo Preview Mode only)
  const handleResetData = () => {
    if (!demoMode) return;
    setConversations(initialConversations);
    setRooms(initialVoiceRooms);
    setCommunities(initialCommunities);
  };

  const handleSignOut = async () => {
    setDemoMode(false);
    setDemoUserProfile(defaultMockUserProfile);
    setConversations([]);
    setRooms([]);
    setCommunities([]);
    setDiscoverRoomCategory(null);
    setLiveActiveRoomsCount(0);
    setAuthSubView('auth');
    await logout();
  };

  const clearAuthActionState = (nextSubView: 'auth' | 'forgot-password' = 'auth') => {
    stripAuthActionParamsFromUrl();
    setActiveAuthAction({ mode: null, oobCode: null, continueUrl: null });
    setAuthSubView(nextSubView);
  };

  const guardState = resolveAuthGuardState({
    loading,
    profileLoading,
    user,
    userProfile,
    profileError,
    demoMode,
    activeAction: activeAuthAction,
  });

  // 1. Firebase Auth Action Link Screen (?mode=resetPassword|verifyEmail&oobCode=...)
  if (guardState === 'action') {
    return (
      <ResetPasswordScreen
        action={activeAuthAction}
        isSignedIn={Boolean(user)}
        onDoneToLogin={() => clearAuthActionState('auth')}
        onVerifiedContinue={() => clearAuthActionState('auth')}
        onRequestNewReset={() => clearAuthActionState('forgot-password')}
      />
    );
  }

  // 2. Loading / Auth State Checking Screen
  if (guardState === 'loading') {
    return (
      <div className="min-h-screen bg-[#F7F6FF] dark:bg-[#100D2B] flex flex-col items-center justify-center p-4">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-[#7958F5] to-[#3878F6] flex items-center justify-center text-white shadow-xl shadow-[#7958F5]/30 mb-4 animate-bounce">
          <Languages className="w-8 h-8" />
        </div>
        <h2 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">
          NixTalk
        </h2>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
          Loading secure session...
        </p>
      </div>
    );
  }

  // 3. Authenticated but Unverified: Strict Verification Gate (NEVER enters app or demo mode)
  if (guardState === 'unverified') {
    return <EmailVerificationPendingScreen />;
  }

  // 4. Unauthenticated: Forgot Password or Login/Register Screen
  if (guardState === 'unauthenticated') {
    if (authSubView === 'forgot-password') {
      return (
        <ForgotPasswordScreen
          initialEmail={forgotPrefillEmail}
          onBackToLogin={() => setAuthSubView('auth')}
        />
      );
    }
    return (
      <AuthScreen
        onExploreDemo={() => {
          setConversations(initialConversations);
          setRooms(initialVoiceRooms);
          setCommunities(initialCommunities);
          setDemoUserProfile(defaultMockUserProfile);
          setDemoMode(true);
        }}
        onForgotPassword={prefill => {
          setForgotPrefillEmail(prefill || '');
          setAuthSubView('forgot-password');
        }}
      />
    );
  }

  // 5. Verified User Profile Sync Failure Recovery Screen
  if (guardState === 'profile_error') {
    return (
      <div className="min-h-screen bg-[#F7F6FF] dark:bg-[#100D2B] text-slate-900 dark:text-slate-100 flex flex-col justify-center items-center p-4">
        <div className="w-full max-w-md bg-white dark:bg-[#18143F] rounded-3xl border border-slate-200 dark:border-[#2B2363] shadow-xl p-6 sm:p-8 text-center space-y-4">
          <div className="w-14 h-14 rounded-2xl bg-rose-500/10 text-rose-600 dark:text-rose-400 flex items-center justify-center mx-auto">
            <AlertCircle className="w-7 h-7" />
          </div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            Unable to Load Your Profile
          </h2>
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            {profileError || 'We could not connect to your NixTalk profile right now. Please try again.'}
          </p>
          <div className="space-y-2.5 pt-2">
            <Button
              type="button"
              variant="primary"
              size="md"
              className="w-full justify-center min-h-[44px]"
              leftIcon={<RefreshCw className="w-4 h-4" />}
              onClick={() => void retryProfileSync()}
            >
              Retry Loading Profile
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="w-full justify-center min-h-[44px]"
              leftIcon={<LogOut className="w-4 h-4" />}
              onClick={handleSignOut}
            >
              Sign Out
            </Button>
          </div>
        </div>
      </div>
    );
  }

  // 6. Authenticated & Verified, awaiting onboarding
  if (guardState === 'onboarding') {
    return <OnboardingScreen />;
  }

  // 4. Authenticated & Onboarded (or Demo Preview): Main Protected Application
  const handleJoinVoiceRoomFromDiscover = (roomId: string) => {
    setSelectedVoiceRoomId(roomId);
    handleTabChange('rooms');
  };

  const handleOpenRoomsFromDiscover = (categoryName?: string, roomId?: string) => {
    if (categoryName) {
      setDiscoverRoomCategory(categoryName);
    } else {
      setDiscoverRoomCategory(null);
    }
    if (roomId) {
      setSelectedVoiceRoomId(roomId);
    }
    handleTabChange('rooms');
  };

  const isImmersiveMobile =
    (activeTab === 'chats' && isMobileChatThreadOpen) ||
    (activeTab === 'rooms' && isInActiveVoiceRoom);

  const activeMobileOverride: MobileShellOverride | null =
    activeTab === 'settings'
      ? mobileSettingsShell || {
          title: 'Settings',
          showBack: true,
          hideBottomNav: true,
          hideUtilityActions: true,
          onBack: () => handleTabChange('profile'),
        }
      : activeTab === 'learn'
      ? mobileLearnShell
      : activeTab === 'profile'
      ? mobileProfileShell
      : null;

  const isDedicatedNixCoach = activeTab === 'coach' || (activeTab === 'learn' && isInNixCoach);

  const hideMobileBottomNav =
    isImmersiveMobile ||
    isDedicatedNixCoach ||
    activeTab === 'settings' ||
    Boolean(activeMobileOverride?.hideBottomNav);

  return (
    <div className="h-[100dvh] overflow-hidden bg-[#F8FAFC] dark:bg-[#100D2B] text-[#25213D] dark:text-slate-100 flex flex-col antialiased">
      {/* Non-blocking app-wide privacy/action notification pill */}
      {appNotice && (
        <div className="fixed top-4 right-4 left-4 sm:left-auto z-[80] sm:max-w-sm bg-[#25213D] dark:bg-[#1E1850] text-white border border-amber-500/40 px-4 py-3 rounded-2xl shadow-2xl flex items-start gap-2.5 text-xs animate-in fade-in slide-in-from-top-2">
          <Lock className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
          <span className="flex-1 leading-relaxed">{appNotice}</span>
          <button
            type="button"
            onClick={() => setAppNotice(null)}
            className="text-slate-400 hover:text-white cursor-pointer p-2 -my-1 -mr-1.5 min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg"
            aria-label="Dismiss notification"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Real-time Room & Handshake Invitations Banner */}
      <RoomInvitationsBanner
        currentUserId={user?.uid || ''}
        onAcceptRoom={handleJoinVoiceRoomFromDiscover}
      />

      <div className="flex-1 flex min-h-0 overflow-hidden">
        {/* Desktop Left Sidebar + Mobile Slide-Over Drawer (replaced by dedicated NixCoach sidebar when active) */}
        {!isDedicatedNixCoach && (
          <Sidebar
            activeTab={activeTab}
            onTabChange={handleTabChange}
            currentUser={effectiveCurrentUser}
            unreadMessagesCount={totalUnreadCount}
            unreadNotificationsCount={notificationUiSummary.unseenCount}
            shouldShakeBell={notificationUiSummary.shouldShakeBell}
            activeRoomsCount={liveActiveRoomsCount}
            todayLearningMinutes={sidebarLearningMetrics?.todayMinutes ?? 0}
            totalPracticeMinutes={sidebarLearningMetrics?.totalMinutes}
            learningStreakDays={sidebarLearningMetrics?.streakDays}
            mobileOpen={isMobileSidebarOpen}
            onCloseMobile={() => setIsMobileSidebarOpen(false)}
            onOpenProgress={handleOpenLearningProgress}
            onOpenSettings={() => handleTabChange('settings')}
            onOpenNotifications={() => {
              setIsMobileSidebarOpen(false);
              setIsNotificationsOpen(true);
            }}
          />
        )}

        {/* Main Application Area */}
        <main
          className={`flex-1 flex flex-col min-w-0 min-h-0 overflow-hidden ${
            hideMobileBottomNav ? 'pb-0' : 'pb-[calc(3.75rem+env(safe-area-inset-bottom,0px))] md:pb-0'
          }`}
        >
          {/* Mobile Top Header (hidden during immersive full-screen mobile thread/room or dedicated NixCoach) */}
          {!isImmersiveMobile && !isDedicatedNixCoach && (
            <MobileTopBar
              activeTab={activeTab}
              titleOverride={activeMobileOverride?.title}
              subtitleOverride={activeMobileOverride?.subtitle}
              rightAction={activeMobileOverride?.rightAction}
              onBack={activeMobileOverride?.showBack ? activeMobileOverride.onBack : undefined}
              onOpenMenu={() => setIsMobileSidebarOpen(true)}
              hideUtilityActions={activeMobileOverride?.hideUtilityActions}
              unreadNotificationsCount={notificationUiSummary.unseenCount}
              shouldShakeBell={notificationUiSummary.shouldShakeBell}
              onOpenNotifications={() => setIsNotificationsOpen(true)}
            />
          )}

          {/* Screen Content */}
          <div className="flex-1 flex min-h-0 overflow-hidden">
            <div className={activeTab === 'chats' ? 'flex-1 flex h-full min-h-0 overflow-hidden' : 'hidden'}>
              <ChatsScreen
                currentUser={effectiveCurrentUser}
                initialConversations={conversations}
                externalConversations={user && !demoMode ? firestoreConversations : undefined}
                externalConversationsLoaded={user && !demoMode ? conversationsLoaded : undefined}
                externalConversationsError={user && !demoMode ? conversationsError : undefined}
                selectedConversationId={selectedConvId}
                onClearSelectedConversation={() => setSelectedConvId(null)}
                onJoinRoom={handleJoinVoiceRoomFromDiscover}
                onTabChange={handleTabChange}
                onMobileViewChange={view => setIsMobileChatThreadOpen(view === 'chat')}
              />
            </div>

            <div className={activeTab === 'rooms' ? 'flex-1 flex h-full min-h-0 overflow-hidden' : 'hidden'}>
              <RoomsScreen
                rooms={demoMode ? rooms : []}
                currentUser={effectiveCurrentUser}
                selectedRoomId={selectedVoiceRoomId}
                onClearSelectedRoom={() => setSelectedVoiceRoomId(null)}
                initialCategoryFilter={discoverRoomCategory}
                onClearCategoryFilter={() => setDiscoverRoomCategory(null)}
                openCreateModalSignal={openCreateRoomSignal}
                onActiveRoomsCountChange={setLiveActiveRoomsCount}
                onCreateRoom={handleCreateRoom}
                onStartChatWithUser={handleStartChatWithUser}
                onActiveRoomChange={setIsInActiveVoiceRoom}
              />
            </div>

            {activeTab === 'discover' && (
              <DiscoverScreen
                currentUser={effectiveCurrentUser}
                users={demoMode ? initialDiscoverUsers : []}
                onStartChatWithUser={handleStartChatWithUser}
                onJoinRoom={handleJoinVoiceRoomFromDiscover}
                onBrowseRoomsByCategory={categoryName => handleOpenRoomsFromDiscover(categoryName)}
                onCreateRoomFromDiscover={() => {
                  setOpenCreateRoomSignal(prev => prev + 1);
                  handleTabChange('rooms');
                }}
              />
            )}

            {(hasVisitedLearn || activeTab === 'learn' || activeTab === 'coach') && (
              <div
                className={
                  activeTab === 'learn' || activeTab === 'coach'
                    ? 'flex-1 flex h-full min-h-0 overflow-hidden'
                    : 'hidden'
                }
              >
                <LearnScreen
                  currentUser={effectiveCurrentUser}
                  isActiveView={activeTab === 'learn' || activeTab === 'coach'}
                  externalTabRequest={learnTabRequest}
                  onLearningMetricsChange={setSidebarLearningMetrics}
                  onMobileShellStateChange={setMobileLearnShell}
                  onNixCoachActiveChange={setIsInNixCoach}
                  onRequestEnterCoach={handleEnterCoachFromLearn}
                  onRequestExitCoach={handleExitNixCoach}
                  unreadNotificationsCount={notificationUiSummary.unseenCount}
                  shouldShakeBell={notificationUiSummary.shouldShakeBell}
                  onOpenNotifications={() => setIsNotificationsOpen(true)}
                  onOpenProfile={() => handleTabChange('profile')}
                />
              </div>
            )}

            {activeTab === 'profile' && (
              <ProfileScreen
                currentUser={effectiveCurrentUser}
                onUpdateProfile={handleUpdateProfile}
                onOpenSettings={() => handleTabChange('settings')}
                onSignOut={handleSignOut}
                onMobileShellStateChange={setMobileProfileShell}
              />
            )}

            {activeTab === 'settings' && (
              <SettingsScreen
                currentUser={effectiveCurrentUser}
                onUpdateProfile={handleUpdateProfile}
                onOpenProfile={() => handleTabChange('profile')}
                onResetData={handleResetData}
                onSignOut={handleSignOut}
                onMobileShellStateChange={setMobileSettingsShell}
              />
            )}
          </div>
        </main>
      </div>

      {/* Mobile Bottom Navigation Bar (hidden inside immersive active chat / active voice room / deep settings / AI chat) */}
      {!hideMobileBottomNav && (
        <MobileBottomNav
          activeTab={activeTab}
          onTabChange={handleTabChange}
          unreadCount={totalUnreadCount}
        />
      )}

      {/* Real-Time Notification & Invitation Center */}
      <NotificationCenterModal
        isOpen={isNotificationsOpen}
        onClose={() => setIsNotificationsOpen(false)}
        currentUser={effectiveCurrentUser}
        notifications={notifications}
        incomingInvitations={incomingInvitations}
        newlyViewedNotificationIds={sessionNewNotifIds}
        newlyViewedInvitationIds={sessionNewInvIds}
        onOpenConversation={convId => {
          setSelectedConvId(convId);
          handleTabChange('chats');
        }}
      />

      {/* Real-Time Incoming Call Overlay */}
      {activeCall && !activeCallSession && (
        <IncomingCallOverlay
          call={activeCall}
          onAccept={handleAcceptCall}
          onDecline={handleDeclineCall}
        />
      )}

      {/* Real-Time WhatsApp Call Modal (WebRTC PeerConnection) */}
      {activeCallSession && (
        <WhatsAppCallModal
          call={activeCallSession.call}
          isCaller={activeCallSession.isCaller}
          currentUser={effectiveCurrentUser}
          onClose={() => setActiveCallSession(null)}
        />
      )}
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </ThemeProvider>
  );
}
