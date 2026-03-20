import React from 'react';
import { BrowserRouter } from 'react-router-dom';

// Import Providers
import AuthProvider from './context/AuthProvider';
import { ThemeProvider } from './context/ThemeContext';

// Route configuration
import AppRoutes from './routes';

const App = () => {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <AuthProvider>
          <AppRoutes />
        </AuthProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
};

export default App;