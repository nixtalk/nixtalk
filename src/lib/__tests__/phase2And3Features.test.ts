import { describe, it, expect } from 'vitest';
import {
  canUserDiscoverForGroup,
  computeMessageExpiration,
  filterActiveTemporaryMessages,
  isTemporarySessionLocked,
  getEffectiveGroupRole,
  canUserSendMessageInGroup,
  deriveEffectiveMessageStatus,
  deriveCanonicalPermissionStatus,
  getVisibleConversationUnreadCount,
  computeTotalUnreadCount,
  formatDisappearingDurationLabel,
  getConversationDisappearingState,
  getEffectiveTemporarySessionUiState,
  buildDisappearingSystemNoticeText,
} from '../messagingService';
import {
  getPairId,
  sortPairUids,
  validateInvitationMessage,
  isInvitationExpired,
  INVITATION_MAX_LENGTH,
} from '../invitationService';
import {
  canViewProfileField,
  filterProfileByFieldVisibility,
  normalizeFieldVisibility,
  stripProfilePII,
} from '../userService';
import { DEFAULT_GROUP_PERMISSIONS, UserProfile, normalizeMessagePrivacyPolicy } from '../../types';

describe('Phase 1 — Invitation & Privacy Helpers', () => {
  it('Generates order-independent canonical pairIds', () => {
    expect(getPairId('uid_z', 'uid_a')).toBe('uid_a_uid_z');
    expect(getPairId('uid_a', 'uid_z')).toBe('uid_a_uid_z');
    expect(sortPairUids('uid_2', 'uid_1')).toEqual(['uid_1', 'uid_2']);
  });

  it('Normalizes followers_only alias cleanly to followers', () => {
    expect(normalizeMessagePrivacyPolicy('followers_only')).toBe('followers');
    expect(normalizeMessagePrivacyPolicy('followers')).toBe('followers');
    expect(normalizeMessagePrivacyPolicy('nobody')).toBe('nobody');
    expect(normalizeMessagePrivacyPolicy('everyone')).toBe('everyone');
    expect(normalizeMessagePrivacyPolicy('following')).toBe('following');
    expect(normalizeMessagePrivacyPolicy('unknown')).toBe('mutual_followers');
  });

  it('Validates invitation message length & applies safe default when empty', () => {
    const emptyRes = validateInvitationMessage('   ');
    expect(emptyRes.valid).toBe(true);
    expect(emptyRes.sanitized.length).toBeGreaterThan(10);

    const normalRes = validateInvitationMessage('  Hello   friend!  ');
    expect(normalRes.valid).toBe(true);
    expect(normalRes.sanitized).toBe('Hello friend!');

    const tooLong = 'x'.repeat(INVITATION_MAX_LENGTH + 15);
    const badRes = validateInvitationMessage(tooLong);
    expect(badRes.valid).toBe(false);
    expect(badRes.sanitized.length).toBe(INVITATION_MAX_LENGTH);
  });

  it('Detects expired and non-pending invitations accurately', () => {
    const now = 1_700_000_000_000;
    expect(isInvitationExpired({ status: 'expired', expiresAt: now + 10000 }, now)).toBe(true);
    expect(isInvitationExpired({ status: 'pending', expiresAt: now - 1 }, now)).toBe(true);
    expect(isInvitationExpired({ status: 'pending', expiresAt: now + 60000 }, now)).toBe(false);
    expect(isInvitationExpired({ status: 'accepted', expiresAt: now - 5000 }, now)).toBe(false);
  });

  it('Derives canonical communication permission status consistently', () => {
    expect(deriveCanonicalPermissionStatus({ allowed: true })).toBe('allowed');
    expect(
      deriveCanonicalPermissionStatus({ allowed: false, isBlocked: true, permissionSource: 'blocked' })
    ).toBe('blocked');
    expect(deriveCanonicalPermissionStatus({ allowed: false, isRevoked: true })).toBe('permission_revoked');
    expect(deriveCanonicalPermissionStatus({ allowed: false, requiresFollow: true })).toBe('follow_required');
    expect(
      deriveCanonicalPermissionStatus({ allowed: false, permissionSource: 'self' })
    ).toBe('recipient_restricted');
    expect(
      deriveCanonicalPermissionStatus({ allowed: false, permissionSource: 'restricted' })
    ).toBe('invitation_required');
  });
});

