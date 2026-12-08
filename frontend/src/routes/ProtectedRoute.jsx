import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ children, requireProfile = true }) => {
  const { isReady, isAuthenticated, session } = useAuth();

  if (!isReady) {
    return (
      <div className="min-h-screen bg-[#0E1117] flex items-center justify-center">
        <div className="w-8 h-8 rounded-full border-2 border-[#B9A3D8] border-t-transparent animate-spin" />
      </div>
    );
  }

  if (!isAuthenticated || !session) {
    return <Navigate to="/login" replace />;
  }

  if (requireProfile && !session.profileCompleted) {
    return <Navigate to="/setup-profile" replace />;
  }

  if (!requireProfile && session.profileCompleted) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
};

export default ProtectedRoute;
