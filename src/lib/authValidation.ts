import type { User } from 'firebase/auth';
import type { UserProfile } from '../types';

export const MIN_PASSWORD_LENGTH = 6;
export const VERIFICATION_RESEND_COOLDOWN_SEC = 60;
export const RESET_RESEND_COOLDOWN_SEC = 60;

export type AuthActionMode = 'verifyEmail' | 'resetPassword' | 'recoverEmail';

export interface ParsedAuthAction {
  mode: AuthActionMode | null;
  oobCode: string | null;
  continueUrl: string | null;
}

export type AuthGuardScreenState =
  | 'loading'
  | 'action'
  | 'unauthenticated'
  | 'unverified'
  | 'profile_error'
  | 'onboarding'
  | 'verified';

const EMAIL_FORMAT_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateEmailFormat(rawEmail: string): {
  valid: boolean;
  normalized: string;
  error?: string;
} {
  if (typeof rawEmail !== 'string') {
    return { valid: false, normalized: '', error: 'Please enter your email address.' };
  }
  const trimmed = rawEmail.trim();
  if (!trimmed) {
    return { valid: false, normalized: '', error: 'Please enter your email address.' };
  }
  if (/[\r\n]/.test(trimmed) || trimmed.length > 254 || !EMAIL_FORMAT_REGEX.test(trimmed)) {
    return { valid: false, normalized: trimmed, error: 'Please enter a valid email address.' };
  }
  return { valid: true, normalized: trimmed };
}

export function validatePasswordPolicy(password: string): {
  valid: boolean;
  hasMinLength: boolean;
  minLength: number;
  strengthLabel: 'Too short' | 'Fair' | 'Strong';
  error?: string;
} {
  if (typeof password !== 'string' || password.length === 0) {
    return {
      valid: false,
      hasMinLength: false,
      minLength: MIN_PASSWORD_LENGTH,
      strengthLabel: 'Too short',
      error: 'Please enter a password.',
    };
  }
  if (password.length < MIN_PASSWORD_LENGTH) {
    return {
      valid: false,
      hasMinLength: false,
      minLength: MIN_PASSWORD_LENGTH,
      strengthLabel: 'Too short',
      error: `Password must be at least ${MIN_PASSWORD_LENGTH} characters long.`,
    };
  }
  const hasLetterAndNumber = /[A-Za-z]/.test(password) && /\d/.test(password);
  const strengthLabel = password.length >= 10 && hasLetterAndNumber ? 'Strong' : 'Fair';
  return {
    valid: true,
    hasMinLength: true,
    minLength: MIN_PASSWORD_LENGTH,
    strengthLabel,
  };
}

export function validateConfirmPassword(
  password: string,
  confirmPassword: string
): { valid: boolean; error?: string } {
  if (!confirmPassword) {
    return { valid: false, error: 'Please confirm your password.' };
  }
  if (password !== confirmPassword) {
    return { valid: false, error: 'Passwords do not match. Please re-enter both fields.' };
  }
  return { valid: true };
}

export function maskEmailAddress(emailStr?: string | null): string {
  if (!emailStr) return 'your registered email';
  const parts = emailStr.split('@');
  if (parts.length !== 2) return emailStr;
  const [name, domain] = parts;
  if (name.length <= 2) return `${name}***@${domain}`;
  return `${name[0]}***${name[name.length - 1]}@${domain}`;
}

export function resolveAppActionUrl(): string {
  const rawConfiguredUrl =
    typeof import.meta !== 'undefined'
      ? String((import.meta as any).env?.VITE_APP_URL || (import.meta as any).env?.VITE_PUBLIC_URL || '').trim()
      : '';

  if (rawConfiguredUrl && !rawConfiguredUrl.includes('example.com')) {
    try {
      const parsed = new URL(rawConfiguredUrl);
      if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
        return parsed.origin;
      }
    } catch {
      // Fall through to window.location.origin
    }
  }

  if (typeof window !== 'undefined' && window.location?.origin && window.location.origin !== 'null') {
    return window.location.origin;
  }

  return 'https://nixtalk.app';
}