describe('Phase 2 — Group Discovery, Roles & Permissions', () => {
  it('Strictly hides private profiles across all group discovery contexts', () => {
    const privateUser = {
      profileVisibility: 'private',
      groupDiscovery: {
        allowMemberSuggestions: true,
        allowFollowerDiscovery: true,
        allowUsernameDiscovery: true,
      },
    };
    expect(canUserDiscoverForGroup(privateUser, 'suggestion')).toBe(false);
    expect(canUserDiscoverForGroup(privateUser, 'follower')).toBe(false);
    expect(canUserDiscoverForGroup(privateUser, 'username')).toBe(false);
  });

  it('Enforces granular GroupDiscoverySettings toggles per context', () => {
    const selectiveUser = {
      profileVisibility: 'public',
      groupDiscovery: {
        allowMemberSuggestions: false,
        allowFollowerDiscovery: true,
        allowUsernameDiscovery: false,
      },
    };
    expect(canUserDiscoverForGroup(selectiveUser, 'suggestion')).toBe(false);
    expect(canUserDiscoverForGroup(selectiveUser, 'follower')).toBe(true);
    expect(canUserDiscoverForGroup(selectiveUser, 'username')).toBe(false);
  });

  it('Resolves effective group roles across owner, admin, moderator, member', () => {
    const groupConv = {
      isGroup: true,
      ownerId: 'u_owner',
      adminUids: ['u_owner', 'u_admin'],
      roles: {
        u_owner: 'owner' as const,
        u_admin: 'admin' as const,
        u_mod: 'moderator' as const,
        u_mem: 'member' as const,
      },
    };
    expect(getEffectiveGroupRole(groupConv, 'u_owner')).toBe('owner');
    expect(getEffectiveGroupRole(groupConv, 'u_admin')).toBe('admin');
    expect(getEffectiveGroupRole(groupConv, 'u_mod')).toBe('moderator');
    expect(getEffectiveGroupRole(groupConv, 'u_mem')).toBe('member');
    expect(getEffectiveGroupRole(groupConv, 'u_unknown')).toBe('member');
  });

  it('Enforces whoCanSendMessages permissions per group role', () => {
    const baseGroup = {
      isGroup: true,
      ownerId: 'u_owner',
      adminUids: ['u_owner', 'u_admin'],
      roles: {
        u_owner: 'owner' as const,
        u_admin: 'admin' as const,
        u_mod: 'moderator' as const,
        u_mem: 'member' as const,
      },
    };

    const adminsOnly = {
      ...baseGroup,
      permissions: {
        ...DEFAULT_GROUP_PERMISSIONS,
        whoCanSendMessages: 'admins_only' as const,
      },
    };
    expect(canUserSendMessageInGroup(adminsOnly, 'u_owner').allowed).toBe(true);
    expect(canUserSendMessageInGroup(adminsOnly, 'u_admin').allowed).toBe(true);
    expect(canUserSendMessageInGroup(adminsOnly, 'u_mod').allowed).toBe(false);
    expect(canUserSendMessageInGroup(adminsOnly, 'u_mem').allowed).toBe(false);

    const modsPlus = {
      ...baseGroup,
      permissions: {
        ...DEFAULT_GROUP_PERMISSIONS,
        whoCanSendMessages: 'moderators_plus' as const,
      },
    };
    expect(canUserSendMessageInGroup(modsPlus, 'u_mod').allowed).toBe(true);
    expect(canUserSendMessageInGroup(modsPlus, 'u_mem').allowed).toBe(false);
  });
});

