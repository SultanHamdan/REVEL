/**
 * =============================================================================
 * TAKE TEST PAGE
 * =============================================================================
 * 
 * Page where students take their assigned test.
 * Shows timer, questions, and handles submission.
 */

import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { 
  FiArrowLeft, 
  FiSend, 
  FiAlertCircle,
  FiChevronLeft,
  FiChevronRight
} from 'react-icons/fi';
import { studentService } from '../../services/studentService';
import Button from '../../components/common/Button';
import Card from '../../components/common/Card';
import Alert from '../../components/common/Alert';
import Loading from '../../components/common/Loading';
import Modal from '../../components/common/Modal';
import Timer from '../../components/student/Timer';
import QuestionCard from '../../components/student/QuestionCard';
import '../../styles/test.css';

const TakeTestPage = () => {
  const { testId } = useParams();
  const navigate = useNavigate();

  // State
  const [test, setTest] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  // Current question index (0-4)
  const [currentQuestion, setCurrentQuestion] = useState(0);

  // Answers state - keyed by questionId
  const [answers, setAnswers] = useState({});

  // Confirmation modal
  const [showConfirmModal, setShowConfirmModal] = useState(false);

  // Fetch test on mount
  useEffect(() => {
    fetchTest();
  }, [testId]);

  const fetchTest = async () => {
    try {
      setLoading(true);
      const response = await studentService.getTestById(testId);
      const testData = response.data;
      
      // Check if test is expired or already submitted
      if (testData.isExpired) {
        setError('This test has expired');
        return;
      }
      
      if (testData.status !== 'ASSIGNED') {
        setError('This test is not available for submission');
        return;
      }
      
      setTest(testData);
      
      // Initialize empty answers for all questions
      const initialAnswers = {};
      testData.questions?.forEach(q => {
        initialAnswers[q.id] = '';
      });
      setAnswers(initialAnswers);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load test');
      console.error('Error fetching test:', err);
    } finally {
      setLoading(false);
    }
  };

  // Get current question object
  const currentQuestionData = useMemo(() => {
    if (!test?.questions) return null;
    return test.questions.sort((a, b) => a.questionOrder - b.questionOrder)[currentQuestion];
  }, [test, currentQuestion]);

  // Handle answer change
  const handleAnswerChange = (value) => {
    if (!currentQuestionData) return;
    setAnswers(prev => ({
      ...prev,
      [currentQuestionData.id]: value,
    }));
  };

  // Navigation
  const goToQuestion = (index) => {
    if (index >= 0 && index < 5) {
      setCurrentQuestion(index);
    }
  };

  const goToPrevious = () => goToQuestion(currentQuestion - 1);
  const goToNext = () => goToQuestion(currentQuestion + 1);

  // Check if all questions are answered
  const allAnswered = useMemo(() => {
    return Object.values(answers).every(a => a.trim().length > 0);
  }, [answers]);

  // Count answered questions
  const answeredCount = useMemo(() => {
    return Object.values(answers).filter(a => a.trim().length > 0).length;
  }, [answers]);

  // Handle submission
  const handleSubmit = async () => {
    if (!allAnswered) {
      setError('Please answer all questions before submitting');
      setShowConfirmModal(false);
      return;
    }

    try {
      setSubmitting(true);
      setError(null);
      setShowConfirmModal(false);

      // Prepare submission data
      const submissionData = {
        testId: parseInt(testId),
        answers: Object.entries(answers).map(([questionId, answerText]) => ({
          questionId: parseInt(questionId),
          answerText,
        })),
      };

      await studentService.submitAnswers(submissionData);

      // Navigate to dashboard with success message
      navigate('/student', { 
        state: { message: 'Test submitted successfully!' } 
      });
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit test');
    } finally {
      setSubmitting(false);
    }
  };

  // Loading state
  if (loading) {
    return <Loading text="Loading test..." />;
  }

  // Error state (test not available)
  if (error && !test) {
    return (
      <div style={{ maxWidth: '600px', margin: '0 auto', textAlign: 'center' }}>
        <Alert variant="error">
          {error}
        </Alert>
        <Button
          variant="primary"
          onClick={() => navigate('/student')}
          style={{ marginTop: 'var(--spacing-4)' }}
        >
          Back to Dashboard
        </Button>
      </div>
    );
  }

  return (
    <div>
      {/* Top bar with timer and info */}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 'var(--spacing-6)'
      }}>
        <div>
          <Button
            variant="ghost"
            icon={FiArrowLeft}
            onClick={() => navigate('/student')}
            style={{ marginBottom: 'var(--spacing-2)' }}
          >
            Exit Test
          </Button>
          <h1 className="page-title" style={{ marginBottom: 'var(--spacing-1)' }}>
            {test?.title}
          </h1>
          <p className="page-description" style={{ marginBottom: 0 }}>
            Answer all 5 questions before the timer expires
          </p>
        </div>

        {/* Timer */}
        <Timer expiryTime={test?.expiryTime} />
      </div>

      {/* Error alert */}
      {error && (
        <Alert variant="error" onClose={() => setError(null)}>
          {error}
        </Alert>
      )}

      {/* Main content */}
      <div className="test-detail">
        {/* Question area */}
        <div className="test-detail-main">
          {currentQuestionData && (
            <QuestionCard
              question={currentQuestionData}
              questionNumber={currentQuestion + 1}
              answer={answers[currentQuestionData.id] || ''}
              onChange={handleAnswerChange}
            />
          )}

          {/* Navigation buttons */}
          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between',
            marginTop: 'var(--spacing-4)'
          }}>
            <Button
              variant="secondary"
              icon={FiChevronLeft}
              onClick={goToPrevious}
              disabled={currentQuestion === 0}
            >
              Previous
            </Button>

            {currentQuestion < 4 ? (
              <Button
                variant="primary"
                icon={FiChevronRight}
                iconPosition="right"
                onClick={goToNext}
              >
                Next
              </Button>
            ) : (
              <Button
                variant="success"
                icon={FiSend}
                onClick={() => setShowConfirmModal(true)}
                disabled={!allAnswered}
              >
                Submit Test
              </Button>
            )}
          </div>
        </div>

        {/* Sidebar - Progress */}
        <div className="test-detail-sidebar">
          {/* Progress card */}
          <div className="test-info-card">
            <h3 style={{ 
              fontSize: 'var(--font-size-base)',
              fontWeight: 'var(--font-weight-semibold)',
              marginBottom: 'var(--spacing-4)'
            }}>
              Progress
            </h3>

            <div className="questions-progress">
              <div className="questions-progress-header">
                <span className="questions-progress-label">Answered</span>
                <span className="questions-progress-count">
                  {answeredCount}/5
                </span>
              </div>
              <div className="questions-progress-bar">
                <div 
                  className={`questions-progress-fill ${answeredCount === 5 ? 'complete' : ''}`}
                  style={{ width: `${(answeredCount / 5) * 100}%` }}
                />
              </div>
            </div>

            {/* Question navigation dots */}
            <div style={{ 
              display: 'flex', 
              gap: 'var(--spacing-2)',
              marginTop: 'var(--spacing-4)',
              justifyContent: 'center'
            }}>
              {test?.questions
                ?.sort((a, b) => a.questionOrder - b.questionOrder)
                .map((q, index) => {
                  const isAnswered = answers[q.id]?.trim().length > 0;
                  const isCurrent = index === currentQuestion;
                  
                  return (
                    <button
                      key={q.id}
                      onClick={() => goToQuestion(index)}
                      style={{
                        width: '40px',
                        height: '40px',
                        borderRadius: 'var(--border-radius-lg)',
                        border: isCurrent 
                          ? '2px solid var(--color-primary-600)' 
                          : '2px solid var(--border-color)',
                        backgroundColor: isAnswered 
                          ? 'var(--color-success-500)' 
                          : 'var(--bg-primary)',
                        color: isAnswered 
                          ? 'white' 
                          : 'var(--text-primary)',
                        fontWeight: 'var(--font-weight-semibold)',
                        cursor: 'pointer',
                        transition: 'all var(--transition-fast)',
                      }}
                    >
                      {index + 1}
                    </button>
                  );
                })}
            </div>
          </div>

          {/* Submit button (always visible) */}
          <div style={{ marginTop: 'var(--spacing-4)' }}>
            <Button
              variant="success"
              fullWidth
              icon={FiSend}
              onClick={() => setShowConfirmModal(true)}
              disabled={!allAnswered}
            >
              {allAnswered ? 'Submit Test' : `Answer All Questions (${answeredCount}/5)`}
            </Button>
            
            {!allAnswered && (
              <p style={{ 
                fontSize: 'var(--font-size-xs)',
                color: 'var(--text-muted)',
                textAlign: 'center',
                marginTop: 'var(--spacing-2)'
              }}>
                Complete all questions to submit
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Confirmation Modal */}
      <Modal
        isOpen={showConfirmModal}
        onClose={() => setShowConfirmModal(false)}
        title="Submit Test?"
        size="sm"
        footer={
          <>
            <Button 
              variant="secondary" 
              onClick={() => setShowConfirmModal(false)}
            >
              Review Answers
            </Button>
            <Button 
              variant="success" 
              onClick={handleSubmit}
              loading={submitting}
              icon={FiSend}
            >
              Submit Test
            </Button>
          </>
        }
      >
        <div style={{ textAlign: 'center' }}>
          <FiAlertCircle 
            size={48} 
            color="var(--color-warning-500)"
            style={{ marginBottom: 'var(--spacing-4)' }}
          />
          <p style={{ 
            fontSize: 'var(--font-size-base)',
            color: 'var(--text-primary)',
            marginBottom: 'var(--spacing-2)'
          }}>
            Are you sure you want to submit?
          </p>
          <p style={{ 
            fontSize: 'var(--font-size-sm)',
            color: 'var(--text-tertiary)'
          }}>
            You cannot edit your answers after submission.
          </p>
        </div>
      </Modal>
    </div>
  );
};

export default TakeTestPage;