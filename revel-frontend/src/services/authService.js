/**
 * =============================================================================
 * AUTHENTICATION SERVICE
 * =============================================================================
 * 
 * Service for authentication-related API calls.
 * 
 * Endpoints:
 * - POST /auth/login - User login
 * - POST /auth/register - User registration
 */

import api from './api';

export const authService = {
  /**
   * Login user
   * 
   * @param {Object} credentials - { email, password }
   * @returns {Promise} - { token, userId, email, fullName, role }
   */
  login: async (credentials) => {
    const response = await api.post('/auth/login', credentials);
    return response;
  },

  /**
   * Register new user
   * 
   * @param {Object} userData - { email, password, fullName, role }
   * @returns {Promise} - { token, userId, email, fullName, role }
   */
  register: async (userData) => {
    const response = await api.post('/auth/register', userData);
    return response;
  },
};

export default authService;