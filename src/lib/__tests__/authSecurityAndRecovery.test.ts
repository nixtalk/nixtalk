import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import http from 'http';
import { readFileSync } from 'fs';
import { resolve } from 'path';
import { WebSocket } from 'ws';
import { createApp } from '../../../server';
import {
  MIN_PASSWORD_LENGTH,
  RESET_RESEND_COOLDOWN_SEC,
  VERIFICATION_RESEND_COOLDOWN_SEC,
  canExecuteProtectedAppEffects,
  computeCooldownRemaining,
  isVerifiedUserSession,
  maskEmailAddress,
  parseAuthActionFromUrl,
  parseFirebaseAuthError,
  resolveAppActionUrl,
  resolveAuthGuardState,
  validateConfirmPassword,
  validateEmailFormat,
  validatePasswordPolicy,
} from '../authValidation';

type DocMap = Map<string, Record<string, any>>;

function createFakeFirestore(store: DocMap): any {
  const makeDocRef = (docPath: string): any => ({
    id: docPath.split('/').pop() || '',
    path: docPath,
    collection: (subName: string) => makeCollectionRef(`${docPath}/${subName}`),
    async get() {
      const data = store.get(docPath);
      return {
        exists: data !== undefined,
        id: docPath.split('/').pop() || '',
        ref: makeDocRef(docPath),
        data: () => (data ? { ...data } : undefined),
      };
    },
    async set(data: Record<string, any>, opts?: { merge?: boolean }) {
      const prev = opts?.merge ? store.get(docPath) || {} : {};
      store.set(docPath, { ...prev, ...data });
    },
    async update(patch: Record<string, any>) {
      const existing = store.get(docPath) || {};
      store.set(docPath, { ...existing, ...patch });
    },
    async delete() {
      store.delete(docPath);
    },
  });

  const makeCollectionRef = (colPath: string): any => ({
    doc(id?: string) {
      const docId = id || `auto_${Math.random().toString(36).slice(2, 10)}`;
      return makeDocRef(`${colPath}/${docId}`);
    },
    limit: () => ({
      async get() {
        return { empty: true, size: 0, docs: [] };
      },
    }),
    async get() {
      return { empty: true, size: 0, docs: [] };
    },
  });

  return {
    doc: (p: string) => makeDocRef(p),
    collection: (p: string) => makeCollectionRef(p),
    runTransaction: async (fn: any) => fn({ get: async (ref: any) => ref.get(), set: () => {}, update: () => {} }),
  };
}

