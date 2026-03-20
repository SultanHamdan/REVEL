/**
 * =============================================================================
 * ADD QUESTIONS PAGE (REDESIGNED)
 * =============================================================================
 * 
 * Page for adding questions to a test.
 * Fixed issues:
 * - Better layout and spacing
 * - Clearer progress indicator
 * - Better question type switching
 * - Proper text wrapping and padding
 * - Responsive design
 */

import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { 
  FiArrowLeft, 
  FiPlus, 
  FiDatabase, 
  FiEdit3,
  FiCheck,
  FiAlertCircle
} from 'react-icons/fi';
import { instructorService } from '../../services/instructorService';
import Button from '../../components/common/Button';
import Card from '../../components/common/Card';
import Alert from '../../components/common/Alert';
import Loading from '../../components/common/Loading';
import Badge from '../../components/common/Badge';
import QuestionBankModal from '../../components/instructor/QuestionBankModal';

const AddQuestionsPage = () => {
  const { testId } = useParams();
  const navigate = useNavigate();

  // State
  const [test, setTest] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState('');

  // Question bank modal
  const [showBankModal, setShowBankModal] = useState(false);
  const [bankQuestions, setBankQuestions] = useState([]);
  const [loadingBank, setLoadingBank] = useState(false);

  // Custom question form
  const [activeTab, setActiveTab] = useState('bank'); // 'bank' or 'custom'
  const [customQuestion, setCustomQuestion] = useState('');

  // Current question order being added
  const [currentOrder, setCurrentOrder] = useState(1);

  // Fetch test data on mount
  useEffect(() => {
    fetchTestData();
  }, [testId]);

  // Clear success message after 3 seconds
  useEffect(() => {
    if (successMessage) {
      const timer = setTimeout(() => setSuccessMessage(''), 3000);
      return () => clearTimeout(timer);
    }
  }, [successMessage]);

  const fetchTestData = async () => {
    try {
      setLoading(true);
      const response = await instructorService.getTestById(testId);
      const testData = response.data;
      
      setTest(testData);
      setQuestions(testData.questions || []);
      setCurrentOrder((testData.questions?.length || 0) + 1);
    } catch (_err) {
      setError('Failed to load test');
    } finally {
      setLoading(false);
    }
  };

  // Fetch question bank
  const fetchQuestionBank = async () => {
    try {
      setLoadingBank(true);
      const response = await instructorService.getQuestionBank();
      setBankQuestions(response.data || []);
    } catch (_err) {
      setError('Failed to load question bank');
    } finally {
      setLoadingBank(false);
    }
  };

  // Open question bank modal
  const handleOpenBank = () => {
    fetchQuestionBank();
    setShowBankModal(true);
  };

  // Add question from bank
  const handleSelectFromBank = async (bankQuestion) => {
    try {
      setSaving(true);
      setError(null);
      
      await instructorService.addQuestion({
        testId: parseInt(testId),
        questionOrder: currentOrder,
        bankQuestionId: bankQuestion.id,
      });

      setSuccessMessage(`Question ${currentOrder} added from bank!`);
      await fetchTestData();
      setShowBankModal(false);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add question');
    } finally {
      setSaving(false);
    }
  };

  // Add custom question
  const handleAddCustomQuestion = async () => {
    if (!customQuestion.trim()) {
      setError('Please enter a question');
      return;
    }

    try {
      setSaving(true);
      setError(null);
      
      await instructorService.addQuestion({
        testId: parseInt(testId),
        questionOrder: currentOrder,
        questionText: customQuestion.trim(),
      });

      setSuccessMessage(`Custom question ${currentOrder} added!`);
      setCustomQuestion('');
      await fetchTestData();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add question');
    } finally {
      setSaving(false);
    }
  };

  // Check if all questions added
  const isComplete = questions.length >= 5;

  // Navigate to test detail for assignment
  const handleProceed = () => {
    navigate(`/instructor/tests/${testId}`);
  };

  if (loading) {
    return <Loading text="Loading test..." />;
  }

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
      
      {/* Back button */}
      <Button
        variant="ghost"
        icon={FiArrowLeft}
        onClick={() => navigate('/instructor')}
        style={{ marginBottom: 'var(--spacing-4)' }}
      >
        Back to Dashboard
      </Button>

      {/* Page header */}
      <div style={{ marginBottom: 'var(--spacing-6)' }}>
        <h1 className="page-title">Add Questions</h1>
        <p className="page-description">
          Add 5 questions to &quot;{test?.title}&quot;. You can pick from the question bank or write custom questions.
        </p>
      </div>

      {/* Success message */}
      {successMessage && (
        <Alert variant="success" onClose={() => setSuccessMessage('')}>
          {successMessage}
        </Alert>
      )}

      {/* Error message */}
      {error && (
        <Alert variant="error" onClose={() => setError(null)}>
          {error}
        </Alert>
      )}

      {/* Progress Section */}
      <Card style={{ marginBottom: 'var(--spacing-6)' }}>
        <Card.Body>
          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center',
            marginBottom: 'var(--spacing-4)',
          }}>
            <div>
              <h3 style={{ 
                fontSize: 'var(--font-size-base)',
                fontWeight: 'var(--font-weight-semibold)',
                marginBottom: 'var(--spacing-1)',
              }}>
                Progress
              </h3>
              <p style={{ 
                fontSize: 'var(--font-size-sm)',
                color: 'var(--text-tertiary)',
                margin: 0,
              }}>
                {isComplete 
                  ? 'All questions added! Ready to assign.' 
                  : `${5 - questions.length} more question${5 - questions.length !== 1 ? 's' : ''} needed`
                }
              </p>
            </div>
            <span style={{
              fontSize: 'var(--font-size-2xl)',
              fontWeight: 'var(--font-weight-bold)',
              color: isComplete ? 'var(--color-success-600)' : 'var(--color-primary-600)',
            }}>
              {questions.length}/5
            </span>
          </div>

          {/* Progress bar */}
          <div style={{
            height: '10px',
            backgroundColor: 'var(--color-gray-200)',
            borderRadius: 'var(--border-radius-full)',
            overflow: 'hidden',
            marginBottom: 'var(--spacing-4)',
          }}>
            <div style={{
              height: '100%',
              width: `${(questions.length / 5) * 100}%`,
              backgroundColor: isComplete ? 'var(--color-success-500)' : 'var(--color-primary-500)',
              borderRadius: 'var(--border-radius-full)',
              transition: 'width 0.5s ease',
            }} />
          </div>

          {/* Question dots */}
          <div style={{ 
            display: 'flex', 
            justifyContent: 'center', 
            gap: 'var(--spacing-3)',
          }}>
            {[1, 2, 3, 4, 5].map(num => (
              <div 
                key={num}
                style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: 'var(--border-radius-lg)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 'var(--font-size-sm)',
                  fontWeight: 'var(--font-weight-bold)',
                  border: '2px solid',
                  borderColor: num <= questions.length 
                    ? 'var(--color-success-500)' 
                    : num === questions.length + 1 
                      ? 'var(--color-primary-500)'
                      : 'var(--color-gray-200)',
                  backgroundColor: num <= questions.length 
                    ? 'var(--color-success-500)' 
                    : 'transparent',
                  color: num <= questions.length 
                    ? 'white' 
                    : num === questions.length + 1 
                      ? 'var(--color-primary-600)'
                      : 'var(--color-gray-400)',
                  transition: 'all 0.3s ease',
                }}
              >
                {num <= questions.length ? <FiCheck size={18} /> : num}
              </div>
            ))}
          </div>
        </Card.Body>
      </Card>

      {/* Two column layout */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: questions.length > 0 ? '1fr 1fr' : '1fr',
        gap: 'var(--spacing-6)',
      }}>
        
        {/* Left column - Add new question */}
        {!isComplete && (
          <div>
            <Card>
              <Card.Header>
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}>
                  <h3 style={{ 
                    fontSize: 'var(--font-size-lg)',
                    fontWeight: 'var(--font-weight-semibold)',
                    margin: 0,
                  }}>
                    Add Question {currentOrder}
                  </h3>
                  <Badge variant="primary">
                    Slot {currentOrder} of 5
                  </Badge>
                </div>
              </Card.Header>
              
              <Card.Body>
                {/* Tab switcher */}
                <div style={{
                  display: 'flex',
                  gap: 'var(--spacing-1)',
                  padding: 'var(--spacing-1)',
                  backgroundColor: 'var(--bg-secondary)',
                  borderRadius: 'var(--border-radius-lg)',
                  marginBottom: 'var(--spacing-6)',
                }}>
                  <button
                    onClick={() => setActiveTab('bank')}
                    style={{
                      flex: 1,
                      padding: 'var(--spacing-3)',
                      border: 'none',
                      borderRadius: 'var(--border-radius-md)',
                      backgroundColor: activeTab === 'bank' ? 'var(--bg-primary)' : 'transparent',
                      color: activeTab === 'bank' ? 'var(--color-primary-600)' : 'var(--text-secondary)',
                      fontWeight: 'var(--font-weight-medium)',
                      fontSize: 'var(--font-size-sm)',
                      cursor: 'pointer',
                      boxShadow: activeTab === 'bank' ? 'var(--shadow-sm)' : 'none',
                      transition: 'all var(--transition-fast)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 'var(--spacing-2)',
                    }}
                  >
                    <FiDatabase size={16} />
                    Question Bank
                  </button>
                  <button
                    onClick={() => setActiveTab('custom')}
                    style={{
                      flex: 1,
                      padding: 'var(--spacing-3)',
                      border: 'none',
                      borderRadius: 'var(--border-radius-md)',
                      backgroundColor: activeTab === 'custom' ? 'var(--bg-primary)' : 'transparent',
                      color: activeTab === 'custom' ? 'var(--color-primary-600)' : 'var(--text-secondary)',
                      fontWeight: 'var(--font-weight-medium)',
                      fontSize: 'var(--font-size-sm)',
                      cursor: 'pointer',
                      boxShadow: activeTab === 'custom' ? 'var(--shadow-sm)' : 'none',
                      transition: 'all var(--transition-fast)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: 'var(--spacing-2)',
                    }}
                  >
                    <FiEdit3 size={16} />
                    Custom Question
                  </button>
                </div>

                {/* Tab content */}
                {activeTab === 'bank' ? (
                  /* Question Bank tab */
                  <div style={{ textAlign: 'center', padding: 'var(--spacing-6) 0' }}>
                    <div style={{
                      width: '64px',
                      height: '64px',
                      margin: '0 auto var(--spacing-4)',
                      borderRadius: 'var(--border-radius-full)',
                      backgroundColor: 'var(--color-primary-100)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}>
                      <FiDatabase size={28} color="var(--color-primary-600)" />
                    </div>
                    <h4 style={{ 
                      fontSize: 'var(--font-size-base)',
                      fontWeight: 'var(--font-weight-semibold)',
                      marginBottom: 'var(--spacing-2)',
                    }}>
                      Browse Question Bank
                    </h4>
                    <p style={{ 
                      fontSize: 'var(--font-size-sm)',
                      color: 'var(--text-tertiary)',
                      marginBottom: 'var(--spacing-5)',
                      maxWidth: '300px',
                      margin: '0 auto var(--spacing-5)',
                    }}>
                      Choose from pre-written programming questions organized by category and difficulty.
                    </p>
                    <Button
                      variant="primary"
                      icon={FiDatabase}
                      onClick={handleOpenBank}
                    >
                      Open Question Bank
                    </Button>
                  </div>
                ) : (
                  /* Custom Question tab */
                  <div>
                    <div style={{ marginBottom: 'var(--spacing-4)' }}>
                      <label 
                        htmlFor="custom-question"
                        style={{
                          display: 'block',
                          fontSize: 'var(--font-size-sm)',
                          fontWeight: 'var(--font-weight-medium)',
                          marginBottom: 'var(--spacing-2)',
                          color: 'var(--text-primary)',
                        }}
                      >
                        Question Text <span style={{ color: 'var(--color-error-500)' }}>*</span>
                      </label>
                      <textarea
                        id="custom-question"
                        value={customQuestion}
                        onChange={(e) => setCustomQuestion(e.target.value)}
                        placeholder="Write your programming question here. Be clear and specific. You can include code examples or constraints."
                        style={{
                          width: '100%',
                          minHeight: '180px',
                          padding: 'var(--spacing-4)',
                          border: '1px solid var(--border-color)',
                          borderRadius: 'var(--border-radius-lg)',
                          fontSize: 'var(--font-size-sm)',
                          lineHeight: 'var(--line-height-relaxed)',
                          fontFamily: 'var(--font-family-primary)',
                          resize: 'vertical',
                          transition: 'border-color var(--transition-fast)',
                        }}
                        onFocus={(e) => {
                          e.target.style.borderColor = 'var(--color-primary-500)';
                          e.target.style.boxShadow = '0 0 0 3px var(--color-primary-100)';
                        }}
                        onBlur={(e) => {
                          e.target.style.borderColor = 'var(--border-color)';
                          e.target.style.boxShadow = 'none';
                        }}
                      />
                      <p style={{
                        fontSize: 'var(--font-size-xs)',
                        color: 'var(--text-muted)',
                        marginTop: 'var(--spacing-2)',
                      }}>
                        {customQuestion.length} characters
                      </p>
                    </div>

                    <Button
                      variant="primary"
                      fullWidth
                      icon={FiPlus}
                      onClick={handleAddCustomQuestion}
                      loading={saving}
                      disabled={!customQuestion.trim()}
                    >
                      Add Custom Question
                    </Button>
                  </div>
                )}
              </Card.Body>
            </Card>
          </div>
        )}

        {/* Right column - Added questions list */}
        {questions.length > 0 && (
          <div>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 'var(--spacing-4)',
            }}>
              <h3 style={{ 
                fontSize: 'var(--font-size-lg)', 
                fontWeight: 'var(--font-weight-semibold)',
                margin: 0,
              }}>
                Added Questions
              </h3>
              <Badge variant={isComplete ? 'success' : 'gray'}>
                {questions.length} of 5
              </Badge>
            </div>

            <div style={{ 
              display: 'flex', 
              flexDirection: 'column', 
              gap: 'var(--spacing-3)',
            }}>
              {questions
                .sort((a, b) => a.questionOrder - b.questionOrder)
                .map((q, index) => (
                  <Card key={q.id}>
                    <div style={{ padding: 'var(--spacing-4)' }}>
                      {/* Question header */}
                      <div style={{ 
                        display: 'flex', 
                        alignItems: 'center', 
                        gap: 'var(--spacing-3)',
                        marginBottom: 'var(--spacing-3)',
                      }}>
                        {/* Number badge */}
                        <div style={{
                          width: '28px',
                          height: '28px',
                          backgroundColor: 'var(--color-primary-600)',
                          color: 'white',
                          borderRadius: '50%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: 'var(--font-size-xs)',
                          fontWeight: 'var(--font-weight-bold)',
                          flexShrink: 0,
                        }}>
                          {index + 1}
                        </div>
                        
                        <span style={{ 
                          fontSize: 'var(--font-size-sm)',
                          color: 'var(--text-tertiary)',
                          fontWeight: 'var(--font-weight-medium)',
                        }}>
                          Question {index + 1}
                        </span>
                        
                        {q.isFromBank && (
                          <Badge variant="info">Bank</Badge>
                        )}
                        {!q.isFromBank && (
                          <Badge variant="gray">Custom</Badge>
                        )}
                      </div>

                      {/* Question text */}
                      <p style={{ 
                        fontSize: 'var(--font-size-sm)',
                        color: 'var(--text-primary)',
                        lineHeight: 'var(--line-height-relaxed)',
                        margin: 0,
                        paddingLeft: 'calc(28px + var(--spacing-3))',
                        wordBreak: 'break-word',
                        whiteSpace: 'pre-wrap',
                      }}>
                        {q.questionText}
                      </p>
                    </div>
                  </Card>
                ))}
            </div>
          </div>
        )}
      </div>

      {/* Complete state */}
      {isComplete && (
        <div style={{ marginTop: 'var(--spacing-6)' }}>
          <Alert variant="success" title="All 5 Questions Added!">
            Your test is ready to be assigned to a student.
          </Alert>
        </div>
      )}

      {/* Bottom action bar */}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 'var(--spacing-8)',
        paddingTop: 'var(--spacing-6)',
        borderTop: '1px solid var(--border-color)',
      }}>
        <Button
          variant="secondary"
          onClick={() => navigate('/instructor')}
        >
          Save & Exit
        </Button>

        <div style={{ display: 'flex', gap: 'var(--spacing-3)' }}>
          {!isComplete && (
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: 'var(--spacing-2)',
              color: 'var(--text-muted)',
              fontSize: 'var(--font-size-sm)',
            }}>
              <FiAlertCircle size={16} />
              <span>Add all 5 questions to proceed</span>
            </div>
          )}
          
          {isComplete && (
            <Button
              variant="primary"
              icon={FiCheck}
              onClick={handleProceed}
              size="lg"
            >
              Proceed to Assign
            </Button>
          )}
        </div>
      </div>

      {/* Question Bank Modal */}
      <QuestionBankModal
        isOpen={showBankModal}
        onClose={() => setShowBankModal(false)}
        onSelect={handleSelectFromBank}
        questions={bankQuestions}
        loading={loadingBank}
        alreadyAddedCount={questions.length}
      />
    </div>
  );
};

export default AddQuestionsPage;