/**
 * =============================================================================
 * PROTECTED ROUTE COMPONENT
 * =============================================================================
 * 
 * Wraps routes that require authentication and/or specific roles.
 * Redirects to login if not authenticated.
 * Redirects to appropriate dashboard if wrong role.
 * 
 * Props:
 * - allowedRole: Required role to access ('INSTRUCTOR' | 'STUDENT')
 * - children: Protected content
 */

import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import Loading from './Loading';

const ProtectedRoute = ({ allowedRole, children }) => {
  const { isAuthenticated, user, loading } = useAuth();
  const location = useLocation();

  // Show loading while checking auth state
  if (loading) {
    return <Loading fullScreen text="Checking authentication..." />;
  }

  // Not authenticated - redirect to login
  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Check role if specified
  if (allowedRole && user?.role !== allowedRole) {
    // Redirect to appropriate dashboard based on actual role
    const redirectPath = user?.role === 'INSTRUCTOR' 
      ? '/instructor' 
      : '/student';
    
    return <Navigate to={redirectPath} replace />;
  }

  // Authenticated and authorized - render children
  return children;
};

export default ProtectedRoute;