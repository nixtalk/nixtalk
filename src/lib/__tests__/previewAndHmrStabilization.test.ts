import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

const { mockOnSnapshot, mockAuthState } = vi.hoisted(() => ({
  mockOnSnapshot: vi.fn(),
  mockAuthState: {
    currentUser: null as null | { uid: string; email: string },
  },
}));

vi.mock('firebase/firestore', () => ({
  getFirestore: vi.fn(() => ({})),
  collection: vi.fn((_db: any, ...segs: string[]) => ({ path: segs.join('/') })),
  doc: vi.fn((_db: any, ...segs: string[]) => ({ path: segs.join('/') })),
  getDoc: vi.fn(),
  getDocs: vi.fn(),
  setDoc: vi.fn(),
  addDoc: vi.fn(),
  updateDoc: vi.fn(),
  deleteDoc: vi.fn(),
  deleteField: vi.fn(),
  writeBatch: vi.fn(),
  query: vi.fn((ref: any, ...constraints: any[]) => ({ ref, constraints })),
  where: vi.fn((field: string, op: string, val: any) => ({ field, op, val })),
  orderBy: vi.fn(),
  limit: vi.fn((n: number) => ({ limit: n })),
  onSnapshot: (...args: any[]) => mockOnSnapshot(...args),
  serverTimestamp: () => ({ __serverTimestamp: true }),
  arrayUnion: vi.fn(),
  arrayRemove: vi.fn(),
  runTransaction: vi.fn(),
  increment: vi.fn(),
}));

vi.mock('../firebase', async importOriginal => {
  const actual = (await importOriginal()) as Record<string, any>;
  return {
    ...actual,
    db: {},
    auth: mockAuthState,
  };
});

import {
  subscribeToActiveVoiceRooms,
  subscribeToScheduledVoiceRooms,
  subscribeToVoiceRoom,
  subscribeToRoomChatMessages,
  subscribeUserRoomInvitations,
} from '../voiceRoomService';

