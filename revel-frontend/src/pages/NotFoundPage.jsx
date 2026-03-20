/**
 * =============================================================================
 * NOT FOUND PAGE (404)
 * =============================================================================
 * 
 * Displayed when user navigates to a non-existent route.
 */

import React from 'react';
import { Link } from 'react-router-dom';
import { FiHome, FiAlertTriangle } from 'react-icons/fi';
import Button from '../components/common/Button';

const NotFoundPage = () => {
  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 'var(--spacing-6)',
      textAlign: 'center',
      backgroundColor: 'var(--bg-secondary)',
    }}>
      {/* Icon */}
      <div style={{
        width: '80px',
        height: '80px',
        borderRadius: 'var(--border-radius-full)',
        backgroundColor: 'var(--color-warning-100)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 'var(--spacing-6)',
      }}>
        <FiAlertTriangle size={40} color="var(--color-warning-600)" />
      </div>

      {/* Text */}
      <h1 style={{
        fontSize: 'var(--font-size-4xl)',
        fontWeight: 'var(--font-weight-bold)',
        color: 'var(--text-primary)',
        marginBottom: 'var(--spacing-2)',
      }}>
        404
      </h1>
      
      <h2 style={{
        fontSize: 'var(--font-size-xl)',
        fontWeight: 'var(--font-weight-semibold)',
        color: 'var(--text-primary)',
        marginBottom: 'var(--spacing-4)',
      }}>
        Page Not Found
      </h2>
      
      <p style={{
        fontSize: 'var(--font-size-base)',
        color: 'var(--text-tertiary)',
        maxWidth: '400px',
        marginBottom: 'var(--spacing-8)',
      }}>
        The page you're looking for doesn't exist or has been moved.
      </p>

      {/* Back to home button */}
      <Link to="/">
        <Button variant="primary" icon={FiHome}>
          Back to Home
        </Button>
      </Link>
    </div>
  );
};

export default NotFoundPage;