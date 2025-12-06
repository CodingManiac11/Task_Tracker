import React, { useState } from 'react';
import { formatDate } from '../utils/dateUtils';

/**
 * TaskItem component represents a single task with interactive controls
 * Displays task information and provides edit/delete/toggle completion functionality
 * 
 * @component
 * @param {Object} props - Component properties
 * @param {Object} props.task - The task object to display
 * @param {string} props.task.id - Unique task identifier
 * @param {string} props.task.title - Task title
 * @param {string} props.task.description - Task description
 * @param {boolean} props.task.completed - Task completion status
 * @param {string} props.task.createdAt - Task creation timestamp
 * @param {string} props.task.updatedAt - Task last update timestamp
 * @param {Function} props.onToggleComplete - Callback function to toggle completion status
 * @param {Function} props.onEdit - Callback function to start editing the task
 * @param {Function} props.onDelete - Callback function to delete the task
 * @returns {JSX.Element} TaskItem component
 * 
 * @example
 * <TaskItem
 *   task={taskObject}
 *   onToggleComplete={handleToggleComplete}
 *   onEdit={handleEditTask}
 *   onDelete={handleDeleteTask}
 * />
 */
const TaskItem = ({ 
  task, 
  onToggleComplete, 
  onEdit, 
  onDelete 
}) => {
  
  // ===== LOCAL STATE MANAGEMENT =====
  
  /** @type {boolean} Deletion in progress state */
  const [isDeletingTask, setIsDeletingTask] = useState(false);
  
  /** @type {boolean} Toggle operation in progress state */
  const [isTogglingCompletion, setIsTogglingCompletion] = useState(false);

  // ===== EVENT HANDLERS =====

  /**
   * Handles task deletion with user confirmation
   * Shows confirmation dialog before proceeding with deletion
   * @async
   * @function
   * @returns {Promise<void>}
   */
  const handleTaskDeletion = async () => {
    const confirmationMessage = `Are you sure you want to delete "${task.title}"?`;
    
    if (window.confirm(confirmationMessage)) {
      setIsDeletingTask(true);
      
      try {
        await onDelete();
      } catch (error) {
        console.error('Error deleting task:', error);
        setIsDeletingTask(false);
      }
      // Note: setIsDeletingTask(false) is not called on success 
      // because the component will be unmounted after deletion
    }
  };

  /**
   * Handles toggle completion with loading state
   * @async
   * @function
   * @returns {Promise<void>}
   */
  const handleCompletionToggle = async () => {
    setIsTogglingCompletion(true);
    
    try {
      await onToggleComplete();
    } catch (error) {
      console.error('Error toggling task completion:', error);
    } finally {
      setIsTogglingCompletion(false);
    }
  };

  /**
   * Handles task editing initiation
   * @function
   * @returns {void}
   */
  const handleTaskEditStart = () => {
    onEdit();
  };

  // ===== COMPUTED VALUES =====

  /**
   * Determines if any operation is currently in progress
   * @computed
   * @returns {boolean}
   */
  const isOperationInProgress = isDeletingTask || isTogglingCompletion;

  /**
   * Generates CSS classes for the task item based on its state
   * @computed
   * @returns {string}
   */
  const taskItemClasses = [
    'task-item',
    task.completed ? 'completed' : 'pending',
    isDeletingTask ? 'deleting' : '',
    isTogglingCompletion ? 'toggling' : ''
  ].filter(Boolean).join(' ');

  /**
   * Generates CSS classes for the task title based on completion status
   * @computed
   * @returns {string}
   */
  const taskTitleClasses = [
    'task-title',
    task.completed ? 'strikethrough' : ''
  ].filter(Boolean).join(' ');

  // ===== COMPONENT RENDER =====
  
  return (
    <div className={taskItemClasses}>
      <div className="task-content">
        
        {/* Task Header with Checkbox and Title */}
        <div className="task-header">
          <div className="checkbox-container">
            <input
              type="checkbox"
              id={`task-checkbox-${task.id}`}
              checked={task.completed}
              onChange={handleCompletionToggle}
              className="task-checkbox"
              disabled={isOperationInProgress}
              aria-label={`Mark task "${task.title}" as ${task.completed ? 'incomplete' : 'complete'}`}
            />
            <label 
              htmlFor={`task-checkbox-${task.id}`} 
              className="checkbox-label"
            >
              <span className="checkmark" aria-hidden="true">✓</span>
            </label>
          </div>
          
          <h3 className={taskTitleClasses}>
            {task.title}
          </h3>
          
          <div className="task-status">
            <span 
              className={`status-badge ${task.completed ? 'completed' : 'pending'}`}
              aria-label={`Task status: ${task.completed ? 'Completed' : 'Pending'}`}
            >
              {task.completed ? 'Completed' : 'Pending'}
            </span>
          </div>
        </div>

        {/* Task Description */}
        {task.description && (
          <div className="task-description-container">
            <p className="task-description">
              {task.description}
            </p>
          </div>
        )}

        {/* Task Meta Information */}
        <div className="task-meta">
          <div className="task-dates">
            <span className="date-info created-date">
              <span className="date-label">Created:</span>
              <span className="date-value">{formatDate(task.createdAt)}</span>
            </span>
            
            {task.updatedAt !== task.createdAt && (
              <span className="date-info updated-date">
                <span className="date-label">Updated:</span>
                <span className="date-value">{formatDate(task.updatedAt)}</span>
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Task Action Buttons */}
      <div className="task-actions">
        <button
          onClick={handleTaskEditStart}
          className="action-btn edit-btn"
          title={`Edit task: ${task.title}`}
          disabled={isOperationInProgress}
          aria-label={`Edit task "${task.title}"`}
        >
          <span className="btn-icon" aria-hidden="true">✏️</span>
          <span className="btn-text">Edit</span>
        </button>
        
        <button
          onClick={handleTaskDeletion}
          className="action-btn delete-btn"
          title={`Delete task: ${task.title}`}
          disabled={isOperationInProgress}
          aria-label={`Delete task "${task.title}"`}
        >
          <span className="btn-icon" aria-hidden="true">
            {isDeletingTask ? '⏳' : '🗑️'}
          </span>
          <span className="btn-text">
            {isDeletingTask ? 'Deleting...' : 'Delete'}
          </span>
        </button>
      </div>
    </div>
  );
};

export default TaskItem;