export function parseAuthActionFromUrl(
  searchStr?: string,
  hashStr?: string,
  currentOrigin?: string
): ParsedAuthAction {
  const search =
    searchStr !== undefined
      ? searchStr
      : typeof window !== 'undefined'
      ? window.location.search
      : '';
  const hash =
    hashStr !== undefined
      ? hashStr
      : typeof window !== 'undefined'
      ? window.location.hash
      : '';

  const params = new URLSearchParams(search.startsWith('?') ? search.slice(1) : search);
  let mode = params.get('mode');
  let oobCode = params.get('oobCode');
  let rawContinue = params.get('continueUrl');

  if ((!mode || !oobCode) && hash.includes('?')) {
    const hashParams = new URLSearchParams(hash.split('?')[1]);
    mode = mode || hashParams.get('mode');
    oobCode = oobCode || hashParams.get('oobCode');
    rawContinue = rawContinue || hashParams.get('continueUrl');
  }

  const validModes: AuthActionMode[] = ['verifyEmail', 'resetPassword', 'recoverEmail'];
  const cleanMode = validModes.includes(mode as AuthActionMode) ? (mode as AuthActionMode) : null;
  const cleanCode = typeof oobCode === 'string' && oobCode.trim().length > 0 ? oobCode.trim() : null;

  let safeContinueUrl: string | null = null;
  if (rawContinue) {
    try {
      const base = currentOrigin || (typeof window !== 'undefined' ? window.location.origin : 'https://nixtalk.app');
      const parsed = new URL(rawContinue, base);
      if (parsed.origin === base) {
        safeContinueUrl = parsed.href;
      }
    } catch {
      safeContinueUrl = null;
    }
  }

  if (!cleanMode || !cleanCode) {
    return { mode: null, oobCode: null, continueUrl: null };
  }

  return { mode: cleanMode, oobCode: cleanCode, continueUrl: safeContinueUrl };
}

export function stripAuthActionParamsFromUrl(): void {
  if (typeof window === 'undefined') return;
  try {
    const url = new URL(window.location.href);
    const keysToStrip = ['mode', 'oobCode', 'apiKey', 'lang', 'continueUrl'];
    let changed = false;
    for (const key of keysToStrip) {
      if (url.searchParams.has(key)) {
        url.searchParams.delete(key);
        changed = true;
      }
    }
    if (url.hash.includes('reset-password') || url.hash.includes('oobCode=')) {
      url.hash = '';
      changed = true;
    }
    if (changed) {
      const nextUrl = `${url.pathname}${url.search}${url.hash}`;
      window.history.replaceState(null, '', nextUrl || '/');
    }
  } catch {
    // ignore history errors in constrained environments
  }
}

export function resolveAuthGuardState(input: {
  loading: boolean;
  profileLoading?: boolean;
  user: Pick<User, 'uid' | 'emailVerified'> | null;
  userProfile: Pick<UserProfile, 'onboardingCompleted'> | null;
  profileError?: string | null;
  demoMode: boolean;
  activeAction?: ParsedAuthAction | null;
}): AuthGuardScreenState {
  if (input.activeAction?.mode && input.activeAction?.oobCode) {
    return 'action';
  }
  if (input.loading) {
    return 'loading';
  }
  // Critical fail-closed rule: an authenticated unverified user NEVER enters Demo Mode or protected UI
  if (input.user && !input.user.emailVerified) {
    return 'unverified';
  }
  if (!input.user && !input.demoMode) {
    return 'unauthenticated';
  }
  if (input.user && input.user.emailVerified) {
    if (input.profileLoading && !input.userProfile) {
      return 'loading';
    }
    if (!input.userProfile && input.profileError) {
      return 'profile_error';
    }
    if (input.userProfile && !input.userProfile.onboardingCompleted) {
      return 'onboarding';
    }
  }
  return 'verified';
}

export function isVerifiedUserSession(
  user: Pick<User, 'uid' | 'emailVerified'> | null | undefined
): boolean {
  return Boolean(user && user.uid && user.emailVerified === true);
}

