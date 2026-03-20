/**
 * =============================================================================
 * TEST CARD COMPONENT (INSTRUCTOR) - REDESIGNED
 * =============================================================================
 */

import React from 'react';
import { FiClock, FiUser, FiHelpCircle, FiArrowRight, FiCheckCircle } from 'react-icons/fi';
import Badge from '../common/Badge';
import Button from '../common/Button';
import { TEST_STATUS_LABELS, TEST_STATUS_COLORS } from '../../utils/constants';
import { formatRelativeTime } from '../../utils/helpers';

const TestCard = ({ test, onView, onManage }) => {
  // Get question count
  const questionCount = test.questions?.length || 0;
  const isComplete = questionCount >= 5;
  
  // Check if test can be managed (add questions, assign)
  const canManage = test.status === 'CREATED';
  
  // Check if test has submission to grade
  const hasSubmission = test.status === 'SUBMITTED';

  // Progress percentage
  const progressPercent = (questionCount / 5) * 100;

  return (
    <div className="test-card">
      {/* Card header with status and title */}
      <div className="test-card-header">
        <div className="test-card-status">
          <Badge variant={TEST_STATUS_COLORS[test.status]}>
            {TEST_STATUS_LABELS[test.status]}
          </Badge>
          
          {test.isExpired && test.status === 'ASSIGNED' && (
            <Badge variant="error">Expired</Badge>
          )}
        </div>
        
        <h3 className="test-card-title">{test.title}</h3>
        
        {test.description && (
          <p className="test-card-description">{test.description}</p>
        )}
      </div>

      {/* Card body with metadata */}
      <div className="test-card-body">
        {/* Progress bar for questions */}
        {canManage && (
          <div className="test-card-progress">
            <div className="test-card-progress-header">
              <span className="test-card-progress-label">Questions</span>
              <span className="test-card-progress-count">
                {questionCount}/5
                {isComplete && <FiCheckCircle size={14} style={{ marginLeft: '4px', color: 'var(--color-success-500)' }} />}
              </span>
            </div>
            <div className="test-card-progress-bar">
              <div 
                className="test-card-progress-fill"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        )}

        <div className="test-card-meta">
          {/* Questions count */}
          <div className="test-card-meta-item">
            <FiHelpCircle className="test-card-meta-icon" />
            <span>{questionCount} Question{questionCount !== 1 ? 's' : ''}</span>
          </div>

          {/* Assigned student */}
          <div className="test-card-meta-item">
            <FiUser className="test-card-meta-icon" />
            <span>{test.studentName || 'Not assigned'}</span>
          </div>

          {/* Expiry time */}
          <div className="test-card-meta-item">
            <FiClock className="test-card-meta-icon" />
            <span>
              {test.isExpired 
                ? 'Expired' 
                : test.expiryTime 
                  ? `Expires ${formatRelativeTime(test.expiryTime)}`
                  : 'No expiry set'
              }
            </span>
          </div>
        </div>
      </div>

      {/* Card footer with actions */}
      <div className="test-card-footer">
        <Button 
          variant="ghost" 
          size="sm"
          onClick={() => onView(test.id)}
        >
          View Details
        </Button>

        {canManage && (
          <Button 
            variant="primary" 
            size="sm"
            icon={FiArrowRight}
            iconPosition="right"
            onClick={() => onManage(test.id)}
          >
            {questionCount < 5 ? 'Add Questions' : 'Assign Student'}
          </Button>
        )}

        {hasSubmission && (
          <Button 
            variant="success" 
            size="sm"
            onClick={() => onManage(test.id)}
          >
            Grade Now
          </Button>
        )}
      </div>
    </div>
  );
};

export default TestCard;