describe('Phase 3 — Decoupled Temporary Messages (TTL) & Timed Temporary Sessions', () => {
  it('Computes null expiration for Saved History mode and accurate TTL for Temporary Messages', () => {
    const now = 1_700_000_000_000;
    expect(computeMessageExpiration('saved', null, 0, now)).toBeNull();
    expect(computeMessageExpiration('saved', 0, 0, now)).toBeNull();
    // Stale numeric minutes or global policy must NEVER trigger expiration when retentionMode is explicitly saved (OFF)
    expect(computeMessageExpiration('saved', 60, 1440, now)).toBeNull();
    expect(computeMessageExpiration('temporary_messages', 60, null, now)).toBe(now + 60 * 60_000);
    expect(computeMessageExpiration('temporary_messages', null, null, now)).toBe(now + 1440 * 60_000);
    expect(computeMessageExpiration(undefined, undefined, 10080, now)).toBe(now + 10080 * 60_000);
  });

  it('Derives canonical ON/OFF Disappearing Messages state and clear forward-only system notices', () => {
    expect(formatDisappearingDurationLabel(60)).toBe('1 hour');
    expect(formatDisappearingDurationLabel(1440)).toBe('24 hours');
    expect(formatDisappearingDurationLabel(10080)).toBe('7 days');
    expect(formatDisappearingDurationLabel(null)).toBe('Off');

    // Explicit saved mode overrides any stale policy numbers
    expect(
      getConversationDisappearingState({
        retentionMode: 'saved',
        retentionMinutes: 60,
        retentionPolicy: { global: 1440 },
      })
    ).toEqual({ enabled: false, minutes: null, label: 'Off' });

    expect(
      getConversationDisappearingState({
        retentionMode: 'temporary_messages',
        retentionMinutes: 60,
        retentionPolicy: { global: 0 },
      })
    ).toEqual({ enabled: true, minutes: 60, label: '1 hour' });

    const enableNotice = buildDisappearingSystemNoticeText({
      actorName: 'Alice',
      prevEnabled: false,
      prevMinutes: null,
      nextEnabled: true,
      nextMinutes: 1440,
    });
    expect(enableNotice.timelineText).toContain('turned ON Disappearing Messages (24 hours)');
    expect(enableNotice.timelineText).toContain('earlier messages are unchanged');

    const changeNotice = buildDisappearingSystemNoticeText({
      actorName: 'Bob',
      prevEnabled: true,
      prevMinutes: 1440,
      nextEnabled: true,
      nextMinutes: 60,
    });
    expect(changeNotice.timelineText).toContain('from 24 hours to 1 hour');
    expect(changeNotice.timelineText).toContain('keep their original timer');

    const disableNotice = buildDisappearingSystemNoticeText({
      actorName: 'Bob',
      prevEnabled: true,
      prevMinutes: 60,
      nextEnabled: false,
      nextMinutes: null,
    });
    expect(disableNotice.timelineText).toContain('turned OFF Disappearing Messages');
    expect(disableNotice.timelineText).toContain('Already-expired messages remain gone');
    expect(disableNotice.timelineText).toContain('will not be deleted');
  });

  it('Filters out expired temporary messages while keeping permanent and unexpired ones', () => {
    const now = 1_700_000_000_000;
    const msgs = [
      { id: 'perm', expiresAt: null },
      { id: 'expired', expiresAt: now - 1000 },
      { id: 'active', expiresAt: now + 30_000 },
    ];
    const visible = filterActiveTemporaryMessages(msgs, now);
    expect(visible.map(m => m.id)).toEqual(['perm', 'active']);
  });

  it('Locks new messages when a Temporary Session has ended or passed endsAt deadline', () => {
    const now = 1_700_000_000_000;
    const activeConv = {
      isGroup: true,
      temporarySession: {
        id: 'sess_1',
        status: 'active' as const,
        startedBy: 'u1',
        startedAt: now - 10_000,
        endsAt: now + 600_000,
        durationMinutes: 10,
      },
    };
    expect(isTemporarySessionLocked(activeConv, now)).toBe(false);
    expect(canUserSendMessageInGroup(activeConv, 'u2', now).allowed).toBe(true);

    const timedOutConv = {
      ...activeConv,
      temporarySession: { ...activeConv.temporarySession, endsAt: now - 1 },
    };
    expect(isTemporarySessionLocked(timedOutConv, now)).toBe(true);
    expect(canUserSendMessageInGroup(timedOutConv, 'u1', now).allowed).toBe(false);

    const explicitlyEndedConv = {
      ...activeConv,
      temporarySession: { ...activeConv.temporarySession, status: 'ended' as const },
    };
    expect(isTemporarySessionLocked(explicitlyEndedConv, now)).toBe(true);
    expect(canUserSendMessageInGroup(explicitlyEndedConv, 'u1', now).allowed).toBe(false);

    // When Disappearing Messages is OFF / conversation is in normal Saved mode:
    // Past ended sessions NEVER lock messaging
    const savedModeEndedConv = {
      ...explicitlyEndedConv,
      retentionMode: 'saved' as const,
    };
    expect(isTemporarySessionLocked(savedModeEndedConv, now)).toBe(false);
    expect(canUserSendMessageInGroup(savedModeEndedConv, 'u1', now).allowed).toBe(true);

    // When temporarySession is cleared / null:
    const clearedSessionConv = {
      ...activeConv,
      temporarySession: null,
      retentionMode: 'saved' as const,
    };
    expect(isTemporarySessionLocked(clearedSessionConv, now)).toBe(false);
    expect(canUserSendMessageInGroup(clearedSessionConv, 'u1', now).allowed).toBe(true);
  });

  it('Computes effective Temporary Session UI state cleanly across Disappearing OFF/ON scenarios', () => {
    const now = 1_700_000_000_000;
    const endedSess = {
      id: 'sess_old',
      status: 'ended' as const,
      startedBy: 'u1',
      startedAt: now - 3600_000,
      endsAt: now - 60_000,
      durationMinutes: 60,
    };
    const activeSess = {
      id: 'sess_live',
      status: 'active' as const,
      startedBy: 'u1',
      startedAt: now - 60_000,
      endsAt: now + 3600_000,
      durationMinutes: 60,
    };

    // 1. Disappearing OFF (saved) + Temporary Session OFF (null or residual ended)
    expect(getEffectiveTemporarySessionUiState({ retentionMode: 'saved', temporarySession: null }, now)).toEqual({
      disappearingEnabled: false,
      hasActiveSession: false,
      isSessionLocked: false,
      showBanner: false,
      showLockedComposer: false,
    });
    expect(getEffectiveTemporarySessionUiState({ retentionMode: 'saved', temporarySession: endedSess }, now)).toEqual({
      disappearingEnabled: false,
      hasActiveSession: false,
      isSessionLocked: false,
      showBanner: false,
      showLockedComposer: false,
    });

    // 2. Legacy conversation (retentionMode undefined, no retentionMinutes) + residual ended temporarySession
    expect(getEffectiveTemporarySessionUiState({ temporarySession: endedSess }, now)).toEqual({
      disappearingEnabled: false,
      hasActiveSession: false,
      isSessionLocked: false,
      showBanner: false,
      showLockedComposer: false,
    });

    // 3. Disappearing ON + Temporary Session OFF (null) -> no banner, no locked composer
    expect(
      getEffectiveTemporarySessionUiState({ retentionMode: 'temporary_messages', retentionMinutes: 1440, temporarySession: null }, now)
    ).toEqual({
      disappearingEnabled: true,
      hasActiveSession: false,
      isSessionLocked: false,
      showBanner: false,
      showLockedComposer: false,
    });

    // 4. Disappearing ON + ended Temporary Session -> locked
    expect(
      getEffectiveTemporarySessionUiState(
        { retentionMode: 'temporary_messages', retentionMinutes: 60, temporarySession: endedSess },
        now
      )
    ).toEqual({
      disappearingEnabled: true,
      hasActiveSession: false,
      isSessionLocked: true,
      showBanner: true,
      showLockedComposer: true,
    });

    // 5. Saved mode (Disappearing OFF) suppresses even a stale active Temporary Session;
    //    Temporary Session UI controls/timers appear only when temporary_messages is explicitly enabled.
    expect(getEffectiveTemporarySessionUiState({ retentionMode: 'saved', temporarySession: activeSess }, now)).toEqual({
      disappearingEnabled: false,
      hasActiveSession: false,
      isSessionLocked: false,
      showBanner: false,
      showLockedComposer: false,
    });
    expect(
      getEffectiveTemporarySessionUiState(
        { retentionMode: 'temporary_messages', retentionMinutes: 60, temporarySession: activeSess },
        now
      )
    ).toEqual({
      disappearingEnabled: true,
      hasActiveSession: true,
      isSessionLocked: false,
      showBanner: true,
      showLockedComposer: false,
    });
  });

  it('Derives effective 4-state message lifecycle accurately', () => {
    expect(
      deriveEffectiveMessageStatus(
        { senderId: 'a', status: 'sent', deliveredTo: [], readBy: ['a'] },
        ['a', 'b']
      )
    ).toBe('sent');
    expect(
      deriveEffectiveMessageStatus(
        { senderId: 'a', status: 'sent', deliveredTo: ['b'], readBy: ['a'] },
        ['a', 'b']
      )
    ).toBe('delivered');
    expect(
      deriveEffectiveMessageStatus(
        { senderId: 'a', status: 'sent', deliveredTo: ['b'], readBy: ['a', 'b'] },
        ['a', 'b']
      )
    ).toBe('read');
  });
});