export function canExecuteProtectedAppEffects(input: {
  user: Pick<User, 'uid' | 'emailVerified'> | null | undefined;
  loading: boolean;
  demoMode: boolean;
}): boolean {
  return !input.loading && !input.demoMode && isVerifiedUserSession(input.user);
}

export function computeCooldownRemaining(
  lastSentAtMs: number | null,
  cooldownSec: number,
  nowMs: number = Date.now()
): number {
  if (!lastSentAtMs || !Number.isFinite(lastSentAtMs)) return 0;
  const elapsedSec = Math.floor((nowMs - lastSentAtMs) / 1000);
  if (elapsedSec >= cooldownSec || elapsedSec < 0) return 0;
  return cooldownSec - elapsedSec;
}

export function readStoredCooldownRemaining(storageKey: string, cooldownSec: number): number {
  if (typeof window === 'undefined') return 0;
  try {
    const raw = window.sessionStorage.getItem(storageKey);
    if (!raw) return 0;
    const ts = Number(raw);
    return computeCooldownRemaining(ts, cooldownSec);
  } catch {
    return 0;
  }
}

export function writeStoredCooldownTimestamp(storageKey: string, timestampMs: number = Date.now()): void {
  if (typeof window === 'undefined') return;
  try {
    window.sessionStorage.setItem(storageKey, String(timestampMs));
  } catch {
    // ignore storage failures
  }
}

export function parseFirebaseAuthError(
  err: any,
  context: 'login' | 'register' | 'reset_request' | 'reset_confirm' | 'verify' | 'change_password' = 'login'
): string {
  const code = String(err?.code || '');
  switch (code) {
    case 'auth/invalid-email':
      return 'Please enter a valid email address.';
    case 'auth/user-disabled':
      return 'This account has been disabled. Contact support if you need help.';
    case 'auth/user-not-found':
      if (context === 'reset_request') {
        return 'If an account exists for this email address, you will receive a password reset link.';
      }
      return 'Incorrect email or password. Please verify your details.';
    case 'auth/wrong-password':
    case 'auth/invalid-credential':
      if (context === 'change_password') {
        return 'Your current password is incorrect. Please check and try again.';
      }
      return 'Incorrect email or password. Please verify your details.';
    case 'auth/email-already-in-use':
      return 'An account with this email already exists. Try signing in instead.';
    case 'auth/weak-password':
      return `Password must be at least ${MIN_PASSWORD_LENGTH} characters long.`;
    case 'auth/requires-recent-login':
      return 'For security, please sign out and sign back in before updating your password.';
    case 'auth/user-token-expired':
      return 'Your session has expired. Please sign in again to continue.';
    case 'auth/invalid-action-code':
      return context === 'verify'
        ? 'This verification link is invalid or has already been used.'
        : 'This password reset link is invalid or has already been used.';
    case 'auth/expired-action-code':
      return context === 'verify'
        ? 'This verification link has expired. Request a fresh verification email below.'
        : 'This password reset link has expired. Please request a new password reset link.';
    case 'auth/popup-closed-by-user':
      return 'Sign-in cancelled. The Google popup was closed before completing.';
    case 'auth/popup-blocked':
      return 'The sign-in popup was blocked by your browser. Please allow popups for NixTalk.';
    case 'auth/network-request-failed':
      return 'Network connection issue. Please check your internet connectivity and try again.';
    case 'auth/operation-not-allowed':
      return 'This sign-in method is currently unavailable. Please contact support or try Google Sign-In.';
    case 'auth/too-many-requests':
      return 'Too many requests sent. Please wait a few minutes before trying again.';
    case 'auth/missing-email':
      return 'Please enter your email address.';
    case 'auth/quota-exceeded':
      return 'Email delivery quota is temporarily reached. Please try again in a few minutes.';
    case 'auth/unauthorized-domain':
      return 'This domain is not authorized for authentication. Please contact support.';
    case 'auth/unauthorized-continue-uri':
    case 'auth/invalid-continue-uri':
      return 'Redirect domain is not authorized in Firebase Console. Please contact support or try again.';
    default:
      if (typeof err?.message === 'string' && err.message.trim() && !err.message.includes('Firebase:')) {
        return err.message;
      }
      return 'Authentication error occurred. Please try again.';
  }
}
