import axios from 'axios';

/**
 * TaskService - Handles all task-related API operations
 * Provides CRUD operations for tasks with proper error handling
 * 
 * @class TaskService
 */

// ===== API CONFIGURATION =====

/** @constant {string} Base API URL for task operations */
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

/** @constant {number} Request timeout in milliseconds */
const REQUEST_TIMEOUT = 10000;

/**
 * Axios instance configured for task API requests
 * @constant
 */
const taskApiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: REQUEST_TIMEOUT,
  headers: {
    'Content-Type': 'application/json',
  },
});

// ===== REQUEST/RESPONSE INTERCEPTORS =====

/**
 * Request interceptor for logging outgoing requests
 * @interceptor
 */
taskApiClient.interceptors.request.use(
  (requestConfig) => {
    console.log(`Making ${requestConfig.method.toUpperCase()} request to ${requestConfig.url}`);
    return requestConfig;
  },
  (requestError) => {
    console.error('Request error:', requestError);
    return Promise.reject(requestError);
  }
);

/**
 * Response interceptor for centralized error handling
 * @interceptor
 */
taskApiClient.interceptors.response.use(
  (response) => {
    return response;
  },
  (responseError) => {
    console.error('API Error:', responseError.response?.data || responseError.message);
    
    // Handle specific HTTP status codes
    if (responseError.response?.status === 404) {
      throw new Error('Resource not found');
    } else if (responseError.response?.status === 400) {
      throw new Error(responseError.response.data.error || 'Bad request');
    } else if (responseError.response?.status >= 500) {
      throw new Error('Server error. Please try again later.');
    } else if (responseError.code === 'ECONNREFUSED' || responseError.code === 'NETWORK_ERROR') {
      throw new Error('Unable to connect to server. Please check if the server is running.');
    }
    
    throw new Error(responseError.response?.data?.error || 'An unexpected error occurred');
  }
);

// ===== TASK API OPERATIONS =====

/**
 * TaskService class containing all task-related API methods
 * @class
 */
class TaskService {
  
  /**
   * Retrieves all tasks with optional filtering
   * @async
   * @method
   * @param {string} filterStatus - Filter status: 'all', 'pending', 'completed'
   * @returns {Promise<Array>} Array of task objects
   * @throws {Error} When API request fails
   * 
   * @example
   * const allTasks = await taskService.getAllTasks('all');
   * const pendingTasks = await taskService.getAllTasks('pending');
   */
  async getAllTasks(filterStatus = 'all') {
    try {
      const queryParams = filterStatus !== 'all' ? `?status=${filterStatus}` : '';
      const response = await taskApiClient.get(`/tasks${queryParams}`);
      
      // Ensure we return an array even if response is malformed
      return Array.isArray(response.data) ? response.data : [];
    } catch (error) {
      console.error('Error fetching tasks:', error);
      throw error;
    }
  }

  /**
   * Retrieves a single task by ID
   * @async
   * @method
   * @param {string} taskId - The unique identifier for the task
   * @returns {Promise<Object>} The task object
   * @throws {Error} When task not found or API request fails
   * 
   * @example
   * const task = await taskService.getTaskById('task-123');
   */
  async getTaskById(taskId) {
    try {
      if (!taskId) {
        throw new Error('Task ID is required');
      }

      const response = await taskApiClient.get(`/tasks/${taskId}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching task ${taskId}:`, error);
      throw error;
    }
  }

  /**
   * Creates a new task
   * @async
   * @method
   * @param {Object} newTaskData - The task data to create
   * @param {string} newTaskData.title - The task title (required)
   * @param {string} [newTaskData.description] - The task description (optional)
   * @returns {Promise<Object>} The created task object with ID and timestamps
   * @throws {Error} When validation fails or API request fails
   * 
   * @example
   * const newTask = await taskService.createTask({
   *   title: 'Complete project documentation',
   *   description: 'Write comprehensive API documentation'
   * });
   */
  async createTask(newTaskData) {
    try {
      // Validate required fields
      if (!newTaskData || !newTaskData.title?.trim()) {
        throw new Error('Task title is required');
      }

      // Prepare task data
      const taskToCreate = {
        title: newTaskData.title.trim(),
        description: newTaskData.description?.trim() || '',
        completed: false
      };

      const response = await taskApiClient.post('/tasks', taskToCreate);
      return response.data;
    } catch (error) {
      console.error('Error creating task:', error);
      throw error;
    }
  }

