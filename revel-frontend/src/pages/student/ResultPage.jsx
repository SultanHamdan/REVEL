/**
 * =============================================================================
 * RESULT PAGE
 * =============================================================================
 * 
 * Shows the graded result for a completed test.
 * Displays score, percentage, and individual question feedback.
 */

import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { FiArrowLeft, FiAward, FiUser, FiCalendar } from 'react-icons/fi';
import { studentService } from '../../services/studentService';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import Alert from '../../components/common/Alert';
import Loading from '../../components/common/Loading';
import ResultCard from '../../components/student/ResultCard';
import { formatDateTime, getGradeLetter, getScoreColor } from '../../utils/helpers';
import '../../styles/grading.css';

const ResultPage = () => {
  const { testId } = useParams();
  const navigate = useNavigate();

  // State
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch result on mount
  useEffect(() => {
    fetchResult();
  }, [testId]);

  const fetchResult = async () => {
    try {
      setLoading(true);
      const response = await studentService.getResult(testId);
      setResult(response.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load result');
      console.error('Error fetching result:', err);
    } finally {
      setLoading(false);
    }
  };

  // Loading state
  if (loading) {
    return <Loading text="Loading your result..." />;
  }

  // Error state
  if (error) {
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

  // Calculate grade info
  const percentage = result?.percentage || 0;
  const gradeLetter = getGradeLetter(percentage);
  const gradeColor = getScoreColor(Math.round(percentage / 20)); // Convert 0-100 to 1-5 range

  return (
    <div className="result-container">
      {/* Back button */}
      <Button
        variant="ghost"
        icon={FiArrowLeft}
        onClick={() => navigate('/student')}
        style={{ marginBottom: 'var(--spacing-4)' }}
      >
        Back to Dashboard
      </Button>

      {/* Result header */}
      <div className="result-header">
        {/* Score circle */}
        <div 
          className="result-score-circle"
          style={{
            backgroundColor: `var(--color-${gradeColor}-50)`,
            border: `4px solid var(--color-${gradeColor}-500)`,
          }}
        >
          <span className="result-score-value">
            {result?.totalScore}
          </span>
          <span className="result-score-label">
            out of {result?.maxPossibleScore}
          </span>
        </div>

        {/* Grade badge */}
        <div className="result-grade">
          <FiAward style={{ marginRight: '6px' }} />
          Grade: {gradeLetter} ({percentage}%)
        </div>

        {/* Test title */}
        <h1 style={{ 
          fontSize: 'var(--font-size-2xl)',
          fontWeight: 'var(--font-weight-bold)',
          marginBottom: 'var(--spacing-2)'
        }}>
          {result?.testTitle}
        </h1>

        {/* Meta info */}
        <div className="result-meta">
          <span>
            <FiUser style={{ marginRight: '6px', verticalAlign: 'middle' }} />
            {result?.instructorName}
          </span>
          <span>
            <FiCalendar style={{ marginRight: '6px', verticalAlign: 'middle' }} />
            Submitted: {formatDateTime(result?.submittedAt)}
          </span>
        </div>
      </div>

      {/* Answers section */}
      <div style={{ marginTop: 'var(--spacing-8)' }}>
        <h2 style={{ 
          fontSize: 'var(--font-size-xl)',
          fontWeight: 'var(--font-weight-semibold)',
          marginBottom: 'var(--spacing-4)'
        }}>
          Detailed Results
        </h2>

        <div className="result-answers">
          {result?.answers
            ?.sort((a, b) => a.questionOrder - b.questionOrder)
            .map((answer, index) => (
              <ResultCard
                key={index}
                answer={answer}
                questionNumber={index + 1}
              />
            ))}
        </div>
      </div>

      {/* Summary card */}
      <div style={{ 
        marginTop: 'var(--spacing-8)',
        padding: 'var(--spacing-6)',
        backgroundColor: 'var(--bg-primary)',
        border: '1px solid var(--border-color)',
        borderRadius: 'var(--border-radius-xl)',
        textAlign: 'center'
      }}>
        <h3 style={{ 
          fontSize: 'var(--font-size-lg)',
          fontWeight: 'var(--font-weight-semibold)',
          marginBottom: 'var(--spacing-4)'
        }}>
          Test Complete!
        </h3>
        <p style={{ 
          color: 'var(--text-tertiary)',
          marginBottom: 'var(--spacing-4)'
        }}>
          You scored {result?.totalScore} out of {result?.maxPossibleScore} ({percentage}%)
        </p>
        <Button
          variant="primary"
          onClick={() => navigate('/student')}
        >
          Back to Dashboard
        </Button>
      </div>
    </div>
  );
};

export default ResultPage;