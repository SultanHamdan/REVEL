/**
 * =============================================================================
 * BADGE COMPONENT
 * =============================================================================
 * 
 * Small label component for status indicators and categories.
 * 
 * Props:
 * - variant: 'primary' | 'success' | 'warning' | 'error' | 'info' | 'gray'
 * - children: Badge text
 */

import React from 'react';

const Badge = ({ 
  variant = 'gray', 
  className = '',
  children 
}) => {
  return (
    <span className={`badge badge-${variant} ${className}`}>
      {children}
    </span>
  );
};

export default Badge;