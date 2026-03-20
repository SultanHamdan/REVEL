/**
 * =============================================================================
 * APPLICATION CONSTANTS
 * =============================================================================
 * 
 * Centralized constants used throughout the application.
 * Makes it easy to update values in one place.
 */

// ==================== USER ROLES ====================
export const ROLES = {
  INSTRUCTOR: 'INSTRUCTOR',
  STUDENT: 'STUDENT',
};

// ==================== TEST STATUSES ====================
export const TEST_STATUS = {
  CREATED: 'CREATED',
  ASSIGNED: 'ASSIGNED',
  SUBMITTED: 'SUBMITTED',
  GRADED: 'GRADED',
  PUBLISHED: 'PUBLISHED',
};

// Status display labels
export const TEST_STATUS_LABELS = {
  [TEST_STATUS.CREATED]: 'Draft',
  [TEST_STATUS.ASSIGNED]: 'Assigned',
  [TEST_STATUS.SUBMITTED]: 'Submitted',
  [TEST_STATUS.GRADED]: 'Graded',
  [TEST_STATUS.PUBLISHED]: 'Published',
};

// Status badge colors
export const TEST_STATUS_COLORS = {
  [TEST_STATUS.CREATED]: 'gray',
  [TEST_STATUS.ASSIGNED]: 'info',
  [TEST_STATUS.SUBMITTED]: 'warning',
  [TEST_STATUS.GRADED]: 'primary',
  [TEST_STATUS.PUBLISHED]: 'success',
};

// ==================== QUESTION DIFFICULTY ====================
export const DIFFICULTY = {
  EASY: 'EASY',
  MEDIUM: 'MEDIUM',
  HARD: 'HARD',
};

export const DIFFICULTY_LABELS = {
  [DIFFICULTY.EASY]: 'Easy',
  [DIFFICULTY.MEDIUM]: 'Medium',
  [DIFFICULTY.HARD]: 'Hard',
};

export const DIFFICULTY_COLORS = {
  [DIFFICULTY.EASY]: 'success',
  [DIFFICULTY.MEDIUM]: 'warning',
  [DIFFICULTY.HARD]: 'error',
};

// ==================== SCORE CONFIGURATION ====================
export const SCORE = {
  MIN: 1,
  MAX: 5,
  QUESTIONS_PER_TEST: 5,
};

// Calculate max possible score
export const MAX_TOTAL_SCORE = SCORE.MAX * SCORE.QUESTIONS_PER_TEST;

// ==================== API ROUTES ====================
export const API_ROUTES = {
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
  },
  INSTRUCTOR: {
    STUDENTS: '/instructor/students',
    TESTS: '/instructor/tests',
    SUBMISSIONS: '/instructor/submissions',
    QUESTION_BANK: '/question-bank',
  },
  STUDENT: {
    TESTS: '/student/tests',
  },
};

// ==================== ROUTES ====================
export const ROUTES = {
  LOGIN: '/login',
  REGISTER: '/register',
  INSTRUCTOR: {
    DASHBOARD: '/instructor',
    CREATE_TEST: '/instructor/tests/create',
    TEST_DETAIL: (id) => `/instructor/tests/${id}`,
    ADD_QUESTIONS: (id) => `/instructor/tests/${id}/questions`,
    SUBMISSIONS: '/instructor/submissions',
    VIEW_SUBMISSION: (id) => `/instructor/submissions/${id}`,
    GRADE_SUBMISSION: (id) => `/instructor/submissions/${id}/grade`,
  },
  STUDENT: {
    DASHBOARD: '/student',
    TAKE_TEST: (id) => `/student/tests/${id}`,
    RESULT: (id) => `/student/tests/${id}/result`,
  },
};

// ==================== TIME CONSTANTS ====================
export const TIME = {
  MAX_EXPIRY_HOURS: 24,
  WARNING_THRESHOLD_MINUTES: 30,
};