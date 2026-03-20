/**
 * =============================================================================
 * EMPTY STATE COMPONENT
 * =============================================================================
 * 
 * Displays a friendly message when there's no data to show.
 * 
 * Props:
 * - icon: Icon component to display
 * - title: Main message
 * - description: Secondary description
 * - action: Optional action button
 */

import React from 'react';
import { FiInbox } from 'react-icons/fi';

const EmptyState = (props) => {
  const {
    title = 'No data found',
    description,
    action,
  } = props;
  
  // Handle icon separately to avoid ESLint issue
  const Icon = props.icon || FiInbox;

  return (
    <div className="empty-state">
      <Icon className="empty-state-icon" />
      <h3 className="empty-state-title">{title}</h3>
      {description && (
        <p className="empty-state-description">{description}</p>
      )}
      {action && (
        <div className="empty-state-action">
          {action}
        </div>
      )}
    </div>
  );
};

export default EmptyState;