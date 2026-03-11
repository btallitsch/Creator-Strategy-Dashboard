// src/hooks/useAuth.js
// Provides Firebase auth state as React context.
// Wrap <App> with <AuthProvider> in main.jsx to make useAuth() available everywhere.

import { createContext, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../firebase/config';
import {
  signUpWithEmail,
  signInWithEmail,
  signInWithGoogle,
  signOut,
  resetPassword,
  friendlyAuthError,
} from '../firebase/auth';
import {
  seedUserData,
} from '../firebase/firestore';
import { initialExperiments, initialStrategies, initialGrowthData } from '../data/initialData';

// ── Context ─────────────────────────────────────────────────

const AuthContext = createContext(null);

// ── Provider ─────────────────────────────────────────────────

/**
 * Wraps the app tree and exposes auth state + actions via context.
 */
export function AuthProvider({ children }) {
  /** @type {'loading'|'authenticated'|'unauthenticated'} */
  const [status, setStatus]   = useState('loading');
  const [user, setUser]       = useState(null);
  const [authError, setAuthError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);

  // Subscribe to Firebase auth state changes
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      setStatus(firebaseUser ? 'authenticated' : 'unauthenticated');
    });
    return unsubscribe;
  }, []);

  // ── Shared pre/post action wrappers ──────────────────────────

  const withLoading = async (fn) => {
    setAuthError('');
    setAuthLoading(true);
    try {
      const result = await fn();
      return result;
    } catch (err) {
      const msg = friendlyAuthError(err.code || '');
      setAuthError(msg);
      throw err;
    } finally {
      setAuthLoading(false);
    }
  };

  // After any successful sign-in, seed the user's Firestore if empty
  const afterSignIn = async (credential) => {
    await seedUserData(
      credential.user.uid,
      initialExperiments,
      initialStrategies,
      initialGrowthData,
    );
    return credential;
  };

  // ── Auth actions ─────────────────────────────────────────────

  const handleSignUp = (email, password, displayName) =>
    withLoading(async () => {
      const cred = await signUpWithEmail(email, password, displayName);
      await afterSignIn(cred);
    });

  const handleSignIn = (email, password) =>
    withLoading(async () => {
      const cred = await signInWithEmail(email, password);
      await afterSignIn(cred);
    });

  const handleGoogleSignIn = () =>
    withLoading(async () => {
      const cred = await signInWithGoogle();
      await afterSignIn(cred);
    });

  const handleSignOut = () => withLoading(signOut);

  const handleResetPassword = (email) => withLoading(() => resetPassword(email));

  const clearAuthError = () => setAuthError('');

  return (
    <AuthContext.Provider value={{
      user,
      status,
      authLoading,
      authError,
      clearAuthError,
      signUp:         handleSignUp,
      signIn:         handleSignIn,
      signInWithGoogle: handleGoogleSignIn,
      signOut:        handleSignOut,
      resetPassword:  handleResetPassword,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

// ── Consumer hook ─────────────────────────────────────────────

/**
 * Access auth state and actions.
 * Must be used inside a component wrapped by <AuthProvider>.
 */
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within <AuthProvider>');
  return ctx;
}
