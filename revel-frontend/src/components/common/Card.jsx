/**
 * =============================================================================
 * CARD COMPONENT
 * =============================================================================
 * 
 * Flexible card component with optional sections.
 * 
 * Props:
 * - className: Additional CSS classes
 * - onClick: Click handler (makes card clickable)
 * - children: Card content
 */

import React from 'react';

// Main Card component
const Card = ({ className = '', onClick, children }) => {
  const clickableClass = onClick ? 'card-clickable' : '';
  
  return (
    <div 
      className={`card ${clickableClass} ${className}`}
      onClick={onClick}
    >
      {children}
    </div>
  );
};

// Card Header subcomponent
const CardHeader = ({ className = '', children }) => (
  <div className={`card-header ${className}`}>
    {children}
  </div>
);

// Card Body subcomponent
const CardBody = ({ className = '', children }) => (
  <div className={`card-body ${className}`}>
    {children}
  </div>
);

// Card Footer subcomponent
const CardFooter = ({ className = '', children }) => (
  <div className={`card-footer ${className}`}>
    {children}
  </div>
);

// Card Title subcomponent
const CardTitle = ({ className = '', children }) => (
  <h3 className={`card-title ${className}`}>
    {children}
  </h3>
);

// Export all components
Card.Header = CardHeader;
Card.Body = CardBody;
Card.Footer = CardFooter;
Card.Title = CardTitle;

export default Card;