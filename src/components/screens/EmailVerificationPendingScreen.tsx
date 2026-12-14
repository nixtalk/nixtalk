import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  Languages,
  Mail,
  CheckCircle,
  RefreshCw,
  LogOut,
  AlertCircle,
  Clock,
  HelpCircle,
  ChevronDown,
  ChevronUp,
  ShieldCheck,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../common/Button';
import {
  VERIFICATION_RESEND_COOLDOWN_SEC,
  maskEmailAddress,
  readStoredCooldownRemaining,
  writeStoredCooldownTimestamp,
} from '../../lib/authValidation';

export const EmailVerificationPendingScreen: React.FC = () => {
  const { user, checkEmailVerification, resendVerificationEmail, logout } = useAuth();
  const storageKey = `nixtalk_verify_resend_at_${user?.uid || 'anon'}`;

  const [checking, setChecking] = useState(false);
  const [resending, setResending] = useState(false);
  const [resendCountdown, setResendCountdown] = useState<number>(() =>
    readStoredCooldownRemaining(storageKey, VERIFICATION_RESEND_COOLDOWN_SEC)
  );
  const [showHelp, setShowHelp] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: 'success' | 'error' | 'info';
    text: string;
  } | null>(null);

  const lastAutoCheckRef = useRef<number>(0);

  // Sync cooldown key when user changes
  useEffect(() => {
    setResendCountdown(readStoredCooldownRemaining(storageKey, VERIFICATION_RESEND_COOLDOWN_SEC));
  }, [storageKey]);

  // Countdown tick
  useEffect(() => {
    if (resendCountdown <= 0) return;
    const timer = setInterval(() => {
      setResendCountdown(prev => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [resendCountdown]);

  const runSilentVerificationCheck = useCallback(async () => {
    const now = Date.now();
    if (now - lastAutoCheckRef.current < 10000 || checking) return;
    lastAutoCheckRef.current = now;
    try {
      await checkEmailVerification();
    } catch {
      // Silent background refresh should not overwrite explicit user banners unless user clicks
    }
  }, [checkEmailVerification, checking]);

  // Automatically re-check verification when returning from inbox tab / browser window
  useEffect(() => {
    if (typeof window === 'undefined' || typeof document === 'undefined') return;
    const onFocus = () => {
      void runSilentVerificationCheck();
    };
    const onVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        void runSilentVerificationCheck();
      }
    };
    window.addEventListener('focus', onFocus);
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => {
      window.removeEventListener('focus', onFocus);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, [runSilentVerificationCheck]);

  const handleCheckVerification = async () => {
    setChecking(true);
    setStatusMessage(null);
    try {
      const isVerified = await checkEmailVerification();
      if (!isVerified) {
        setStatusMessage({
          type: 'info',
          text: 'Your email is not verified yet. Open the verification link sent to your inbox, then tap this button again.',
        });
      }
    } catch (err: any) {
      setStatusMessage({
        type: 'error',
        text: err?.message || 'Unable to check verification status right now. Please try again.',
      });
    } finally {
      setChecking(false);
    }
  };

  const handleResendEmail = async () => {
    if (resendCountdown > 0 || resending) return;
    setResending(true);
    setStatusMessage(null);
    try {
      await resendVerificationEmail();
      writeStoredCooldownTimestamp(storageKey);
      setResendCountdown(VERIFICATION_RESEND_COOLDOWN_SEC);
      setStatusMessage({
        type: 'success',
        text: `A fresh verification link was sent to ${maskEmailAddress(user?.email)}. Please check your inbox and spam folder.`,
      });
    } catch (err: any) {
      setStatusMessage({
        type: 'error',
        text:
          err?.message ||
          'Unable to send a verification email right now. Please wait a moment and try again.',
      });
    } finally {
      setResending(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F6FF] dark:bg-[#100D2B] text-slate-900 dark:text-slate-100 flex flex-col justify-center items-center p-4 selection:bg-[#7958F5] selection:text-white">
      {/* Brand Header */}
      <div className="flex flex-col items-center mb-7 text-center">
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-[#7958F5] to-[#3878F6] flex items-center justify-center text-white shadow-xl shadow-[#7958F5]/30 mb-3">
          <Languages className="w-7 h-7" />
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          NixTalk
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 font-medium mt-1">
          Connect. Speak. Learn.
        </p>
      </div>

      {/* Verification Gate Card */}
      <div className="w-full max-w-md bg-white dark:bg-[#18143F] rounded-3xl border border-slate-200 dark:border-[#2B2363] shadow-xl p-6 sm:p-8 relative">
        <div className="text-center mb-6">
          <div className="w-14 h-14 rounded-2xl bg-[#7958F5]/10 text-[#7958F5] dark:text-[#a085ff] flex items-center justify-center mx-auto mb-4 relative">
            <Mail className="w-7 h-7" />
            <span
              className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-amber-400 rounded-full ring-2 ring-white dark:ring-[#18143F]"
              aria-hidden="true"
            />
          </div>

          <h2 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight mb-2">
            Verify Your Email Address
          </h2>
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            We sent a verification link to{' '}
            <strong className="text-slate-900 dark:text-white font-semibold" title={user?.email || ''}>
              {maskEmailAddress(user?.email)}
            </strong>
            . Please open the link to verify your account before accessing NixTalk chats, calls, or AI learning tools.
          </p>
        </div>

        {/* Status Feedback */}
        {statusMessage && (
          <div
            role="status"
            aria-live="polite"
            className={`mb-5 p-3.5 rounded-2xl text-xs flex items-start gap-2.5 animate-in fade-in border ${
              statusMessage.type === 'success'
                ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-700 dark:text-emerald-400'
                : statusMessage.type === 'error'
                ? 'bg-rose-500/10 border-rose-500/20 text-rose-600 dark:text-rose-400'
                : 'bg-amber-500/10 border-amber-500/20 text-amber-800 dark:text-amber-300'
            }`}
          >
            {statusMessage.type === 'success' ? (
              <CheckCircle className="w-4 h-4 shrink-0 mt-0.5" />
            ) : statusMessage.type === 'error' ? (
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            ) : (
              <Clock className="w-4 h-4 shrink-0 mt-0.5" />
            )}
            <span className="leading-relaxed font-medium">{statusMessage.text}</span>
          </div>
        )}

        <div className="space-y-3">
          <Button
            type="button"
            variant="primary"
            size="md"
            className="w-full justify-center min-h-[44px]"
            isLoading={checking}
            leftIcon={<CheckCircle className="w-4 h-4" />}
            onClick={handleCheckVerification}
          >
            I&apos;ve Verified My Email
          </Button>

          <Button
            type="button"
            variant="outline"
            size="md"
            className="w-full justify-center min-h-[44px]"
            disabled={resendCountdown > 0 || resending}
            isLoading={resending}
            leftIcon={<RefreshCw className={`w-4 h-4 ${resending ? 'animate-spin' : ''}`} />}
            onClick={handleResendEmail}
          >
            {resendCountdown > 0
              ? `Resend Email in ${resendCountdown}s`
              : 'Resend Verification Email'}
          </Button>

          <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400 pt-1">
            <ShieldCheck className="w-3.5 h-3.5 text-[#7958F5] shrink-0" />
            <span>Email verification protects your account and private messages.</span>
          </div>

          {/* Diagnostic Guidance Accordion */}
          <div className="pt-3 border-t border-slate-100 dark:border-[#2B2363]/80">
            <button
              type="button"
              onClick={() => setShowHelp(!showHelp)}
              aria-expanded={showHelp}
              className="w-full min-h-[44px] flex items-center justify-between text-xs font-semibold text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white py-2 cursor-pointer"
            >
              <span className="flex items-center gap-1.5">
                <HelpCircle className="w-3.5 h-3.5 text-[#7958F5]" />
                Not receiving the verification email?
              </span>
              {showHelp ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>

            {showHelp && (
              <div className="mt-1.5 mb-2 p-3.5 rounded-2xl bg-slate-50 dark:bg-[#130F35] text-[11px] text-slate-600 dark:text-slate-300 space-y-2 border border-slate-200/60 dark:border-[#2B2363]/60 animate-in fade-in">
                <p>
                  1. <strong>Check Spam, Promotions, or Junk folders:</strong> Automated verification messages are occasionally filtered there.
                </p>
                <p>
                  2. <strong>Search for &ldquo;NixTalk&rdquo; or &ldquo;noreply&rdquo;:</strong> Wait 1–2 minutes for mail delivery to complete.
                </p>
                <p>
                  3. <strong>Click the latest link:</strong> Requesting a new email invalidates older verification links.
                </p>
                <p>
                  4. <strong>Entered the wrong email?</strong> Tap &ldquo;Sign Out / Change Account&rdquo; below to register with the right address.
                </p>
              </div>
            )}

            <div className="mt-2 text-center">
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="w-full justify-center min-h-[44px] text-xs text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white"
                leftIcon={<LogOut className="w-3.5 h-3.5" />}
                onClick={logout}
              >
                Sign Out / Change Account
              </Button>
            </div>
          </div>
        </div>
      </div>

      <p className="mt-6 text-xs text-slate-400 text-center">
        Secured with Firebase Authentication &amp; Google Cloud Firestore
      </p>
    </div>
  );
};
