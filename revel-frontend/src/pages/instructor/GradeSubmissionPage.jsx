/**
 * =============================================================================
 * GRADE SUBMISSION PAGE
 * =============================================================================
 * 
 * Page for grading a student's submission.
 * Shows each answer with score selector and feedback input.
 */

import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { FiArrowLeft, FiSend, FiCheck } from 'react-icons/fi';
import { instructorService } from '../../services/instructorService';
import Button from '../../components/common/Button';
import Alert from '../../components/common/Alert';
import Loading from '../../components/common/Loading';
import GradingForm from '../../components/instructor/GradingForm';
import { getInitials } from '../../utils/helpers';
import '../../styles/grading.css';

const GradeSubmissionPage = () => {
  const { submissionId } = useParams();
  const navigate = useNavigate();

  // State
  const [submission, setSubmission] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [saving, setSaving] = useState(false);
  const [publishing, setPublishing] = useState(false);

  // Grades state - one entry per answer
  const [grades, setGrades] = useState({});

  // Fetch submission on mount
  useEffect(() => {
    fetchSubmission();
  }, [submissionId]);

  const fetchSubmission = async () => {
    try {
      setLoading(true);
      const response = await instructorService.getSubmissionById(submissionId);
      const data = response.data;
      
      setSubmission(data);
      
      // Initialize grades from existing data
      const initialGrades = {};
      data.answers?.forEach(answer => {
        initialGrades[answer.id] = {
          answerId: answer.id,
          score: answer.score || null,
          feedback: answer.feedback || '',
        };
      });
      setGrades(initialGrades);
    } catch (err) {
      setError('Failed to load submission');
      console.error('Error fetching submission:', err);
    } finally {
      setLoading(false);
    }
  };

  // Handle grade change for an answer
  const handleGradeChange = (grade) => {
    setGrades(prev => ({
      ...prev,
      [grade.answerId]: grade,
    }));
  };

  // Calculate total score
  const totalScore = useMemo(() => {
    return Object.values(grades).reduce((sum, g) => sum + (g.score || 0), 0);
  }, [grades]);

  // Check if all answers are graded
  const allGraded = useMemo(() => {
    const gradeValues = Object.values(grades);
    return gradeValues.length === 5 && gradeValues.every(g => g.score);
  }, [grades]);

  // Submit grades
  const handleSubmitGrades = async () => {
    if (!allGraded) return;

    try {
      setSaving(true);
      setError(null);

      const gradingData = {
        submissionId: parseInt(submissionId),
        grades: Object.values(grades).map(g => ({
          answerId: g.answerId,
          score: g.score,
          feedback: g.feedback || '',
        })),
      };

      await instructorService.gradeSubmission(gradingData);
      
      // Refresh submission
      await fetchSubmission();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save grades');
    } finally {
      setSaving(false);
    }
  };

  // Publish result
  const handlePublish = async () => {
    try {
      setPublishing(true);
      setError(null);

      await instructorService.publishResult(submissionId);
      
      // Navigate back to submissions
      navigate('/instructor/submissions');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to publish result');
    } finally {
      setPublishing(false);
    }
  };

  if (loading) {
    return <Loading text="Loading submission..." />;
  }

  if (!submission) {
    return (
      <Alert variant="error">
        Submission not found
      </Alert>
    );
  }

  const isGraded = submission.isGraded;

  return (
    <div>
      {/* Back button */}
      <Button
        variant="ghost"
        icon={FiArrowLeft}
        onClick={() => navigate('/instructor/submissions')}
        style={{ marginBottom: 'var(--spacing-4)' }}
      >
        Back to Submissions
      </Button>

      {/* Page header */}
      <div style={{ 
        display: 'flex', 
        alignItems: 'center', 
        gap: 'var(--spacing-4)',
        marginBottom: 'var(--spacing-6)'
      }}>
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

      {/* Error alert */}
      {error && (
        <Alert variant="error" onClose={() => setError(null)}>
          {error}
        </Alert>
      )}

      {/* Grading interface */}
      <div className="grading-container">
        {/* Main - Answer cards */}
        <div className="grading-main">
          {submission.answers
            ?.sort((a, b) => a.questionOrder - b.questionOrder)
            .map((answer, index) => (
              <GradingForm
                key={answer.id}
                answer={answer}
                questionNumber={index + 1}
                grade={grades[answer.id]}
                onChange={handleGradeChange}
              />
            ))}
        </div>

        {/* Sidebar - Summary */}
        <div className="grading-sidebar">
          <div className="grading-summary">
            <h3 className="grading-summary-title">Grading Summary</h3>

            {/* Total score */}
            <div className="grading-summary-score">
              <span className="grading-summary-score-value">{totalScore}</span>
              <span className="grading-summary-score-max">/25</span>
              <div className="grading-summary-percentage">
                {Math.round((totalScore / 25) * 100)}%
              </div>
            </div>

            {/* Score breakdown */}
            <div className="grading-summary-breakdown">
              {submission.answers
                ?.sort((a, b) => a.questionOrder - b.questionOrder)
                .map((answer, index) => (
                  <div key={answer.id} className="grading-summary-item">
                    <span className="grading-summary-item-label">
                      Question {index + 1}
                    </span>
                    <span className={`grading-summary-item-score ${!grades[answer.id]?.score ? 'pending' : ''}`}>
                      {grades[answer.id]?.score ? `${grades[answer.id].score}/5` : 'Pending'}
                    </span>
                  </div>
                ))}
            </div>

            {/* Actions */}
            <div style={{ 
              display: 'flex', 
              flexDirection: 'column', 
              gap: 'var(--spacing-3)',
              marginTop: 'var(--spacing-6)'
            }}>
              {!isGraded ? (
                <Button
                  variant="primary"
                  fullWidth
                  icon={FiCheck}
                  onClick={handleSubmitGrades}
                  loading={saving}
                  disabled={!allGraded}
                >
                  {allGraded ? 'Save Grades' : `Grade All Questions (${Object.values(grades).filter(g => g.score).length}/5)`}
                </Button>
              ) : (
                <Button
                  variant="success"
                  fullWidth
                  icon={FiSend}
                  onClick={handlePublish}
                  loading={publishing}
                >
                  Publish Result
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GradeSubmissionPage;