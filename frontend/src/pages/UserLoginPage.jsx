import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Mail,
  Lock,
  Eye,
  EyeOff,
  User as UserIcon,
  AlertCircle,
  Sparkles
} from 'lucide-react';
import AuthSplitLayout from '../components/auth/AuthSplitLayout';
import Input from '../components/common/Input';
import Button from '../components/common/Button';
import Modal from '../components/common/Modal';
import SessionActiveCard from '../components/auth/SessionActiveCard';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { getRememberedEmail } from '../services/authService';
import {
  validateEmail,
  validatePassword,
  getPasswordStrength
} from '../utils/validators';

const UserLoginPage = () => {
  const [authMode, setAuthMode] = useState('signin');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [fieldErrors, setFieldErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [showForgotModal, setShowForgotModal] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');

  const navigate = useNavigate();
  const {
    session,
    onboardingIntent,
    login,
    register,
    logout
  } = useAuth();
  const { showToast } = useToast();

  useEffect(() => {
    const saved = getRememberedEmail();
    if (saved) {
      setEmail(saved);
    }
  }, []);

  const passwordStrength = getPasswordStrength(password);

  const resetFormErrors = () => {
    setFieldErrors({});
    setFormError('');
  };

  const handleModeSwitch = (mode) => {
    setAuthMode(mode);
    resetFormErrors();
  };

  const navigateAfterAuth = (authSession) => {
    if (authSession?.profileCompleted) {
      navigate('/dashboard');
    } else {
      navigate('/setup-profile');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    resetFormErrors();

    const errors = {};
    if (authMode === 'signup' && (!name.trim() || name.trim().length < 2)) {
      errors.name = 'Please enter your full name (at least 2 characters).';
    }
    const emailErr = validateEmail(email);
    if (emailErr) errors.email = emailErr;
    const passErr = validatePassword(password);
    if (passErr) errors.password = passErr;

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setIsSubmitting(true);

    try {
      const result =
        authMode === 'signup'
          ? await register({ name, email, password, rememberMe })
          : await login({ email, password, rememberMe });

      if (!result.success) {
        setFormError(result.error);
        showToast(result.error, 'error');
        return;
      }

      showToast(
        authMode === 'signup'
          ? `Account created! Next, select your skills, ${result.session.name}.`
          : `Welcome back, ${result.session.name}!`,
        'success'
      );
      navigateAfterAuth(result.session);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleForgotSubmit = (e) => {
    e.preventDefault();
    const err = validateEmail(forgotEmail);
    if (err) {
      showToast(err, 'warning');
      return;
    }
    showToast(
      `Account notice: Passwords are managed in MySQL via user-service. Please sign in or create a new account.`,
      'info',
      5000
    );
    setForgotEmail('');
    setShowForgotModal(false);
  };

  return (
    <AuthSplitLayout onboardingIntent={onboardingIntent}>
      <div className="mb-6 flex items-center justify-between">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#B9A3D8] hover:text-[#FFFFFF] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </Link>
      </div>

      {session ? (
        <SessionActiveCard
          session={session}
          onLogout={() => {
            logout();
            showToast('Signed out of your session.', 'info');
          }}
          onEnterDashboard={() => navigateAfterAuth(session)}
        />
      ) : (
        <div className="bg-[#161A24] border border-[#262C3D] rounded-[20px] p-6 sm:p-8 shadow-elevated">
          {onboardingIntent && (
            <div className="mb-5 rounded-[12px] bg-[#11151D] border border-[#B9A3D8]/25 px-3.5 py-2.5 flex items-center gap-2.5 text-xs text-[#E9DFF5]">
              <Sparkles className="w-4 h-4 text-[#B9A3D8] shrink-0" />
              <span>
                Selected interest:{' '}
                <strong className="text-[#FFFFFF]">
                  {onboardingIntent.canTeach
                    ? `${onboardingIntent.canTeach} ↔ ${onboardingIntent.wantToLearn}`
                    : onboardingIntent.wantToLearn}
                </strong>{' '}
                (will pre-fill during setup).
              </span>
            </div>
          )}

          <div>
            <h2 className="text-2xl sm:text-[26px] font-extrabold text-[#FFFFFF]">
              {authMode === 'signin' ? 'Welcome back' : 'Create your account'}
            </h2>
            <p className="mt-1.5 text-sm text-[#9CA3B4]">
              {authMode === 'signin'
                ? 'Sign in with your SkillSwap email and password.'
                : 'Create your account first, then choose your skills to unlock your dashboard.'}
            </p>
          </div>

          {formError && (
            <div
              role="alert"
              className="mt-5 rounded-[12px] bg-[#D85B66]/20 border border-[#D85B66]/50 px-3.5 py-3 flex items-start gap-2.5 text-xs font-medium text-[#FCA5A5]"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{formError}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
            {authMode === 'signup' && (
              <Input
                id="user-name"
                label="Full Name"
                type="text"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (fieldErrors.name) setFieldErrors((p) => ({ ...p, name: '' }));
                }}
                error={fieldErrors.name}
                icon={UserIcon}
                autoComplete="name"
                required
              />
            )}

            <Input
              id="user-email"
              label="Email address"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (fieldErrors.email) setFieldErrors((p) => ({ ...p, email: '' }));
              }}
              error={fieldErrors.email}
              icon={Mail}
              autoComplete="email"
              required
            />

            <div>
              <Input
                id="user-password"
                label="Password"
                type={showPassword ? 'text' : 'password'}
                placeholder={
                  authMode === 'signup'
                    ? 'Create a password (min. 6 chars)'
                    : 'Enter your password'
                }
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (fieldErrors.password) setFieldErrors((p) => ({ ...p, password: '' }));
                }}
                error={fieldErrors.password}
                icon={Lock}
                autoComplete={authMode === 'signup' ? 'new-password' : 'current-password'}
                required
                rightElement={
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="p-1.5 rounded-lg text-[#B9A3D8] hover:text-[#FFFFFF] hover:bg-[#FFFFFF]/10 transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                }
              />

              {authMode === 'signup' && password.length > 0 && (
                <div className="mt-2 flex items-center justify-between gap-3">
                  <div className="flex-1 grid grid-cols-3 gap-1.5">
                    {[1, 2, 3].map((level) => (
                      <div
                        key={level}
                        className={`h-1.5 rounded-full transition-colors ${
                          passwordStrength.score >= level
                            ? passwordStrength.color
                            : 'bg-[#262C3D]'
                        }`}
                      />
                    ))}
                  </div>
                  <span className={`text-[11px] font-bold ${passwordStrength.text}`}>
                    {passwordStrength.label}
                  </span>
                </div>
              )}
            </div>

            <div className="flex items-center justify-between gap-3 pt-1">
              <label className="inline-flex items-center gap-2 text-xs sm:text-[13px] text-[#E5E8F0] cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 rounded border-[#2A3142] bg-[#11151D] accent-[#7652A5]"
                />
                <span>Remember me</span>
              </label>

              {authMode === 'signin' && (
                <button
                  type="button"
                  onClick={() => {
                    setForgotEmail(email);
                    setShowForgotModal(true);
                  }}
                  className="text-xs sm:text-[13px] font-semibold text-[#B9A3D8] hover:text-[#FFFFFF] transition-colors"
                >
                  Forgot password?
                </button>
              )}
            </div>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              fullWidth
              loading={isSubmitting}
            >
              {authMode === 'signin' ? 'Sign In' : 'Create Account'}
            </Button>
          </form>

          {/* Toggle Sign In / Create Account */}
          <p className="mt-6 pt-5 border-t border-[#262C3D] text-center text-sm text-[#9CA3B4]">
            {authMode === 'signin' ? (
              <>
                New to SkillSwap?{' '}
                <button
                  type="button"
                  onClick={() => handleModeSwitch('signup')}
                  className="font-bold text-[#B9A3D8] hover:text-[#FFFFFF] transition-colors"
                >
                  Create an account
                </button>
              </>
            ) : (
              <>
                Already have an account?{' '}
                <button
                  type="button"
                  onClick={() => handleModeSwitch('signin')}
                  className="font-bold text-[#B9A3D8] hover:text-[#FFFFFF] transition-colors"
                >
                  Sign in
                </button>
              </>
            )}
          </p>
        </div>
      )}

      {/* Forgot Password Modal */}
      <Modal
        isOpen={showForgotModal}
        onClose={() => setShowForgotModal(false)}
        title="Password Recovery Notice"
        subtitle="SkillSwap runs purely in your browser LocalStorage."
      >
        <form onSubmit={handleForgotSubmit} className="space-y-4">
          <Input
            id="forgot-email"
            label="Email address"
            type="email"
            placeholder="you@example.com"
            value={forgotEmail}
            onChange={(e) => setForgotEmail(e.target.value)}
            required
          />
          <div className="flex justify-end gap-2.5">
            <Button variant="secondary" size="sm" onClick={() => setShowForgotModal(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" size="sm">
              Check Notice
            </Button>
          </div>
        </form>
      </Modal>
    </AuthSplitLayout>
  );
};

export default UserLoginPage;
