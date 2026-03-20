/**
 * =============================================================================
 * SUBMISSIONS PAGE
 * =============================================================================
 * 
 * Lists all submissions pending grading.
 */

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiFileText, FiArrowRight } from 'react-icons/fi';
import { instructorService } from '../../services/instructorService';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import Loading from '../../components/common/Loading';
import Alert from '../../components/common/Alert';
import EmptyState from '../../components/common/EmptyState';
import { formatDateTime, getInitials } from '../../utils/helpers';

const SubmissionsPage = () => {
  const navigate = useNavigate();

  // State
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch pending submissions
  useEffect(() => {
    fetchSubmissions();
  }, []);

  const fetchSubmissions = async () => {
    try {
      setLoading(true);
      const response = await instructorService.getPendingSubmissions();
      setSubmissions(response.data || []);
    } catch (err) {
      setError('Failed to load submissions');
      console.error('Error fetching submissions:', err);
    } finally {
      setLoading(false);
    }
  };

  // Navigate to grade submission
const handleGrade = async (test) => {
  try {
    const submissionResponse = await instructorService.getSubmissionByTestId(test.id);
    const submissionId = submissionResponse.data.id;
    navigate(`/instructor/submissions/${submissionId}/grade`);
  } catch {
    // No variable needed
    setError('Failed to load submission');
  }
};

  if (loading) {
    return <Loading text="Loading submissions..." />;
  }

  return (
    <div>
      {/* Page header */}
      <div className="page-header">
        <h1 className="page-title">Submissions</h1>
        <p className="page-description">
          Review and grade student submissions
        </p>
      </div>

      {/* Error alert */}
      {error && (
        <Alert variant="error" onClose={() => setError(null)}>
          {error}
        </Alert>
      )}

      {/* Submissions list */}
      {submissions.length === 0 ? (
        <EmptyState
          IconComponent={FiFileText}
          title="No pending submissions"
          description="When students submit their tests, they will appear here for grading."
        />
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-4)' }}>
          {submissions.map(test => (
            <div key={test.id} className="submission-card">
              <div className="submission-card-header">
                <div className="submission-info">
                  <div className="avatar avatar-md">
                    {getInitials(test.studentName)}
                  </div>
                  <div className="submission-student">
                    <span className="submission-student-name">{test.studentName}</span>
                    <span className="submission-test-title">{test.title}</span>
                  </div>
                </div>
                <Badge variant="warning">Pending Review</Badge>
              </div>

              <div className="submission-card-body">
                <div className="submission-meta">
                  <div className="submission-meta-item">
                    <span className="submission-meta-value">5</span>
                    <span className="submission-meta-label">Questions</span>
                  </div>
                  <div className="submission-meta-item">
                    <span className="submission-meta-value">-</span>
                    <span className="submission-meta-label">Score</span>
                  </div>
                  <div className="submission-meta-item">
                    <span className="submission-meta-value">
                      {formatDateTime(test.updatedAt)}
                    </span>
                    <span className="submission-meta-label">Submitted</span>
                  </div>
                </div>
              </div>

              <div className="submission-card-footer">
                <Button
                  variant="primary"
                  icon={FiArrowRight}
                  iconPosition="right"
                  onClick={() => handleGrade(test)}
                >
                  Grade Now
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SubmissionsPage;