/**
 * =============================================================================
 * VIEW SUBMISSION PAGE
 * =============================================================================
 * 
 * Read-only view of a graded submission.
 */

import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { FiArrowLeft } from 'react-icons/fi';
import { instructorService } from '../../services/instructorService';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import Alert from '../../components/common/Alert';
import Loading from '../../components/common/Loading';
import { getInitials, getScoreColor } from '../../utils/helpers'; // Removed formatDateTime

const ViewSubmissionPage = () => {
  const { submissionId } = useParams();
  const navigate = useNavigate();

  // State
  const [submission, setSubmission] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch submission
  useEffect(() => {
    fetchSubmission();
  }, [submissionId]);

  const fetchSubmission = async () => {
    try {
      setLoading(true);
      const response = await instructorService.getSubmissionById(submissionId);
      setSubmission(response.data);
    } catch {
      // Prefixed with underscore to indicate intentionally unused
      setError('Failed to load submission');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <Loading text="Loading submission..." />;
  }

  if (!submission) {
    return <Alert variant="error">Submission not found</Alert>;
  }

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto' }}>
      {/* Back button */}
      <Button
        variant="ghost"
        icon={FiArrowLeft}
        onClick={() => navigate('/instructor/submissions')}
        style={{ marginBottom: 'var(--spacing-4)' }}
      >
        Back to Submissions
      </Button>

      {/* Header */}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 'var(--spacing-6)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-4)' }}>
          <div className="avatar avatar-lg">
            {getInitials(submission.studentName)}
          </div>
          <div>
            <h1 className="page-title" style={{ marginBottom: 'var(--spacing-1)' }}>
              {submission.studentName}
            </h1>
            <p className="page-description" style={{ marginBottom: 0 }}>
              {submission.testTitle}
            </p>
          </div>
        </div>

        {submission.isGraded && (
          <div style={{ textAlign: 'center' }}>
            <div style={{ 
              fontSize: 'var(--font-size-3xl)',
              fontWeight: 'var(--font-weight-bold)',
              color: 'var(--text-primary)'
            }}>
              {submission.totalScore}/25
            </div>
            <Badge variant={getScoreColor(submission.totalScore / 5)}>
              {Math.round((submission.totalScore / 25) * 100)}%
            </Badge>
          </div>
        )}
      </div>

      {/* Error */}
      {error && <Alert variant="error">{error}</Alert>}

      {/* Answers */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-4)' }}>
        {submission.answers
          ?.sort((a, b) => a.questionOrder - b.questionOrder)
          .map((answer, index) => (
            <div key={answer.id} className="result-answer-card">
              <div className="result-answer-header">
                <div className="question-number">
                  <span className="question-number-badge">{index + 1}</span>
                  <span className="question-label">Question {index + 1}</span>
                </div>
                {answer.score && (
                  <Badge variant={getScoreColor(answer.score)}>
                    {answer.score}/5
                  </Badge>
                )}
              </div>

              <div className="result-answer-body">
                <div className="result-answer-section">
                  <span className="result-answer-label">Question</span>
                  <p style={{ color: 'var(--text-primary)' }}>{answer.questionText}</p>
                </div>

                <div className="result-answer-section">
                  <span className="result-answer-label">Answer</span>
                  <div style={{
                    padding: 'var(--spacing-4)',
                    backgroundColor: 'var(--bg-secondary)',
                    borderRadius: 'var(--border-radius-lg)',
                    fontFamily: 'var(--font-family-mono)',
                    fontSize: 'var(--font-size-sm)',
                    whiteSpace: 'pre-wrap'
                  }}>
                    {answer.answerText}
                  </div>
                </div>

                {answer.feedback && (
                  <div className="result-answer-section">
                    <span className="result-answer-label">Feedback</span>
                    <div className="result-feedback">{answer.feedback}</div>
                  </div>
                )}
              </div>
            </div>
          ))}
      </div>
    </div>
  );
};

export default ViewSubmissionPage;