/**
 * =============================================================================
 * QUESTION CARD COMPONENT (STUDENT)
 * =============================================================================
 * 
 * Displays a question with answer input for students.
 * 
 * Props:
 * - question: Question object
 * - questionNumber: Question number (1-5)
 * - answer: Current answer text
 * - onChange: Function called when answer changes
 * - disabled: Whether input is disabled
 */

import React from 'react';

const QuestionCard = ({ 
  question, 
  questionNumber, 
  answer = '', 
  onChange,
  disabled = false 
}) => {
  return (
    <div className="question-card">
      {/* Question header */}
      <div className="question-card-header">
        <div className="question-number">
          <span className="question-number-badge">{questionNumber}</span>
          <span className="question-label">Question {questionNumber} of 5</span>
        </div>
      </div>

      {/* Question body */}
      <div className="question-card-body">
        {/* Question text */}
        <p className="question-text">{question.questionText}</p>

        {/* Answer textarea */}
        <div className="form-group" style={{ marginTop: 'var(--spacing-6)', marginBottom: 0 }}>
          <label className="form-label form-label-required">
            Your Answer
          </label>
          <div className="form-input-wrapper">
            <textarea
              value={answer}
              onChange={(e) => onChange(e.target.value)}
              placeholder="Type your answer here... Be thorough and include code examples if applicable."
              className="form-input form-textarea"
              rows={8}
              disabled={disabled}
              style={{ fontFamily: 'var(--font-family-mono)' }}
            />
          </div>
          <p className="form-helper">
            Write clear, detailed answers. Include code examples where appropriate.
          </p>
        </div>
      </div>
    </div>
  );
};

export default QuestionCard;