describe('NixTalk Authentication Security, Verification & Password Recovery Suite', () => {
  describe('1. Validation, Masking, Action URL Parsing & Error Mapping', () => {
    it('validates email formatting and rejects header-injection/malformed emails', () => {
      expect(validateEmailFormat('zaid@example.com')).toEqual({
        valid: true,
        normalized: 'zaid@example.com',
      });
      expect(validateEmailFormat('  user+tag@nixtalk.app  ')).toEqual({
        valid: true,
        normalized: 'user+tag@nixtalk.app',
      });
      expect(validateEmailFormat('')).toMatchObject({ valid: false });
      expect(validateEmailFormat('not-an-email')).toMatchObject({ valid: false });
      expect(validateEmailFormat('bad@domain')).toMatchObject({ valid: false });
      expect(validateEmailFormat("evil@example.com\r\nBcc:a@b.com")).toMatchObject({ valid: false });
    });

    it('enforces password policy and confirmation parity', () => {
      expect(MIN_PASSWORD_LENGTH).toBe(6);
      expect(validatePasswordPolicy('')).toMatchObject({ valid: false, strengthLabel: 'Too short' });
      expect(validatePasswordPolicy('12345')).toMatchObject({ valid: false, hasMinLength: false });
      expect(validatePasswordPolicy('123456')).toMatchObject({
        valid: true,
        hasMinLength: true,
        strengthLabel: 'Fair',
      });
      expect(validatePasswordPolicy('NixTalk2026!')).toMatchObject({
        valid: true,
        hasMinLength: true,
        strengthLabel: 'Strong',
      });

      expect(validateConfirmPassword('secret123', '')).toMatchObject({ valid: false });
      expect(validateConfirmPassword('secret123', 'mismatch')).toMatchObject({ valid: false });
      expect(validateConfirmPassword('secret123', 'secret123')).toEqual({ valid: true });
    });

    it('masks email addresses cleanly without exposing full local-part', () => {
      expect(maskEmailAddress('zaidkhahhsbq7w@gmail.com')).toBe('z***w@gmail.com');
      expect(maskEmailAddress('ab@nixtalk.app')).toBe('ab***@nixtalk.app');
      expect(maskEmailAddress(null)).toBe('your registered email');
    });

    it('parses Firebase action links from query or hash and prevents cross-origin open redirects', () => {
      const origin = 'https://nixtalk.ai.studio';
      expect(
        parseAuthActionFromUrl(
          '?mode=verifyEmail&oobCode=ABC_123&continueUrl=https://nixtalk.ai.studio/login',
          '',
          origin
        )
      ).toEqual({
        mode: 'verifyEmail',
        oobCode: 'ABC_123',
        continueUrl: 'https://nixtalk.ai.studio/login',
      });

      // Hash-routed action link + malicious external continueUrl stripped
      expect(
        parseAuthActionFromUrl(
          '',
          '#/?mode=resetPassword&oobCode=RST_999&continueUrl=https://evil.attacker.test/phish',
          origin
        )
      ).toEqual({
        mode: 'resetPassword',
        oobCode: 'RST_999',
        continueUrl: null,
      });

      // Rejects missing oobCode or unsupported mode
      expect(parseAuthActionFromUrl('?mode=resetPassword', '', origin)).toEqual({
        mode: null,
        oobCode: null,
        continueUrl: null,
      });
      expect(parseAuthActionFromUrl('?mode=arbitraryMode&oobCode=123', '', origin)).toEqual({
        mode: null,
        oobCode: null,
        continueUrl: null,
      });
    });

    it('computes cooldown timers accurately and ignores example.com placeholder URLs', () => {
      expect(VERIFICATION_RESEND_COOLDOWN_SEC).toBe(60);
      expect(RESET_RESEND_COOLDOWN_SEC).toBe(60);

      const now = 1_700_000_060_000;
      expect(computeCooldownRemaining(now - 13_000, 60, now)).toBe(47);
      expect(computeCooldownRemaining(now - 60_000, 60, now)).toBe(0);
      expect(computeCooldownRemaining(null, 60, now)).toBe(0);
      expect(computeCooldownRemaining(now + 5_000, 60, now)).toBe(0);

      // Should resolve cleanly to a valid http/https URL (never placeholder example.com)
      const resolvedUrl = resolveAppActionUrl();
      expect(resolvedUrl.startsWith('http://') || resolvedUrl.startsWith('https://')).toBe(true);
      expect(resolvedUrl).not.toContain('example.com');
    });

    it('maps Firebase auth errors cleanly with anti-enumeration on password reset', () => {
      const resetNotFound = parseFirebaseAuthError({ code: 'auth/user-not-found' }, 'reset_request');
      expect(resetNotFound).toContain('If an account exists');

      const loginNotFound = parseFirebaseAuthError({ code: 'auth/user-not-found' }, 'login');
      expect(loginNotFound).toContain('Incorrect email or password');

      expect(parseFirebaseAuthError({ code: 'auth/wrong-password' }, 'change_password')).toContain(
        'current password is incorrect'
      );
      expect(parseFirebaseAuthError({ code: 'auth/expired-action-code' }, 'verify')).toContain(
        'verification link has expired'
      );
      expect(parseFirebaseAuthError({ code: 'auth/expired-action-code' }, 'reset_confirm')).toContain(
        'password reset link has expired'
      );
      expect(parseFirebaseAuthError({ code: 'auth/unauthorized-continue-uri' }, 'verify')).toContain(
        'authorized'
      );
    });
  });

  describe('2. Frontend Route Guard & Unverified Session Isolation', () => {
    it('blocks unauthenticated/unverified users strictly and never permits Demo Mode bypass for signed-in unverified accounts', () => {
      // Action link takes highest priority
      expect(
        resolveAuthGuardState({
          loading: false,
          user: { uid: 'u1', emailVerified: false },
          userProfile: null,
          demoMode: false,
          activeAction: { mode: 'verifyEmail', oobCode: 'oob_1', continueUrl: null },
        })
      ).toBe('action');

      // Loading while auth state initializes
      expect(
        resolveAuthGuardState({
          loading: true,
          user: null,
          userProfile: null,
          demoMode: false,
        })
      ).toBe('loading');

      // Authenticated but unverified MUST always resolve to 'unverified' even if demoMode or profileError or onboarded
      expect(
        resolveAuthGuardState({
          loading: false,
          user: { uid: 'u1', emailVerified: false },
          userProfile: { onboardingCompleted: true },
          profileError: 'some error',
          demoMode: true,
        })
      ).toBe('unverified');

      // Unauthenticated without demoMode -> login/register screen
      expect(
        resolveAuthGuardState({
          loading: false,
          user: null,
          userProfile: null,
          demoMode: false,
        })
      ).toBe('unauthenticated');

      // Verified + profile loading -> loading
      expect(
        resolveAuthGuardState({
          loading: false,
          profileLoading: true,
          user: { uid: 'u1', emailVerified: true },
          userProfile: null,
          demoMode: false,
        })
      ).toBe('loading');

      // Verified + profile sync failure -> profile_error
      expect(
        resolveAuthGuardState({
          loading: false,
          profileLoading: false,
          user: { uid: 'u1', emailVerified: true },
          userProfile: null,
          profileError: 'Missing or insufficient permissions',
          demoMode: false,
        })
      ).toBe('profile_error');

      // Verified + incomplete onboarding -> onboarding
      expect(
        resolveAuthGuardState({
          loading: false,
          user: { uid: 'u1', emailVerified: true },
          userProfile: { onboardingCompleted: false },
          demoMode: false,
        })
      ).toBe('onboarding');

      // Verified + completed onboarding -> verified
      expect(
        resolveAuthGuardState({
          loading: false,
          user: { uid: 'u1', emailVerified: true },
          userProfile: { onboardingCompleted: true },
          demoMode: false,
        })
      ).toBe('verified');
    });

    it('prevents background side effects (Firestore listeners, WS, push) unless verified', () => {
      expect(isVerifiedUserSession(null)).toBe(false);
      expect(isVerifiedUserSession({ uid: '', emailVerified: true })).toBe(false);
      expect(isVerifiedUserSession({ uid: 'u1', emailVerified: false })).toBe(false);
      expect(isVerifiedUserSession({ uid: 'u1', emailVerified: true })).toBe(true);

      expect(
        canExecuteProtectedAppEffects({
          user: { uid: 'u1', emailVerified: false },
          loading: false,
          demoMode: false,
        })
      ).toBe(false);
      expect(
        canExecuteProtectedAppEffects({
          user: { uid: 'u1', emailVerified: true },
          loading: true,
          demoMode: false,
        })
      ).toBe(false);
      expect(
        canExecuteProtectedAppEffects({
          user: { uid: 'u1', emailVerified: true },
          loading: false,
          demoMode: true,
        })
      ).toBe(false);
      expect(
        canExecuteProtectedAppEffects({
          user: { uid: 'u1', emailVerified: true },
          loading: false,
          demoMode: false,
        })
      ).toBe(true);
    });
  });

  describe('3. Source Code & Security Rules Regression Guards (Zero Bypass)', () => {
    it('confirms "Skip Email Verification" bypass UI & logic are permanently removed across auth screens', () => {
      const pendingScreen = readFileSync(
        resolve(__dirname, '../../components/screens/EmailVerificationPendingScreen.tsx'),
        'utf8'
      );
      const authScreen = readFileSync(
        resolve(__dirname, '../../components/screens/AuthScreen.tsx'),
        'utf8'
      );
      const authContext = readFileSync(
        resolve(__dirname, '../../context/AuthContext.tsx'),
        'utf8'
      );
      const forgotScreen = readFileSync(
        resolve(__dirname, '../../components/screens/ForgotPasswordScreen.tsx'),
        'utf8'
      );
      const resetScreen = readFileSync(
        resolve(__dirname, '../../components/screens/ResetPasswordScreen.tsx'),
        'utf8'
      );
      const settingsScreen = readFileSync(
        resolve(__dirname, '../../components/screens/SettingsScreen.tsx'),
        'utf8'
      );

      expect(pendingScreen).not.toMatch(/Skip Email Verification/i);
      expect(pendingScreen).not.toMatch(/For Testing/i);
      expect(pendingScreen).not.toMatch(/skipVerification/i);
      expect(pendingScreen).toContain("I&apos;ve Verified My Email");
      expect(pendingScreen).toContain('Resend Verification Email');
      expect(pendingScreen).toContain('Not receiving the verification email?');
      expect(pendingScreen).toContain('Sign Out / Change Account');

      expect(authScreen).toContain('Forgot Password?');
      expect(authScreen).toContain('Confirm Password');

      expect(forgotScreen).toContain('Reset Your Password');
      expect(forgotScreen).toContain('Back to Login');

      expect(resetScreen).toContain('verifyEmailActionCode');
      expect(resetScreen).toContain('verifyResetActionCode');
      expect(resetScreen).toContain('confirmResetPassword');
      expect(resetScreen).toContain('Security Action Not Supported Here');

      expect(settingsScreen).toContain('Pending Verification');
      expect(settingsScreen).toContain('Change Password');
      expect(settingsScreen).toContain('Send Reset Link');

      // Ensure AuthContext blocks profile sync & strips email tampering from updateProfileData
      expect(authContext).toContain('firebaseUser.emailVerified !== true');
      expect(authContext).toContain('delete updatePayload.email');
      expect(authContext).toContain('reauthenticateWithCredential');
    });

    it('confirms firestore.rules and storage.rules strictly require request.auth.token.email_verified == true', () => {
      const firestoreRules = readFileSync(resolve(__dirname, '../../../firestore.rules'), 'utf8');
      const storageRules = readFileSync(resolve(__dirname, '../../../storage.rules'), 'utf8');

      expect(firestoreRules).toContain('function isVerifiedUser()');
      expect(firestoreRules).toContain('request.auth.token.email_verified == true');
      expect(firestoreRules).toContain('return isVerifiedUser();');
      expect(firestoreRules).toContain(
        "(!('email' in incoming().diff(existing()).affectedKeys()) || (request.auth.token.email != null && incoming().email == request.auth.token.email))"
      );
      expect(firestoreRules).not.toMatch(/match \/vocabulary_master\/\{vocabId\}[\s\S]*allow read:\s*if\s*true/);

      expect(storageRules).toContain('request.auth != null && request.auth.token.email_verified == true');
    });
  });

  describe('4. Backend HTTP & WebSocket Unverified User Enforcement', () => {
    const store: DocMap = new Map();
    let server: http.Server;
    let wsController: { close: () => Promise<void> } | null = null;
    let baseUrl = '';
    let wsUrl = '';

    beforeAll(async () => {
      store.set('rooms/room_test_1', {
        id: 'room_test_1',
        status: 'active',
        hostUserId: 'u_verified',
        currentHostUid: 'u_verified',
        speakerUids: ['u_verified'],
        listenerUids: [],
        participantsCount: 1,
      });

      const app = await createApp({
        skipVite: true,
        disableBackgroundWorkers: true,
        firestore: createFakeFirestore(store),
        aiClient: null,
        verifyIdToken: async (token: string) => {
          if (token === 'unverified-token') {
            return { uid: 'u_unverified', email: 'unverified@example.com', email_verified: false };
          }
          if (token === 'no-claim-token') {
            return { uid: 'u_noclaim', email: 'noclaim@example.com' };
          }
          if (token === 'verified-token') {
            return { uid: 'u_verified', email: 'verified@example.com', email_verified: true };
          }
          throw new Error('Unauthorized');
        },
      });

      await new Promise<void>(resolveStart => {
        server = app.listen(0, '127.0.0.1', () => {
          const addr = server.address();
          if (addr && typeof addr === 'object') {
            baseUrl = `http://127.0.0.1:${addr.port}`;
            wsUrl = `ws://127.0.0.1:${addr.port}/ws`;
          }
          wsController = app.locals.attachRealtimeWs(server, { disconnectGraceMs: 60 });
          resolveStart();
        });
      });
    });

    afterAll(async () => {
      if (wsController) await wsController.close();
      if (server) await new Promise<void>(r => server.close(() => r()));
    });

    it('rejects missing/invalid tokens with 401 and unverified tokens (false or omitted) with 403 email_not_verified across all protected API routes', async () => {
      const protectedPostEndpoints = [
        { path: '/api/livekit/token', body: { roomId: 'room_test_1' } },
        { path: '/api/daily/token', body: { roomId: 'room_test_1' } },
        { path: '/api/ai/coach/chat', body: { userId: 'u_unverified', message: 'hi' } },
        { path: '/api/ai/translate', body: { text: 'hello', targetLanguage: 'Spanish' } },
        { path: '/api/messages/send-direct', body: { recipientUid: 'u_verified', content: 'hi' } },
        { path: '/api/invitations/send', body: { recipientUid: 'u_verified' } },
        { path: '/api/upload/profile-photo', body: { imageBase64: 'aGVsbG8=' } },
        { path: '/api/media/sign', body: { folder: 'nixtalk_profiles', fileName: 'a.jpg', mimeType: 'image/jpeg', fileSize: 100 } },
        { path: '/api/rewards/claim', body: { totalActiveTimeMillis: 9999999 } },
        { path: '/api/rooms/close', body: { roomId: 'room_test_1' } },
        { path: '/api/rooms/beacon-leave', body: { roomId: 'room_test_1' } },
      ];

      for (const ep of protectedPostEndpoints) {
        const noAuthRes = await fetch(`${baseUrl}${ep.path}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(ep.body),
        });
        expect(noAuthRes.status).toBe(401);

        for (const badToken of ['unverified-token', 'no-claim-token']) {
          const unverifiedRes = await fetch(`${baseUrl}${ep.path}`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${badToken}`,
            },
            body: JSON.stringify(ep.body),
          });
          expect(unverifiedRes.status).toBe(403);
          const json: any = await unverifiedRes.json();
          expect(json.code).toBe('email_not_verified');
        }
      }

      // Attachment download route with unverified auth token must also fail with 403 email_not_verified
      const attRes = await fetch(
        `${baseUrl}/uploads/attachments/direct_u_unverified_u_verified/test.png?auth=unverified-token`
      );
      expect(attRes.status).toBe(403);
      const attJson: any = await attRes.json();
      expect(attJson.code).toBe('email_not_verified');

      // Health & auth status public checks remain responsive
      const healthRes = await fetch(`${baseUrl}/api/health`);
      expect(healthRes.status).toBe(200);
    });

    it('rejects WebSocket authentication for unverified (close 4003) and invalid (close 4001) tokens, and allows verified users', async () => {
      const unverifiedClose = await new Promise<{ code: number; reason: string }>((resolveClose, reject) => {
        const ws = new WebSocket(wsUrl);
        ws.on('open', () => {
          ws.send(JSON.stringify({ type: 'auth', idToken: 'unverified-token' }));
        });
        ws.on('close', (code, reason) => {
          resolveClose({ code, reason: reason.toString() });
        });
        ws.on('error', reject);
      });
      expect(unverifiedClose.code).toBe(4003);
      expect(unverifiedClose.reason).toContain('Email verification required');

      const invalidClose = await new Promise<{ code: number; reason: string }>((resolveClose, reject) => {
        const ws = new WebSocket(wsUrl);
        ws.on('open', () => {
          ws.send(JSON.stringify({ type: 'auth', idToken: 'forged-token' }));
        });
        ws.on('close', (code, reason) => {
          resolveClose({ code, reason: reason.toString() });
        });
        ws.on('error', reject);
      });
      expect(invalidClose.code).toBe(4001);

      const verifiedAuthed = await new Promise<any>((resolveOk, reject) => {
        const ws = new WebSocket(wsUrl);
        ws.on('open', () => {
          ws.send(JSON.stringify({ type: 'auth', idToken: 'verified-token' }));
        });
        ws.on('message', raw => {
          const parsed = JSON.parse(raw.toString());
          if (parsed.type === 'auth_ok') {
            ws.close();
            resolveOk(parsed);
          }
        });
        ws.on('error', reject);
      });
      expect(verifiedAuthed.type).toBe('auth_ok');
      expect(verifiedAuthed.uid).toBe('u_verified');
    });
  });
});
