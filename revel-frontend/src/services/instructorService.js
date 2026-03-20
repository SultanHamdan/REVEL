/**
 * =============================================================================
 * INSTRUCTOR SERVICE
 * =============================================================================
 * 
 * Service for instructor-related API calls.
 * 
 * Features:
 * - Test management (CRUD)
 * - Question management
 * - Student management
 * - Submission grading
 */

import api from './api';

export const instructorService = {
  // ==================== STUDENTS ====================
  
  /**
   * Get all students
   * Used for assigning tests
   * 
   * @returns {Promise<Array>} - List of student objects
   */
  getStudents: async () => {
    const response = await api.get('/instructor/students');
    return response;
  },

  // ==================== TESTS ====================
  
  /**
   * Get all tests created by instructor
   * 
   * @returns {Promise<Array>} - List of test objects
   */
  getTests: async () => {
    const response = await api.get('/instructor/tests');
    return response;
  },

  /**
   * Get single test by ID
   * 
   * @param {number} testId - Test ID
   * @returns {Promise<Object>} - Test object with questions
   */
  getTestById: async (testId) => {
    const response = await api.get(`/instructor/tests/${testId}`);
    return response;
  },

  /**
   * Create new test
   * 
   * @param {Object} testData - { title, description, expiryHours }
   * @returns {Promise<Object>} - Created test object
   */
  createTest: async (testData) => {
    const response = await api.post('/instructor/tests', testData);
    return response;
  },

  /**
   * Assign test to student
   * 
   * @param {number} testId - Test ID
   * @param {number} studentId - Student ID
   * @returns {Promise<Object>} - Updated test object
   */
  assignTest: async (testId, studentId) => {
    const response = await api.post(`/instructor/tests/${testId}/assign`, {
      studentId,
    });
    return response;
  },

  // ==================== QUESTIONS ====================
  
  /**
   * Add question to test
   * 
   * @param {Object} questionData - { testId, questionOrder, questionText?, bankQuestionId? }
   * @returns {Promise<Object>} - Created question object
   */
  addQuestion: async (questionData) => {
    const response = await api.post('/instructor/tests/questions', questionData);
    return response;
  },

  // ==================== QUESTION BANK ====================
  
  /**
   * Get all questions from question bank
   * 
   * @returns {Promise<Array>} - List of bank questions
   */
  getQuestionBank: async () => {
    const response = await api.get('/question-bank');
    return response;
  },

  /**
   * Get question bank categories
   * 
   * @returns {Promise<Array>} - List of category strings
   */
  getCategories: async () => {
    const response = await api.get('/question-bank/categories');
    return response;
  },

  /**
   * Get questions by category
   * 
   * @param {string} category - Category name
   * @returns {Promise<Array>} - Filtered questions
   */
  getQuestionsByCategory: async (category) => {
    const response = await api.get(`/question-bank/category/${category}`);
    return response;
  },

  /**
   * Get questions by difficulty
   * 
   * @param {string} difficulty - EASY, MEDIUM, or HARD
   * @returns {Promise<Array>} - Filtered questions
   */
  getQuestionsByDifficulty: async (difficulty) => {
    const response = await api.get(`/question-bank/difficulty/${difficulty}`);
    return response;
  },

  // ==================== SUBMISSIONS ====================
  
  /**
   * Get pending submissions (awaiting grading)
   * 
   * @returns {Promise<Array>} - List of submitted tests
   */
  getPendingSubmissions: async () => {
    const response = await api.get('/instructor/submissions/pending');
    return response;
  },

  /**
   * Get submission by ID
   * 
   * @param {number} submissionId - Submission ID
   * @returns {Promise<Object>} - Submission with answers
   */
  getSubmissionById: async (submissionId) => {
    const response = await api.get(`/instructor/submissions/${submissionId}`);
    return response;
  },

  /**
   * Get submission for a test
   * 
   * @param {number} testId - Test ID
   * @returns {Promise<Object>} - Submission with answers
   */
  getSubmissionByTestId: async (testId) => {
    const response = await api.get(`/instructor/tests/${testId}/submission`);
    return response;
  },

  /**
   * Grade submission
   * 
   * @param {Object} gradingData - { submissionId, grades: [{ answerId, score, feedback }] }
   * @returns {Promise<Object>} - Graded submission
   */
  gradeSubmission: async (gradingData) => {
    const response = await api.post('/instructor/submissions/grade', gradingData);
    return response;
  },

  /**
   * Publish result to student
   * 
   * @param {number} submissionId - Submission ID
   * @returns {Promise<Object>} - Published submission
   */
  publishResult: async (submissionId) => {
    const response = await api.post(`/instructor/submissions/${submissionId}/publish`);
    return response;
  },
};

export default instructorService;