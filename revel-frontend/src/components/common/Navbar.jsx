/**
 * =============================================================================
 * NAVBAR COMPONENT
 * =============================================================================
 * 
 * Top navigation bar with page title, theme toggle, and actions.
 */

import React from 'react';
import { useLocation } from 'react-router-dom';
import { FiMenu, FiBell, FiSun, FiMoon } from 'react-icons/fi';
import { useAuth } from '../../hooks/useAuth';
import { useTheme } from '../../context/ThemeContext';

const Navbar = ({ onMenuClick }) => {
  const location = useLocation();
  const { user } = useAuth();
  const { theme, toggleTheme } = useTheme();

  // Get page title based on current route
  const getPageTitle = () => {
    const path = location.pathname;
    
    if (path.includes('/instructor')) {
      if (path === '/instructor') return 'Dashboard';
      if (path.includes('/create')) return 'Create Test';
      if (path.includes('/questions')) return 'Add Questions';
      if (path.includes('/submissions') && path.includes('/grade')) return 'Grade Submission';
      if (path.includes('/submissions')) return 'Submissions';
      if (path.includes('/tests/')) return 'Test Details';
    }
    
    if (path.includes('/student')) {
      if (path === '/student') return 'Dashboard';
      if (path.includes('/result')) return 'Test Result';
      if (path.includes('/tests/')) return 'Take Test';
    }
    
    return 'Dashboard';
  };

  // Get first name for greeting
  const firstName = user?.fullName?.split(' ')[0] || 'User';

  return (
    <header className="navbar">
      <div className="navbar-left">
        {/* Mobile menu button */}
        <button 
          className="navbar-menu-btn navbar-icon-btn"
          onClick={onMenuClick}
          aria-label="Toggle menu"
        >
          <FiMenu size={20} />
        </button>

        {/* Page title */}
        <h1 className="navbar-title">{getPageTitle()}</h1>
      </div>

      <div className="navbar-right">
        {/* Theme toggle */}
        <button 
          className="theme-toggle"
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
        >
          {theme === 'dark' ? (
            <FiSun size={18} />
          ) : (
            <FiMoon size={18} />
          )}
        </button>

        {/* Notification button */}
        <button 
          className="navbar-icon-btn has-notification" 
          title="Notifications"
          aria-label="Notifications"
        >
          <FiBell size={20} />
        </button>

        {/* Welcome message */}
        <div className="navbar-welcome">
          <span>Welcome,</span>
          <span className="navbar-welcome-name">{firstName}</span>
        </div>
      </div>
    </header>
  );
};

export default Navbar;