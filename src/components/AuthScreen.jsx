// src/components/AuthScreen.jsx
// Login / sign-up / password-reset screen.
// Switches between three modes: 'signin' | 'signup' | 'reset'

import { useState } from 'react';
import { Zap, Mail, Lock, User, Eye, EyeOff, ArrowLeft } from 'lucide-react';
import { useAuth } from '../hooks/useAuth.jsx';

// ── Google icon SVG ──────────────────────────────────────────
function GoogleIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
    </svg>
  );
}

// ── Input field with icon ────────────────────────────────────
function FieldInput({ icon: Icon, type: initialType = 'text', placeholder, value, onChange, autoComplete }) {
  const [showPw, setShowPw] = useState(false);
  const isPassword = initialType === 'password';
  const type = isPassword ? (showPw ? 'text' : 'password') : initialType;

  return (
    <div style={{ position: 'relative' }}>
      <Icon size={14} style={{
        position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)',
        color: 'var(--text-muted)', pointerEvents: 'none',
      }} />
      <input
        className="input"
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        autoComplete={autoComplete}
        style={{ paddingLeft: 36, paddingRight: isPassword ? 36 : 12 }}
      />
      {isPassword && (
        <button
          type="button"
          onClick={() => setShowPw(v => !v)}
          style={{
            position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)',
            background: 'none', border: 'none', cursor: 'pointer',
            color: 'var(--text-muted)', padding: 2,
          }}
        >
          {showPw ? <EyeOff size={13} /> : <Eye size={13} />}
        </button>
      )}
    </div>
  );
}

// ── Main component ───────────────────────────────────────────
export default function AuthScreen() {
  const { signIn, signUp, signInWithGoogle, resetPassword, authLoading, authError, clearAuthError } = useAuth();

  const [mode, setMode]           = useState('signin'); // 'signin' | 'signup' | 'reset'
  const [email, setEmail]         = useState('');
  const [password, setPassword]   = useState('');
  const [displayName, setName]    = useState('');
  const [resetSent, setResetSent] = useState(false);
  const [localError, setLocalError] = useState('');

  const error = authError || localError;

  const switchMode = (m) => {
    setMode(m);
    setLocalError('');
    clearAuthError();
    setResetSent(false);
  };

  const validate = () => {
    if (!email.trim())    { setLocalError('Email is required.'); return false; }
    if (mode !== 'reset' && !password) { setLocalError('Password is required.'); return false; }
    if (mode === 'signup' && password.length < 6) { setLocalError('Password must be at least 6 characters.'); return false; }
    return true;
  };

  const handleSubmit = async () => {
    setLocalError('');
    if (!validate()) return;
    try {
      if (mode === 'signin') {
        await signIn(email, password);
      } else if (mode === 'signup') {
        await signUp(email, password, displayName);
      } else {
        await resetPassword(email);
        setResetSent(true);
      }
    } catch {
      // error already set in useAuth
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSubmit();
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 24,
    }}>
      <div style={{ width: '100%', maxWidth: 400 }}>
        {/* Brand */}
        <div style={{ textAlign: 'center', marginBottom: 36 }}>
          <div style={{
            width: 48, height: 48,
            borderRadius: 12,
            background: 'var(--amber)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto 16px',
            boxShadow: '0 0 32px rgba(245,158,11,0.35)',
          }}>
            <Zap size={22} color="#0b0d11" strokeWidth={2.5} />
          </div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 28, color: 'var(--text-primary)', lineHeight: 1 }}>
            Creator Strategy
          </h1>
          <p style={{ fontFamily: 'var(--font-mono)', fontSize: 10, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-muted)', marginTop: 4 }}>
            Dashboard
          </p>
        </div>

        {/* Card */}
        <div className="card card--elevated" style={{ padding: '28px 28px 24px' }}>
          {/* Mode heading */}
          <div style={{ marginBottom: 22 }}>
            {mode !== 'reset' ? (
              <>
                <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 20, color: 'var(--text-primary)' }}>
                  {mode === 'signin' ? 'Welcome back' : 'Create account'}
                </h2>
                <p style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-muted)', letterSpacing: '0.06em', textTransform: 'uppercase', marginTop: 3 }}>
                  {mode === 'signin' ? 'Sign in to your dashboard' : 'Start tracking your strategy'}
                </p>
              </>
            ) : (
              <div>
                <button
                  onClick={() => switchMode('signin')}
                  style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)', fontSize: 11, marginBottom: 14, padding: 0 }}
                >
                  <ArrowLeft size={12} /> Back to sign in
                </button>
                <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 20, color: 'var(--text-primary)' }}>Reset password</h2>
                <p style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 4 }}>
                  Enter your email and we'll send a reset link.
                </p>
              </div>
            )}
          </div>

          {/* Google button (not on reset) */}
          {mode !== 'reset' && (
            <>
              <button
                className="btn btn-ghost"
                style={{ width: '100%', justifyContent: 'center', gap: 10, padding: '10px 16px', marginBottom: 16 }}
                onClick={signInWithGoogle}
                disabled={authLoading}
              >
                <GoogleIcon />
                Continue with Google
              </button>

              {/* Divider */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
                <div style={{ flex: 1, height: 1, background: 'var(--border)' }} />
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-muted)', letterSpacing: '0.06em' }}>OR</span>
                <div style={{ flex: 1, height: 1, background: 'var(--border)' }} />
              </div>
            </>
          )}

          {/* Form fields */}
          <div className="form-grid" onKeyDown={handleKeyDown}>
            {mode === 'signup' && (
              <div>
                <label className="label">Display name</label>
                <FieldInput icon={User} placeholder="Your creator name" value={displayName} onChange={e => setName(e.target.value)} autoComplete="name" />
              </div>
            )}

            <div>
              <label className="label">Email *</label>
              <FieldInput icon={Mail} type="email" placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} autoComplete="email" />
            </div>

            {mode !== 'reset' && (
              <div>
                <label className="label">Password *</label>
                <FieldInput icon={Lock} type="password" placeholder={mode === 'signup' ? 'Min. 6 characters' : '••••••••'} value={password} onChange={e => setPassword(e.target.value)} autoComplete={mode === 'signup' ? 'new-password' : 'current-password'} />
              </div>
            )}

            {/* Error */}
            {error && (
              <div style={{
                padding: '9px 12px',
                background: 'var(--red-dim)',
                border: '1px solid rgba(239,68,68,0.3)',
                borderRadius: 6,
                fontSize: 12,
                color: 'var(--red)',
              }}>
                {error}
              </div>
            )}

            {/* Reset success */}
            {resetSent && (
              <div style={{
                padding: '9px 12px',
                background: 'var(--green-dim)',
                border: '1px solid rgba(34,197,94,0.3)',
                borderRadius: 6,
                fontSize: 12,
                color: 'var(--green)',
              }}>
                Reset link sent! Check your inbox.
              </div>
            )}

            {/* Submit */}
            {!resetSent && (
              <button
                className="btn btn-primary"
                style={{ width: '100%', justifyContent: 'center', padding: '10px 16px' }}
                onClick={handleSubmit}
                disabled={authLoading}
              >
                {authLoading ? 'Please wait…' : mode === 'signin' ? 'Sign in' : mode === 'signup' ? 'Create account' : 'Send reset link'}
              </button>
            )}
          </div>

          {/* Mode switcher footer */}
          <div style={{ marginTop: 20, paddingTop: 16, borderTop: '1px solid var(--border)', textAlign: 'center' }}>
            {mode === 'signin' ? (
              <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
                <AuthLink onClick={() => switchMode('reset')}>Forgot password?</AuthLink>
                <AuthLink onClick={() => switchMode('signup')}>Create an account →</AuthLink>
              </div>
            ) : mode === 'signup' ? (
              <p style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
                Already have an account?{' '}
                <AuthLink onClick={() => switchMode('signin')}>Sign in</AuthLink>
              </p>
            ) : null}
          </div>
        </div>

        {/* Footer note */}
        <p style={{ textAlign: 'center', marginTop: 20, fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-muted)', letterSpacing: '0.05em' }}>
          Your data is stored privately per account.
        </p>
      </div>
    </div>
  );
}

function AuthLink({ onClick, children }) {
  return (
    <button
      onClick={onClick}
      style={{
        background: 'none', border: 'none', cursor: 'pointer',
        color: 'var(--amber)', fontFamily: 'var(--font-mono)', fontSize: 11,
        letterSpacing: '0.04em', padding: 0,
        textDecoration: 'underline', textDecorationColor: 'transparent',
        transition: 'text-decoration-color 0.15s',
      }}
      onMouseEnter={e => e.target.style.textDecorationColor = 'var(--amber)'}
      onMouseLeave={e => e.target.style.textDecorationColor = 'transparent'}
    >
      {children}
    </button>
  );
}
