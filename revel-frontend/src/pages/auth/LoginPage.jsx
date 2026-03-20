import React from 'react';
import { Navigate } from 'react-router-dom';
import { FiCode, FiCheck } from 'react-icons/fi';
import { useAuth } from '../../hooks/useAuth';
import LoginForm from '../../components/auth/LoginForm';
import '../../styles/auth.css';

const LoginPage = () => {
  const { isAuthenticated, user } = useAuth();

  if (isAuthenticated) {
    return <Navigate to={user?.role === 'INSTRUCTOR' ? '/instructor' : '/student'} replace />;
  }

  return (
    <div className="auth-container">
      {/* Left side - Branding */}
      <div className="auth-branding">
        <div className="auth-branding-content">
          {/* Logo */}
          <div className="auth-logo">
            <div className="auth-logo-icon">
              <FiCode />
            </div>
            <span className="auth-logo-text">Revel</span>
          </div>

          {/* Headline */}
          <h1 className="auth-branding-title">
            Assess Programming Skills with <strong>Confidence</strong>
          </h1>

          <p className="auth-branding-description">
            A modern platform for creating, assigning, and grading programming 
            assessments. Built for educators and students who demand excellence.
          </p>

          {/* Features */}
          <div className="auth-features">
            <div className="auth-feature">
              <span className="auth-feature-icon">
                <FiCheck size={14} />
              </span>
              <span>Create custom programming tests</span>
            </div>
            <div className="auth-feature">
              <span className="auth-feature-icon">
                <FiCheck size={14} />
              </span>
              <span>Timed assessments with auto-expiry</span>
            </div>
            <div className="auth-feature">
              <span className="auth-feature-icon">
                <FiCheck size={14} />
              </span>
              <span>Detailed grading with feedback</span>
            </div>
            <div className="auth-feature">
              <span className="auth-feature-icon">
                <FiCheck size={14} />
              </span>
              <span>Question bank for quick test creation</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right side - Login Form */}
      <div className="auth-form-section">
        <div className="auth-form-container">
          {/* Mobile logo */}
          <div className="auth-mobile-logo">
            <div className="auth-logo-icon">
              <FiCode />
            </div>
            <span className="auth-logo-text">Revel</span>
          </div>

          <div className="auth-form-header">
            <h2 className="auth-form-title">Welcome back</h2>
            <p className="auth-form-subtitle">
              Sign in to your account to continue
            </p>
          </div>

          <LoginForm />
        </div>
      </div>
    </div>
  );
};

export default LoginPage;