/**
 * =============================================================================
 * AUTH CONTEXT CREATION
 * =============================================================================
 * 
 * This file only creates and exports the context.
 * The provider is in a separate file to avoid Fast Refresh issues.
 */

import { createContext } from 'react';

// Create and export the context
const AuthContext = createContext(null);

export default AuthContext;