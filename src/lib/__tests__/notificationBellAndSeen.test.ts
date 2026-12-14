import { describe, it, expect } from 'vitest';
import fs from 'fs';
import path from 'path';
import { AppNotification, ConversationInvitation } from '../../types';
import {
  collectAllUnreadNotificationIds,
  computeUnseenNotificationSummary,
  loadSeenInvitationIds,
  saveSeenInvitationIds,
} from '../notificationUiHelpers';

const makeNotif = (
  id: string,
  overrides: Partial<AppNotification> = {}
): AppNotification => ({
  id,
  recipientId: 'user_bob',
  senderId: 'user_alice',
  senderName: 'Alice',
  type: 'group_update',
  title: 'Group update',
  body: 'Something happened',
  read: false,
  createdAt: Date.now(),
  ...overrides,
});

const makeInv = (id: string, overrides: Partial<ConversationInvitation> = {}): ConversationInvitation => ({
  id,
  pairId: 'user_alice_user_bob',
  participantUids: ['user_alice', 'user_bob'],
  senderId: 'user_alice',
  senderName: 'Alice',
  recipientId: 'user_bob',
  recipientName: 'Bob',
  message: 'Hi!',
  status: 'pending',
  expiresAt: Date.now() + 60_000,
  createdAt: Date.now(),
  updatedAt: Date.now(),
  ...overrides,
});

describe('Notification Bell Shake, Seen State & Stale Count Fix', () => {
  it('shakes bell and reports exact unseen count when 3 notifications arrive', () => {
    const notifications = [
      makeNotif('n1'),
      makeNotif('n2'),
      makeNotif('conv_inv_inv1', { type: 'conversation_invitation', invitationId: 'inv1' }),
    ];
    const incomingInvitations = [makeInv('inv1')];

    const summary = computeUnseenNotificationSummary({
      notifications,
      incomingInvitations,
      seenInvitationIds: new Set(),
      isNotificationsOpen: false,
    });

    // Deduplicated: n1 + n2 + inv1 = 3 (not 4)
    expect(summary.unseenCount).toBe(3);
    expect(summary.shouldShakeBell).toBe(true);
  });

  it('stops shaking and stays at 0 for already-seen 3 notifications even if invitations stay pending', () => {
    const notificationsAfterOpen = [
      makeNotif('n1', { read: true }),
      makeNotif('n2', { read: true }),
      makeNotif('conv_inv_inv1', {
        type: 'conversation_invitation',
        invitationId: 'inv1',
        read: true,
      }),
    ];
    const incomingInvitations = [makeInv('inv1')];
    const seenInvitationIds = new Set(['inv1']);

    const summary = computeUnseenNotificationSummary({
      notifications: notificationsAfterOpen,
      incomingInvitations,
      seenInvitationIds,
      isNotificationsOpen: false,
    });

    expect(summary.unseenCount).toBe(0);
    expect(summary.shouldShakeBell).toBe(false);

    // Only 1 brand-new notification arriving later triggers count = 1 & shake again (never recounting old 3)
    const nextSummary = computeUnseenNotificationSummary({
      notifications: [makeNotif('n4', { read: false }), ...notificationsAfterOpen],
      incomingInvitations,
      seenInvitationIds,
      isNotificationsOpen: false,
    });

    expect(nextSummary.unseenCount).toBe(1);
    expect(nextSummary.shouldShakeBell).toBe(true);
  });

  it('collects ALL unread notification IDs (including hidden duplicate invitation alerts) so stale "6" counts clear completely', () => {
    const notifications = [
      makeNotif('n1', { read: false }),
      makeNotif('n2', { read: false }),
      makeNotif('n3', { read: true }),
      makeNotif('conv_inv_inv1', {
        type: 'conversation_invitation',
        invitationId: 'inv1',
        read: false,
      }),
      makeNotif('n4', { read: false }),
      makeNotif('n5', { read: false }),
      makeNotif('n6', { read: false }),
    ];

    const allUnreadIds = collectAllUnreadNotificationIds(notifications);
    expect(allUnreadIds).toEqual(['n1', 'n2', 'conv_inv_inv1', 'n4', 'n5', 'n6']);
  });

  it('suppresses bell shaking while the Notification Center modal is open', () => {
    const summaryWhileOpen = computeUnseenNotificationSummary({
      notifications: [makeNotif('n1', { read: false })],
      incomingInvitations: [],
      seenInvitationIds: new Set(),
      isNotificationsOpen: true,
    });
    expect(summaryWhileOpen.shouldShakeBell).toBe(false);
  });

  it('persists and reloads seenInvitationIds safely when window.localStorage is available', () => {
    const store: Record<string, string> = {};
    const prevWindow = (globalThis as any).window;
    (globalThis as any).window = {
      localStorage: {
        getItem: (k: string) => store[k] ?? null,
        setItem: (k: string, v: string) => {
          store[k] = v;
        },
      },
    };

    try {
      saveSeenInvitationIds('user_bob', new Set(['inv1', 'inv2']));
      const reloaded = loadSeenInvitationIds('user_bob');
      expect(Array.from(reloaded)).toEqual(['inv1', 'inv2']);
    } finally {
      (globalThis as any).window = prevWindow;
    }
  });

  it('wires bell-ring animation, auto-seen marking, and invitation notification cleanup cleanly across UI & services', () => {
    const cssSrc = fs.readFileSync(path.resolve('src/index.css'), 'utf8');
    const mobileTopBarSrc = fs.readFileSync(path.resolve('src/components/layout/MobileTopBar.tsx'), 'utf8');
    const sidebarSrc = fs.readFileSync(path.resolve('src/components/layout/Sidebar.tsx'), 'utf8');
    const appSrc = fs.readFileSync(path.resolve('src/App.tsx'), 'utf8');
    const invitationSrc = fs.readFileSync(path.resolve('src/lib/invitationService.ts'), 'utf8');

    expect(cssSrc).toContain('@keyframes bell-ring');
    expect(cssSrc).toContain('.animate-bell-ring');
    expect(mobileTopBarSrc).toContain('animate-bell-ring');
    expect(sidebarSrc).toContain('animate-bell-ring');
    expect(appSrc).toContain('markAllNotificationsAsRead');
    expect(appSrc).toContain('computeUnseenNotificationSummary');
    expect(invitationSrc).toContain('markNotificationAsRead');
  });
});
