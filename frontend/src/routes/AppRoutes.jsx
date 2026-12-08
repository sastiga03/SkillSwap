import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from '../pages/LandingPage';
import UserLoginPage from '../pages/UserLoginPage';
import SetupProfilePage from '../pages/SetupProfilePage';
import ProtectedRoute from './ProtectedRoute';

import UserOverviewPage from '../pages/user/UserOverviewPage';
import DiscoverPage from '../pages/user/DiscoverPage';
import UserSwapsPage from '../pages/user/UserSwapsPage';
import UserSessionsPage from '../pages/user/UserSessionsPage';
import UserMessagesPage from '../pages/user/UserMessagesPage';
import UserCreditsPage from '../pages/user/UserCreditsPage';
import UserProfilePage from '../pages/user/UserProfilePage';
import UserNotificationsPage from '../pages/user/UserNotificationsPage';

const AppRoutes = () => {
  return (
    <Routes>
      {/* Public & Auth */}
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<UserLoginPage />} />

      {/* Mandatory Onboarding Before Entering Dashboard */}
      <Route
        path="/setup-profile"
        element={
          <ProtectedRoute requireProfile={false}>
            <SetupProfilePage />
          </ProtectedRoute>
        }
      />

      {/* Protected User-to-User Workspace */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <UserOverviewPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard/discover"
        element={
          <ProtectedRoute>
            <DiscoverPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard/swaps"
        element={
          <ProtectedRoute>
            <UserSwapsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard/sessions"
        element={
          <ProtectedRoute>
            <UserSessionsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard/messages"
        element={
          <ProtectedRoute>
            <UserMessagesPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard/credits"
        element={
          <ProtectedRoute>
            <UserCreditsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard/notifications"
        element={
          <ProtectedRoute>
            <UserNotificationsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/dashboard/profile"
        element={
          <ProtectedRoute>
            <UserProfilePage />
          </ProtectedRoute>
        }
      />

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default AppRoutes;
