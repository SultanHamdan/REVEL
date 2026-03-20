/**
 * =============================================================================
 * TIMER COMPONENT
 * =============================================================================
 * 
 * Countdown timer for test expiry.
 * Shows warning when time is running low.
 * 
 * Props:
 * - expiryTime: ISO date string for when test expires
 */

import React from 'react';
import { FiClock } from 'react-icons/fi';
import { useTimer } from '../../hooks/useTimer';

const Timer = ({ expiryTime }) => {
  const { formatted, isExpired, isWarning } = useTimer(expiryTime);

  if (isExpired) {
    return (
      <div className="test-timer warning">
        <div className="test-timer-icon">
          <FiClock size={20} />
        </div>
        <div className="test-timer-content">
          <span className="test-timer-label">Time Remaining</span>
          <span className="test-timer-value">Expired</span>
        </div>
      </div>
    );
  }

  return (
    <div className={`test-timer ${isWarning ? 'warning' : ''}`}>
      <div className="test-timer-icon">
        <FiClock size={20} />
      </div>
      <div className="test-timer-content">
        <span className="test-timer-label">Time Remaining</span>
        <span className="test-timer-value">{formatted}</span>
      </div>
    </div>
  );
};

export default Timer;