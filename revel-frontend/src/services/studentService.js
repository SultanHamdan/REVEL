/**
 * =============================================================================
 * STUDENT SERVICE
 * =============================================================================
 * 
 * Service for student-related API calls.
 * 
 * Features:
 * - View assigned tests
 * - Submit answers
 * - View results
 */

import api from './api';

export const studentService = {
  // ==================== TESTS ====================
  
  /**
   * Get all tests assigned to student
   * 
   * @returns {Promise<Array>} - List of assigned tests
   */
  getAssignedTests: async () => {
    const response = await api.get('/student/tests');
    return response;
  },

  /**
   * Get active test (ready to take)
   * 
   * @returns {Promise<Object>} - Active test with questions
   */
  getActiveTest: async () => {
    const response = await api.get('/student/tests/active');
    return response;
  },

  /**
   * Get test by ID
   * 
   * @param {number} testId - Test ID
   * @returns {Promise<Object>} - Test with questions
   */
  getTestById: async (testId) => {
    const response = await api.get(`/student/tests/${testId}`);
    return response;
  },

  // ==================== SUBMISSIONS ====================
  
  /**
   * Submit answers for a test
   * 
   * @param {Object} submissionData - { testId, answers: [{ questionId, answerText }] }
   * @returns {Promise<Object>} - Created submission
   */
  submitAnswers: async (submissionData) => {
    const response = await api.post('/student/tests/submit', submissionData);
    return response;
  },

  // ==================== RESULTS ====================
  
  /**
   * Get result for a test
   * 
   * @param {number} testId - Test ID
   * @returns {Promise<Object>} - Result with scores and feedback
   */
  getResult: async (testId) => {
    const response = await api.get(`/student/tests/${testId}/result`);
    return response;
  },
};

export default studentService;