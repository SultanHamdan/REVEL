/**
 * =============================================================================
 * MODAL COMPONENT (FIXED)
 * =============================================================================
 * 
 * Fixed issues:
 * - Better max-height handling
 * - Proper scrolling for long content
 * - Footer always visible at bottom
 */

import React, { useEffect } from 'react';
import { FiX } from 'react-icons/fi';

const Modal = ({ 
  isOpen, 
  onClose, 
  title, 
  size = 'md', 
  children, 
  footer 
}) => {
  // Close modal on Escape key press
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    document.addEventListener('keydown', handleEscape);
    
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  // Size configurations
  const sizeConfig = {
    sm: '420px',
    md: '560px',
    lg: '800px',
  };

  return (
    /* Backdrop */
    <div 
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        zIndex: 'var(--z-index-modal-backdrop)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 'var(--spacing-6)',
        animation: 'fadeIn 0.15s ease',
      }}
    >
      {/* Modal container */}
      <div 
        onClick={(e) => e.stopPropagation()}
        style={{
          backgroundColor: 'var(--bg-primary)',
          borderRadius: 'var(--border-radius-xl)',
          boxShadow: 'var(--shadow-xl)',
          maxWidth: sizeConfig[size],
          width: '100%',
          maxHeight: '85vh',
          display: 'flex',
          flexDirection: 'column',
          animation: 'slideIn 0.2s ease',
          overflow: 'hidden',
        }}
      >
        {/* Header - fixed at top */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: 'var(--spacing-5) var(--spacing-6)',
          borderBottom: '1px solid var(--border-color)',
          flexShrink: 0,
        }}>
          <h3 style={{
            fontSize: 'var(--font-size-lg)',
            fontWeight: 'var(--font-weight-semibold)',
            margin: 0,
          }}>
            {title}
          </h3>
          <button 
            onClick={onClose}
            style={{
              padding: 'var(--spacing-2)',
              borderRadius: 'var(--border-radius-md)',
              color: 'var(--text-tertiary)',
              cursor: 'pointer',
              border: 'none',
              backgroundColor: 'transparent',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'all var(--transition-fast)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = 'var(--color-gray-100)';
              e.currentTarget.style.color = 'var(--text-primary)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent';
              e.currentTarget.style.color = 'var(--text-tertiary)';
            }}
            aria-label="Close modal"
          >
            <FiX size={20} />
          </button>
        </div>

        {/* Body - scrollable */}
        <div style={{
          padding: 'var(--spacing-6)',
          overflowY: 'auto',
          flex: 1,
          minHeight: 0,
        }}>
          {children}
        </div>

        {/* Footer - fixed at bottom */}
        {footer && (
          <div style={{
            display: 'flex',
            justifyContent: 'flex-end',
            gap: 'var(--spacing-3)',
            padding: 'var(--spacing-4) var(--spacing-6)',
            borderTop: '1px solid var(--border-color)',
            backgroundColor: 'var(--bg-secondary)',
            flexShrink: 0,
          }}>
            {footer}
          </div>
        )}
      </div>
    </div>
  );
};

export default Modal;