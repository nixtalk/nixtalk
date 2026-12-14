import React, { useEffect, useState } from 'react';
import {
  Languages,
  Mail,
  KeyRound,
  ArrowLeft,
  CheckCircle,
  AlertCircle,
  RefreshCw,
  Info,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../common/Button';
import {
  RESET_RESEND_COOLDOWN_SEC,
  readStoredCooldownRemaining,
  validateEmailFormat,
  writeStoredCooldownTimestamp,
} from '../../lib/authValidation';

interface ForgotPasswordScreenProps {
  initialEmail?: string;
  onBackToLogin: () => void;
}

const RESET_COOLDOWN_STORAGE_KEY = 'nixtalk_password_reset_sent_at';

export const ForgotPasswordScreen: React.FC<ForgotPasswordScreenProps> = ({
  initialEmail = '',
  onBackToLogin,
}) => {
  const { sendPasswordReset } = useAuth();

  const [email, setEmail] = useState(initialEmail);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmationMsg, setConfirmationMsg] = useState<string | null>(null);
  const [resendCountdown, setResendCountdown] = useState<number>(() =>
    readStoredCooldownRemaining(RESET_COOLDOWN_STORAGE_KEY, RESET_RESEND_COOLDOWN_SEC)
  );

  useEffect(() => {
    if (resendCountdown <= 0) return;
    const timer = setInterval(() => {
      setResendCountdown(prev => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [resendCountdown]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting || resendCountdown > 0) return;

    setErrorMsg(null);
    const check = validateEmailFormat(email);
    if (!check.valid) {
      setErrorMsg(check.error || 'Please enter a valid email address.');
      return;
    }

    setSubmitting(true);
    try {
      const { neutralMessage } = await sendPasswordReset(check.normalized);
      writeStoredCooldownTimestamp(RESET_COOLDOWN_STORAGE_KEY);
      setResendCountdown(RESET_RESEND_COOLDOWN_SEC);
      setConfirmationMsg(neutralMessage);
    } catch (err: any) {
      setErrorMsg(err?.message || 'Unable to process your reset request right now. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F6FF] dark:bg-[#100D2B] text-slate-900 dark:text-slate-100 flex flex-col justify-center items-center p-4 selection:bg-[#7958F5] selection:text-white">
      {/* Brand Header */}
      <div className="flex flex-col items-center mb-7 text-center max-w-sm">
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

      {/* Card */}
      <div className="w-full max-w-md bg-white dark:bg-[#18143F] rounded-3xl border border-slate-200 dark:border-[#2B2363] shadow-xl p-6 sm:p-8 relative">
        <div className="text-center mb-6">
          <div className="w-14 h-14 rounded-2xl bg-[#7958F5]/10 text-[#7958F5] dark:text-[#a085ff] flex items-center justify-center mx-auto mb-4">
            <KeyRound className="w-7 h-7" />
          </div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight mb-2">
            Reset Your Password
          </h2>
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            Enter your account email address and we will send you a secure link to choose a new password.
          </p>
        </div>

        {errorMsg && (
          <div
            role="alert"
            className="mb-5 p-3.5 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-xs text-rose-600 dark:text-rose-400 flex items-start gap-2.5 animate-in fade-in"
          >
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span className="leading-relaxed font-medium">{errorMsg}</span>
          </div>
        )}

        {confirmationMsg && (
          <div
            role="status"
            className="mb-5 p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-700 dark:text-emerald-300 flex items-start gap-2.5 animate-in fade-in"
          >
            <CheckCircle className="w-4 h-4 shrink-0 mt-0.5 text-emerald-600 dark:text-emerald-400" />
            <div className="space-y-1.5 leading-relaxed">
              <p className="font-semibold">Reset Request Submitted</p>
              <p>{confirmationMsg}</p>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="forgot-password-email"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1"
            >
              Email Address
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                id="forgot-password-email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={e => setEmail(e.target.value)}
                disabled={submitting}
                autoComplete="email"
                autoFocus
                className="w-full pl-10 pr-4 py-2.5 min-h-[44px] text-sm rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] focus:border-[#7958F5] focus:ring-2 focus:ring-[#7958F5]/20 focus:outline-none text-slate-900 dark:text-white"
              />
            </div>
          </div>

          <Button
            type="submit"
            variant="primary"
            size="md"
            isLoading={submitting}
            disabled={submitting || resendCountdown > 0}
            leftIcon={
              resendCountdown > 0 ? (
                <RefreshCw className="w-4 h-4" />
              ) : (
                <KeyRound className="w-4 h-4" />
              )
            }
            className="w-full justify-center min-h-[44px]"
          >
            {resendCountdown > 0
              ? `Resend Link in ${resendCountdown}s`
              : confirmationMsg
              ? 'Resend Reset Link'
              : 'Send Reset Link'}
          </Button>
        </form>

        <div className="mt-4 p-3 rounded-2xl bg-slate-50 dark:bg-[#130F35] border border-slate-200/70 dark:border-[#2B2363]/70 flex items-start gap-2 text-[11px] text-slate-500 dark:text-slate-400">
          <Info className="w-3.5 h-3.5 text-[#7958F5] shrink-0 mt-0.5" />
          <span className="leading-relaxed">
            Signed up with Google? Return to Login and choose <strong>Continue with Google</strong> to access your account.
          </span>
        </div>

        <div className="mt-5 pt-4 border-t border-slate-100 dark:border-[#2B2363]/80 text-center">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={onBackToLogin}
            leftIcon={<ArrowLeft className="w-4 h-4" />}
            className="w-full justify-center min-h-[44px] text-xs text-slate-600 dark:text-slate-300"
          >
            Back to Login
          </Button>
        </div>
      </div>

      <p className="mt-6 text-xs text-slate-400 text-center">
        Secured with Firebase Authentication &amp; Google Cloud Firestore
      </p>
    </div>
  );
};
