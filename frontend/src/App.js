import React, { useState, useEffect } from 'react';
import TaskList from './components/TaskList';
import TaskForm from './components/TaskForm';
import { taskService } from './services/taskService';
import './assets/App.css';

/**
 * Main application component for Task Tracker
 * Manages global state and coordinates between components
 * 
 * Features:
 * - Task CRUD operations (Create, Read, Update, Delete)
 * - Filter by status (All, Completed, Pending)
 * - Dark/Light theme toggle with persistence
 * - Responsive design for all screen sizes
 * - Error handling and loading states
 * 
 * @component
 * @returns {JSX.Element} The main application component
 */
function App() {
  // ===== STATE MANAGEMENT =====
  
  /** @type {Array} Array of task objects */
  const [tasks, setTasks] = useState([]);
  
  /** @type {string} Current filter: 'all', 'pending', 'completed' */
  const [currentFilter, setCurrentFilter] = useState('all');
  
  /** @type {boolean} Loading state for task operations */
  const [isLoadingTasks, setIsLoadingTasks] = useState(true);
  
  /** @type {string|null} Current error message */
  const [errorMessage, setErrorMessage] = useState(null);
  
  /** @type {Object|null} Task currently being edited */
  const [taskBeingEdited, setTaskBeingEdited] = useState(null);
  
  /** @type {string} Current theme: 'dark' or 'light' */
  const [currentTheme, setCurrentTheme] = useState(() => {
    return localStorage.getItem('theme') || 'dark';
  });

  // ===== THEME MANAGEMENT =====
  
  /**
   * Applies theme to document and persists to localStorage
   * Runs whenever theme changes
   * @effect
   */
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', currentTheme);
    localStorage.setItem('theme', currentTheme);
  }, [currentTheme]);

  /**
   * Toggles between dark and light theme
   * @function
   * @returns {void}
   */
  const handleThemeToggle = () => {
    setCurrentTheme(previousTheme => previousTheme === 'dark' ? 'light' : 'dark');
  };

  // ===== TASK DATA MANAGEMENT =====
  
  /**
   * Loads tasks when component mounts or filter changes
   * @effect
   */
  useEffect(() => {
    loadTasksFromServer();
  }, [currentFilter]);

  /**
   * Fetches tasks from the backend API based on current filter
   * Handles loading state and error management
   * @async
   * @function
   * @returns {Promise<void>}
   */
  const loadTasksFromServer = async () => {
    try {
      setIsLoadingTasks(true);
      setErrorMessage(null);
      const fetchedTasks = await taskService.getAllTasks(currentFilter);
      setTasks(fetchedTasks);
    } catch (error) {
      setErrorMessage('Failed to load tasks. Please try again.');
      console.error('Error loading tasks:', error);
    } finally {
      setIsLoadingTasks(false);
    }
  };

  // ===== TASK CRUD OPERATIONS =====

  /**
   * Creates a new task and adds it to the task list
   * @async
   * @function
   * @param {Object} newTaskData - The task data to create
   * @param {string} newTaskData.title - The task title (required)
   * @param {string} newTaskData.description - The task description (optional)
   * @returns {Promise<boolean>} Success status of the operation
   */
  const handleTaskCreation = async (newTaskData) => {
    try {
      const createdTask = await taskService.createTask(newTaskData);
      setTasks(previousTasks => [createdTask, ...previousTasks]);
      return true;
    } catch (error) {
      setErrorMessage('Failed to create task. Please try again.');
      console.error('Error creating task:', error);
      return false;
    }
  };

  /**
   * Updates an existing task with new data
   * @async
   * @function
   * @param {Object} updatedTaskData - The updated task data
   * @param {string} updatedTaskData.id - The task ID
   * @param {string} updatedTaskData.title - The updated task title
   * @param {string} updatedTaskData.description - The updated task description
   * @returns {Promise<boolean>} Success status of the operation
   */
  const handleTaskUpdate = async (updatedTaskData) => {
    try {
      const updatedTask = await taskService.updateTask(updatedTaskData.id, updatedTaskData);
      setTasks(previousTasks => 
        previousTasks.map(task => 
          task.id === updatedTask.id ? updatedTask : task
        )
      );
      setTaskBeingEdited(null);
      return true;
    } catch (error) {
      setErrorMessage('Failed to update task. Please try again.');
      console.error('Error updating task:', error);
      return false;
    }
  };

  /**
   * Deletes a task from the task list
   * @async
   * @function
   * @param {string} taskId - The ID of the task to delete
   * @returns {Promise<void>}
   */
  const handleTaskDeletion = async (taskId) => {
    try {
      await taskService.deleteTask(taskId);
      setTasks(previousTasks => 
        previousTasks.filter(task => task.id !== taskId)
      );
    } catch (error) {
      setErrorMessage('Failed to delete task. Please try again.');
      console.error('Error deleting task:', error);
    }
  };

  /**
   * Toggles the completion status of a task
   * @async
   * @function
   * @param {string} taskId - The ID of the task to toggle
   * @returns {Promise<void>}
   */
  const handleTaskCompletionToggle = async (taskId) => {
    try {
      const taskToUpdate = tasks.find(task => task.id === taskId);
      if (!taskToUpdate) return;

      const updatedTask = await taskService.updateTask(taskId, {
        ...taskToUpdate,
        completed: !taskToUpdate.completed
      });

      setTasks(previousTasks => 
        previousTasks.map(task => 
          task.id === taskId ? updatedTask : task
        )
      );
    } catch (error) {
      setErrorMessage('Failed to update task status. Please try again.');
      console.error('Error toggling task completion:', error);
    }
  };

  // ===== TASK EDITING MANAGEMENT =====

  /**
   * Initiates editing mode for a specific task
   * @function
   * @param {Object} taskToEdit - The task object to edit
   * @returns {void}
   */
  const handleTaskEditStart = (taskToEdit) => {
    setTaskBeingEdited(taskToEdit);
  };

  /**
   * Cancels the current editing operation
   * Clears the editing state without saving changes
   * @function
   * @returns {void}
   */
  const handleTaskEditCancel = () => {
    setTaskBeingEdited(null);
  };

  // ===== FILTERING OPERATIONS =====

  /**
   * Updates the current task filter
   * @function
   * @param {string} newFilterValue - The new filter value ('all', 'pending', 'completed')
   * @returns {void}
   */
  const handleFilterChange = (newFilterValue) => {
    setCurrentFilter(newFilterValue);
  };

  // ===== ERROR MANAGEMENT =====

  /**
   * Dismisses the current error message
   * @function
   * @returns {void}
   */
  const handleErrorDismissal = () => {
    setErrorMessage(null);
  };

  // ===== COMPUTED VALUES =====

  /**
   * Calculates task statistics for display
   * @computed
   * @returns {Object} Task statistics object
   */
  const taskStatistics = {
    totalTasks: tasks.length,
    completedTasks: tasks.filter(task => task.completed).length,
    pendingTasks: tasks.filter(task => !task.completed).length
  };

  // ===== COMPONENT RENDER =====
  
  return (
    <div className="App">
      {/* Header Section */}
      <header className="app-header">
        <div className="header-content">
          <div className="header-main">
            <h1>📋 Task Tracker</h1>
            <p>Stay organized, stay productive</p>
          </div>
          <div className="theme-toggle">
            <button className="theme-btn" onClick={handleThemeToggle}>
              <span className="sun-icon">☀️</span>
              <span className="moon-icon">🌙</span>
            </button>
          </div>
        </div>

        {/* Task Statistics */}
        <div className="task-stats">
          <div className="stat">
            Total: {taskStatistics.totalTasks}
          </div>
          <div className="stat completed">
            Completed: {taskStatistics.completedTasks}
          </div>
          <div className="stat pending">
            Pending: {taskStatistics.pendingTasks}
          </div>
        </div>
      </header>

      {/* Error Display */}
      {errorMessage && (
        <div className="error-banner">
          <span className="error-message">{errorMessage}</span>
          <button 
            onClick={handleErrorDismissal}
            className="close-error"
            aria-label="Dismiss error"
          >
            ✕
          </button>
        </div>
      )}

      {/* Main Content */}
      <main className="app-main">
        <div className="app-content">
          {/* Task Form Section */}
          <section className="task-form-section">
            <TaskForm
              onSubmit={taskBeingEdited ? handleTaskUpdate : handleTaskCreation}
              isEditing={!!taskBeingEdited}
              editingTask={taskBeingEdited}
              onCancel={handleTaskEditCancel}
            />
          </section>

          {/* Task List Section */}
          <section className="task-list-section">
            <TaskList
              tasks={tasks}
              isLoading={isLoadingTasks}
              currentFilter={currentFilter}
              onFilterChange={handleFilterChange}
              onToggleComplete={handleTaskCompletionToggle}
              onEdit={handleTaskEditStart}
              onDelete={handleTaskDeletion}
            />
          </section>
        </div>
      </main>
    </div>
  );
}

export default App;