  /**
   * Updates an existing task
   * @async
   * @method
   * @param {string} taskId - The unique identifier for the task
   * @param {Object} updatedTaskData - The updated task data
   * @param {string} [updatedTaskData.title] - The updated task title
   * @param {string} [updatedTaskData.description] - The updated task description
   * @param {boolean} [updatedTaskData.completed] - The completion status
   * @returns {Promise<Object>} The updated task object
   * @throws {Error} When task not found, validation fails, or API request fails
   * 
   * @example
   * const updatedTask = await taskService.updateTask('task-123', {
   *   title: 'Updated task title',
   *   completed: true
   * });
   */
  async updateTask(taskId, updatedTaskData) {
    try {
      // Validate inputs
      if (!taskId) {
        throw new Error('Task ID is required');
      }

      if (!updatedTaskData || typeof updatedTaskData !== 'object') {
        throw new Error('Updated task data is required');
      }

      // Validate title if provided
      if (updatedTaskData.title !== undefined && !updatedTaskData.title?.trim()) {
        throw new Error('Task title cannot be empty');
      }

      // Prepare update data (only include provided fields)
      const updatePayload = {};
      
      if (updatedTaskData.title !== undefined) {
        updatePayload.title = updatedTaskData.title.trim();
      }
      
      if (updatedTaskData.description !== undefined) {
        updatePayload.description = updatedTaskData.description.trim();
      }
      
      if (updatedTaskData.completed !== undefined) {
        updatePayload.completed = Boolean(updatedTaskData.completed);
      }

      const response = await taskApiClient.put(`/tasks/${taskId}`, updatePayload);
      return response.data;
    } catch (error) {
      console.error(`Error updating task ${taskId}:`, error);
      throw error;
    }
  }

  /**
   * Deletes a task permanently
   * @async
   * @method
   * @param {string} taskId - The unique identifier for the task to delete
   * @returns {Promise<void>}
   * @throws {Error} When task not found or API request fails
   * 
   * @example
   * await taskService.deleteTask('task-123');
   */
  async deleteTask(taskId) {
    try {
      if (!taskId) {
        throw new Error('Task ID is required');
      }

      await taskApiClient.delete(`/tasks/${taskId}`);
      console.log(`Task ${taskId} deleted successfully`);
    } catch (error) {
      console.error(`Error deleting task ${taskId}:`, error);
      throw error;
    }
  }

  /**
   * Toggles the completion status of a task
   * @async
   * @method
   * @param {string} taskId - The unique identifier for the task
   * @returns {Promise<Object>} The updated task object
   * @throws {Error} When task not found or API request fails
   * 
   * @example
   * const toggledTask = await taskService.toggleTaskCompletion('task-123');
   */
  async toggleTaskCompletion(taskId) {
    try {
      if (!taskId) {
        throw new Error('Task ID is required');
      }

      // First, get the current task to know its completion status
      const currentTask = await this.getTaskById(taskId);
      
      // Toggle the completion status
      const updatedTask = await this.updateTask(taskId, {
        completed: !currentTask.completed
      });

      return updatedTask;
    } catch (error) {
      console.error(`Error toggling completion for task ${taskId}:`, error);
      throw error;
    }
  }

  /**
   * Bulk deletes multiple tasks
   * @async
   * @method
   * @param {Array<string>} taskIds - Array of task IDs to delete
   * @returns {Promise<Object>} Summary of deletion results
   * @throws {Error} When API request fails
   * 
   * @example
   * const result = await taskService.bulkDeleteTasks(['task-1', 'task-2', 'task-3']);
   * console.log(`Deleted ${result.successCount} tasks, ${result.failureCount} failed`);
   */
  async bulkDeleteTasks(taskIds) {
    try {
      if (!Array.isArray(taskIds) || taskIds.length === 0) {
        throw new Error('Task IDs array is required and cannot be empty');
      }

      const deletionResults = await Promise.allSettled(
        taskIds.map(taskId => this.deleteTask(taskId))
      );

      const successCount = deletionResults.filter(result => result.status === 'fulfilled').length;
      const failureCount = deletionResults.filter(result => result.status === 'rejected').length;

      return {
        successCount,
        failureCount,
        totalRequested: taskIds.length
      };
    } catch (error) {
      console.error('Error in bulk delete operation:', error);
      throw error;
    }
  }
}

// ===== SERVICE INSTANCE EXPORT =====

/**
 * Singleton instance of TaskService
 * @constant {TaskService}
 */
export const taskService = new TaskService();

/**
 * TaskService class export for advanced usage
 * @export {TaskService}
 */
export { TaskService };