describe('Phase 4 — Unified Unread Counters & Granular Profile Privacy', () => {
  it('Computes visible unread counts across active chats and excludes deleted conversations', () => {
    const convs: Array<Partial<any>> = [
      { id: 'c1', unreadCounts: { u1: 3 }, unreadBy: { u1: false } },
      { id: 'c2', unreadCounts: { u1: 0 }, unreadBy: { u1: true } }, // manual unread mark
      { id: 'c3', unreadCounts: { u1: 9 }, deletedBy: { u1: true } }, // deleted by u1 -> excluded
      { id: 'c4', unreadCounts: { u2: 4 } },
    ];
    expect(getVisibleConversationUnreadCount(convs[0], 'u1')).toBe(3);
    expect(getVisibleConversationUnreadCount(convs[1], 'u1')).toBe(1);
    expect(getVisibleConversationUnreadCount(convs[2], 'u1')).toBe(0);
    expect(computeTotalUnreadCount(convs, 'u1')).toBe(4);
    expect(computeTotalUnreadCount(convs, 'u2')).toBe(4);
  });

  it('Strips email PII from other users while preserving own email', () => {
    const rawUser = { uid: 'u1', email: 'secret@nixtalk.app', displayName: 'Zaid' };
    const forOther = stripProfilePII(rawUser, false);
    const forSelf = stripProfilePII(rawUser, true);
    expect('email' in forOther).toBe(false);
    expect(forSelf.email).toBe('secret@nixtalk.app');
  });

  it('Enforces everyone, followers, mutual_followers, and only_me field visibility levels cleanly', () => {
    const profile: UserProfile = {
      uid: 'target_1',
      onboardingCompleted: true,
      email: 'private@nixtalk.app',
      name: 'Maya',
      displayName: 'Maya Lin',
      avatar: '',
      bio: 'Practicing Mandarin and Spanish',
      countryCode: 'TW',
      countryName: 'Taiwan',
      countryFlag: '🇹🇼',
      nativeLanguages: ['Mandarin'],
      learningLanguages: ['Spanish'],
      proficiencyLevels: { es: 'B1' },
      isOnline: true,
      showOnlineStatus: true,
      followersCount: 42,
      followingCount: 18,
      streakDays: 14,
      hoursSpoken: 28,
      totalActiveTimeMillis: 3_600_000,
      isLiveStreaming: true,
      currentStreamRoomId: 'room_1',
      interests: ['Music'],
      learningGoals: ['Fluency'],
      messagePrivacy: 'mutual_followers',
      profileVisibility: 'public',
      fieldVisibility: normalizeFieldVisibility({
        bio: 'everyone',
        country: 'followers',
        learningStreak: 'mutual_followers',
        practiceTime: 'only_me',
        streamingStatus: 'followers',
      }),
    };

    // Stranger viewer
    const stranger = filterProfileByFieldVisibility(profile, {
      viewerUid: 'stranger',
      isFollower: false,
      isMutual: false,
    });
    expect(stranger.profile.email).toBeUndefined();
    expect(stranger.visibleFields.bio).toBe(true);
    expect(stranger.profile.bio).toBe('Practicing Mandarin and Spanish');
    expect(stranger.visibleFields.country).toBe(false);
    expect(stranger.profile.countryName).toBeUndefined();
    expect(stranger.visibleFields.learningStreak).toBe(false);
    expect(stranger.profile.streakDays).toBe(0);
    expect(stranger.visibleFields.practiceTime).toBe(false);
    expect(stranger.profile.totalActiveTimeMillis).toBe(0);

    // One-way follower viewer
    const follower = filterProfileByFieldVisibility(profile, {
      viewerUid: 'follower_1',
      isFollower: true,
      isMutual: false,
    });
    expect(follower.visibleFields.country).toBe(true);
    expect(follower.profile.countryName).toBe('Taiwan');
    expect(follower.visibleFields.streamingStatus).toBe(true);
    expect(follower.profile.isLiveStreaming).toBe(true);
    expect(follower.visibleFields.learningStreak).toBe(false);
    expect(follower.visibleFields.practiceTime).toBe(false);

    // Mutual follower viewer
    const mutual = filterProfileByFieldVisibility(profile, {
      viewerUid: 'mutual_1',
      isFollower: true,
      isMutual: true,
    });
    expect(mutual.visibleFields.learningStreak).toBe(true);
    expect(mutual.profile.streakDays).toBe(14);
    expect(mutual.visibleFields.practiceTime).toBe(false);

    // Blocked or private global override hides everything
    expect(
      canViewProfileField('bio', profile.fieldVisibility, { isBlocked: true }, 'public')
    ).toBe(false);
    expect(
      canViewProfileField('bio', profile.fieldVisibility, { isMutual: true }, 'private')
    ).toBe(false);

    // Self viewer sees own full profile
    const selfRes = filterProfileByFieldVisibility(profile, { viewerUid: 'target_1' });
    expect(selfRes.profile.email).toBe('private@nixtalk.app');
    expect(selfRes.visibleFields.practiceTime).toBe(true);
    expect(selfRes.profile.totalActiveTimeMillis).toBe(3_600_000);
  });
});
