/**
 * =============================================================================
 * STUDENT DASHBOARD PAGE - REDESIGNED
 * =============================================================================
 */

import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  FiFileText, 
  FiClock, 
  FiCheckCircle,
  FiPlay,
  FiEye,
  FiBookOpen,
  FiUser,
  FiCalendar
} from 'react-icons/fi';
import { studentService } from '../../services/studentService';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import Loading from '../../components/common/Loading';
import Alert from '../../components/common/Alert';
import EmptyState from '../../components/common/EmptyState';
import { TEST_STATUS_LABELS, TEST_STATUS_COLORS } from '../../utils/constants';
import { formatRelativeTime } from '../../utils/helpers';
import '../../styles/dashboard.css';

const StudentDashboardPage = () => {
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
      const response = await studentService.getAssignedTests();
      setTests(response.data || []);
    } catch (err) {
      setError('Failed to load tests');
      console.error('Error fetching tests:', err);
    } finally {
      setLoading(false);
    }
  };

  // Categorize tests
  const activeTests = tests.filter(t => t.status === 'ASSIGNED' && !t.isExpired);
  const submittedTests = tests.filter(t => t.status === 'SUBMITTED' || t.status === 'GRADED');
  const completedTests = tests.filter(t => t.status === 'PUBLISHED');

  // Handle test actions
  const handleTakeTest = (testId) => {
    navigate(`/student/tests/${testId}`);
  };

  const handleViewResult = (testId) => {
    navigate(`/student/tests/${testId}/result`);
  };

  if (loading) {
    return <Loading text="Loading your tests..." />;
  }

  return (
    <div className="animate-fadeIn">
      {/* Page header */}
      <div className="page-header">
        <div className="page-header-content">
          <h1 className="page-title">
            <span className="page-title-icon">
              <FiBookOpen size={18} />
            </span>
            My Dashboard
          </h1>
          <p className="page-description">
            View and take your assigned tests, track your progress
          </p>
        </div>
      </div>

      {/* Error alert */}
      {error && (
        <Alert variant="error" onClose={() => setError(null)}>
          {error}
        </Alert>
      )}

      {/* Stats */}
      <div className="stats-grid">
        <div className="stat-card stat-card--info">
          <div className="stat-card-header">
            <div className="stat-card-icon">
              <FiFileText size={24} />
            </div>
          </div>
          <div className="stat-card-value">{activeTests.length}</div>
          <div className="stat-card-label">Active Tests</div>
        </div>

        <div className="stat-card stat-card--warning">
          <div className="stat-card-header">
            <div className="stat-card-icon">
              <FiClock size={24} />
            </div>
          </div>
          <div className="stat-card-value">{submittedTests.length}</div>
          <div className="stat-card-label">Awaiting Results</div>
        </div>

        <div className="stat-card stat-card--success">
          <div className="stat-card-header">
            <div className="stat-card-icon">
              <FiCheckCircle size={24} />
            </div>
          </div>
          <div className="stat-card-value">{completedTests.length}</div>
          <div className="stat-card-label">Completed</div>
        </div>

        <div className="stat-card stat-card--primary">
          <div className="stat-card-header">
            <div className="stat-card-icon">
              <FiFileText size={24} />
            </div>
          </div>
          <div className="stat-card-value">{tests.length}</div>
          <div className="stat-card-label">Total Tests</div>
        </div>
      </div>

      {/* Active Test Alert */}
      {activeTests.length > 0 && (
        <Alert variant="info" title="You have an active test!">
          <span style={{ marginRight: 'var(--spacing-4)' }}>
            "{activeTests[0].title}" is ready to be taken.
          </span>
          <Button
            variant="primary"
            size="sm"
            icon={FiPlay}
            onClick={() => handleTakeTest(activeTests[0].id)}
          >
            Start Test
          </Button>
        </Alert>
      )}

      {/* All Tests Section */}
      <div style={{ marginTop: 'var(--spacing-8)' }}>
        <div className="section-header">
          <h2 className="section-title">
            All Tests
            <span className="section-title-count">{tests.length}</span>
          </h2>
        </div>

        {tests.length === 0 ? (
          <EmptyState
            icon={FiFileText}
            title="No tests assigned"
            description="Your instructor will assign tests to you. Check back later!"
          />
        ) : (
          <div className="tests-list">
            {tests.map((test, index) => (
              <div 
                key={test.id}
                className="test-list-item"
                style={{
                  animationDelay: `${index * 50}ms`,
                }}
              >
                {/* Test info section */}
                <div className="test-list-item-content">
                  <div className="test-list-item-header">
                    <h3 className="test-list-item-title">{test.title}</h3>
                    <div className="test-list-item-badges">
                      <Badge variant={TEST_STATUS_COLORS[test.status]}>
                        {TEST_STATUS_LABELS[test.status]}
                      </Badge>
                      {test.isExpired && test.status === 'ASSIGNED' && (
                        <Badge variant="error">Expired</Badge>
                      )}
                    </div>
                  </div>
                  
                  <div className="test-list-item-meta">
                    <div className="test-list-item-meta-item">
                      <FiUser size={14} />
                      <span>{test.instructorName}</span>
                    </div>
                    <div className="test-list-item-meta-item">
                      <FiCalendar size={14} />
                      <span>
                        {test.isExpired 
                          ? 'Expired' 
                          : `Expires ${formatRelativeTime(test.expiryTime)}`
                        }
                      </span>
                    </div>
                  </div>
                </div>

                {/* Action section */}
                <div className="test-list-item-actions">
                  {/* Active test - can take */}
                  {test.status === 'ASSIGNED' && !test.isExpired && (
                    <Button
                      variant="primary"
                      icon={FiPlay}
                      onClick={() => handleTakeTest(test.id)}
                    >
                      Take Test
                    </Button>
                  )}

                  {/* Published - can view result */}
                  {test.status === 'PUBLISHED' && (
                    <Button
                      variant="primary"
                      icon={FiEye}
                      onClick={() => handleViewResult(test.id)}
                    >
                      View Result
                    </Button>
                  )}

                  {/* Submitted/Graded - waiting */}
                  {(test.status === 'SUBMITTED' || test.status === 'GRADED') && (
                    <div className="test-list-item-status">
                      <FiClock size={16} />
                      <span>Awaiting Result</span>
                    </div>
                  )}

                  {/* Expired */}
                  {test.status === 'ASSIGNED' && test.isExpired && (
                    <div className="test-list-item-status expired">
                      <FiClock size={16} />
                      <span>Expired</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentDashboardPage;