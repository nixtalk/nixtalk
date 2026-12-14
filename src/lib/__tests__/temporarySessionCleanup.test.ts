import { describe, it, expect, vi, beforeEach } from 'vitest';

const { mockGetDoc, mockUpdateDoc, mockSetDoc, mockBatchUpdate, mockBatchSet, mockBatchCommit } = vi.hoisted(() => ({
  mockGetDoc: vi.fn(),
  mockUpdateDoc: vi.fn().mockResolvedValue(undefined),
  mockSetDoc: vi.fn().mockResolvedValue(undefined),
  mockBatchUpdate: vi.fn(),
  mockBatchSet: vi.fn(),
  mockBatchCommit: vi.fn().mockResolvedValue(undefined),
}));

vi.mock('firebase/firestore', async () => {
  const actual = await vi.importActual<typeof import('firebase/firestore')>('firebase/firestore');
  return {
    ...actual,
    doc: (...args: any[]) => ({ path: args.slice(1).join('/'), id: args[args.length - 1] || 'sys_auto_1' }),
    collection: (...args: any[]) => ({ path: args.slice(1).join('/') }),
    getDoc: (...args: any[]) => mockGetDoc(...args),
    updateDoc: (...args: any[]) => mockUpdateDoc(...args),
    setDoc: (...args: any[]) => mockSetDoc(...args),
    writeBatch: () => ({
      update: (...args: any[]) => mockBatchUpdate(...args),
      set: (...args: any[]) => mockBatchSet(...args),
      commit: () => mockBatchCommit(),
    }),
  };
});

import fs from 'fs';
import path from 'path';
import {
  updateDisappearingMessagesSetting,
  clearTemporarySession,
  updateGroupDetailsAndPermissions,
  normalizeConversationRetentionState,
  getEffectiveTemporarySessionUiState,
  isTemporarySessionLocked,
  canUserSendMessageInGroup,
} from '../messagingService';

