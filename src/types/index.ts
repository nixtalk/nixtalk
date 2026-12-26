/**
 * NixTalk Type Definitions
 * Connect. Speak. Learn.
 */

export type AppTab = 'chats' | 'rooms' | 'discover' | 'learn' | 'coach' | 'profile' | 'settings';

export type LanguageCode = 'es' | 'en' | 'ja' | 'fr' | 'de' | 'zh' | 'ko' | 'it' | 'pt';

export type ProficiencyLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2' | 'Native';

export interface UserLanguage {
  language: string;
  code: string;
  flag: string;
  level: ProficiencyLevel;
  isNative?: boolean;
}

export interface SocialLinkItem {
  handle: string;
  url: string;
}

export interface UserSocialLinks {
  youtube?: SocialLinkItem;
  instagram?: SocialLinkItem;
  tiktok?: SocialLinkItem;
}

export type MessagePrivacyPolicy =
  | 'mutual_followers'
  | 'following'
  | 'followers'
  | 'followers_only'
  | 'everyone'
  | 'nobody';

export function normalizeMessagePrivacyPolicy(
  policy?: string | null
): 'mutual_followers' | 'following' | 'followers' | 'everyone' | 'nobody' {
  if (!policy) return 'mutual_followers';
  if (policy === 'followers_only' || policy === 'followers') return 'followers';
  if (
    policy === 'everyone' ||
    policy === 'nobody' ||
    policy === 'mutual_followers' ||
    policy === 'following'
  ) {
    return policy;
  }
  return 'mutual_followers';
}

export type CommunicationPermissionStatus =
  | 'allowed'
  | 'invitation_required'
  | 'follow_required'
  | 'blocked'
  | 'permission_revoked'
  | 'recipient_restricted';

export type ConversationInvitationStatus =
  | 'pending'
  | 'accepted'
  | 'declined'
  | 'cancelled'
  | 'expired'
  | 'revoked';

export interface ConversationInvitation {
  id: string;
  pairId: string;
  participantUids?: string[];
  senderId: string;
  senderName: string;
  senderAvatar?: string;
  recipientId: string;
  recipientName: string;
  recipientAvatar?: string;
  message: string;
  status: ConversationInvitationStatus;
  conversationId?: string;
  createdAt?: any;
  updatedAt?: any;
  respondedAt?: any;
  revokedAt?: any;
  revokedBy?: string;
  expiresAt: number;
}

export interface ConversationPermission {
  id: string; // pairId: `${sortedUidA}_${sortedUidB}`
  userA: string;
  userB: string;
  participantUids: string[];
  grantedBy: string;
  grantedTo: string;
  invitationId: string;
  status: 'active' | 'revoked';
  createdAt?: any;
  updatedAt?: any;
  revokedAt?: any;
  revokedBy?: string;
}

export type AppNotificationType =
  | 'conversation_invitation'
  | 'invitation_accepted'
  | 'invitation_declined'
  | 'invitation_cancelled'
  | 'permission_revoked'
  | 'private_message'
  | 'group_invitation'
  | 'group_join_request'
  | 'group_update'
  | 'disappearing_messages'
  | 'session_ended'
  | 'room_rescheduled'
  | 'room_cancelled';

export interface AppNotification {
  id: string;
  recipientId: string;
  senderId: string;
  senderName: string;
  senderAvatar?: string;
  type: AppNotificationType;
  title: string;
  body: string;
  invitationId?: string;
  conversationId?: string;
  groupId?: string;
  read: boolean;
  dedupeKey?: string;
  createdAt?: any;
  readAt?: any;
}

export type ScreenShareAudioMode =
  | 'screen_only'
  | 'screen_system_audio'
  | 'screen_mic'
  | 'screen_system_and_mic';

export type GroupRole = 'owner' | 'admin' | 'moderator' | 'member';