describe('Preview Mode Firestore Listener Isolation & Vite HMR Client Config', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockAuthState.currentUser = null;
  });

  afterEach(() => {
    delete process.env.DISABLE_HMR;
  });

  describe('Voice room listeners respect Preview Mode / unauthenticated state', () => {
    it('does not attach Firestore onSnapshot listeners when auth.currentUser is null', () => {
      const onActive = vi.fn();
      const onScheduled = vi.fn();
      const onRoom = vi.fn();
      const onMessages = vi.fn();
      const onInvites = vi.fn();

      const unsubActive = subscribeToActiveVoiceRooms(onActive);
      const unsubScheduled = subscribeToScheduledVoiceRooms(onScheduled);
      const unsubRoom = subscribeToVoiceRoom('room_123', onRoom);
      const unsubMessages = subscribeToRoomChatMessages('room_123', onMessages);
      const unsubInvites = subscribeUserRoomInvitations('user_current', onInvites);

      expect(mockOnSnapshot).not.toHaveBeenCalled();
      expect(onActive).toHaveBeenCalledWith([]);
      expect(onScheduled).toHaveBeenCalledWith([]);
      expect(onRoom).toHaveBeenCalledWith(null);
      expect(onMessages).toHaveBeenCalledWith([]);
      expect(onInvites).toHaveBeenCalledWith([]);

      expect(() => unsubActive()).not.toThrow();
      expect(() => unsubScheduled()).not.toThrow();
      expect(() => unsubRoom()).not.toThrow();
      expect(() => unsubMessages()).not.toThrow();
      expect(() => unsubInvites()).not.toThrow();
    });

    it('attaches single clean listeners when authenticated and preserves real error propagation', () => {
      mockAuthState.currentUser = { uid: 'user_real_123', email: 'real@nixtalk.app' };
      const fakeUnsub = vi.fn();
      let capturedErrorCb: ((err: Error) => void) | undefined;

      mockOnSnapshot.mockImplementation((_q: any, _onNext: any, onErr: any) => {
        capturedErrorCb = onErr;
        return fakeUnsub;
      });

      const onError = vi.fn();
      const consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

      const unsub = subscribeToActiveVoiceRooms(vi.fn(), onError);
      expect(mockOnSnapshot).toHaveBeenCalledTimes(1);

      const realErr = Object.assign(new Error('permission-denied'), { code: 'permission-denied' });
      capturedErrorCb?.(realErr);
      expect(onError).toHaveBeenCalledWith(realErr);
      expect(consoleErrorSpy).toHaveBeenCalled();

      unsub();
      expect(fakeUnsub).toHaveBeenCalledTimes(1);
      consoleErrorSpy.mockRestore();
    });
  });

  describe('Vite HMR configuration & Preview Mode component guards', () => {
    it('strips only transport.connect(createHMRHandler(handleMessage)) in Vite client when DISABLE_HMR=true', async () => {
      process.env.DISABLE_HMR = 'true';
      const configModule = await import('../../../vite.config');
      const configFactory = configModule.default as unknown as () => any;
      const cfg = configFactory();

      expect(cfg.server.port).toBe(3000);
      expect(cfg.server.hmr).toBe(false);
      expect(cfg.server.watch).toBeNull();

      const hmrClientPlugin = cfg.plugins.find((p: any) => p?.name === 'nixtalk-disable-hmr-ws-client');
      expect(hmrClientPlugin).toBeDefined();

      const fakeViteClientSource = [
        'export function updateStyle(id, css) {}',
        'export function createHotContext(ownerPath) { return {}; }',
        'transport.connect(createHMRHandler(handleMessage));',
      ].join('\n');

      const transformed = hmrClientPlugin.transform(
        fakeViteClientSource,
        '/app/applet/node_modules/vite/dist/client/client.mjs'
      );

      expect(transformed).not.toBeNull();
      expect(transformed.code).not.toContain('transport.connect(createHMRHandler(handleMessage));');
      expect(transformed.code).toContain('export function updateStyle(id, css)');
      expect(transformed.code).toContain('export function createHotContext(ownerPath)');

      // Non-client modules remain untouched
      expect(hmrClientPlugin.transform(fakeViteClientSource, '/app/applet/src/App.tsx')).toBeNull();
    });

    it('keeps normal HMR WebSocket client enabled when DISABLE_HMR=false', async () => {
      process.env.DISABLE_HMR = 'false';
      const configModule = await import('../../../vite.config');
      const configFactory = configModule.default as unknown as () => any;
      const cfg = configFactory();

      expect(cfg.server.port).toBe(3000);
      expect(cfg.server.hmr).toBe(true);
      const hmrClientPlugin = cfg.plugins.find((p: any) => p?.name === 'nixtalk-disable-hmr-ws-client');
      expect(hmrClientPlugin).toBeUndefined();
    });

    it('guards all top-level screen Firestore listeners against user_current Preview Mode', () => {
      const roomsSrc = fs.readFileSync(path.resolve('src/components/screens/RoomsScreen.tsx'), 'utf8');
      const discoverSrc = fs.readFileSync(path.resolve('src/components/screens/DiscoverScreen.tsx'), 'utf8');
      const profileSrc = fs.readFileSync(path.resolve('src/components/screens/ProfileScreen.tsx'), 'utf8');
      const chatsSrc = fs.readFileSync(path.resolve('src/components/screens/ChatsScreen.tsx'), 'utf8');
      const bannerSrc = fs.readFileSync(path.resolve('src/components/common/RoomInvitationsBanner.tsx'), 'utf8');
      const presenceSrc = fs.readFileSync(path.resolve('src/hooks/useUserPresence.ts'), 'utf8');
      const userDetailsModalSrc = fs.readFileSync(
        path.resolve('src/components/profile/UserProfileDetailsModal.tsx'),
        'utf8'
      );

      expect(roomsSrc).toContain('if (!isAuthenticatedUser || !currentUser?.uid)');
      expect(roomsSrc).toContain('if (!activeRoomId || !isAuthenticatedUser || !currentUser?.uid)');
      expect(discoverSrc).toContain('if (!isAuthenticatedUser || !currentUser?.uid)');
      expect(profileSrc).toContain("if (!currentUser?.uid || currentUser.uid === 'user_current')");
      expect(bannerSrc).toContain("if (!currentUserId || currentUserId === 'user_current')");
      expect(chatsSrc).toContain("if (!currentUser.uid || currentUser.uid === 'user_current')");
      expect(presenceSrc).toContain('if (!authUid)');
      expect(presenceSrc).toContain('if (uids.length === 0 || !authUid)');
      expect(userDetailsModalSrc).toContain("currentUser.uid === 'user_current'");
    });

    it('maintains responsive small-screen chat composer and safe-area controls in ChatsScreen', () => {
      const chatsSrc = fs.readFileSync(path.resolve('src/components/screens/ChatsScreen.tsx'), 'utf8');
      expect(chatsSrc).toContain('flex-wrap min-[420px]:flex-nowrap');
      expect(chatsSrc).toContain('min-[420px]:contents');
      expect(chatsSrc).toContain('min-w-[44px] min-h-[44px]');
      expect(chatsSrc).toContain('hidden min-[400px]:inline');
      expect(chatsSrc).toContain('env(safe-area-inset-bottom,0px)');
    });
  });
});