describe('Temporary Session Cleanup on Disappearing Messages OFF', () => {
  const actor = { uid: 'alice', displayName: 'Alice', photoURL: '' };

  beforeEach(() => {
    mockGetDoc.mockReset();
    mockUpdateDoc.mockClear();
    mockSetDoc.mockClear();
    mockBatchUpdate.mockClear();
    mockBatchSet.mockClear();
    mockBatchCommit.mockClear();
  });

  it('Cleans up residual ended temporarySession and normalizes retentionMode to saved even when prevState.enabled was already false', async () => {
    mockGetDoc.mockResolvedValue({
      exists: () => true,
      data: () => ({
        id: 'conv_legacy',
        isGroup: false,
        participantUids: ['alice', 'bob'],
        retentionMode: undefined,
        retentionMinutes: null,
        retentionPolicy: { global: 0 },
        temporarySession: {
          id: 'sess_stale',
          status: 'ended',
          startedBy: 'alice',
          startedAt: 1_700_000_000_000,
          endsAt: 1_700_000_600_000,
          durationMinutes: 60,
        },
      }),
    });

    const result = await updateDisappearingMessagesSetting({
      conversationId: 'conv_legacy',
      enabled: false,
      minutes: null,
      actor,
      participantUids: ['alice', 'bob'],
    });

    expect(result).toEqual({ enabled: false, minutes: null, changed: true });
    expect(mockBatchUpdate).toHaveBeenCalledTimes(1);
    const updatePayload = mockBatchUpdate.mock.calls[0][1];
    expect(updatePayload.retentionMode).toBe('saved');
    expect(updatePayload.retentionMinutes).toBeNull();
    expect(updatePayload['retentionPolicy.global']).toBe(0);
    expect(updatePayload.temporarySession).toBeNull();
    // Should NOT emit a duplicate system message when Disappearing was already disabled
    expect(mockBatchSet).not.toHaveBeenCalled();
    expect(mockBatchCommit).toHaveBeenCalledTimes(1);
  });

  it('clearTemporarySession transitions temporary_messages + ended session cleanly back to saved mode with system notice', async () => {
    mockGetDoc.mockResolvedValue({
      exists: () => true,
      data: () => ({
        id: 'conv_temp',
        isGroup: false,
        participantUids: ['alice', 'bob'],
        retentionMode: 'temporary_messages',
        retentionMinutes: 60,
        retentionPolicy: { global: 60 },
        temporarySession: {
          id: 'sess_1',
          status: 'ended',
          startedBy: 'alice',
          startedAt: 1_700_000_000_000,
          endsAt: 1_700_000_600_000,
          durationMinutes: 60,
        },
      }),
    });

    await clearTemporarySession('conv_temp', actor, ['alice', 'bob']);

    expect(mockBatchUpdate).toHaveBeenCalledTimes(1);
    const updatePayload = mockBatchUpdate.mock.calls[0][1];
    expect(updatePayload.retentionMode).toBe('saved');
    expect(updatePayload.retentionMinutes).toBeNull();
    expect(updatePayload.temporarySession).toBeNull();
    expect(mockBatchSet).toHaveBeenCalledTimes(1);
    expect(mockBatchSet.mock.calls[0][1].systemEvent).toMatchObject({
      kind: 'disappearing_messages',
      enabled: false,
      minutes: null,
    });
  });

  it('clearTemporarySession still clears residual fields via updateDoc fallback if updateDisappearingMessagesSetting reports changed: false', async () => {
    mockGetDoc.mockResolvedValue({
      exists: () => true,
      data: () => ({
        id: 'conv_already_saved',
        isGroup: false,
        participantUids: ['alice', 'bob'],
        retentionMode: 'saved',
        retentionMinutes: null,
        retentionPolicy: { global: 0 },
        temporarySession: null,
      }),
    });

    await clearTemporarySession('conv_already_saved', actor, ['alice', 'bob']);

    expect(mockBatchCommit).not.toHaveBeenCalled();
    expect(mockUpdateDoc).toHaveBeenCalledTimes(1);
    expect(mockUpdateDoc.mock.calls[0][1]).toMatchObject({
      retentionMode: 'saved',
      retentionMinutes: null,
      'retentionPolicy.global': 0,
      temporarySession: null,
    });
  });

  it('updateGroupDetailsAndPermissions sets temporarySession to null whenever retentionMode is updated to saved', async () => {
    mockGetDoc.mockResolvedValue({
      exists: () => true,
      data: () => ({
        id: 'grp_1',
        isGroup: true,
        participantUids: ['alice', 'bob', 'carol'],
        retentionMode: 'temporary_messages',
        retentionMinutes: 60,
        retentionPolicy: { global: 60 },
      }),
    });

    await updateGroupDetailsAndPermissions(
      'grp_1',
      { retentionMode: 'saved', retentionMinutes: null },
      actor
    );

    expect(mockUpdateDoc).toHaveBeenCalledTimes(1);
    const patch = mockUpdateDoc.mock.calls[0][1];
    expect(patch.retentionMode).toBe('saved');
    expect(patch.retentionMinutes).toBeNull();
    expect(patch['retentionPolicy.global']).toBe(0);
    expect(patch.temporarySession).toBeNull();
    expect(mockSetDoc).toHaveBeenCalledTimes(1);
  });

  it('Normalizes Saved mode with undefined retentionMode and clears stale active or expired temporarySession objects', () => {
    const now = 1_750_000_000_000;
    const residualActive = {
      id: 'sess_active_stale',
      status: 'active' as const,
      startedBy: 'alice',
      startedAt: now - 60_000,
      endsAt: now + 3_600_000,
      durationMinutes: 60,
    };
    const residualExpired = {
      id: 'sess_expired_stale',
      status: 'ended' as const,
      startedBy: 'alice',
      startedAt: now - 7_200_000,
      endsAt: now - 3_600_000,
      durationMinutes: 60,
    };

    for (const conv of [
      { id: 'c_undef_active', retentionMode: undefined, retentionMinutes: null, temporarySession: residualActive },
      { id: 'c_undef_expired', retentionMode: undefined, retentionMinutes: 0, temporarySession: residualExpired },
      { id: 'c_saved_active', retentionMode: 'saved' as const, retentionMinutes: null, temporarySession: residualActive },
      { id: 'c_saved_expired', retentionMode: 'saved' as const, retentionMinutes: 60, temporarySession: residualExpired },
    ]) {
      expect(getEffectiveTemporarySessionUiState(conv, now)).toEqual({
        disappearingEnabled: false,
        hasActiveSession: false,
        isSessionLocked: false,
        showBanner: false,
        showLockedComposer: false,
      });

      const normalized = normalizeConversationRetentionState(conv);
      expect(normalized.retentionMode).toBe('saved');
      expect(normalized.retentionMinutes).toBeNull();
      expect(normalized.temporarySession).toBeNull();
    }
  });

  it('Preserves Temporary Session timer, warning, and lock behavior when temporary_messages is explicitly enabled', () => {
    const now = 1_750_000_000_000;
    const activeSess = {
      id: 'sess_temp_live',
      status: 'active' as const,
      startedBy: 'alice',
      startedAt: now - 60_000,
      endsAt: now + 1_800_000,
      durationMinutes: 30,
    };
    const expiredSess = {
      ...activeSess,
      id: 'sess_temp_expired',
      endsAt: now - 1_000,
    };

    const tempActiveConv = {
      id: 'c_temp_live',
      isGroup: true,
      retentionMode: 'temporary_messages' as const,
      retentionMinutes: 1440,
      temporarySession: activeSess,
    };
    expect(normalizeConversationRetentionState(tempActiveConv)).toEqual(tempActiveConv);
    expect(getEffectiveTemporarySessionUiState(tempActiveConv, now)).toEqual({
      disappearingEnabled: true,
      hasActiveSession: true,
      isSessionLocked: false,
      showBanner: true,
      showLockedComposer: false,
    });
    expect(isTemporarySessionLocked(tempActiveConv, now)).toBe(false);
    expect(canUserSendMessageInGroup(tempActiveConv, 'bob', now).allowed).toBe(true);

    const tempExpiredConv = {
      ...tempActiveConv,
      temporarySession: expiredSess,
    };
    expect(getEffectiveTemporarySessionUiState(tempExpiredConv, now)).toEqual({
      disappearingEnabled: true,
      hasActiveSession: false,
      isSessionLocked: true,
      showBanner: true,
      showLockedComposer: true,
    });
    expect(isTemporarySessionLocked(tempExpiredConv, now)).toBe(true);
    expect(canUserSendMessageInGroup(tempExpiredConv, 'bob', now).allowed).toBe(false);
  });

  it('Hides Temporary Session start and opt-in controls in ChatsScreen, GroupInfoManageModal, and GroupCreationWizardModal when Disappearing Messages is OFF', () => {
    const chatsSrc = fs.readFileSync(
      path.resolve(__dirname, '../../components/screens/ChatsScreen.tsx'),
      'utf8'
    );
    const groupManageSrc = fs.readFileSync(
      path.resolve(__dirname, '../../components/chat/GroupInfoManageModal.tsx'),
      'utf8'
    );
    const groupCreateSrc = fs.readFileSync(
      path.resolve(__dirname, '../../components/chat/GroupCreationWizardModal.tsx'),
      'utf8'
    );

    expect(chatsSrc).toContain('if (!modalSessUi.disappearingEnabled) return null;');
    expect(groupManageSrc).toContain(
      "sessUi.disappearingEnabled && editRetentionMode === 'temporary_messages'"
    );
    expect(groupCreateSrc).toContain(
      "retentionMode === 'temporary_messages' && startWithSession"
    );
  });
});

