/**
 * =============================================================================
 * INSTRUCTOR DASHBOARD PAGE - REDESIGNED
 * =============================================================================
 */

import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  FiFileText, 
  FiCheckSquare, 
  FiClock, 
  FiAward,
  FiPlus,
  FiArrowRight,
  FiTrendingUp
} from 'react-icons/fi';
import { instructorService } from '../../services/instructorService';
import Button from '../../components/common/Button';
import Loading from '../../components/common/Loading';
import Alert from '../../components/common/Alert';
import EmptyState from '../../components/common/EmptyState';
import TestCard from '../../components/instructor/TestCard';
import '../../styles/dashboard.css';

const InstructorDashboardPage = () => {
  const navigate = useNavigate();

  // State
  const [tests, setTests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch tests on mount
  useEffect(() => {
    fetchTests();
  }, []);

  const fetchTests = async () => {
    try {
      setLoading(true);
      const response = await instructorService.getTests();
      setTests(response.data || []);
    } catch (err) {
      setError('Failed to load tests');
      console.error('Error fetching tests:', err);
    } finally {
      setLoading(false);
    }
  };

  // Calculate statistics
  const stats = {
    total: tests.length,
    pending: tests.filter(t => t.status === 'SUBMITTED').length,
    assigned: tests.filter(t => t.status === 'ASSIGNED').length,
    graded: tests.filter(t => t.status === 'GRADED' || t.status === 'PUBLISHED').length,
  };

  // Handle test actions
  const handleViewTest = (testId) => {
    navigate(`/instructor/tests/${testId}`);
  };

  const handleManageTest = (testId) => {
    const test = tests.find(t => t.id === testId);
    if (!test) return;

    if (test.status === 'CREATED') {
      const questionCount = test.questions?.length || 0;
      if (questionCount < 5) {
        navigate(`/instructor/tests/${testId}/questions`);
      } else {
        navigate(`/instructor/tests/${testId}`);
      }
    } else if (test.status === 'SUBMITTED') {
      navigate(`/instructor/submissions`);
    }
  };

  if (loading) {
    return <Loading text="Loading dashboard..." />;
  }

  return (
    <div className="animate-fadeIn">
      {/* Page header */}
      <div className="page-header">
        <div className="page-header-content">
          <h1 className="page-title">
            <span className="page-title-icon">
              <FiFileText size={18} />
            </span>
            Dashboard
          </h1>
          <p className="page-description">
            Manage your tests, track submissions, and grade student work
          </p>
        </div>
        <div className="page-actions">
          <Button
            variant="primary"
            icon={FiPlus}
            onClick={() => navigate('/instructor/tests/create')}
          >
            Create Test
          </Button>
        </div>
      </div>

      {/* Error alert */}
      {error && (
        <Alert variant="error" onClose={() => setError(null)}>
          {error}
        </Alert>
      )}

      {/* Statistics cards */}
      <div className="stats-grid">
        <div className="stat-card stat-card--primary">
          <div className="stat-card-header">
            <div className="stat-card-icon">
              <FiFileText size={24} />
            </div>
            {stats.total > 0 && (
              <span className="stat-card-trend positive">
                <FiTrendingUp size={12} />
                Active
              </span>
            )}
          </div>
          <div className="stat-card-value">{stats.total}</div>
          <div className="stat-card-label">Total Tests</div>
        </div>

        <div className="stat-card stat-card--warning">
          <div className="stat-card-header">
            <div className="stat-card-icon">
              <FiClock size={24} />
            </div>
            {stats.pending > 0 && (
              <span className="stat-card-trend negative">
                Needs Action
              </span>
            )}
          </div>
          <div className="stat-card-value">{stats.pending}</div>
          <div className="stat-card-label">Pending Grading</div>
        </div>

        <div className="stat-card stat-card--info">
          <div className="stat-card-header">
            <div className="stat-card-icon">
              <FiCheckSquare size={24} />
            </div>
          </div>
          <div className="stat-card-value">{stats.assigned}</div>
          <div className="stat-card-label">Active Tests</div>
        </div>

        <div className="stat-card stat-card--success">
          <div className="stat-card-header">
            <div className="stat-card-icon">
              <FiAward size={24} />
            </div>
          </div>
          <div className="stat-card-value">{stats.graded}</div>
          <div className="stat-card-label">Completed</div>
        </div>
      </div>

      {/* Pending submissions alert */}
      {stats.pending > 0 && (
        <Alert variant="warning" title="Submissions Pending">
          <span>
            You have {stats.pending} submission{stats.pending > 1 ? 's' : ''} waiting to be graded.
          </span>
          <Button
            variant="ghost"
            size="sm"
            icon={FiArrowRight}
            iconPosition="right"
            onClick={() => navigate('/instructor/submissions')}
            style={{ marginLeft: 'var(--spacing-4)' }}
          >
            View Submissions
          </Button>
        </Alert>
      )}

      {/* Tests section */}
      <div style={{ marginTop: 'var(--spacing-8)' }}>
        <div className="section-header">
          <h2 className="section-title">
            Your Tests
            <span className="section-title-count">{tests.length}</span>
          </h2>
        </div>

        {tests.length === 0 ? (
          <EmptyState
            icon={FiFileText}
            title="No tests yet"
            description="Create your first test to get started with assessing your students"
            action={
              <Button
                variant="primary"
                icon={FiPlus}
                onClick={() => navigate('/instructor/tests/create')}
              >
                Create Your First Test
              </Button>
            }
          />
        ) : (
          <div className="tests-grid">
            {tests.map((test, index) => (
              <div 
                key={test.id}
                style={{ 
                  animationDelay: `${index * 50}ms`,
                  animation: 'slideInUp var(--transition-normal) forwards',
                  opacity: 0
                }}
              >
                <TestCard
                  test={test}
                  onView={handleViewTest}
                  onManage={handleManageTest}
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default InstructorDashboardPage;