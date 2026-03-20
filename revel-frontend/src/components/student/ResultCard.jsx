/**
 * =============================================================================
 * RESULT CARD COMPONENT
 * =============================================================================
 * 
 * Displays graded result for a single question.
 * 
 * Props:
 * - answer: Graded answer object
 * - questionNumber: Question number (1-5)
 */

import React from 'react';
import { FiCheckCircle, FiMessageSquare } from 'react-icons/fi';
import Badge from '../common/Badge';
import { getScoreColor } from '../../utils/helpers';

const ResultCard = ({ answer, questionNumber }) => {
  // Get color based on score
  const scoreColor = getScoreColor(answer.score);

  return (
    <div className="result-answer-card">
      {/* Header with question number and score */}
      <div className="result-answer-header">
        <div className="question-number">
          <span className="question-number-badge">{questionNumber}</span>
          <span className="question-label">Question {questionNumber}</span>
        </div>

        <div className="result-answer-score">
          <FiCheckCircle style={{ color: `var(--color-${scoreColor}-500)` }} />
          <span>{answer.score}/5</span>
        </div>
      </div>

      {/* Answer body */}
      <div className="result-answer-body">
        {/* Question */}
        <div className="result-answer-section">
          <span className="result-answer-label">Question</span>
          <p style={{ color: 'var(--text-primary)', lineHeight: 'var(--line-height-relaxed)' }}>
            {answer.questionText}
          </p>
        </div>

        {/* Your Answer */}
        <div className="result-answer-section">
          <span className="result-answer-label">Your Answer</span>
          <div style={{
            padding: 'var(--spacing-4)',
            backgroundColor: 'var(--bg-secondary)',
            borderRadius: 'var(--border-radius-lg)',
            fontFamily: 'var(--font-family-mono)',
            fontSize: 'var(--font-size-sm)',
            whiteSpace: 'pre-wrap',
            lineHeight: 'var(--line-height-relaxed)',
          }}>
            {answer.answerText}
          </div>
        </div>

        {/* Feedback */}
        {answer.feedback && (
          <div className="result-answer-section">
            <span className="result-answer-label">
              <FiMessageSquare style={{ marginRight: '6px', verticalAlign: 'middle' }} />
              Instructor Feedback
            </span>
            <div className="result-feedback">
              {answer.feedback}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ResultCard;