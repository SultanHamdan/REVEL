/**
 * =============================================================================
 * USE API HOOK
 * =============================================================================
 * 
 * Custom hook for making API calls with loading and error states.
 * Simplifies common API call patterns throughout the application.
 * 
 * Features:
 * - Automatic loading state management
 * - Error handling
 * - Easy-to-use execute function
 * 
 * Usage:
 * const { data, loading, error, execute } = useApi(apiFunction);
 * 
 * // Later:
 * await execute(param1, param2);
 */

import { useState, useCallback } from 'react';

export const useApi = (apiFunction) => {
  // ==================== STATE ====================
  
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // ==================== EXECUTE FUNCTION ====================
  
  /**
   * Execute the API function with provided arguments
   * Handles loading state and error catching automatically
   */
  const execute = useCallback(async (...args) => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await apiFunction(...args);
      
      // Handle different response structures
      const result = response?.data !== undefined ? response.data : response;
      setData(result);
      
      return result;
    } catch (err) {
      const errorMessage = 
        err.response?.data?.message || 
        err.message || 
        'An error occurred';
      
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [apiFunction]);

  // ==================== RESET FUNCTION ====================
  
  /**
   * Reset all state to initial values
   */
  const reset = useCallback(() => {
    setData(null);
    setError(null);
    setLoading(false);
  }, []);

  return {
    data,
    loading,
    error,
    execute,
    reset,
  };
};

export default useApi;