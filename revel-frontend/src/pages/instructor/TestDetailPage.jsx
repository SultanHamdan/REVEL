/**
 * =============================================================================
 * TEST DETAIL PAGE
 * =============================================================================
 * 
 * Shows detailed information about a test.
 * Allows assigning to student if test has 5 questions.
 */

import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { 
  FiArrowLeft, 
  FiUser, 
  FiClock, 
  FiCheckCircle,
  FiEdit,
  FiSend
} from 'react-icons/fi';
import { instructorService } from '../../services/instructorService';
import Button from '../../components/common/Button';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import Alert from '../../components/common/Alert';
import Loading from '../../components/common/Loading';
import StudentSelector from '../../components/instructor/StudentSelector';
import { TEST_STATUS_LABELS, TEST_STATUS_COLORS } from '../../utils/constants';
import { formatDateTime } from '../../utils/helpers';

const TestDetailPage = () => {
  const { testId } = useParams();
  const navigate = useNavigate();

  // State
  const [test, setTest] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [assigning, setAssigning] = useState(false);

  // Student selector modal
  const [showStudentModal, setShowStudentModal] = useState(false);
  const [students, setStudents] = useState([]);
  const [loadingStudents, setLoadingStudents] = useState(false);

  // Fetch test on mount
  useEffect(() => {
    fetchTest();
  }, [testId]);

  const fetchTest = async () => {
    try {
      setLoading(true);
      const response = await instructorService.getTestById(testId);
      setTest(response.data);
    } catch (err) {
      setError('Failed to load test');
      console.error('Error fetching test:', err);
    } finally {
      setLoading(false);
    }
  };

  // Fetch students for assignment
  const fetchStudents = async () => {
    try {
      setLoadingStudents(true);
      const response = await instructorService.getStudents();
      setStudents(response.data || []);
    } catch (err) {
      console.error('Error fetching students:', err);
    } finally {
      setLoadingStudents(false);
    }
  };

  // Open student selector
  const handleOpenAssign = () => {
    fetchStudents();
    setShowStudentModal(true);
  };

  // Assign test to student
  const handleAssign = async (student) => {
    try {
      setAssigning(true);
      await instructorService.assignTest(testId, student.id);
      
      // Refresh test data
      await fetchTest();
      setShowStudentModal(false);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to assign test');
    } finally {
      setAssigning(false);
    }
  };

  if (loading) {
    return <Loading text="Loading test..." />;
  }

  if (!test) {
    return (
      <Alert variant="error">
        Test not found
      </Alert>
    );
  }

  const questionCount = test.questions?.length || 0;
  const canAssign = test.status === 'CREATED' && questionCount === 5;
  const needsMoreQuestions = test.status === 'CREATED' && questionCount < 5;

  return (
    <div>
      {/* Back button */}
      <Button
        variant="ghost"
        icon={FiArrowLeft}
        onClick={() => navigate('/instructor')}
        style={{ marginBottom: 'var(--spacing-4)' }}
      >
        Back to Dashboard
      </Button>

      {/* Error alert */}
      {error && (
        <Alert variant="error" onClose={() => setError(null)}>
          {error}
        </Alert>
      )}

      {/* Test header */}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 'var(--spacing-6)'
      }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-3)', marginBottom: 'var(--spacing-2)' }}>
            <h1 className="page-title" style={{ marginBottom: 0 }}>
              {test.title}
            </h1>
            <Badge variant={TEST_STATUS_COLORS[test.status]}>
              {TEST_STATUS_LABELS[test.status]}
            </Badge>
          </div>
          {test.description && (
            <p className="page-description">{test.description}</p>
          )}
        </div>

        <div style={{ display: 'flex', gap: 'var(--spacing-3)' }}>
          {needsMoreQuestions && (
            <Button
              variant="primary"
              icon={FiEdit}
              onClick={() => navigate(`/instructor/tests/${testId}/questions`)}
            >
              Add Questions ({questionCount}/5)
            </Button>
          )}
          {canAssign && (
            <Button
              variant="primary"
              icon={FiSend}
              onClick={handleOpenAssign}
              loading={assigning}
            >
              Assign to Student
            </Button>
          )}
        </div>
      </div>

      {/* Test details grid */}
      <div className="test-detail">
        {/* Main content - Questions */}
        <div className="test-detail-main">
          <Card>
            <Card.Header>
              <Card.Title>Questions ({questionCount}/5)</Card.Title>
            </Card.Header>
            <Card.Body>
              {questionCount === 0 ? (
                <div style={{ textAlign: 'center', padding: 'var(--spacing-6)' }}>
                  <p style={{ color: 'var(--text-tertiary)', marginBottom: 'var(--spacing-4)' }}>
                    No questions added yet
                  </p>
                  <Button
                    variant="primary"
                    onClick={() => navigate(`/instructor/tests/${testId}/questions`)}
                  >
                    Add Questions
                  </Button>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-4)' }}>
                  {test.questions.map((q, index) => (
                    <div 
                      key={q.id}
                      style={{
                        padding: 'var(--spacing-4)',
                        backgroundColor: 'var(--bg-secondary)',
                        borderRadius: 'var(--border-radius-lg)',
                      }}
                    >
                      <div style={{ 
                        display: 'flex', 
                        alignItems: 'center', 
                        gap: 'var(--spacing-2)',
                        marginBottom: 'var(--spacing-2)'
                      }}>
                        <span style={{
                          width: '24px',
                          height: '24px',
                          backgroundColor: 'var(--color-primary-600)',
                          color: 'white',
                          borderRadius: '50%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: 'var(--font-size-xs)',
                          fontWeight: 'var(--font-weight-bold)',
                        }}>
                          {index + 1}
                        </span>
                        <span style={{ 
                          fontSize: 'var(--font-size-sm)',
                          color: 'var(--text-tertiary)'
                        }}>
                          Question {index + 1}
                        </span>
                        {q.isFromBank && (
                          <Badge variant="info">From Bank</Badge>
                        )}
                      </div>
                      <p style={{ 
                        color: 'var(--text-primary)',
                        lineHeight: 'var(--line-height-relaxed)',
                        whiteSpace: 'pre-wrap'
                      }}>
                        {q.questionText}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </Card.Body>
          </Card>
        </div>

        {/* Sidebar - Test Info */}
        <div className="test-detail-sidebar">
          {/* Status card */}
          <div className="test-info-card">
            <div className="test-info-header">
              <div className="test-info-icon">
                <FiCheckCircle />
              </div>
              <span className="test-info-title">Test Status</span>
            </div>
            <div className="test-info-list">
              <div className="test-info-item">
                <span className="test-info-label">Status</span>
                <Badge variant={TEST_STATUS_COLORS[test.status]}>
                  {TEST_STATUS_LABELS[test.status]}
                </Badge>
              </div>
              <div className="test-info-item">
                <span className="test-info-label">Questions</span>
                <span className="test-info-value">{questionCount}/5</span>
              </div>
            </div>
          </div>

          {/* Assignment card */}
          <div className="test-info-card">
            <div className="test-info-header">
              <div className="test-info-icon">
                <FiUser />
              </div>
              <span className="test-info-title">Assignment</span>
            </div>
            <div className="test-info-list">
              <div className="test-info-item">
                <span className="test-info-label">Student</span>
                <span className="test-info-value">
                  {test.studentName || 'Not assigned'}
                </span>
              </div>
              <div className="test-info-item">
                <span className="test-info-label">Instructor</span>
                <span className="test-info-value">{test.instructorName}</span>
              </div>
            </div>
          </div>

          {/* Time card */}
          <div className="test-info-card">
            <div className="test-info-header">
              <div className="test-info-icon">
                <FiClock />
              </div>
              <span className="test-info-title">Timing</span>
            </div>
            <div className="test-info-list">
              <div className="test-info-item">
                <span className="test-info-label">Created</span>
                <span className="test-info-value">
                  {formatDateTime(test.createdAt)}
                </span>
              </div>
              <div className="test-info-item">
                <span className="test-info-label">Expires</span>
                <span className="test-info-value">
                  {test.isExpired ? 'Expired' : formatDateTime(test.expiryTime)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Student Selector Modal */}
      <StudentSelector
        isOpen={showStudentModal}
        onClose={() => setShowStudentModal(false)}
        onSelect={handleAssign}
        students={students}
        loading={loadingStudents}
      />
    </div>
  );
};

export default TestDetailPage;