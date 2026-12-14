import React, { useState } from 'react';
import {
  Languages,
  Mail,
  Lock,
  User,
  ArrowRight,
  AlertCircle,
  Eye,
  EyeOff,
  Sparkles,
  Check,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../common/Button';
import {
  MIN_PASSWORD_LENGTH,
  validateConfirmPassword,
  validateEmailFormat,
  validatePasswordPolicy,
} from '../../lib/authValidation';

interface AuthScreenProps {
  onExploreDemo?: () => void;
  onForgotPassword?: (prefillEmail?: string) => void;
}

export const AuthScreen: React.FC<AuthScreenProps> = ({
  onExploreDemo,
  onForgotPassword,
}) => {
  const {
    loginWithEmail,
    registerWithEmail,
    loginWithGoogle,
    error,
    clearError,
  } = useAuth();

  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [clientError, setClientError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setClientError(null);
    clearError();

    const emailCheck = validateEmailFormat(email);
    if (!emailCheck.valid) {
      setClientError(emailCheck.error || 'Please enter a valid email address.');
      return;
    }

    if (!password) {
      setClientError('Please enter your password.');
      return;
    }

    if (mode === 'signup') {
      if (!displayName.trim()) {
        setClientError('Please enter your display name.');
        return;
      }
      const passCheck = validatePasswordPolicy(password);
      if (!passCheck.valid) {
        setClientError(passCheck.error || `Password must be at least ${MIN_PASSWORD_LENGTH} characters long.`);
        return;
      }
      const confirmCheck = validateConfirmPassword(password, confirmPassword);
      if (!confirmCheck.valid) {
        setClientError(confirmCheck.error || 'Passwords do not match.');
        return;
      }
    }

    setSubmitting(true);
    try {
      if (mode === 'signup') {
        await registerWithEmail(emailCheck.normalized, password, displayName.trim());
      } else {
        await loginWithEmail(emailCheck.normalized, password);
      }
    } catch {
      // Error handled and displayed cleanly via AuthContext
    } finally {
      setSubmitting(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setClientError(null);
    clearError();
    setSubmitting(true);
    try {
      await loginWithGoogle();
    } catch {
      // Error handled by AuthContext
    } finally {
      setSubmitting(false);
    }
  };

  const [hasPendingInvitation] = useState(() => {
    try {
      return Boolean(
        typeof window !== 'undefined' &&
        (sessionStorage.getItem('pendingRoomId') || localStorage.getItem('pendingRoomId'))
      );
    } catch {
      return false;
    }
  });

  const activeError = clientError || error;
  const passwordPolicy = validatePasswordPolicy(password);
  const confirmMatch = confirmPassword.length > 0 && password === confirmPassword;

  return (
    <div className="min-h-screen bg-[#F7F6FF] dark:bg-[#100D2B] text-slate-900 dark:text-slate-100 flex flex-col justify-center items-center p-4 selection:bg-[#7958F5] selection:text-white">
      {/* Brand Header */}
      <div className="flex flex-col items-center mb-8 text-center max-w-sm">
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-[#7958F5] to-[#3878F6] flex items-center justify-center text-white shadow-xl shadow-[#7958F5]/30 mb-3">
          <Languages className="w-7 h-7" />
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          NixTalk
        </h1>
        <p className="text-xs font-bold text-[#7958F5] dark:text-[#a085ff] uppercase tracking-widest mt-0.5">
          Connect. Speak. Learn.
        </p>
        <p className="text-sm text-slate-500 dark:text-slate-400 font-medium mt-1">
          {mode === 'signin' ? 'Your next conversation starts here.' : 'Join global language learners today.'}
        </p>
      </div>

      {/* Auth Card */}
      <div className="w-full max-w-md bg-white dark:bg-[#18143F] rounded-3xl border border-slate-200 dark:border-[#2B2363] shadow-xl p-6 sm:p-8 relative">
        {/* Room Invitation Banner */}
        {hasPendingInvitation && (
          <div className="mb-5 p-3.5 rounded-2xl bg-[#7958F5]/10 border border-[#7958F5]/25 text-xs text-[#623ce8] dark:text-[#a085ff] flex items-center gap-2.5 animate-in fade-in">
            <Sparkles className="w-4 h-4 shrink-0 text-[#7958F5]" />
            <span className="leading-relaxed">
              <strong>You were invited to a live voice room!</strong> Sign in or create an account to enter automatically.
            </span>
          </div>
        )}

        {/* Mode Switcher */}
        <div className="flex items-center p-1 bg-slate-100 dark:bg-[#130F35] rounded-xl mb-6 text-xs font-semibold">
          <button
            type="button"
            onClick={() => {
              setMode('signin');
              setClientError(null);
              clearError();
            }}
            className={`flex-1 min-h-[44px] py-2.5 rounded-lg text-center transition-all cursor-pointer ${
              mode === 'signin'
                ? 'bg-white dark:bg-[#221B54] text-slate-900 dark:text-white shadow-xs font-bold'
                : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('signup');
              setClientError(null);
              clearError();
            }}
            className={`flex-1 min-h-[44px] py-2.5 rounded-lg text-center transition-all cursor-pointer ${
              mode === 'signup'
                ? 'bg-white dark:bg-[#221B54] text-slate-900 dark:text-white shadow-xs font-bold'
                : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
            }`}
          >
            Create Account
          </button>
        </div>

        {/* Error Notification */}
        {activeError && (
          <div
            role="alert"
            className="mb-5 p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/20 text-xs text-rose-600 dark:text-rose-400 flex items-start gap-2.5 animate-in fade-in"
          >
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span className="leading-relaxed">{activeError}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'signup' && (
            <div>
              <label
                htmlFor="auth-display-name"
                className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1"
              >
                Your Full Name / Handle
              </label>
              <div className="relative">
                <User className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  id="auth-display-name"
                  type="text"
                  placeholder="e.g. Alex Rivera"
                  value={displayName}
                  onChange={e => setDisplayName(e.target.value)}
                  disabled={submitting}
                  autoComplete="name"
                  className="w-full pl-10 pr-4 py-2.5 min-h-[44px] text-sm rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] focus:border-[#7958F5] focus:ring-2 focus:ring-[#7958F5]/20 focus:outline-none text-slate-900 dark:text-white"
                />
              </div>
            </div>
          )}

          <div>
            <label
              htmlFor="auth-email"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1"
            >
              Email Address
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                id="auth-email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={e => setEmail(e.target.value)}
                disabled={submitting}
                autoComplete="email"
                className="w-full pl-10 pr-4 py-2.5 min-h-[44px] text-sm rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] focus:border-[#7958F5] focus:ring-2 focus:ring-[#7958F5]/20 focus:outline-none text-slate-900 dark:text-white"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label
                htmlFor="auth-password"
                className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                Password
              </label>
              {mode === 'signin' && (
                <button
                  type="button"
                  onClick={() => onForgotPassword?.(email.trim())}
                  className="min-h-[44px] inline-flex items-center text-xs font-semibold text-[#7958F5] dark:text-[#a085ff] hover:underline cursor-pointer px-1"
                >
                  Forgot Password?
                </button>
              )}
            </div>
            <div className="relative">
              <Lock className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                id="auth-password"
                type={showPassword ? 'text' : 'password'}
                placeholder={
                  mode === 'signup'
                    ? `At least ${MIN_PASSWORD_LENGTH} characters`
                    : 'Enter your password'
                }
                value={password}
                onChange={e => setPassword(e.target.value)}
                disabled={submitting}
                autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
                className="w-full pl-10 pr-12 py-2.5 min-h-[44px] text-sm rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] focus:border-[#7958F5] focus:ring-2 focus:ring-[#7958F5]/20 focus:outline-none text-slate-900 dark:text-white"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-1 top-1/2 -translate-y-1/2 min-w-[44px] min-h-[44px] flex items-center justify-center text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {mode === 'signup' && (
            <div>
              <label
                htmlFor="auth-confirm-password"
                className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1"
              >
                Confirm Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  id="auth-confirm-password"
                  type={showConfirmPassword ? 'text' : 'password'}
                  placeholder="Re-enter your password"
                  value={confirmPassword}
                  onChange={e => setConfirmPassword(e.target.value)}
                  disabled={submitting}
                  autoComplete="new-password"
                  className="w-full pl-10 pr-12 py-2.5 min-h-[44px] text-sm rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] focus:border-[#7958F5] focus:ring-2 focus:ring-[#7958F5]/20 focus:outline-none text-slate-900 dark:text-white"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-1 top-1/2 -translate-y-1/2 min-w-[44px] min-h-[44px] flex items-center justify-center text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
                  aria-label={showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'}
                >
                  {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>

              {/* Password policy checklist for registration */}
              <div className="mt-2.5 space-y-1.5 text-[11px]">
                <div className="flex items-center gap-1.5">
                  <span
                    className={`w-4 h-4 rounded-full flex items-center justify-center text-[9px] font-bold ${
                      passwordPolicy.hasMinLength
                        ? 'bg-emerald-500 text-white'
                        : 'bg-slate-200 dark:bg-slate-700 text-slate-400'
                    }`}
                  >
                    {passwordPolicy.hasMinLength ? <Check className="w-2.5 h-2.5" /> : '•'}
                  </span>
                  <span
                    className={
                      passwordPolicy.hasMinLength
                        ? 'text-emerald-600 dark:text-emerald-400 font-medium'
                        : 'text-slate-400'
                    }
                  >
                    At least {MIN_PASSWORD_LENGTH} characters long
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  <span
                    className={`w-4 h-4 rounded-full flex items-center justify-center text-[9px] font-bold ${
                      confirmMatch
                        ? 'bg-emerald-500 text-white'
                        : 'bg-slate-200 dark:bg-slate-700 text-slate-400'
                    }`}
                  >
                    {confirmMatch ? <Check className="w-2.5 h-2.5" /> : '•'}
                  </span>
                  <span
                    className={
                      confirmMatch
                        ? 'text-emerald-600 dark:text-emerald-400 font-medium'
                        : 'text-slate-400'
                    }
                  >
                    Passwords match
                  </span>
                </div>

                <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed pt-1">
                  A verification email link will be sent to verify your address before entering NixTalk.
                </p>
              </div>
            </div>
          )}

          <Button
            type="submit"
            variant="primary"
            size="lg"
            isLoading={submitting}
            rightIcon={<ArrowRight className="w-4 h-4" />}
            className="w-full mt-2 justify-center min-h-[44px]"
          >
            {mode === 'signin' ? 'Sign In to NixTalk' : 'Create NixTalk Account'}
          </Button>
        </form>

        {/* Divider */}
        <div className="my-5 flex items-center gap-3">
          <div className="flex-1 h-px bg-slate-200 dark:bg-[#2B2363]" />
          <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
            Or continue with
          </span>
          <div className="flex-1 h-px bg-slate-200 dark:bg-[#2B2363]" />
        </div>

        {/* Google Sign In Button */}
        <button
          type="button"
          onClick={handleGoogleSignIn}
          disabled={submitting}
          className="w-full min-h-[44px] flex items-center justify-center gap-3 py-2.5 px-4 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900/60 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors text-xs font-semibold text-slate-700 dark:text-slate-200 cursor-pointer shadow-xs"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill="#4285F4"
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
            />
            <path
              fill="#34A853"
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            />
            <path
              fill="#FBBC05"
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
            />
            <path
              fill="#EA4335"
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
            />
          </svg>
          <span>Continue with Google</span>
        </button>

        {/* Demo Mode Fallback Trigger */}
        {onExploreDemo && (
          <div className="mt-6 pt-4 border-t border-slate-100 dark:border-[#2B2363]/80 text-center">
            <button
              type="button"
              onClick={onExploreDemo}
              className="min-h-[44px] inline-flex items-center justify-center px-2 text-xs text-slate-500 dark:text-slate-400 hover:text-[#7958F5] dark:hover:text-[#a085ff] underline cursor-pointer font-medium"
            >
              Continue with Preview Mode (Explore without signing in)
            </button>
          </div>
        )}
      </div>

      <p className="mt-6 text-xs text-slate-400 text-center">
        Secured with Firebase Authentication &amp; Google Cloud Firestore
      </p>
    </div>
  );
};
