import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Eye,
  EyeOff,
  KeyRound,
  Loader2,
  Lock,
  Mail,
  User,
  X,
} from 'lucide-react';
import { useAcademy } from '../context/AcademyContext';

type ModalView = 'login' | 'signup' | 'reset';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function AuthModal() {
  const {
    authModalOpen,
    authModalMode,
    closeAuthModal,
    authLoading,
    signInWithGoogle,
    signInWithEmail,
    signUpWithEmail,
    sendPasswordReset,
  } = useAcademy();

  const [view, setView] = useState<ModalView>(authModalMode);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [infoMessage, setInfoMessage] = useState<string | null>(null);
  const emailInputRef = useRef<HTMLInputElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (authModalOpen) {
      setView(authModalMode);
      setErrorMessage(null);
      setInfoMessage(null);
      setPassword('');
      setConfirmPassword('');
      setShowPassword(false);
    }
  }, [authModalOpen, authModalMode]);

  useEffect(() => {
    if (!authModalOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !authLoading) {
        closeAuthModal();
      }
    };
    document.addEventListener('keydown', handleKeyDown);

    const timer = window.setTimeout(() => {
      if (view === 'signup') {
        nameInputRef.current?.focus();
      } else {
        emailInputRef.current?.focus();
      }
    }, 60);

    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', handleKeyDown);
      window.clearTimeout(timer);
    };
  }, [authModalOpen, authLoading, closeAuthModal, view]);

  if (!authModalOpen) return null;

  const switchView = (nextView: ModalView) => {
    if (authLoading) return;
    setView(nextView);
    setErrorMessage(null);
    setInfoMessage(null);
    setPassword('');
    setConfirmPassword('');
    setShowPassword(false);
  };

  const handleGoogleContinue = async () => {
    setErrorMessage(null);
    setInfoMessage(null);
    const result = await signInWithGoogle({ suppressErrorToast: true });
    if (!result.ok && result.error) {
      setErrorMessage(result.error);
    }
  };

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setInfoMessage(null);

    const trimmedEmail = email.trim();
    if (!EMAIL_PATTERN.test(trimmedEmail)) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }
    if (!password) {
      setErrorMessage('Please enter your password.');
      return;
    }

    const result = await signInWithEmail(trimmedEmail, password);
    if (!result.ok && result.error) {
      setErrorMessage(result.error);
    }
  };

  const handleSignupSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setInfoMessage(null);

    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();

    if (trimmedName.length < 2) {
      setErrorMessage('Please enter your full name (at least 2 characters).');
      return;
    }
    if (!EMAIL_PATTERN.test(trimmedEmail)) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setErrorMessage('Password must be at least 6 characters long.');
      return;
    }
    if (password !== confirmPassword) {
      setErrorMessage('Passwords do not match. Please re-enter carefully.');
      return;
    }

    const result = await signUpWithEmail(trimmedName, trimmedEmail, password);
    if (!result.ok && result.error) {
      setErrorMessage(result.error);
    }
  };

  const handleResetSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setInfoMessage(null);

    const trimmedEmail = email.trim();
    if (!EMAIL_PATTERN.test(trimmedEmail)) {
      setErrorMessage('Please enter your registered email address.');
      return;
    }

    const result = await sendPasswordReset(trimmedEmail);
    if (result.ok) {
      setInfoMessage(
        'If an account exists for this email, a password reset link has been sent to your inbox.'
      );
    } else if (result.error) {
      setErrorMessage(result.error);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[75] flex items-center justify-center p-4 bg-[#071A14]/65 backdrop-blur-xs overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
      onClick={() => {
        if (!authLoading) closeAuthModal();
      }}
    >
      <div
        className="relative w-full max-w-[440px] my-auto rounded-2xl bg-white dark:bg-[#11221C] border border-[#C5A45D]/45 shadow-[0_24px_64px_-16px_rgba(7,26,20,0.55)] overflow-hidden text-[#112A22] dark:text-[#ECF5F0]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Forest-Green Brand Header */}
        <div className="bg-[#103D30] dark:bg-[#0A261E] px-6 py-5 border-b border-[#C5A45D]/35 flex items-start justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <span className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#F7F4EA] ring-1 ring-[#C5A45D]/80 p-1 shrink-0">
              <img
                src="/assets/ayush-universe-emblem.png"
                alt="AYUSH UNIVERSE Emblem"
                className="w-full h-full object-contain"
              />
            </span>
            <div className="min-w-0">
              <h2
                id="auth-modal-title"
                className="font-serif text-[20px] font-bold tracking-[0.04em] text-[#F7F4EA] leading-tight"
              >
                {view === 'login'
                  ? 'Portal Login'
                  : view === 'signup'
                    ? 'Create Student Account'
                    : 'Reset Password'}
              </h2>
              <p className="text-[12px] text-[#DFC487] mt-0.5 truncate">
                AYUSH UNIVERSE · Student, Faculty &amp; Admin Portals
              </p>
            </div>
          </div>
          <button
            type="button"
            disabled={authLoading}
            onClick={closeAuthModal}
            aria-label="Close login modal"
            className="w-8 h-8 rounded-full text-white/80 hover:text-[#DFC487] hover:bg-white/10 flex items-center justify-center transition-colors cursor-pointer shrink-0 disabled:opacity-50"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Mode Tabs (Login / Sign Up) */}
        {view !== 'reset' && (
          <div className="px-6 pt-5">
            <div
              role="tablist"
              aria-label="Authentication mode"
              className="grid grid-cols-2 p-1 rounded-xl bg-[#F3F7F4] dark:bg-[#0D1A15] border border-[#DCEAE0] dark:border-[#1E332B]"
            >
              <button
                type="button"
                role="tab"
                aria-selected={view === 'login'}
                disabled={authLoading}
                onClick={() => switchView('login')}
                className={`py-2 text-[13.5px] font-semibold rounded-lg transition-all cursor-pointer ${
                  view === 'login'
                    ? 'bg-[#103D30] text-[#F7F4EA] shadow-sm'
                    : 'text-[#446155] dark:text-[#9BB8AA] hover:text-[#103D30] dark:hover:text-white'
                }`}
              >
                Login
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={view === 'signup'}
                disabled={authLoading}
                onClick={() => switchView('signup')}
                className={`py-2 text-[13.5px] font-semibold rounded-lg transition-all cursor-pointer ${
                  view === 'signup'
                    ? 'bg-[#103D30] text-[#F7F4EA] shadow-sm'
                    : 'text-[#446155] dark:text-[#9BB8AA] hover:text-[#103D30] dark:hover:text-white'
                }`}
              >
                Sign Up
              </button>
            </div>
          </div>
        )}

        <div className="px-6 py-5 space-y-4">
          {/* Error Banner */}
          {errorMessage && (
            <div
              role="alert"
              className="flex items-start gap-2.5 p-3 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800/70 text-[12.5px] text-red-700 dark:text-red-300 leading-relaxed"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* Success / Info Banner */}
          {infoMessage && (
            <div
              role="status"
              className="flex items-start gap-2.5 p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/70 text-[12.5px] text-emerald-800 dark:text-emerald-300 leading-relaxed"
            >
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{infoMessage}</span>
            </div>
          )}

          {/* Google Sign-In / Sign-Up Primary Action */}
          {view !== 'reset' && (
            <>
              <button
                type="button"
                disabled={authLoading}
                onClick={() => void handleGoogleContinue()}
                className="w-full h-11 px-4 rounded-xl bg-white dark:bg-[#172C24] hover:bg-[#F7F4EA] dark:hover:bg-[#1E372D] border border-[#C5A45D]/60 text-[#112A22] dark:text-[#F4F2EC] text-[14px] font-semibold inline-flex items-center justify-center gap-2.5 shadow-xs transition-colors cursor-pointer disabled:opacity-60"
              >
                {authLoading ? (
                  <Loader2 className="w-4 h-4 animate-spin text-[#103D30] dark:text-[#DFC487]" />
                ) : (
                  <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      fill="#4285F4"
                      d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.3h6.45a5.52 5.52 0 0 1-2.39 3.62v3h3.87c2.26-2.08 3.56-5.15 3.56-8.65z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 24c3.24 0 5.95-1.07 7.93-2.9l-3.87-3c-1.07.72-2.45 1.15-4.06 1.15-3.12 0-5.77-2.11-6.71-4.95H1.29v3.1A12 12 0 0 0 12 24z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.29 14.3a7.18 7.18 0 0 1 0-4.6V6.6H1.29a12 12 0 0 0 0 10.8l4-3.1z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 4.75c1.76 0 3.34.61 4.58 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.29 6.6l4 3.1c.94-2.84 3.59-4.95 6.71-4.95z"
                    />
                  </svg>
                )}
                <span>
                  {authLoading
                    ? 'Connecting...'
                    : view === 'login'
                      ? 'Continue with Google'
                      : 'Sign Up with Google'}
                </span>
              </button>

              <div className="relative flex items-center py-0.5">
                <span className="flex-1 h-px bg-[#DCEAE0] dark:bg-[#223930]" />
                <span className="px-3 text-[11.5px] font-medium uppercase tracking-wider text-[#627D71] dark:text-[#88A89A]">
                  or with email
                </span>
                <span className="flex-1 h-px bg-[#DCEAE0] dark:bg-[#223930]" />
              </div>
            </>
          )}

          {/* LOGIN FORM */}
          {view === 'login' && (
            <form onSubmit={handleLoginSubmit} className="space-y-3.5" noValidate>
              <div>
                <label
                  htmlFor="auth-login-email"
                  className="block text-[12.5px] font-semibold text-[#18382C] dark:text-[#D5EAE0] mb-1"
                >
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-[#648275] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    ref={emailInputRef}
                    id="auth-login-email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="student@example.com"
                    className="w-full h-10 pl-10 pr-3.5 text-[14px] rounded-xl bg-[#F7FAF8] dark:bg-[#0D1A15] border border-[#CFE0D6] dark:border-[#243B32] focus:border-[#103D30] dark:focus:border-[#C5A45D] focus:outline-none text-[#112A22] dark:text-[#ECF5F0]"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label
                    htmlFor="auth-login-password"
                    className="block text-[12.5px] font-semibold text-[#18382C] dark:text-[#D5EAE0]"
                  >
                    Password
                  </label>
                  <button
                    type="button"
                    onClick={() => switchView('reset')}
                    className="text-[12px] font-semibold text-[#14684B] dark:text-[#DFC487] hover:underline cursor-pointer"
                  >
                    Forgot password?
                  </button>
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#648275] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="auth-login-password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full h-10 pl-10 pr-10 text-[14px] rounded-xl bg-[#F7FAF8] dark:bg-[#0D1A15] border border-[#CFE0D6] dark:border-[#243B32] focus:border-[#103D30] dark:focus:border-[#C5A45D] focus:outline-none text-[#112A22] dark:text-[#ECF5F0]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#648275] hover:text-[#103D30] dark:hover:text-[#DFC487] cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={authLoading}
                className="w-full h-11 rounded-xl bg-[#103D30] hover:bg-[#0B2E24] text-[#F5E3B3] border border-[#C5A45D]/70 text-[14px] font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-60"
              >
                {authLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Signing In...</span>
                  </>
                ) : (
                  <span>Login to Dashboard</span>
                )}
              </button>

              <p className="text-center text-[12.5px] text-[#577266] dark:text-[#96B3A5] pt-1">
                New to AYUSH Universe?{' '}
                <button
                  type="button"
                  onClick={() => switchView('signup')}
                  className="font-semibold text-[#103D30] dark:text-[#DFC487] hover:underline cursor-pointer"
                >
                  Create an account
                </button>
              </p>
            </form>
          )}

          {/* SIGN UP FORM */}
          {view === 'signup' && (
            <form onSubmit={handleSignupSubmit} className="space-y-3" noValidate>
              <div>
                <label
                  htmlFor="auth-signup-name"
                  className="block text-[12.5px] font-semibold text-[#18382C] dark:text-[#D5EAE0] mb-1"
                >
                  Full Name
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-[#648275] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    ref={nameInputRef}
                    id="auth-signup-name"
                    type="text"
                    autoComplete="name"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g., Dr. Ananya Sharma"
                    className="w-full h-10 pl-10 pr-3.5 text-[14px] rounded-xl bg-[#F7FAF8] dark:bg-[#0D1A15] border border-[#CFE0D6] dark:border-[#243B32] focus:border-[#103D30] dark:focus:border-[#C5A45D] focus:outline-none text-[#112A22] dark:text-[#ECF5F0]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="auth-signup-email"
                  className="block text-[12.5px] font-semibold text-[#18382C] dark:text-[#D5EAE0] mb-1"
                >
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-[#648275] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    ref={emailInputRef}
                    id="auth-signup-email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="student@example.com"
                    className="w-full h-10 pl-10 pr-3.5 text-[14px] rounded-xl bg-[#F7FAF8] dark:bg-[#0D1A15] border border-[#CFE0D6] dark:border-[#243B32] focus:border-[#103D30] dark:focus:border-[#C5A45D] focus:outline-none text-[#112A22] dark:text-[#ECF5F0]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="auth-signup-password"
                    className="block text-[12.5px] font-semibold text-[#18382C] dark:text-[#D5EAE0] mb-1"
                  >
                    Password
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-[#648275] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="auth-signup-password"
                      type={showPassword ? 'text' : 'password'}
                      autoComplete="new-password"
                      required
                      minLength={6}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Min 6 chars"
                      className="w-full h-10 pl-10 pr-9 text-[14px] rounded-xl bg-[#F7FAF8] dark:bg-[#0D1A15] border border-[#CFE0D6] dark:border-[#243B32] focus:border-[#103D30] dark:focus:border-[#C5A45D] focus:outline-none text-[#112A22] dark:text-[#ECF5F0]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-[#648275] hover:text-[#103D30] dark:hover:text-[#DFC487] cursor-pointer"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="auth-signup-confirm"
                    className="block text-[12.5px] font-semibold text-[#18382C] dark:text-[#D5EAE0] mb-1"
                  >
                    Confirm Password
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-[#648275] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="auth-signup-confirm"
                      type={showPassword ? 'text' : 'password'}
                      autoComplete="new-password"
                      required
                      minLength={6}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Repeat password"
                      className="w-full h-10 pl-10 pr-3 text-[14px] rounded-xl bg-[#F7FAF8] dark:bg-[#0D1A15] border border-[#CFE0D6] dark:border-[#243B32] focus:border-[#103D30] dark:focus:border-[#C5A45D] focus:outline-none text-[#112A22] dark:text-[#ECF5F0]"
                    />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={authLoading}
                className="w-full h-11 rounded-xl bg-[#103D30] hover:bg-[#0B2E24] text-[#F5E3B3] border border-[#C5A45D]/70 text-[14px] font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-60"
              >
                {authLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Creating Account...</span>
                  </>
                ) : (
                  <span>Create Student Account</span>
                )}
              </button>

              <p className="text-center text-[12.5px] text-[#577266] dark:text-[#96B3A5] pt-1">
                Already have an account?{' '}
                <button
                  type="button"
                  onClick={() => switchView('login')}
                  className="font-semibold text-[#103D30] dark:text-[#DFC487] hover:underline cursor-pointer"
                >
                  Login here
                </button>
              </p>
            </form>
          )}

          {/* PASSWORD RESET FORM */}
          {view === 'reset' && (
            <form onSubmit={handleResetSubmit} className="space-y-3.5" noValidate>
              <p className="text-[13px] text-[#4E695D] dark:text-[#A3BEB1] leading-relaxed">
                Enter your registered email address and we will send you a secure link to reset your
                password.
              </p>
              <div>
                <label
                  htmlFor="auth-reset-email"
                  className="block text-[12.5px] font-semibold text-[#18382C] dark:text-[#D5EAE0] mb-1"
                >
                  Registered Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-[#648275] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    ref={emailInputRef}
                    id="auth-reset-email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="student@example.com"
                    className="w-full h-10 pl-10 pr-3.5 text-[14px] rounded-xl bg-[#F7FAF8] dark:bg-[#0D1A15] border border-[#CFE0D6] dark:border-[#243B32] focus:border-[#103D30] dark:focus:border-[#C5A45D] focus:outline-none text-[#112A22] dark:text-[#ECF5F0]"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={authLoading}
                className="w-full h-11 rounded-xl bg-[#103D30] hover:bg-[#0B2E24] text-[#F5E3B3] border border-[#C5A45D]/70 text-[14px] font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-60"
              >
                {authLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Sending Reset Link...</span>
                  </>
                ) : (
                  <>
                    <KeyRound className="w-4 h-4" />
                    <span>Send Password Reset Link</span>
                  </>
                )}
              </button>

              <p className="text-center text-[12.5px] text-[#577266] dark:text-[#96B3A5]">
                Remembered your password?{' '}
                <button
                  type="button"
                  onClick={() => switchView('login')}
                  className="font-semibold text-[#103D30] dark:text-[#DFC487] hover:underline cursor-pointer"
                >
                  Back to Login
                </button>
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
