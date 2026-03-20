import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  FiMail,
  FiLock,
  FiUser,
  FiEye,
  FiEyeOff,
  FiBookOpen,
  FiUsers
} from 'react-icons/fi';
import { useAuth } from '../../hooks/useAuth';
import Button from '../common/Button';
import Alert from '../common/Alert';
import { ROLES } from '../../utils/constants';

const RegisterForm = () => {
  const navigate = useNavigate();
  const { register, loading, error, clearError } = useAuth();

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: '',
  });

  const [showPassword, setShowPassword] = useState(false);
  const [validationErrors, setValidationErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));

    if (validationErrors[name]) {
      setValidationErrors(prev => ({ ...prev, [name]: '' }));
    }
    if (error) {
      clearError();
    }
  };

  const handleRoleSelect = (role) => {
    setFormData(prev => ({ ...prev, role }));
    if (validationErrors.role) {
      setValidationErrors(prev => ({ ...prev, role: '' }));
    }
  };

  const validateForm = () => {
    const errors = {};

    if (!formData.fullName.trim()) {
      errors.fullName = 'Full name is required';
    }

    if (!formData.email) {
      errors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = 'Please enter a valid email';
    }

    if (!formData.password) {
      errors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      errors.password = 'Password must be at least 6 characters';
    }

    if (formData.password !== formData.confirmPassword) {
      errors.confirmPassword = 'Passwords do not match';
    }

    if (!formData.role) {
      errors.role = 'Please select a role';
    }

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    try {
      const user = await register({
        fullName: formData.fullName,
        email: formData.email,
        password: formData.password,
        role: formData.role,
      });
      
      const redirectPath = user.role === 'INSTRUCTOR' 
        ? '/instructor' 
        : '/student';
      navigate(redirectPath);
    } catch (err) {
      console.error('Registration failed:', err);
    }
  };

  return (
    <form className="auth-form" onSubmit={handleSubmit}>
      {/* Error alert */}
      {error && (
        <Alert variant="error" onClose={clearError}>
          {error}
        </Alert>
      )}

      {/* Full Name field */}
      <div className="form-group">
        <label htmlFor="fullName" className="form-label form-label-required">
          Full Name
        </label>
        <div className="auth-input-wrapper">
          <span className="auth-input-icon">
            <FiUser size={18} />
          </span>
          <input
            id="fullName"
            name="fullName"
            type="text"
            value={formData.fullName}
            onChange={handleChange}
            placeholder="Enter your full name"
            className={`form-input ${validationErrors.fullName ? 'form-input-error' : ''}`}
          />
        </div>
        {validationErrors.fullName && (
          <p className="form-error">{validationErrors.fullName}</p>
        )}
      </div>

      {/* Email field */}
      <div className="form-group">
        <label htmlFor="email" className="form-label form-label-required">
          Email Address
        </label>
        <div className="auth-input-wrapper">
          <span className="auth-input-icon">
            <FiMail size={18} />
          </span>
          <input
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email"
            className={`form-input ${validationErrors.email ? 'form-input-error' : ''}`}
            autoComplete="email"
          />
        </div>
        {validationErrors.email && (
          <p className="form-error">{validationErrors.email}</p>
        )}
      </div>

      {/* Password field */}
      <div className="form-group">
        <label htmlFor="password" className="form-label form-label-required">
          Password
        </label>
        <div className="auth-input-wrapper">
          <span className="auth-input-icon">
            <FiLock size={18} />
          </span>
          <input
            id="password"
            name="password"
            type={showPassword ? 'text' : 'password'}
            value={formData.password}
            onChange={handleChange}
            placeholder="Create a password"
            className={`form-input has-right-icon ${validationErrors.password ? 'form-input-error' : ''}`}
            autoComplete="new-password"
          />
          {/* <button
            type="button"
            className="auth-password-toggle"
            onClick={() => setShowPassword(!showPassword)}
            tabIndex={-1}
          >
            {showPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
          </button> */}
        </div>
        {validationErrors.password && (
          <p className="form-error">{validationErrors.password}</p>
        )}
      </div>

      {/* Confirm Password field */}
      <div className="form-group">
        <label htmlFor="confirmPassword" className="form-label form-label-required">
          Confirm Password
        </label>
        <div className="auth-input-wrapper">
          <span className="auth-input-icon">
            <FiLock size={18} />
          </span>
          <input
            id="confirmPassword"
            name="confirmPassword"
            type={showPassword ? 'text' : 'password'}
            value={formData.confirmPassword}
            onChange={handleChange}
            placeholder="Confirm your password"
            className={`form-input ${validationErrors.confirmPassword ? 'form-input-error' : ''}`}
            autoComplete="new-password"
          />
        </div>
        {validationErrors.confirmPassword && (
          <p className="form-error">{validationErrors.confirmPassword}</p>
        )}
      </div>

      {/* Role selection */}
      <div className="form-group">
        <label className="form-label form-label-required">
          I am a...
        </label>
        <div className="role-selector">
          {/* Instructor option */}
          <label 
            className={`role-option ${formData.role === ROLES.INSTRUCTOR ? 'selected' : ''}`}
          >
            <input
              type="radio"
              name="role"
              value={ROLES.INSTRUCTOR}
              checked={formData.role === ROLES.INSTRUCTOR}
              onChange={() => handleRoleSelect(ROLES.INSTRUCTOR)}
            />
            <div className="role-option-icon">
              <FiUsers size={22} />
            </div>
            <span className="role-option-label">Instructor</span>
            <span className="role-option-description">Create and grade tests</span>
          </label>

          {/* Student option */}
          <label 
            className={`role-option ${formData.role === ROLES.STUDENT ? 'selected' : ''}`}
          >
            <input
              type="radio"
              name="role"
              value={ROLES.STUDENT}
              checked={formData.role === ROLES.STUDENT}
              onChange={() => handleRoleSelect(ROLES.STUDENT)}
            />
            <div className="role-option-icon">
              <FiBookOpen size={22} />
            </div>
            <span className="role-option-label">Student</span>
            <span className="role-option-description">Take tests and view results</span>
          </label>
        </div>
        {validationErrors.role && (
          <p className="form-error">{validationErrors.role}</p>
        )}
      </div>

      {/* Submit button */}
      <Button
        type="submit"
        variant="primary"
        fullWidth
        loading={loading}
        size="lg"
      >
        Create Account
      </Button>

      {/* Login link */}
      <div className="auth-form-footer">
        <p className="auth-form-footer-text">
          Already have an account?{' '}
          <Link to="/login" className="auth-form-footer-link">
            Sign in
          </Link>
        </p>
      </div>
    </form>
  );
};

export default RegisterForm;