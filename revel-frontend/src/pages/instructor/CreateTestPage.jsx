/**
 * =============================================================================
 * CREATE TEST PAGE - REDESIGNED
 * =============================================================================
 * 
 * Professional test creation page with two-column layout,
 * live preview, helpful tips, and smooth animations.
 */

import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  FiArrowLeft, 
  FiArrowRight, 
  FiFileText,
  FiClock,
  FiCheckCircle,
  FiAlertCircle,
  FiInfo,
  FiZap,
  FiBookOpen,
  FiEdit3,
  FiLayers
} from 'react-icons/fi';
import { instructorService } from '../../services/instructorService';
import Button from '../../components/common/Button';
import Input, { Textarea, Select } from '../../components/common/Input';
import Alert from '../../components/common/Alert';
import '../../styles/create-test.css';

const CreateTestPage = () => {
  const navigate = useNavigate();

  // Form state
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    expiryHours: '24',
  });

  // Loading and error state
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [validationErrors, setValidationErrors] = useState({});
  const [touched, setTouched] = useState({});

  // Expiry options
  const expiryOptions = [
    { value: '1', label: '1 hour' },
    { value: '2', label: '2 hours' },
    { value: '4', label: '4 hours' },
    { value: '6', label: '6 hours' },
    { value: '8', label: '8 hours' },
    { value: '12', label: '12 hours' },
    { value: '24', label: '24 hours' },
    { value: '48', label: '48 hours' },
    { value: '72', label: '72 hours' },
  ];

  // Calculate form completion
  const formCompletion = useMemo(() => {
    let completed = 0;
    const total = 2; // title and expiryHours are required

    if (formData.title.trim()) completed++;
    if (formData.expiryHours) completed++;

    return {
      completed,
      total,
      percentage: (completed / total) * 100,
      isComplete: completed === total
    };
  }, [formData]);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    if (validationErrors[name]) {
      setValidationErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  // Handle blur for touched state
  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched(prev => ({ ...prev, [name]: true }));
  };

  // Validate form
  const validateForm = () => {
    const errors = {};

    if (!formData.title.trim()) {
      errors.title = 'Test title is required';
    } else if (formData.title.length < 3) {
      errors.title = 'Title must be at least 3 characters';
    } else if (formData.title.length > 255) {
      errors.title = 'Title cannot exceed 255 characters';
    }

    if (!formData.expiryHours) {
      errors.expiryHours = 'Time limit is required';
    }

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      // Mark all fields as touched to show errors
      setTouched({ title: true, description: true, expiryHours: true });
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const response = await instructorService.createTest({
        title: formData.title.trim(),
        description: formData.description.trim(),
        expiryHours: parseInt(formData.expiryHours),
      });

      // Navigate to add questions page
      const testId = response.data.id;
      navigate(`/instructor/tests/${testId}/questions`);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create test. Please try again.');
      console.error('Error creating test:', err);
    } finally {
      setLoading(false);
    }
  };

  // Get selected expiry label
  const selectedExpiryLabel = expiryOptions.find(opt => opt.value === formData.expiryHours)?.label || '';

  return (
    <div className="create-test-page animate-fadeIn">
      {/* Back navigation */}
      <div className="create-test-nav">
        <Button
          variant="ghost"
          icon={FiArrowLeft}
          onClick={() => navigate('/instructor')}
          className="back-button"
        >
          Back to Dashboard
        </Button>
        
        {/* Progress indicator */}
        <div className="create-test-progress">
          <div className="create-test-progress-steps">
            <div className="progress-step active">
              <span className="progress-step-number">1</span>
              <span className="progress-step-label">Test Details</span>
            </div>
            <div className="progress-step-connector" />
            <div className="progress-step">
              <span className="progress-step-number">2</span>
              <span className="progress-step-label">Add Questions</span>
            </div>
            <div className="progress-step-connector" />
            <div className="progress-step">
              <span className="progress-step-number">3</span>
              <span className="progress-step-label">Assign Student</span>
            </div>
          </div>
        </div>
      </div>

      {/* Page header */}
      <div className="create-test-header">
        <div className="create-test-header-icon">
          <FiEdit3 size={24} />
        </div>
        <div className="create-test-header-content">
          <h1 className="create-test-title">Create New Test</h1>
          <p className="create-test-subtitle">
            Set up your test details. You'll add questions in the next step.
          </p>
        </div>
      </div>

      {/* Error alert */}
      {error && (
        <Alert variant="error" onClose={() => setError(null)}>
          {error}
        </Alert>
      )}

      {/* Main content - Two column layout */}
      <div className="create-test-content">
        {/* Left column - Form */}
        <div className="create-test-form-section">
          <div className="create-test-card">
            <div className="create-test-card-header">
              <div className="card-header-icon">
                <FiFileText size={20} />
              </div>
              <div>
                <h2 className="card-header-title">Test Information</h2>
                <p className="card-header-subtitle">Enter the basic details for your test</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="create-test-form">
              {/* Title field */}
              <div className="form-field">
                <Input
                  label="Test Title"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="e.g., Java Programming Fundamentals"
                  required
                  error={touched.title && validationErrors.title}
                  maxLength={255}
                />
                <div className="field-hint">
                  <FiInfo size={14} />
                  <span>Choose a clear, descriptive title for your test</span>
                </div>
                {formData.title && (
                  <div className="character-count">
                    {formData.title.length}/255 characters
                  </div>
                )}
              </div>

              {/* Description field */}
              <div className="form-field">
                <Textarea
                  label="Description"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="Describe what this test covers, any special instructions, or topics included..."
                  rows={4}
                />
                <div className="field-hint">
                  <FiInfo size={14} />
                  <span>Optional: Provide context and instructions for the student</span>
                </div>
              </div>

              {/* Expiry time field */}
              <div className="form-field">
                <Select
                  label="Time Limit"
                  name="expiryHours"
                  value={formData.expiryHours}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  options={expiryOptions}
                  required
                  error={touched.expiryHours && validationErrors.expiryHours}
                />
                <div className="field-hint">
                  <FiClock size={14} />
                  <span>Time available to complete the test after assignment</span>
                </div>
              </div>

              {/* Form actions */}
              <div className="create-test-form-actions">
                <Button
                  type="button"
                  variant="secondary"
                  onClick={() => navigate('/instructor')}
                  disabled={loading}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  variant="primary"
                  loading={loading}
                  icon={FiArrowRight}
                  iconPosition="right"
                  disabled={!formCompletion.isComplete}
                >
                  {loading ? 'Creating...' : 'Continue to Add Questions'}
                </Button>
              </div>
            </form>
          </div>
        </div>

        {/* Right column - Preview and Tips */}
        <div className="create-test-sidebar">
          {/* Live Preview Card */}
          <div className="preview-card">
            <div className="preview-card-header">
              <FiLayers size={18} />
              <span>Live Preview</span>
            </div>
            <div className="preview-card-body">
              <div className="preview-test">
                <div className="preview-test-status">
                  <span className="preview-badge">Draft</span>
                </div>
                <h3 className="preview-test-title">
                  {formData.title || 'Your Test Title'}
                </h3>
                {formData.description && (
                  <p className="preview-test-description">
                    {formData.description}
                  </p>
                )}
                <div className="preview-test-meta">
                  <div className="preview-meta-item">
                    <FiClock size={14} />
                    <span>{selectedExpiryLabel || 'No time set'}</span>
                  </div>
                  <div className="preview-meta-item">
                    <FiFileText size={14} />
                    <span>0/5 Questions</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Completion Status */}
          <div className="completion-card">
            <div className="completion-header">
              <span className="completion-title">Form Completion</span>
              <span className="completion-percentage">
                {Math.round(formCompletion.percentage)}%
              </span>
            </div>
            <div className="completion-bar">
              <div 
                className="completion-fill"
                style={{ width: `${formCompletion.percentage}%` }}
              />
            </div>
            <div className="completion-checklist">
              <div className={`checklist-item ${formData.title.trim() ? 'completed' : ''}`}>
                {formData.title.trim() ? (
                  <FiCheckCircle size={16} className="checklist-icon success" />
                ) : (
                  <FiAlertCircle size={16} className="checklist-icon pending" />
                )}
                <span>Test title</span>
              </div>
              <div className={`checklist-item ${formData.expiryHours ? 'completed' : ''}`}>
                {formData.expiryHours ? (
                  <FiCheckCircle size={16} className="checklist-icon success" />
                ) : (
                  <FiAlertCircle size={16} className="checklist-icon pending" />
                )}
                <span>Time limit</span>
              </div>
              <div className={`checklist-item ${formData.description.trim() ? 'completed' : ''}`}>
                {formData.description.trim() ? (
                  <FiCheckCircle size={16} className="checklist-icon success" />
                ) : (
                  <span className="checklist-icon optional">○</span>
                )}
                <span>Description <span className="optional-label">(optional)</span></span>
              </div>
            </div>
          </div>

          {/* Tips Card */}
          <div className="tips-card">
            <div className="tips-card-header">
              <FiZap size={18} />
              <span>Quick Tips</span>
            </div>
            <div className="tips-list">
              <div className="tip-item">
                <div className="tip-icon">
                  <FiEdit3 size={14} />
                </div>
                <div className="tip-content">
                  <strong>Clear Titles</strong>
                  <p>Use descriptive titles like "Java OOP Concepts Quiz" instead of "Test 1"</p>
                </div>
              </div>
              <div className="tip-item">
                <div className="tip-icon">
                  <FiClock size={14} />
                </div>
                <div className="tip-content">
                  <strong>Appropriate Time</strong>
                  <p>Allow 10-15 minutes per question for coding tests</p>
                </div>
              </div>
              <div className="tip-item">
                <div className="tip-icon">
                  <FiBookOpen size={14} />
                </div>
                <div className="tip-content">
                  <strong>Add Context</strong>
                  <p>Include instructions or topics covered in the description</p>
                </div>
              </div>
            </div>
          </div>

          {/* What's Next Card */}
          <div className="next-steps-card">
            <div className="next-steps-header">
              <span>What's Next?</span>
            </div>
            <div className="next-steps-content">
              <div className="next-step">
                <span className="next-step-number">1</span>
                <span className="next-step-text">Add 5 questions to your test</span>
              </div>
              <div className="next-step">
                <span className="next-step-number">2</span>
                <span className="next-step-text">Assign the test to a student</span>
              </div>
              <div className="next-step">
                <span className="next-step-number">3</span>
                <span className="next-step-text">Grade submissions & provide feedback</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateTestPage;