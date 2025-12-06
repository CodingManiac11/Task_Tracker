import React, { useState, useEffect } from 'react';

/**
 * TaskForm component for creating and editing tasks
 * Provides form validation, character counting, and submission handling
 */
const TaskForm = ({ 
  onSubmit, 
  isEditing = false, 
  editingTask = null, 
  onCancel 
}) => {
  // Form configuration constants
  const MAX_TITLE_LENGTH = 100;
  const MAX_DESCRIPTION_LENGTH = 500;

  // Local state management
  const [formData, setFormData] = useState({
    title: '',
    description: ''
  });
  
  const [formErrors, setFormErrors] = useState({});
  const [isSubmittingForm, setIsSubmittingForm] = useState(false);

  // Form initialization effect
  useEffect(() => {
    if (isEditing && editingTask) {
      setFormData({
        title: editingTask.title || '',
        description: editingTask.description || ''
      });
      setFormErrors({});
    } else {
      resetFormToInitialState();
    }
  }, [isEditing, editingTask]);

  // Form validation function
  const validateFormFields = () => {
    const validationErrors = {};

    if (!formData.title.trim()) {
      validationErrors.title = 'Task title is required';
    } else if (formData.title.trim().length > MAX_TITLE_LENGTH) {
      validationErrors.title = `Title must be ${MAX_TITLE_LENGTH} characters or less`;
    }

    if (formData.description.trim().length > MAX_DESCRIPTION_LENGTH) {
      validationErrors.description = `Description must be ${MAX_DESCRIPTION_LENGTH} characters or less`;
    }

    setFormErrors(validationErrors);
    return Object.keys(validationErrors).length === 0;
  };

  // Event handlers
  const handleInputFieldChange = (changeEvent) => {
    const { name, value } = changeEvent.target;
    
    setFormData(previousFormData => ({
      ...previousFormData,
      [name]: value
    }));
    
    if (formErrors[name]) {
      setFormErrors(previousErrors => ({
        ...previousErrors,
        [name]: ''
      }));
    }
  };

  const handleFormSubmission = async (submitEvent) => {
    submitEvent.preventDefault();
    
    if (!validateFormFields()) {
      return;
    }
    
    setIsSubmittingForm(true);
    
    try {
      const submissionData = {
        title: formData.title.trim(),
        description: formData.description.trim()
      };
      
      if (isEditing && editingTask) {
        submissionData.id = editingTask.id;
      }
      
      const submissionSuccess = await onSubmit(submissionData);
      
      if (submissionSuccess && !isEditing) {
        resetFormToInitialState();
      }
    } catch (error) {
      console.error('Form submission error:', error);
    } finally {
      setIsSubmittingForm(false);
    }
  };

  const handleFormCancellation = () => {
    resetFormToInitialState();
    if (onCancel) {
      onCancel();
    }
  };

  // Utility functions
  const resetFormToInitialState = () => {
    setFormData({ title: '', description: '' });
    setFormErrors({});
  };

  // Computed values
  const canSubmitForm = !isSubmittingForm && formData.title.trim().length > 0;
  const formHeaderText = isEditing ? 'Edit Task' : 'Create New Task';

  const submitButtonText = () => {
    if (isSubmittingForm) {
      return isEditing ? 'Updating...' : 'Creating...';
    }
    return isEditing ? 'Update Task' : 'Create Task';
  };

  return (
    <div className="task-form-container">
      <div className="form-header">
        <h2 className="form-title">
          <span className="form-icon" aria-hidden="true">
            {isEditing ? '✏️' : '➕'}
          </span>
          {formHeaderText}
        </h2>
        
        {isEditing && (
          <button
            type="button"
            onClick={handleFormCancellation}
            className="cancel-edit-btn"
            title="Cancel editing"
            aria-label="Cancel editing task"
          >
            ✕
          </button>
        )}
      </div>

      <form onSubmit={handleFormSubmission} className="task-form" noValidate>
        <div className="form-group">
          <label htmlFor="task-title-input" className="form-label">
            Task Title *
          </label>
          <input
            type="text"
            id="task-title-input"
            name="title"
            value={formData.title}
            onChange={handleInputFieldChange}
            className={`form-input ${formErrors.title ? 'error' : ''}`}
            placeholder="Enter task title..."
            disabled={isSubmittingForm}
            maxLength={MAX_TITLE_LENGTH}
            required
          />
          
          {formErrors.title && (
            <span className="error-text" role="alert">
              {formErrors.title}
            </span>
          )}
          
          <div className="char-count">
            {formData.title.length}/{MAX_TITLE_LENGTH}
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="task-description-input" className="form-label">
            Description (optional)
          </label>
          <textarea
            id="task-description-input"
            name="description"
            value={formData.description}
            onChange={handleInputFieldChange}
            className={`form-textarea ${formErrors.description ? 'error' : ''}`}
            placeholder="Enter task description..."
            rows="3"
            disabled={isSubmittingForm}
            maxLength={MAX_DESCRIPTION_LENGTH}
          />
          
          {formErrors.description && (
            <span className="error-text" role="alert">
              {formErrors.description}
            </span>
          )}
          
          <div className="char-count">
            {formData.description.length}/{MAX_DESCRIPTION_LENGTH}
          </div>
        </div>

        <div className="form-actions">
          {isEditing && (
            <button
              type="button"
              onClick={handleFormCancellation}
              className="btn btn-secondary"
              disabled={isSubmittingForm}
            >
              Cancel
            </button>
          )}
          
          <button
            type="submit"
            className="btn btn-primary"
            disabled={!canSubmitForm}
          >
            {isSubmittingForm && (
              <span className="spinner-small"></span>
            )}
            <span className="btn-text">
              {submitButtonText()}
            </span>
          </button>
        </div>
      </form>
    </div>
  );
};

export default TaskForm;