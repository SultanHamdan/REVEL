/**
 * =============================================================================
 * INPUT COMPONENT - ENHANCED
 * =============================================================================
 */

import React, { useId, useState } from 'react';
import { FiEye, FiEyeOff, FiAlertCircle, FiCheck } from 'react-icons/fi';

const Input = ({
  label,
  error,
  helper,
  required = false,
  type = 'text',
  className = '',
  icon: Icon,
  success,
  onBlur,
  ...rest
}) => {
  const generatedId = useId();
  const inputId = rest.id || rest.name || generatedId;
  const [showPassword, setShowPassword] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  const isPassword = type === 'password';
  const inputType = isPassword && showPassword ? 'text' : type;

  const handleFocus = () => setIsFocused(true);
  const handleBlur = (e) => {
    setIsFocused(false);
    onBlur?.(e);
  };

  return (
    <div className={`form-group ${isFocused ? 'focused' : ''} ${error ? 'has-error' : ''} ${success ? 'has-success' : ''}`}>
      {/* Label */}
      {label && (
        <label 
          htmlFor={inputId} 
          className={`form-label ${required ? 'form-label-required' : ''}`}
        >
          {label}
        </label>
      )}
      
      {/* Input wrapper */}
      <div className="form-input-wrapper">
        {/* Leading icon */}
        {Icon && (
          <span className="form-input-icon form-input-icon-left">
            <Icon size={18} />
          </span>
        )}

        {/* Input field */}
        <input
          id={inputId}
          type={inputType}
          className={`form-input ${Icon ? 'has-icon-left' : ''} ${isPassword ? 'has-icon-right' : ''} ${error ? 'form-input-error' : ''} ${success ? 'form-input-success' : ''} ${className}`}
          onFocus={handleFocus}
          onBlur={handleBlur}
          {...rest}
        />

        {/* Password toggle or status icon */}
        {isPassword && (
          <button
            type="button"
            className="form-input-icon form-input-icon-right form-input-toggle"
            onClick={() => setShowPassword(!showPassword)}
            tabIndex={-1}
          >
            {showPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
          </button>
        )}

        {/* Success indicator */}
        {success && !isPassword && (
          <span className="form-input-icon form-input-icon-right form-input-success-icon">
            <FiCheck size={18} />
          </span>
        )}

        {/* Error indicator */}
        {error && !isPassword && (
          <span className="form-input-icon form-input-icon-right form-input-error-icon">
            <FiAlertCircle size={18} />
          </span>
        )}
      </div>
      
      {/* Error message */}
      {error && (
        <p className="form-error">
          <FiAlertCircle size={14} />
          {error}
        </p>
      )}
      
      {/* Helper text */}
      {!error && helper && (
        <p className="form-helper">{helper}</p>
      )}
    </div>
  );
};

// Textarea variant
export const Textarea = ({
  label,
  error,
  helper,
  required = false,
  className = '',
  rows = 4,
  onBlur,
  ...rest
}) => {
  const generatedId = useId();
  const inputId = rest.id || rest.name || generatedId;
  const [isFocused, setIsFocused] = useState(false);

  const handleFocus = () => setIsFocused(true);
  const handleBlur = (e) => {
    setIsFocused(false);
    onBlur?.(e);
  };

  return (
    <div className={`form-group ${isFocused ? 'focused' : ''} ${error ? 'has-error' : ''}`}>
      {label && (
        <label 
          htmlFor={inputId} 
          className={`form-label ${required ? 'form-label-required' : ''}`}
        >
          {label}
        </label>
      )}
      <div className="form-input-wrapper">
        <textarea
          id={inputId}
          rows={rows}
          className={`form-input form-textarea ${error ? 'form-input-error' : ''} ${className}`}
          onFocus={handleFocus}
          onBlur={handleBlur}
          {...rest}
        />
      </div>
      
      {error && (
        <p className="form-error">
          <FiAlertCircle size={14} />
          {error}
        </p>
      )}
      {!error && helper && <p className="form-helper">{helper}</p>}
    </div>
  );
};

// Select variant
export const Select = ({
  label,
  error,
  helper,
  required = false,
  options = [],
  placeholder = 'Select an option',
  className = '',
  onBlur,
  ...rest
}) => {
  const generatedId = useId();
  const inputId = rest.id || rest.name || generatedId;
  const [isFocused, setIsFocused] = useState(false);

  const handleFocus = () => setIsFocused(true);
  const handleBlur = (e) => {
    setIsFocused(false);
    onBlur?.(e);
  };

  return (
    <div className={`form-group ${isFocused ? 'focused' : ''} ${error ? 'has-error' : ''}`}>
      {label && (
        <label 
          htmlFor={inputId} 
          className={`form-label ${required ? 'form-label-required' : ''}`}
        >
          {label}
        </label>
      )}
      
      <select
        id={inputId}
        className={`form-input form-select ${error ? 'form-input-error' : ''} ${className}`}
        onFocus={handleFocus}
        onBlur={handleBlur}
        {...rest}
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option 
            key={option.value} 
            value={option.value}
          >
            {option.label}
          </option>
        ))}
      </select>
      
      {error && (
        <p className="form-error">
          <FiAlertCircle size={14} />
          {error}
        </p>
      )}
      {!error && helper && <p className="form-helper">{helper}</p>}
    </div>
  );
};

export default Input;