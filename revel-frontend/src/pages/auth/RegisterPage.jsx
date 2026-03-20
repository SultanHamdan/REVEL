import React from 'react';
import { Navigate } from 'react-router-dom';
import { FiCode, FiCheck } from 'react-icons/fi';
import { useAuth } from '../../hooks/useAuth';
import RegisterForm from '../../components/auth/RegisterForm';
import '../../styles/auth.css';

const RegisterPage = () => {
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
            Start Your <strong>Journey</strong> Today
          </h1>

          <p className="auth-branding-description">
            Join Revel and experience a better way to create and take 
            programming assessments. Built for the modern classroom.
          </p>

          {/* Features */}
          <div className="auth-features">
            <div className="auth-feature">
              <span className="auth-feature-icon">
                <FiCheck size={14} />
              </span>
              <span>Free to get started</span>
            </div>
            <div className="auth-feature">
              <span className="auth-feature-icon">
                <FiCheck size={14} />
              </span>
              <span>Instant access after signup</span>
            </div>
            <div className="auth-feature">
              <span className="auth-feature-icon">
                <FiCheck size={14} />
              </span>
              <span>Secure and private platform</span>
            </div>
            <div className="auth-feature">
              <span className="auth-feature-icon">
                <FiCheck size={14} />
              </span>
              <span>Full-featured assessment tools</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right side - Register Form */}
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
            <h2 className="auth-form-title">Create an account</h2>
            <p className="auth-form-subtitle">
              Get started with Revel today
            </p>
          </div>

          <RegisterForm />
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;