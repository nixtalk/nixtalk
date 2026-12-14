import React, { useEffect, useState } from 'react';
import {
  Languages,
  Lock,
  Eye,
  EyeOff,
  CheckCircle,
  AlertCircle,
  ArrowLeft,
  Check,
  ShieldCheck,
  KeyRound,
  RefreshCw,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../common/Button';
import {
  MIN_PASSWORD_LENGTH,
  ParsedAuthAction,
  maskEmailAddress,
  validateConfirmPassword,
  validatePasswordPolicy,
} from '../../lib/authValidation';

interface ResetPasswordScreenProps {
  action: ParsedAuthAction;
  isSignedIn: boolean;
  onDoneToLogin: () => void;
  onVerifiedContinue: () => void;
  onRequestNewReset: () => void;
}

type ResetStage = 'verifying' | 'invalid' | 'form' | 'success';
type VerifyStage = 'verifying' | 'verified' | 'invalid';

export const ResetPasswordScreen: React.FC<ResetPasswordScreenProps> = ({
  action,
  isSignedIn,
  onDoneToLogin,
  onVerifiedContinue,
  onRequestNewReset,
}) => {
  const { verifyResetActionCode, confirmResetPassword, verifyEmailActionCode } = useAuth();

  // Password Reset state
  const [resetStage, setResetStage] = useState<ResetStage>('verifying');
  const [resetEmail, setResetEmail] = useState<string>('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Email Verification link state
  const [verifyStage, setVerifyStage] = useState<VerifyStage>('verifying');
  const [verifiedWhileSignedIn, setVerifiedWhileSignedIn] = useState<boolean>(isSignedIn);

  useEffect(() => {
    let active = true;
    const oobCode = action.oobCode;
    if (!oobCode || !action.mode) {
      setResetStage('invalid');
      setVerifyStage('invalid');
      setErrorMessage('This security link is missing required parameters.');
      return;
    }

    if (action.mode === 'verifyEmail') {
      setVerifyStage('verifying');
      setErrorMessage(null);
      verifyEmailActionCode(oobCode)
        .then(res => {
          if (!active) return;
          if (res.verified) {
            setVerifiedWhileSignedIn(res.alreadySignedIn);
            setVerifyStage('verified');
          } else {
            setVerifyStage('invalid');
            setErrorMessage('Verification could not be completed. Please try requesting a fresh email link.');
          }
        })
        .catch((err: any) => {
          if (!active) return;
          setVerifyStage('invalid');
          setErrorMessage(err?.message || 'This verification link is invalid or has expired.');
        });
    } else if (action.mode === 'resetPassword') {
      setResetStage('verifying');
      setErrorMessage(null);
      verifyResetActionCode(oobCode)
        .then(res => {
          if (!active) return;
          setResetEmail(res.email);
          setResetStage('form');
        })
        .catch((err: any) => {
          if (!active) return;
          setResetStage('invalid');
          setErrorMessage(err?.message || 'This password reset link is invalid or has expired.');
        });
    } else {
      setResetStage('invalid');
      setVerifyStage('invalid');
      setErrorMessage('Unsupported security action link.');
    }

    return () => {
      active = false;
    };
  }, [action.mode, action.oobCode]);

  const passwordCheck = validatePasswordPolicy(newPassword);
  const confirmCheck = validateConfirmPassword(newPassword, confirmPassword);

  const handleResetSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!passwordCheck.valid) {
      setErrorMessage(passwordCheck.error || `Password must be at least ${MIN_PASSWORD_LENGTH} characters long.`);
      return;
    }
    if (!confirmCheck.valid) {
      setErrorMessage(confirmCheck.error || 'Passwords do not match.');
      return;
    }
    if (!action.oobCode) {
      setResetStage('invalid');
      setErrorMessage('Reset code is missing or expired.');
      return;
    }

    setSubmitting(true);
    try {
      await confirmResetPassword(action.oobCode, newPassword);
      setNewPassword('');
      setConfirmPassword('');
      setResetStage('success');
    } catch (err: any) {
      const msg = err?.message || 'Unable to reset password. Please request a new reset link.';
      if (msg.toLowerCase().includes('expired') || msg.toLowerCase().includes('already been used')) {
        setResetStage('invalid');
      }
      setErrorMessage(msg);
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

      {/* Main Card */}
      <div className="w-full max-w-md bg-white dark:bg-[#18143F] rounded-3xl border border-slate-200 dark:border-[#2B2363] shadow-xl p-6 sm:p-8 relative">
        {/* === EMAIL VERIFICATION LINK FLOW === */}
        {action.mode === 'verifyEmail' && (
          <>
            {verifyStage === 'verifying' && (
              <div className="text-center py-6 space-y-4">
                <div className="w-14 h-14 rounded-2xl bg-[#7958F5]/10 text-[#7958F5] dark:text-[#a085ff] flex items-center justify-center mx-auto">
                  <RefreshCw className="w-7 h-7 animate-spin" />
                </div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                  Verifying Your Email...
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  Validating your activation link with Firebase Authentication.
                </p>
              </div>
            )}

            {verifyStage === 'verified' && (
              <div className="text-center space-y-5">
                <div className="w-14 h-14 rounded-2xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto">
                  <CheckCircle className="w-7 h-7" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                    Email Address Verified
                  </h2>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    Your NixTalk email address is now confirmed.{' '}
                    {verifiedWhileSignedIn
                      ? 'Your session has been refreshed and you can continue into NixTalk.'
                      : 'Sign in with your verified credentials to access NixTalk.'}
                  </p>
                </div>
                <Button
                  type="button"
                  variant="primary"
                  size="md"
                  className="w-full justify-center min-h-[44px]"
                  onClick={verifiedWhileSignedIn ? onVerifiedContinue : onDoneToLogin}
                >
                  {verifiedWhileSignedIn ? 'Continue to NixTalk' : 'Continue to Login'}
                </Button>
              </div>
            )}

            {verifyStage === 'invalid' && (
              <div className="text-center space-y-5">
                <div className="w-14 h-14 rounded-2xl bg-rose-500/10 text-rose-600 dark:text-rose-400 flex items-center justify-center mx-auto">
                  <AlertCircle className="w-7 h-7" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                    Verification Link Invalid or Expired
                  </h2>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {errorMessage || 'Please return to NixTalk and request a fresh verification email.'}
                  </p>
                </div>
                <Button
                  type="button"
                  variant="primary"
                  size="md"
                  className="w-full justify-center min-h-[44px]"
                  onClick={isSignedIn ? onVerifiedContinue : onDoneToLogin}
                >
                  {isSignedIn ? 'Return to Verification Screen' : 'Back to Login'}
                </Button>
              </div>
            )}
          </>
        )}

        {/* === PASSWORD RESET LINK FLOW === */}
        {action.mode === 'resetPassword' && (
          <>
            {resetStage === 'verifying' && (
              <div className="text-center py-6 space-y-4">
                <div className="w-14 h-14 rounded-2xl bg-[#7958F5]/10 text-[#7958F5] dark:text-[#a085ff] flex items-center justify-center mx-auto">
                  <RefreshCw className="w-7 h-7 animate-spin" />
                </div>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                  Checking Reset Link...
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  Please wait while we verify your password reset request.
                </p>
              </div>
            )}

            {resetStage === 'invalid' && (
              <div className="text-center space-y-5">
                <div className="w-14 h-14 rounded-2xl bg-rose-500/10 text-rose-600 dark:text-rose-400 flex items-center justify-center mx-auto">
                  <AlertCircle className="w-7 h-7" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                    Reset Link Expired or Invalid
                  </h2>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {errorMessage ||
                      'This password reset link is invalid, expired, or has already been used.'}
                  </p>
                </div>
                <div className="space-y-2.5">
                  <Button
                    type="button"
                    variant="primary"
                    size="md"
                    className="w-full justify-center min-h-[44px]"
                    leftIcon={<KeyRound className="w-4 h-4" />}
                    onClick={onRequestNewReset}
                  >
                    Request a New Reset Link
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="w-full justify-center min-h-[44px]"
                    leftIcon={<ArrowLeft className="w-4 h-4" />}
                    onClick={onDoneToLogin}
                  >
                    Back to Login
                  </Button>
                </div>
              </div>
            )}

            {resetStage === 'form' && (
              <>
                <div className="text-center mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-[#7958F5]/10 text-[#7958F5] dark:text-[#a085ff] flex items-center justify-center mx-auto mb-4">
                    <ShieldCheck className="w-7 h-7" />
                  </div>
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight mb-2">
                    Create a New Password
                  </h2>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    Choose a strong new password for{' '}
                    <strong className="text-slate-900 dark:text-white font-semibold">
                      {maskEmailAddress(resetEmail)}
                    </strong>
                    .
                  </p>
                </div>

                {errorMessage && (
                  <div
                    role="alert"
                    className="mb-5 p-3.5 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-xs text-rose-600 dark:text-rose-400 flex items-start gap-2.5 animate-in fade-in"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span className="leading-relaxed font-medium">{errorMessage}</span>
                  </div>
                )}

                <form onSubmit={handleResetSubmit} className="space-y-4">
                  <div>
                    <label
                      htmlFor="reset-new-password"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1"
                    >
                      New Password
                    </label>
                    <div className="relative">
                      <Lock className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                      <input
                        id="reset-new-password"
                        type={showNewPassword ? 'text' : 'password'}
                        placeholder={`At least ${MIN_PASSWORD_LENGTH} characters`}
                        value={newPassword}
                        onChange={e => setNewPassword(e.target.value)}
                        disabled={submitting}
                        autoComplete="new-password"
                        autoFocus
                        className="w-full pl-10 pr-12 py-2.5 min-h-[44px] text-sm rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] focus:border-[#7958F5] focus:ring-2 focus:ring-[#7958F5]/20 focus:outline-none text-slate-900 dark:text-white"
                      />
                      <button
                        type="button"
                        onClick={() => setShowNewPassword(v => !v)}
                        aria-label={showNewPassword ? 'Hide new password' : 'Show new password'}
                        className="absolute right-1 top-1/2 -translate-y-1/2 min-w-[44px] min-h-[44px] flex items-center justify-center text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
                      >
                        {showNewPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="reset-confirm-password"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1"
                    >
                      Confirm New Password
                    </label>
                    <div className="relative">
                      <Lock className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                      <input
                        id="reset-confirm-password"
                        type={showConfirmPassword ? 'text' : 'password'}
                        placeholder="Re-enter your new password"
                        value={confirmPassword}
                        onChange={e => setConfirmPassword(e.target.value)}
                        disabled={submitting}
                        autoComplete="new-password"
                        className="w-full pl-10 pr-12 py-2.5 min-h-[44px] text-sm rounded-xl bg-slate-50 dark:bg-[#130F35] border border-slate-200 dark:border-[#2B2363] focus:border-[#7958F5] focus:ring-2 focus:ring-[#7958F5]/20 focus:outline-none text-slate-900 dark:text-white"
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword(v => !v)}
                        aria-label={showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'}
                        className="absolute right-1 top-1/2 -translate-y-1/2 min-w-[44px] min-h-[44px] flex items-center justify-center text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
                      >
                        {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  {/* Policy Requirements */}
                  <div className="space-y-1.5 pt-1 text-[11px]">
                    <div className="flex items-center gap-1.5">
                      <span
                        className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-bold ${
                          passwordCheck.hasMinLength
                            ? 'bg-emerald-500 text-white'
                            : 'bg-slate-200 dark:bg-slate-700 text-slate-400'
                        }`}
                      >
                        {passwordCheck.hasMinLength ? <Check className="w-2.5 h-2.5" /> : '•'}
                      </span>
                      <span
                        className={
                          passwordCheck.hasMinLength
                            ? 'text-emerald-600 dark:text-emerald-400 font-medium'
                            : 'text-slate-500 dark:text-slate-400'
                        }
                      >
                        At least {MIN_PASSWORD_LENGTH} characters long
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <span
                        className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-bold ${
                          confirmPassword.length > 0 && confirmCheck.valid
                            ? 'bg-emerald-500 text-white'
                            : 'bg-slate-200 dark:bg-slate-700 text-slate-400'
                        }`}
                      >
                        {confirmPassword.length > 0 && confirmCheck.valid ? (
                          <Check className="w-2.5 h-2.5" />
                        ) : (
                          '•'
                        )}
                      </span>
                      <span
                        className={
                          confirmPassword.length > 0 && confirmCheck.valid
                            ? 'text-emerald-600 dark:text-emerald-400 font-medium'
                            : 'text-slate-500 dark:text-slate-400'
                        }
                      >
                        Passwords match
                      </span>
                    </div>
                  </div>

                  <Button
                    type="submit"
                    variant="primary"
                    size="md"
                    isLoading={submitting}
                    className="w-full justify-center min-h-[44px]"
                  >
                    Update Password
                  </Button>
                </form>

                <div className="mt-4 text-center">
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={onDoneToLogin}
                    leftIcon={<ArrowLeft className="w-4 h-4" />}
                    className="w-full justify-center min-h-[44px] text-xs"
                  >
                    Back to Login
                  </Button>
                </div>
              </>
            )}

            {resetStage === 'success' && (
              <div className="text-center space-y-5">
                <div className="w-14 h-14 rounded-2xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto">
                  <CheckCircle className="w-7 h-7" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                    Your Password Has Been Reset
                  </h2>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    Your NixTalk password has been securely updated. You can now sign in with your new password.
                  </p>
                </div>
                <Button
                  type="button"
                  variant="primary"
                  size="md"
                  className="w-full justify-center min-h-[44px]"
                  onClick={onDoneToLogin}
                >
                  Return to Login
                </Button>
              </div>
            )}
          </>
        )}

        {action.mode !== 'verifyEmail' && action.mode !== 'resetPassword' && (
          <div className="text-center space-y-5">
            <div className="w-14 h-14 rounded-2xl bg-rose-500/10 text-rose-600 dark:text-rose-400 flex items-center justify-center mx-auto">
              <AlertCircle className="w-7 h-7" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                Security Action Not Supported Here
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                {errorMessage || 'Please return to login and sign in or request a new security email.'}
              </p>
            </div>
            <Button
              type="button"
              variant="primary"
              size="md"
              className="w-full justify-center min-h-[44px]"
              onClick={onDoneToLogin}
            >
              Back to Login
            </Button>
          </div>
        )}
      </div>

      <p className="mt-6 text-xs text-slate-400 text-center">
        Secured with Firebase Authentication &amp; Google Cloud Firestore
      </p>
    </div>
  );
};