export interface GroupDiscoverySettings {
  allowMemberSuggestions: boolean;
  allowFollowerDiscovery: boolean;
  allowUsernameDiscovery: boolean;
  allowGroupInvitations: boolean;
  requireJoinApproval: boolean;
}

export const DEFAULT_GROUP_DISCOVERY_SETTINGS: GroupDiscoverySettings = {
  allowMemberSuggestions: true,
  allowFollowerDiscovery: true,
  allowUsernameDiscovery: true,
  allowGroupInvitations: true,
  requireJoinApproval: false,
};

export interface GroupPermissions {
  whoCanJoin: 'open' | 'approval' | 'invite_only';
  whoCanAddMembers: 'everyone' | 'admins_only' | 'owner_only';
  whoCanSendMessages: 'everyone' | 'moderators_plus' | 'admins_only';
  whoCanEditInfo: 'admins_only' | 'owner_only';
}

export const DEFAULT_GROUP_PERMISSIONS: GroupPermissions = {
  whoCanJoin: 'approval',
  whoCanAddMembers: 'admins_only',
  whoCanSendMessages: 'everyone',
  whoCanEditInfo: 'admins_only',
};

export interface GroupInviteLink {
  code: string;
  groupId: string;
  groupName: string;
  createdBy: string;
  createdByName?: string;
  createdAt?: any;
  expiresAt: number | null; // epoch ms or null
  maxUses: number | null; // null = unlimited
  usesCount: number;
  revoked: boolean;
}

export interface GroupJoinRequest {
  id: string;
  groupId: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  status: 'pending' | 'approved' | 'declined';
  viaCode?: string;
  createdAt?: any;
  reviewedAt?: any;
  reviewedBy?: string;
}

export interface TemporarySessionState {
  id: string;
  status: 'active' | 'ended';
  startedBy: string;
  startedAt: number; // epoch ms
  endsAt: number; // epoch ms
  endedAt?: number;
  endedBy?: string;
  durationMinutes: number;
  autoDeleteAfterMinutes?: number | null;
}

export type VideoFilterPresetId =
  | 'original'
  | 'natural_beauty'
  | 'soft_lighting'
  | 'warm_tone'
  | 'cool_tone'
  | 'bright_studio'
  | 'soft_focus';

export interface VideoFilterControls {
  skinSmoothing: number; // 0-100
  brightness: number; // 0-100
  warmth: number; // 0-100
  softFocus: number; // 0-100
  naturalEnhancement: number; // 0-100
}

export type ProfileVisibility = 'public' | 'partners' | 'private';

export type ProfileFieldVisibilityLevel = 'everyone' | 'followers' | 'mutual_followers' | 'only_me';

export interface ProfileFieldVisibilitySettings {
  bio?: ProfileFieldVisibilityLevel;
  nativeLanguage?: ProfileFieldVisibilityLevel;
  learningLanguage?: ProfileFieldVisibilityLevel;
  country?: ProfileFieldVisibilityLevel;
  followers?: ProfileFieldVisibilityLevel;
  following?: ProfileFieldVisibilityLevel;
  onlineStatus?: ProfileFieldVisibilityLevel;
  learningStreak?: ProfileFieldVisibilityLevel;
  practiceTime?: ProfileFieldVisibilityLevel;
  streamingStatus?: ProfileFieldVisibilityLevel;
  pastStreams?: ProfileFieldVisibilityLevel;
  lifetimeStats?: ProfileFieldVisibilityLevel;
}

export type GenderOption = 'male' | 'female' | 'transgender' | 'non_binary' | 'prefer_not_to_say';

