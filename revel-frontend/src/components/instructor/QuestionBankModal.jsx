/**
 * =============================================================================
 * QUESTION BANK MODAL COMPONENT (REDESIGNED)
 * =============================================================================
 * 
 * Modal for selecting questions from the question bank.
 * Fixed issues:
 * - Proper scrolling for question list
 * - Multiple question selection support
 * - Better padding and spacing
 * - Responsive design
 * - Clear add button
 * 
 * Props:
 * - isOpen: Whether modal is visible
 * - onClose: Function to close modal
 * - onSelect: Function called when questions are confirmed
 * - questions: Array of question bank questions
 * - loading: Loading state
 * - alreadyAddedCount: Number of questions already added to test
 */

import React, { useState, useMemo } from 'react';
import { FiSearch, FiCheck, FiPlus, FiFilter } from 'react-icons/fi';
import Modal from '../common/Modal';
import Button from '../common/Button';
import Badge from '../common/Badge';
import Loading from '../common/Loading';
import EmptyState from '../common/EmptyState';
import { DIFFICULTY_LABELS, DIFFICULTY_COLORS } from '../../utils/constants';

const QuestionBankModal = ({ 
  isOpen, 
  onClose, 
  onSelect, 
  questions = [], 
  loading = false,
  alreadyAddedCount = 0,
}) => {
  // How many more questions can be added
  const remainingSlots = 5 - alreadyAddedCount;

  // Search and filter state
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedDifficulty, setSelectedDifficulty] = useState('');
  const [selectedQuestion, setSelectedQuestion] = useState(null);

  // Get unique categories from questions
  const categories = useMemo(() => {
    const cats = [...new Set(questions.map(q => q.category))];
    return cats.sort();
  }, [questions]);

  // Filter questions based on search and filters
  const filteredQuestions = useMemo(() => {
    return questions.filter(q => {
      const matchesSearch = q.questionText
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
      
      const matchesCategory = !selectedCategory || 
        q.category === selectedCategory;
      
      const matchesDifficulty = !selectedDifficulty || 
        q.difficulty === selectedDifficulty;
      
      return matchesSearch && matchesCategory && matchesDifficulty;
    });
  }, [questions, searchTerm, selectedCategory, selectedDifficulty]);

  // Handle question selection (single select for adding one at a time)
  const handleQuestionClick = (question) => {
    if (selectedQuestion?.id === question.id) {
      // Deselect if clicking same question
      setSelectedQuestion(null);
    } else {
      setSelectedQuestion(question);
    }
  };

  // Handle adding the selected question
  const handleAddQuestion = () => {
    if (selectedQuestion) {
      onSelect(selectedQuestion);
      setSelectedQuestion(null);
    }
  };

  // Reset all state when closing
  const handleClose = () => {
    setSearchTerm('');
    setSelectedCategory('');
    setSelectedDifficulty('');
    setSelectedQuestion(null);
    onClose();
  };

  // Clear all filters
  const handleClearFilters = () => {
    setSearchTerm('');
    setSelectedCategory('');
    setSelectedDifficulty('');
  };

  const hasActiveFilters = searchTerm || selectedCategory || selectedDifficulty;

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title="Question Bank"
      size="lg"
      footer={
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          width: '100%',
        }}>
          {/* Left side - info */}
          <span style={{ 
            fontSize: 'var(--font-size-sm)',
            color: 'var(--text-tertiary)',
          }}>
            {selectedQuestion 
              ? '1 question selected' 
              : `${filteredQuestions.length} questions available`
            }
            {' • '}
            {remainingSlots} slot{remainingSlots !== 1 ? 's' : ''} remaining
          </span>

          {/* Right side - buttons */}
          <div style={{ display: 'flex', gap: 'var(--spacing-3)' }}>
            <Button variant="secondary" onClick={handleClose}>
              Cancel
            </Button>
            <Button 
              variant="primary" 
              onClick={handleAddQuestion}
              disabled={!selectedQuestion}
              icon={FiPlus}
            >
              Add Selected Question
            </Button>
          </div>
        </div>
      }
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-4)' }}>
        
        {/* Remaining slots indicator */}
        <div style={{
          padding: 'var(--spacing-3) var(--spacing-4)',
          backgroundColor: remainingSlots > 0 ? 'var(--color-info-50)' : 'var(--color-warning-50)',
          border: `1px solid ${remainingSlots > 0 ? 'var(--color-info-500)' : 'var(--color-warning-500)'}`,
          borderRadius: 'var(--border-radius-lg)',
          fontSize: 'var(--font-size-sm)',
          color: remainingSlots > 0 ? 'var(--color-info-700)' : 'var(--color-warning-700)',
        }}>
          {remainingSlots > 0 
            ? `You can add ${remainingSlots} more question${remainingSlots !== 1 ? 's' : ''} to this test.`
            : 'All 5 question slots are filled. Remove a question to add from bank.'
          }
        </div>

        {/* Search bar */}
        <div style={{ position: 'relative' }}>
          <FiSearch 
            style={{
              position: 'absolute',
              left: '14px',
              top: '50%',
              transform: 'translateY(-50%)',
              color: 'var(--text-muted)',
              zIndex: 1,
            }}
            size={18}
          />
          <input
            type="text"
            placeholder="Search questions by keyword..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="form-input"
            style={{ paddingLeft: '44px' }}
          />
        </div>

        {/* Filters row */}
        <div style={{ 
          display: 'flex', 
          gap: 'var(--spacing-3)',
          alignItems: 'center',
          flexWrap: 'wrap',
        }}>
          <FiFilter size={16} color="var(--text-muted)" />
          
          {/* Category filter */}
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="form-input form-select"
            style={{ 
              minWidth: '160px', 
              flex: '0 1 auto',
              padding: 'var(--spacing-2) var(--spacing-8) var(--spacing-2) var(--spacing-3)',
              fontSize: 'var(--font-size-sm)',
            }}
          >
            <option value="">All Categories</option>
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>

          {/* Difficulty filter */}
          <select
            value={selectedDifficulty}
            onChange={(e) => setSelectedDifficulty(e.target.value)}
            className="form-input form-select"
            style={{ 
              minWidth: '160px', 
              flex: '0 1 auto',
              padding: 'var(--spacing-2) var(--spacing-8) var(--spacing-2) var(--spacing-3)',
              fontSize: 'var(--font-size-sm)',
            }}
          >
            <option value="">All Difficulties</option>
            <option value="EASY">Easy</option>
            <option value="MEDIUM">Medium</option>
            <option value="HARD">Hard</option>
          </select>

          {/* Clear filters */}
          {hasActiveFilters && (
            <Button 
              variant="ghost" 
              size="sm"
              onClick={handleClearFilters}
            >
              Clear Filters
            </Button>
          )}

          {/* Results count */}
          <span style={{ 
            marginLeft: 'auto',
            fontSize: 'var(--font-size-sm)',
            color: 'var(--text-muted)',
          }}>
            {filteredQuestions.length} result{filteredQuestions.length !== 1 ? 's' : ''}
          </span>
        </div>

        {/* Question list */}
        {loading ? (
          <Loading text="Loading questions..." />
        ) : filteredQuestions.length === 0 ? (
          <div style={{ padding: 'var(--spacing-8) 0' }}>
            <EmptyState
              title="No questions found"
              description="Try adjusting your search or filters"
            />
          </div>
        ) : (
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 'var(--spacing-3)',
            maxHeight: '400px',
            overflowY: 'auto',
            overflowX: 'hidden',
            padding: 'var(--spacing-1)',
            /* Custom scrollbar */
            scrollbarWidth: 'thin',
          }}>
            {filteredQuestions.map(question => {
              const isSelected = selectedQuestion?.id === question.id;
              
              return (
                <div
                  key={question.id}
                  onClick={() => handleQuestionClick(question)}
                  style={{
                    display: 'flex',
                    gap: 'var(--spacing-4)',
                    padding: 'var(--spacing-4)',
                    border: `2px solid ${isSelected ? 'var(--color-primary-500)' : 'var(--border-color)'}`,
                    borderRadius: 'var(--border-radius-lg)',
                    cursor: remainingSlots > 0 ? 'pointer' : 'not-allowed',
                    backgroundColor: isSelected ? 'var(--color-primary-50)' : 'var(--bg-primary)',
                    transition: 'all var(--transition-fast)',
                    opacity: remainingSlots > 0 ? 1 : 0.5,
                  }}
                  onMouseEnter={(e) => {
                    if (!isSelected && remainingSlots > 0) {
                      e.currentTarget.style.borderColor = 'var(--color-primary-300)';
                      e.currentTarget.style.backgroundColor = 'var(--color-primary-50)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isSelected) {
                      e.currentTarget.style.borderColor = 'var(--border-color)';
                      e.currentTarget.style.backgroundColor = 'var(--bg-primary)';
                    }
                  }}
                >
                  {/* Radio indicator */}
                  <div style={{
                    width: '24px',
                    height: '24px',
                    borderRadius: '50%',
                    border: `2px solid ${isSelected ? 'var(--color-primary-600)' : 'var(--color-gray-300)'}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    marginTop: '2px',
                    backgroundColor: isSelected ? 'var(--color-primary-600)' : 'transparent',
                    transition: 'all var(--transition-fast)',
                  }}>
                    {isSelected && (
                      <FiCheck size={14} color="white" />
                    )}
                  </div>

                  {/* Question content */}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    {/* Question text */}
                    <p style={{
                      fontSize: 'var(--font-size-sm)',
                      color: 'var(--text-primary)',
                      lineHeight: 'var(--line-height-relaxed)',
                      marginBottom: 'var(--spacing-3)',
                      wordBreak: 'break-word',
                    }}>
                      {question.questionText}
                    </p>

                    {/* Tags row */}
                    <div style={{ 
                      display: 'flex', 
                      gap: 'var(--spacing-2)',
                      flexWrap: 'wrap',
                    }}>
                      <Badge variant="gray">
                        {question.category}
                      </Badge>
                      <Badge variant={DIFFICULTY_COLORS[question.difficulty]}>
                        {DIFFICULTY_LABELS[question.difficulty]}
                      </Badge>
                      <span style={{
                        fontSize: 'var(--font-size-xs)',
                        color: 'var(--text-muted)',
                        display: 'flex',
                        alignItems: 'center',
                      }}>
                        ID: {question.id}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </Modal>
  );
};

export default QuestionBankModal;