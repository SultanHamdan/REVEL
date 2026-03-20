/**
 * =============================================================================
 * USE AUTH HOOK
 * =============================================================================
 * 
 * Custom hook to access authentication context.
 * Provides type-safe access to auth state and methods.
 * 
 * Usage:
 * const { user, login, logout, isAuthenticated } = useAuth();
 */

import { useContext } from 'react';
import AuthContext from '../context/AuthContext';

export const useAuth = () => {
  const context = useContext(AuthContext);
  
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  
  return context;
};

export default useAuth;