export interface UserProfile {
  id?: string;
  uid: string;
  email?: string;
  displayName: string;
  photoURL?: string;
  bio?: string;
  gender?: GenderOption | null;
  nativeLanguages: string[];
  learningLanguages: string[];
  proficiencyLevels: Record<string, ProficiencyLevel>;
  learningGoals: string[];
  interests: string[];
  hoursSpoken: number;
  streakDays: number;
  onboardingCompleted: boolean;
  createdAt?: any;
  updatedAt?: any;
  followersCount?: number;
  followingCount?: number;
  totalActiveTimeMillis?: number;
  isOnline?: boolean;
  lastActiveAt?: string;
  countryCode?: string;
  countryName?: string;
  countryFlag?: string;
  diamondsBalance?: number;
  purchasedDiamondsBalance?: number;
  rewardDiamondsBalance?: number;
  legacyDiamondsBalance?: number;
  spendableDiamondBalance?: number;
  lifetimeEligibleSpent?: number;
  holderLevel?: number;
  holderLevelName?: string;
  vipTier?: 'none' | 'silver_vip' | 'gold_vip' | 'platinum_vip' | 'diamond_elite';
  vipTierName?: string;
  creatorStatus?: 'none' | 'pending_review' | 'approved' | 'rejected' | 'suspended';
  creatorVerified?: boolean;
  prestigeSettings?: {
    showHolderBadge?: boolean;
    showVipBadge?: boolean;
    showCreatorBadge?: boolean;
    showVerifiedBadge?: boolean;
    showPrivateBalanceOnProfile?: boolean;
  };
  socialLinks?: UserSocialLinks;
  // Messaging & profile privacy preferences
  messagePrivacy?: MessagePrivacyPolicy;
  profileVisibility?: ProfileVisibility;
  fieldVisibility?: ProfileFieldVisibilitySettings;
  groupDiscovery?: GroupDiscoverySettings;
  sendReadReceipts?: boolean;
  showOnlineStatus?: boolean;
  aiProcessing?: boolean;
  isLiveStreaming?: boolean;
  currentStreamRoomId?: string;
  // Canonical language codes for learning engine
  nativeLanguageCode?: string;
  targetLanguageCode?: string;
  primaryLearningGoal?: string;
  learnOnboardingCompleted?: boolean;
  learnEnglishLevel?: 'Beginner (A1-A2)' | 'Intermediate (B1-B2)' | 'Advanced (C1-C2)';
  learnGoals?: string[];
  // Personal AI Translation & Explanation preferences (distinct from target learning language)
  explanationLanguage?: string;
  explanationLanguageCode?: string;
  preferredTranslationLanguage?: string;
  preferredTranslationLanguageCode?: string;
  autoTranslateMessages?: boolean;
  coachPersonality?: 'teacher' | 'friendly' | 'motivational' | 'direct' | 'playful' | 'enthusiastic' | 'calm';
  defaultTeachingPreference?: 'smart_auto' | 'explanation_first' | 'practice_focused';
  // Accessibility & UI display preferences
  textSize?: 'normal' | 'large' | 'xl';
  reducedMotion?: boolean;
  // Curated chat wallpaper preferences
  chatWallpaperDefault?: string;
  chatWallpaperDim?: number;
  // Compatibility getters/fields for existing UI components
  name?: string;
  username?: string;
  avatar?: string;
  nativeLanguage?: UserLanguage;
  status?: 'online' | 'in_room' | 'offline';
  joinedDate?: string;
}

export interface Message {
  id: string;
  senderId: string;
  senderName: string;
  senderAvatar: string;
  content: string;
  timestamp: string;
  isOutgoing: boolean;
  status: 'sent' | 'delivered' | 'read';
  deliveredTo?: string[];
  deliveredAtMap?: Record<string, any>;
  readBy?: string[];
  readAtMap?: Record<string, any>;
  originalLanguage?: string;
  translatedContent?: string;
  expiresAt?: number | null; // epoch ms for Temporary Messages
  sessionId?: string | null;
  messageType?: 'user' | 'system' | 'gift';
  giftPayload?: {
    giftId: string;
    giftName: string;
    giftIcon: string;
    quantity: number;
    totalDiamondCost: number;
    recipientUid: string;
    recipientName: string;
    giftTransactionId: string;
  };
  attachment?: {
    type: 'image' | 'video' | 'audio' | 'document';
    url: string;
    name: string;
    size?: string;
    duration?: string;
  };
}

