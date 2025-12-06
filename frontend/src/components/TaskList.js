import React from 'react';
import TaskItem from './TaskItem';

/**
 * TaskList component displays a filtered list of tasks
 * Handles task display, filtering controls, and loading states
 */
const TaskList = ({ 
  tasks, 
  isLoading, 
  currentFilter,
  onFilterChange,
  onToggleComplete, 
  onEdit, 
  onDelete 
}) => {
  
  // Filter options configuration
  const FILTER_OPTIONS = [
    { value: 'all', label: 'ALL', description: 'Show all tasks' },
    { value: 'pending', label: 'PENDING', description: 'Show incomplete tasks' },
    { value: 'completed', label: 'COMPLETED', description: 'Show completed tasks' }
  ];

  // Event handlers
  const handleFilterButtonClick = (newFilterValue) => {
    onFilterChange(newFilterValue);
  };

  // Loading state render
  if (isLoading) {
    return (
      <div className="task-list-container">
        <div className="task-list loading">
          <div className="loading-spinner">
            <div className="spinner"></div>
            <p className="loading-text">Loading tasks...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="task-list-container">
      {/* Filter Controls Section */}
      <div className="filter-controls">
        <h2 className="filter-title">Tasks</h2>
        
        <div className="filter-buttons">
          {FILTER_OPTIONS.map((filterOption) => (
            <button
              key={filterOption.value}
              onClick={() => handleFilterButtonClick(filterOption.value)}
              className={`filter-btn ${
                currentFilter === filterOption.value ? 'active' : ''
              }`}
              title={filterOption.description}
              aria-pressed={currentFilter === filterOption.value}
            >
              {filterOption.label}
            </button>
          ))}
        </div>
      </div>

      {/* Task List Section */}
      <div className="task-list">
        {tasks.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-content">
              <span className="empty-state-icon">📝</span>
              <h3 className="empty-state-title">
                {currentFilter === 'all' 
                  ? 'No tasks yet' 
                  : `No ${currentFilter} tasks`
                }
              </h3>
              <p className="empty-state-description">
                {currentFilter === 'all'
                  ? 'Create your first task to get started!'
                  : `You have no ${currentFilter} tasks at the moment.`
                }
              </p>
            </div>
          </div>
        ) : (
          <>
            {tasks.map((task) => (
              <TaskItem
                key={task.id}
                task={task}
                onToggleComplete={() => onToggleComplete(task.id)}
                onEdit={() => onEdit(task)}
                onDelete={() => onDelete(task.id)}
              />
            ))}
          </>
        )}
      </div>
    </div>
  );
};

export default TaskList;