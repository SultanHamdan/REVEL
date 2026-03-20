/**
 * =============================================================================
 * HELPER FUNCTIONS
 * =============================================================================
 */

import { format, formatDistanceToNow, isPast, parseISO } from 'date-fns';

// ==================== DATE PARSING ====================

/**
 * Parse date from various formats
 * Handles:
 * - ISO strings: "2026-03-04T20:48:06"
 * - Spring Boot arrays: [2026, 3, 4, 20, 48, 6]
 * - Date objects
 * - Epoch numbers
 * 
 * @param {string|Array|Date|number} date - Date in any format
 * @returns {Date|null} - Parsed Date object or null
 */
const parseDate = (date) => {
  if (!date) return null;
  
  // Already a Date object
  if (date instanceof Date) {
    return isNaN(date.getTime()) ? null : date;
  }
  
  // ISO string format: "2026-03-04T20:48:06"
  if (typeof date === 'string') {
    try {
      const parsed = parseISO(date);
      return isNaN(parsed.getTime()) ? null : parsed;
    } catch {
      return null;
    }
  }
  
  // Spring Boot LocalDateTime array: [year, month, day, hour, minute, second, nano?]
  if (Array.isArray(date)) {
    try {
      const [year, month, day, hour = 0, minute = 0, second = 0] = date;
      // Note: JavaScript months are 0-indexed, but Spring Boot sends 1-indexed
      const parsed = new Date(year, month - 1, day, hour, minute, second);
      return isNaN(parsed.getTime()) ? null : parsed;
    } catch {
      return null;
    }
  }
  
  // Epoch timestamp (number)
  if (typeof date === 'number') {
    const parsed = new Date(date);
    return isNaN(parsed.getTime()) ? null : parsed;
  }
  
  return null;
};

// ==================== DATE FORMATTING ====================

/**
 * Format date for display
 */
export const formatDate = (date, formatStr = 'MMM dd, yyyy') => {
  const dateObj = parseDate(date);
  if (!dateObj) return 'N/A';
  try {
    return format(dateObj, formatStr);
  } catch {
    return 'N/A';
  }
};

/**
 * Format date with time
 */
export const formatDateTime = (date) => {
  return formatDate(date, 'MMM dd, yyyy HH:mm');
};

/**
 * Format relative time (e.g., "2 hours ago")
 */
export const formatRelativeTime = (date) => {
  const dateObj = parseDate(date);
  if (!dateObj) return 'N/A';
  try {
    return formatDistanceToNow(dateObj, { addSuffix: true });
  } catch {
    return 'N/A';
  }
};

/**
 * Check if date is in the past
 */
export const isDatePast = (date) => {
  const dateObj = parseDate(date);
  if (!dateObj) return false;
  try {
    return isPast(dateObj);
  } catch {
    return false;
  }
};

// ==================== STRING HELPERS ====================

export const truncate = (str, length = 100) => {
  if (!str) return '';
  if (str.length <= length) return str;
  return str.substring(0, length) + '...';
};

export const getInitials = (name) => {
  if (!name) return '';
  return name
    .split(' ')
    .map(part => part[0])
    .join('')
    .toUpperCase()
    .substring(0, 2);
};

export const capitalize = (str) => {
  if (!str) return '';
  return str
    .toLowerCase()
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
};

// ==================== NUMBER HELPERS ====================

export const calculatePercentage = (value, total) => {
  if (!total) return 0;
  return Math.round((value / total) * 100);
};

export const formatPercentage = (percentage) => {
  return `${percentage}%`;
};

// ==================== VALIDATION HELPERS ====================

export const isValidEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};

export const isValidPassword = (password) => {
  return password && password.length >= 6;
};

// ==================== SCORE HELPERS ====================

export const getScoreColor = (score) => {
  if (score >= 5) return 'success';
  if (score >= 4) return 'primary';
  if (score >= 3) return 'warning';
  return 'error';
};

export const getGradeLetter = (percentage) => {
  if (percentage >= 90) return 'A';
  if (percentage >= 80) return 'B';
  if (percentage >= 70) return 'C';
  if (percentage >= 60) return 'D';
  return 'F';
};

// ==================== MISC HELPERS ====================

export const generateId = () => {
  return Math.random().toString(36).substring(2) + Date.now().toString(36);
};

export const delay = (ms) => {
  return new Promise(resolve => setTimeout(resolve, ms));
};

export const debounce = (func, wait = 300) => {
  let timeout;
  return (...args) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
};