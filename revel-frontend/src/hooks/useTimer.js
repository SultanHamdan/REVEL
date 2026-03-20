/**
 * =============================================================================
 * USE TIMER HOOK
 * =============================================================================
 * 
 * Custom hook for countdown timer functionality.
 * Used for test expiry countdown.
 * 
 * Features:
 * - Countdown to target date
 * - Auto-updates every second
 * - Returns formatted time string
 * - Detects expiry
 * 
 * Usage:
 * const { timeLeft, isExpired, formatted } = useTimer(expiryDate);
 */

import { useState, useEffect, useMemo } from 'react';

export const useTimer = (targetDate) => {
  // ==================== STATE ====================
  
  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft(targetDate));

  // ==================== EFFECT ====================
  
  useEffect(() => {
    // Don't start timer if no target date
    if (!targetDate) return;
    
    // Update every second
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft(targetDate));
    }, 1000);

    // Cleanup on unmount
    return () => clearInterval(timer);
  }, [targetDate]);

  // ==================== COMPUTED VALUES ====================
  
  const isExpired = useMemo(() => {
    return timeLeft.total <= 0;
  }, [timeLeft]);

  // Format time as HH:MM:SS
  const formatted = useMemo(() => {
    if (isExpired) return '00:00:00';
    
    const { hours, minutes, seconds } = timeLeft;
    
    return [
      String(hours).padStart(2, '0'),
      String(minutes).padStart(2, '0'),
      String(seconds).padStart(2, '0'),
    ].join(':');
  }, [timeLeft, isExpired]);

  // Warning state (less than 30 minutes)
  const isWarning = useMemo(() => {
    return timeLeft.total > 0 && timeLeft.total < 30 * 60 * 1000;
  }, [timeLeft]);

  return {
    timeLeft,
    isExpired,
    isWarning,
    formatted,
  };
};

/**
 * Calculate time remaining until target date
 */
function calculateTimeLeft(targetDate) {
  if (!targetDate) {
    return { total: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  const target = new Date(targetDate).getTime();
  const now = new Date().getTime();
  const total = target - now;

  if (total <= 0) {
    return { total: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  return {
    total,
    hours: Math.floor((total / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((total / (1000 * 60)) % 60),
    seconds: Math.floor((total / 1000) % 60),
  };
}

export default useTimer;