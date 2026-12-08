import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  fetchCurrentUser,
  clearActiveSession,
  authenticateUser,
  registerUserAccount,
  updateStoredUserProfile,
  getOnboardingIntent,
  saveOnboardingIntent,
  clearOnboardingIntent
} from '../services/authService';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [session, setSession] = useState(null);
  const [onboardingIntent, setOnboardingIntent] = useState(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    let active = true;

    async function bootstrap() {
      setOnboardingIntent(getOnboardingIntent());
      const user = await fetchCurrentUser();
      if (active) {
        setSession(user);
        setIsReady(true);
      }
    }

    bootstrap();

    return () => {
      active = false;
    };
  }, []);

  const login = useCallback(async (credentials) => {
    const result = await authenticateUser(credentials);
    if (result.success) {
      setSession(result.session);
    }
    return result;
  }, []);

  const register = useCallback(async (details) => {
    const result = await registerUserAccount(details);
    if (result.success) {
      setSession(result.session);
    }
    return result;
  }, []);

  const syncUserProfile = useCallback(async (userIdOrUpdates, maybeUpdates) => {
    const updates = maybeUpdates !== undefined ? maybeUpdates : userIdOrUpdates;
    const updatedUser = await updateStoredUserProfile(updates);
    if (updatedUser) {
      setSession(updatedUser);
    }
    return updatedUser;
  }, []);

  const refreshSession = useCallback(async () => {
    const user = await fetchCurrentUser();
    if (user) {
      setSession(user);
    }
    return user;
  }, []);

  const logout = useCallback(() => {
    clearActiveSession();
    setSession(null);
  }, []);

  const captureIntent = useCallback((intent) => {
    saveOnboardingIntent(intent);
    setOnboardingIntent(intent);
  }, []);

  const resetIntent = useCallback(() => {
    clearOnboardingIntent();
    setOnboardingIntent(null);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        session,
        isReady,
        isAuthenticated: Boolean(session),
        onboardingIntent,
        login,
        register,
        syncUserProfile,
        refreshSession,
        logout,
        captureIntent,
        resetIntent
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
