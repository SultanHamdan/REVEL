import React from 'react';
import {
  FiCheckCircle,
  FiXCircle,
  FiAlertTriangle,
  FiInfo,
  FiX
} from 'react-icons/fi';

const Alert = ({
  variant = 'info',
  title,
  children,
  onClose
}) => {
  const icons = {
    success: FiCheckCircle,
    error: FiXCircle,
    warning: FiAlertTriangle,
    info: FiInfo,
  };

  const Icon = icons[variant];

  return (
    <div className={`alert alert-${variant}`}>
      <Icon className="alert-icon" />
      <div className="alert-content">
        {title && <h4 className="alert-title">{title}</h4>}
        <p className="alert-message">{children}</p>
      </div>
      {onClose && (
        <button 
          className="btn-icon btn-ghost" 
          onClick={onClose}
          aria-label="Close alert"
        >
          <FiX size={16} />
        </button>
      )}
    </div>
  );
};

export default Alert;