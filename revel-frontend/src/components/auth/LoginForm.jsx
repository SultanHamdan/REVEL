import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiMail, FiLock, FiEye, FiEyeOff } from 'react-icons/fi';
import { useAuth } from '../../hooks/useAuth';
import Button from '../common/Button';
import Alert from '../common/Alert';

const LoginForm = () => {
  const navigate = useNavigate();
  const { login, loading, error, clearError } = useAuth();

  const [formData, setFormData] = useState({
    email: '',
    password: '',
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

  const validateForm = () => {
    const errors = {};

    if (!formData.email) {
      errors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = 'Please enter a valid email';
    }

    if (!formData.password) {
      errors.password = 'Password is required';
    }

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    try {
      const user = await login(formData.email, formData.password);
      const redirectPath = user.role === 'INSTRUCTOR' 
        ? '/instructor' 
        : '/student';
      navigate(redirectPath);
    } catch (err) {
      console.error('Login failed:', err);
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
            placeholder="Enter your password"
                className={`form-input ${validationErrors.password ? 'form-input-error' : ''}`}
            autoComplete="current-password"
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

      {/* Submit button */}
      <Button
        type="submit"
        variant="primary"
        fullWidth
        loading={loading}
        size="lg"
      >
        Sign In
      </Button>

      {/* Register link */}
      <div className="auth-form-footer">
        <p className="auth-form-footer-text">
          Don't have an account?{' '}
          <Link to="/register" className="auth-form-footer-link">
            Create one
          </Link>
        </p>
      </div>
    </form>
  );
};

export default LoginForm;