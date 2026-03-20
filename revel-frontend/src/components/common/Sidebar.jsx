/**
 * =============================================================================
 * SIDEBAR COMPONENT
 * =============================================================================
 * 
 * Navigation sidebar with role-based menu items and modern design.
 */

import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { 
  FiHome, 
  FiFileText, 
  FiPlusCircle, 
  FiCheckSquare,
  FiBook,
  FiLogOut,
  FiCode,
  FiSettings
} from 'react-icons/fi';
import { useAuth } from '../../hooks/useAuth';
import { getInitials } from '../../utils/helpers';

const Sidebar = ({ role, isOpen, onClose }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  // Handle logout
  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  // Navigation items based on role
  const navigationItems = role === 'INSTRUCTOR' 
    ? [
        {
          section: 'Main',
          items: [
            { to: '/instructor', icon: FiHome, label: 'Dashboard', end: true },
            { to: '/instructor/tests/create', icon: FiPlusCircle, label: 'Create Test' },
          ],
        },
        {
          section: 'Grading',
          items: [
            { to: '/instructor/submissions', icon: FiCheckSquare, label: 'Submissions' },
          ],
        },
      ]
    : [
        {
          section: 'Main',
          items: [
            { to: '/student', icon: FiHome, label: 'Dashboard', end: true },
          ],
        },
        {
          section: 'Tests',
          items: [
            { to: '/student', icon: FiBook, label: 'My Tests', end: true },
          ],
        },
      ];

  return (
    <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
      {/* Logo section */}
      <div className="sidebar-header">
        <NavLink to={`/${role.toLowerCase()}`} className="sidebar-logo" onClick={onClose}>
          <div className="sidebar-logo-icon">
            <FiCode />
          </div>
          <span className="sidebar-logo-text">Revel</span>
        </NavLink>
      </div>

      {/* Navigation menu */}
      <nav className="sidebar-nav">
        {navigationItems.map((section, index) => (
          <div key={index} className="sidebar-nav-section">
            <span className="sidebar-nav-label">{section.section}</span>
            {section.items.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) => 
                  `sidebar-nav-item ${isActive ? 'active' : ''}`
                }
                onClick={onClose}
              >
                <item.icon className="sidebar-nav-icon" />
                <span>{item.label}</span>
              </NavLink>
            ))}
          </div>
        ))}
      </nav>

      {/* User section at bottom */}
      <div className="sidebar-footer">
        <div className="sidebar-user">
          {/* User avatar */}
          <div className="avatar avatar-md">
            {getInitials(user?.fullName)}
          </div>
          
          {/* User info */}
          <div className="sidebar-user-info">
            <span className="sidebar-user-name">{user?.fullName}</span>
            <span className="sidebar-user-role">
              {role === 'INSTRUCTOR' ? 'Instructor' : 'Student'}
            </span>
          </div>

          {/* Logout button */}
          <button 
            className="btn-icon"
            onClick={handleLogout}
            title="Logout"
            aria-label="Logout"
          >
            <FiLogOut size={18} />
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;