export interface Conversation {
  id: string;
  name: string;
  avatar: string;
  isGroup: boolean;
  targetLanguage: string;
  languageFlag: string;
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
  isOnline?: boolean;
  membersCount?: number;
  topic?: string;
  category?: string;
  description?: string;
  ownerId?: string;
  roles?: Record<string, GroupRole>;
  permissions?: GroupPermissions;
  retentionMode?: 'saved' | 'temporary_messages';
  retentionMinutes?: number | null;
  temporarySession?: TemporarySessionState | null;
  activeInviteCode?: string | null;
  wallpaperBy?: Record<string, string>;
  messages: Message[];
  participantUser?: UserProfile;
}

export interface RoomParticipant {
  id: string;
  name: string;
  avatar: string;
  role: 'host' | 'speaker' | 'listener';
  isMuted: boolean;
  isSpeaking: boolean;
  nativeLang: string;
  learningLang: string;
  handRaised?: boolean;
  countryCode?: string;
  countryFlag?: string;
}

export interface VoiceRoom {
  id: string;
  title: string;
  topic: string;
  language: string;
  languageFlag: string;
  purpose?: string;
  category?: string;
  interestTags?: string[];
  level: 'All Levels' | 'Beginner (A1-A2)' | 'Intermediate (B1-B2)' | 'Advanced (C1-C2)' | 'Casual Chat';
  host: {
    id: string;
    name: string;
    avatar: string;
    isNative: boolean;
  };
  hostUserId?: string;
  currentHostUid?: string | null;
  coHostUids?: string[];
  moderatorUids?: string[];
  isHostless?: boolean;
  participantsCount: number;
  maxParticipants: number;
  speakersCount: number;
  tags: string[];
  isPrivate?: boolean;
  visibility?: 'public' | 'followers_only' | 'private';
  speakers: RoomParticipant[];
  listeners: RoomParticipant[];
  messages: {
    id: string;
    senderName: string;
    content: string;
    timestamp: string;
  }[];
}

export interface Community {
  id: string;
  name: string;
  description: string;
  bannerImage?: string;
  avatar: string;
  language: string;
  languageFlag: string;
  membersCount: number;
  activeRoomsCount: number;
  tags: string[];
  isJoined: boolean;
  rules?: string[];
}

export interface VocabularyCard {
  id: string;
  word: string;
  phonetic: string;
  partOfSpeech: string;
  translation: string;
  language: string;
  exampleSentence: string;
  exampleTranslation: string;
  mastered?: boolean;
}

export interface QuizQuestion {
  id: string;
  question: string;
  language: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export type TranslationContentType =
  | 'chat'
  | 'voice_room'
  | 'lesson'
  | 'grammar'
  | 'vocabulary'
  | 'quiz'
  | 'example'
  | 'general';

export type TranslationScopeType = 'conversation' | 'voice_room' | 'learn' | 'general';

export interface TranslationRequest {
  text: string;
  targetLanguage: string;
  sourceLanguage?: string | null;
  contentType?: TranslationContentType;
  scopeType?: TranslationScopeType;
  conversationId?: string;
  roomId?: string;
  messageId?: string;
  forceTranslate?: boolean;
  context?: string;
}

export interface TranslationResult {
  originalText: string;
  translatedText: string;
  detectedSourceLanguage: string;
  detectedSourceLanguageCode: string;
  targetLanguage: string;
  targetLanguageCode: string;
  alreadyInTargetLanguage: boolean;
  contentType: TranslationContentType;
  provider?: string;
  model?: string;
  fromCache?: boolean;
}

export interface MessageTranslationUiEntry {
  status: 'idle' | 'loading' | 'success' | 'error';
  visible: boolean;
  contentHash: string;
  targetLanguage: string;
  result?: TranslationResult;
  error?: string;
}

export * from './englishAcademy';

