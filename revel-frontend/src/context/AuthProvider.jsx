/**
 * =============================================================================
 * AUTHENTICATION PROVIDER
 * =============================================================================
 * 
 * This component provides authentication state and methods throughout the app.
 * 
 * Features:
 * - User login/logout
 * - Token management (localStorage)
 * - Auto-authentication on app load
 * - Role-based access helpers
 * 
 * Usage:
 * - Wrap app in <AuthProvider>
 * - Use useAuth() hook to access auth state and methods
 */

import React, { useState, useEffect, useCallback } from 'react';
import AuthContext from './AuthContext';
import { authService } from '../services/authService';

/**
 * Authentication Provider Component
 * Wraps the app and provides auth state to all children
 */
const AuthProvider = ({ children }) => {
  // ==================== STATE ====================
  
  // Current authenticated user object
  const [user, setUser] = useState(null);
  
  // JWT token for API requests
  const [token, setToken] = useState(localStorage.getItem('token'));
  
  // Loading state for initial auth check
  const [loading, setLoading] = useState(true);
  
  // Error state for auth operations
  const [error, setError] = useState(null);

  // ==================== EFFECTS ====================
  
  /**
   * On mount, check if user is already authenticated
   * by verifying the stored token
   */
  useEffect(() => {
    const initializeAuth = async () => {
      const storedToken = localStorage.getItem('token');
      const storedUser = localStorage.getItem('user');
      
      if (storedToken && storedUser) {
        try {
          // Parse stored user data
          const userData = JSON.parse(storedUser);
          setUser(userData);
          setToken(storedToken);
        } catch (err) {
          // Invalid stored data, clear it
          console.error('Error parsing stored user:', err);
          localStorage.removeItem('token');
          localStorage.removeItem('user');
        }
      }
      
      setLoading(false);
    };

    initializeAuth();
  }, []);

  // ==================== AUTH METHODS ====================
  
  /**
   * Login user with email and password
   * 
   * @param {string} email - User's email
   * @param {string} password - User's password
   * @returns {Promise<Object>} - User data on success
   * @throws {Error} - On authentication failure
   */
  const login = useCallback(async (email, password) => {
    try {
      setError(null);
      setLoading(true);
      
      // Call auth service
      const response = await authService.login({ email, password });
      
      // Extract data from response
      const { token: newToken, ...userData } = response.data;
      
      // Store in localStorage
      localStorage.setItem('token', newToken);
      localStorage.setItem('user', JSON.stringify(userData));
      
      // Update state
      setToken(newToken);
      setUser(userData);
      
      return userData;
    } catch (err) {
      const errorMessage = err.response?.data?.message || 'Login failed';
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Register new user
   * 
   * @param {Object} userData - Registration data
   * @returns {Promise<Object>} - User data on success
   * @throws {Error} - On registration failure
   */
  const register = useCallback(async (userData) => {
    try {
      setError(null);
      setLoading(true);
      
      // Call auth service
      const response = await authService.register(userData);
      
      // Extract data from response
      const { token: newToken, ...userInfo } = response.data;
      
      // Store in localStorage
      localStorage.setItem('token', newToken);
      localStorage.setItem('user', JSON.stringify(userInfo));
      
      // Update state
      setToken(newToken);
      setUser(userInfo);
      
      return userInfo;
    } catch (err) {
      const errorMessage = err.response?.data?.message || 'Registration failed';
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Logout user
   * Clears all auth state and localStorage
   */
  const logout = useCallback(() => {
    // Clear localStorage
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    
    // Clear state
    setUser(null);
    setToken(null);
    setError(null);
  }, []);

  /**
   * Clear any auth errors
   */
  const clearError = useCallback(() => {
    setError(null);
  }, []);

  // ==================== COMPUTED VALUES ====================
  
  // Check if user is authenticated
  const isAuthenticated = !!user && !!token;
  
  // Check user role
  const isInstructor = user?.role === 'INSTRUCTOR';
  const isStudent = user?.role === 'STUDENT';

  // ==================== CONTEXT VALUE ====================
  
  const contextValue = {
    // State
    user,
    token,
    loading,
    error,
    
    // Computed
    isAuthenticated,
    isInstructor,
    isStudent,
    
    // Methods
    login,
    register,
    logout,
    clearError,
  };

  return (
    <AuthContext.Provider value={contextValue}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;