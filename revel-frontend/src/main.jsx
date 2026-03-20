/**
 * =============================================================================
 * APPLICATION ENTRY POINT
 * =============================================================================
 * 
 * This is the main entry file for the React application.
 * It renders the root App component into the DOM.
 * 
 * Key responsibilities:
 * - Initialize React DOM
 * - Import global styles
 * - Render App component
 */

import React from 'react';
import ReactDOM from 'react-dom/client';

// Global styles - imported first to establish base styles
import './styles/index.css';

// Root application component
import App from './App';

// Create root element and render application
const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);