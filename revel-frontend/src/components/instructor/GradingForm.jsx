/**
 * =============================================================================
 * GRADING FORM COMPONENT
 * =============================================================================
 * 
 * Form for grading a single answer.
 * Includes score selector (1-5) and feedback textarea.
 * 
 * Props:
 * - answer: Answer object with question details
 * - questionNumber: Question number (1-5)
 * - grade: Current grade object { score, feedback }
 * - onChange: Function called when grade changes
 */

import React from 'react';
import { FiMessageSquare } from 'react-icons/fi';

const GradingForm = ({ answer, questionNumber, grade, onChange }) => {
  // Handle score selection
  const handleScoreChange = (score) => {
    onChange({
      ...grade,
      score,
      answerId: answer.id,
    });
  };

  // Handle feedback change
  const handleFeedbackChange = (e) => {
    onChange({
      ...grade,
      feedback: e.target.value,
      answerId: answer.id,
    });
  };

  return (
    <div className="answer-review-card">
      {/* Header with question number */}
      <div className="answer-review-header">
        <div className="question-number">
          <span className="question-number-badge">{questionNumber}</span>
          <span className="question-label">Question {questionNumber}</span>
        </div>

        {/* Score indicator if already graded */}
        {grade?.score && (
          <span style={{
            padding: 'var(--spacing-2) var(--spacing-3)',
            backgroundColor: 'var(--color-primary-100)',
            color: 'var(--color-primary-700)',
            borderRadius: 'var(--border-radius-full)',
            fontSize: 'var(--font-size-sm)',
            fontWeight: 'var(--font-weight-semibold)',
          }}>
            Score: {grade.score}/5
          </span>
        )}
      </div>

      {/* Question text */}
      <div className="answer-review-question">
        <span className="answer-review-question-label">Question</span>
        <p className="answer-review-question-text">
          {answer.questionText}
        </p>
      </div>

      {/* Student's answer */}
      <div className="answer-review-answer">
        <span className="answer-review-question-label">Student's Answer</span>
        <div className="answer-review-answer-text">
          {answer.answerText}
        </div>
      </div>

      {/* Grading controls */}
      <div className="answer-review-grading">
        {/* Score selector */}
        <div className="score-selector">
          <label className="score-selector-label">
            Score (1-5) *
          </label>
          <div className="score-buttons">
            {[1, 2, 3, 4, 5].map(score => (
              <button
                key={score}
                type="button"
                className={`score-button score-${score} ${grade?.score === score ? 'selected' : ''}`}
                onClick={() => handleScoreChange(score)}
              >
                {score}
              </button>
            ))}
          </div>
        </div>

        {/* Feedback textarea */}
        <div className="form-group" style={{ marginBottom: 0 }}>
          <label className="form-label">
            <FiMessageSquare style={{ marginRight: '8px', verticalAlign: 'middle' }} />
            Feedback (Optional)
          </label>
          <textarea
            placeholder="Provide feedback for the student..."
            value={grade?.feedback || ''}
            onChange={handleFeedbackChange}
            className="feedback-input"
            rows={3}
          />
        </div>
      </div>
    </div>
  );
};

export default GradingForm;