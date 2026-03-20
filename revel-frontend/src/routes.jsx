/**
 * =============================================================================
 * APPLICATION ROUTES CONFIGURATION
 * =============================================================================
 * 
 * Defines all routes for the application with role-based protection.
 * 
 * Route Structure:
 * - Public routes: Login, Register (accessible without authentication)
 * - Instructor routes: Dashboard, Create Test, Grade, etc.
 * - Student routes: Dashboard, Take Test, View Result, etc.
 * 
 * Protected routes check for:
 * 1. Authentication (user must be logged in)
 * 2. Authorization (user must have correct role)
 */

import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

// Auth pages - publicly accessible
import LoginPage from './pages/auth/LoginPage';
import RegisterPage from './pages/auth/RegisterPage';

// Instructor pages - require INSTRUCTOR role
import InstructorDashboard from './pages/instructor/DashboardPage';
import CreateTestPage from './pages/instructor/CreateTestPage';
import TestDetailPage from './pages/instructor/TestDetailPage';
import AddQuestionsPage from './pages/instructor/AddQuestionsPage';
import SubmissionsPage from './pages/instructor/SubmissionsPage';
import GradeSubmissionPage from './pages/instructor/GradeSubmissionPage';
import ViewSubmissionPage from './pages/instructor/ViewSubmissionPage';

// Student pages - require STUDENT role
import StudentDashboard from './pages/student/DashboardPage';
import TakeTestPage from './pages/student/TakeTestPage';
import ResultPage from './pages/student/ResultPage';

// Common pages
import NotFoundPage from './pages/NotFoundPage';

// Route protection component
import ProtectedRoute from './components/common/ProtectedRoute';

// Layout components
import DashboardLayout from './components/common/DashboardLayout';

const AppRoutes = () => {
  return (
    <Routes>
      {/* ==================== PUBLIC ROUTES ==================== */}
      {/* These routes are accessible without authentication */}
      
      {/* Root path redirects to login */}
      <Route path="/" element={<Navigate to="/login" replace />} />
      
      {/* Authentication routes */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      {/* ==================== INSTRUCTOR ROUTES ==================== */}
      {/* All instructor routes are wrapped in ProtectedRoute with role="INSTRUCTOR" */}
      
      <Route
        path="/instructor"
        element={
          <ProtectedRoute allowedRole="INSTRUCTOR">
            <DashboardLayout role="INSTRUCTOR" />
          </ProtectedRoute>
        }
      >
        {/* Instructor dashboard - main landing page after login */}
        <Route index element={<InstructorDashboard />} />
        
        {/* Test management routes */}
        <Route path="tests/create" element={<CreateTestPage />} />
        <Route path="tests/:testId" element={<TestDetailPage />} />
        <Route path="tests/:testId/questions" element={<AddQuestionsPage />} />
        
        {/* Submission management routes */}
        <Route path="submissions" element={<SubmissionsPage />} />
        <Route path="submissions/:submissionId" element={<ViewSubmissionPage />} />
        <Route path="submissions/:submissionId/grade" element={<GradeSubmissionPage />} />
      </Route>

      {/* ==================== STUDENT ROUTES ==================== */}
      {/* All student routes are wrapped in ProtectedRoute with role="STUDENT" */}
      
      <Route
        path="/student"
        element={
          <ProtectedRoute allowedRole="STUDENT">
            <DashboardLayout role="STUDENT" />
          </ProtectedRoute>
        }
      >
        {/* Student dashboard - main landing page after login */}
        <Route index element={<StudentDashboard />} />
        
        {/* Test taking route */}
        <Route path="tests/:testId" element={<TakeTestPage />} />
        
        {/* Result viewing route */}
        <Route path="tests/:testId/result" element={<ResultPage />} />
      </Route>

      {/* ==================== 404 NOT FOUND ==================== */}
      {/* Catch-all route for undefined paths */}
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
};

export default AppRoutes;