/**
 * Date utilities for Task Tracker application
 * Provides date formatting and manipulation functions
 * 
 * @module dateUtils
 * @author Task Tracker Team
 * @version 1.0.0
 */

// ===== CONSTANTS =====

/** @constant {number} Milliseconds in one minute */
const MILLISECONDS_PER_MINUTE = 60000;

/** @constant {number} Milliseconds in one hour */
const MILLISECONDS_PER_HOUR = 3600000;

/** @constant {number} Milliseconds in one day */
const MILLISECONDS_PER_DAY = 86400000;

/** @constant {number} Days in one week */
const DAYS_PER_WEEK = 7;

// ===== VALIDATION FUNCTIONS =====

/**
 * Validates if a given date string is valid
 * @function
 * @param {string} dateString - The date string to validate
 * @returns {boolean} True if date is valid, false otherwise
 * 
 * @example
 * isValidDateString('2024-12-05T10:30:00Z'); // true
 * isValidDateString('invalid-date'); // false
 */
export const isValidDateString = (dateString) => {
  if (!dateString || typeof dateString !== 'string') {
    return false;
  }
  
  const date = new Date(dateString);
  return !isNaN(date.getTime());
};

// ===== RELATIVE TIME FUNCTIONS =====

/**
 * Formats a date string into a human-readable relative time format
 * Shows relative time for recent dates, formatted date for older ones
 * 
 * @function
 * @param {string} dateString - ISO date string to format
 * @returns {string} Formatted date string (e.g., "2 hours ago", "Dec 5, 2024")
 * @throws {Error} When date string is invalid
 * 
 * @example
 * formatDate('2024-12-05T10:30:00Z'); // "2 hours ago" (if current time is 12:30)
 * formatDate('2024-11-01T10:30:00Z'); // "Nov 1, 2024"
 */
export const formatDate = (dateString) => {
  try {
    if (!isValidDateString(dateString)) {
      throw new Error('Invalid date string provided');
    }

    const targetDate = new Date(dateString);
    const currentDate = new Date();
    const timeDifferenceMs = currentDate - targetDate;
    
    // Handle future dates
    if (timeDifferenceMs < 0) {
      return formatDateForDisplay(targetDate);
    }

    const minutesDifference = Math.floor(timeDifferenceMs / MILLISECONDS_PER_MINUTE);
    const hoursDifference = Math.floor(timeDifferenceMs / MILLISECONDS_PER_HOUR);
    const daysDifference = Math.floor(timeDifferenceMs / MILLISECONDS_PER_DAY);

    // Return relative time for recent dates
    if (minutesDifference < 1) {
      return 'Just now';
    } else if (minutesDifference < 60) {
      return `${minutesDifference} min${minutesDifference > 1 ? 's' : ''} ago`;
    } else if (hoursDifference < 24) {
      return `${hoursDifference} hour${hoursDifference > 1 ? 's' : ''} ago`;
    } else if (daysDifference < DAYS_PER_WEEK) {
      return `${daysDifference} day${daysDifference > 1 ? 's' : ''} ago`;
    }
    
    // Return formatted date for older dates
    return formatDateForDisplay(targetDate);
  } catch (error) {
    console.error('Error formatting date:', error);
    return 'Invalid date';
  }
};

/**
 * Formats a date object for display in a consistent format
 * @function
 * @param {Date} dateObject - The date object to format
 * @returns {string} Formatted date string
 * 
 * @example
 * formatDateForDisplay(new Date('2024-12-05')); // "Dec 5, 2024, 10:30 AM"
 */
const formatDateForDisplay = (dateObject) => {
  return dateObject.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
};

// ===== FORM INPUT FUNCTIONS =====

/**
 * Formats a date string for use in HTML datetime-local input fields
 * @function
 * @param {string} dateString - ISO date string to format
 * @returns {string} Formatted date string for datetime-local inputs (YYYY-MM-DDTHH:mm)
 * @throws {Error} When date string is invalid
 * 
 * @example
 * formatDateForInput('2024-12-05T10:30:00Z'); // "2024-12-05T10:30"
 */
export const formatDateForInput = (dateString) => {
  try {
    if (!isValidDateString(dateString)) {
      throw new Error('Invalid date string provided');
    }

    const date = new Date(dateString);
    return date.toISOString().slice(0, 16); // Format: YYYY-MM-DDTHH:mm
  } catch (error) {
    console.error('Error formatting date for input:', error);
    return '';
  }
};

// ===== COMPARISON FUNCTIONS =====

/**
 * Checks if two date strings represent the same day
 * @function
 * @param {string} firstDateString - First date string to compare
 * @param {string} secondDateString - Second date string to compare
 * @returns {boolean} True if both dates are on the same day, false otherwise
 * 
 * @example
 * isSameDay('2024-12-05T10:30:00Z', '2024-12-05T15:45:00Z'); // true
 * isSameDay('2024-12-05T10:30:00Z', '2024-12-06T10:30:00Z'); // false
 */
export const isSameDay = (firstDateString, secondDateString) => {
  try {
    if (!isValidDateString(firstDateString) || !isValidDateString(secondDateString)) {
      return false;
    }

    const firstDate = new Date(firstDateString);
    const secondDate = new Date(secondDateString);
    
    return (
      firstDate.getFullYear() === secondDate.getFullYear() &&
      firstDate.getMonth() === secondDate.getMonth() &&
      firstDate.getDate() === secondDate.getDate()
    );
  } catch (error) {
    console.error('Error comparing dates:', error);
    return false;
  }
};

/**
 * Checks if a date string represents today
 * @function
 * @param {string} dateString - Date string to check
 * @returns {boolean} True if date is today, false otherwise
 * 
 * @example
 * isToday(new Date().toISOString()); // true
 * isToday('2024-01-01T10:30:00Z'); // false (assuming today is not Jan 1, 2024)
 */
export const isToday = (dateString) => {
  const today = new Date().toISOString();
  return isSameDay(dateString, today);
};

// ===== UTILITY FUNCTIONS =====

/**
 * Gets the current timestamp as an ISO string
 * @function
 * @returns {string} Current timestamp in ISO format
 * 
 * @example
 * getCurrentTimestamp(); // "2024-12-05T12:30:45.123Z"
 */
export const getCurrentTimestamp = () => {
  return new Date().toISOString();
};

/**
 * Calculates the difference between two dates in various units
 * @function
 * @param {string} startDateString - Start date string
 * @param {string} endDateString - End date string
 * @returns {Object} Object containing time differences in various units
 * @throws {Error} When date strings are invalid
 * 
 * @example
 * const diff = getTimeDifference('2024-12-05T10:00:00Z', '2024-12-05T12:30:00Z');
 * // { minutes: 150, hours: 2.5, days: 0.104, milliseconds: 9000000 }
 */
export const getTimeDifference = (startDateString, endDateString) => {
  try {
    if (!isValidDateString(startDateString) || !isValidDateString(endDateString)) {
      throw new Error('Invalid date strings provided');
    }

    const startDate = new Date(startDateString);
    const endDate = new Date(endDateString);
    const differenceMs = Math.abs(endDate - startDate);

    return {
      milliseconds: differenceMs,
      minutes: differenceMs / MILLISECONDS_PER_MINUTE,
      hours: differenceMs / MILLISECONDS_PER_HOUR,
      days: differenceMs / MILLISECONDS_PER_DAY
    };
  } catch (error) {
    console.error('Error calculating time difference:', error);
    throw error;
  }
};

/**
 * Adds a specified number of days to a date string
 * @function
 * @param {string} dateString - Original date string
 * @param {number} daysToAdd - Number of days to add (can be negative to subtract)
 * @returns {string} New date string with days added
 * @throws {Error} When date string is invalid or days is not a number
 * 
 * @example
 * addDays('2024-12-05T10:30:00Z', 3); // "2024-12-08T10:30:00.000Z"
 * addDays('2024-12-05T10:30:00Z', -1); // "2024-12-04T10:30:00.000Z"
 */
export const addDays = (dateString, daysToAdd) => {
  try {
    if (!isValidDateString(dateString)) {
      throw new Error('Invalid date string provided');
    }

    if (typeof daysToAdd !== 'number' || isNaN(daysToAdd)) {
      throw new Error('Days to add must be a valid number');
    }

    const date = new Date(dateString);
    date.setDate(date.getDate() + daysToAdd);
    
    return date.toISOString();
  } catch (error) {
    console.error('Error adding days to date:', error);
    throw error;
  }
};

// ===== SORTING FUNCTIONS =====

/**
 * Sorts an array of objects by date property
 * @function
 * @param {Array<Object>} objectsArray - Array of objects to sort
 * @param {string} datePropertyName - Name of the date property to sort by
 * @param {string} [sortDirection='desc'] - Sort direction: 'asc' or 'desc'
 * @returns {Array<Object>} Sorted array of objects
 * 
 * @example
 * const tasks = [{ createdAt: '2024-12-01' }, { createdAt: '2024-12-05' }];
 * sortByDate(tasks, 'createdAt', 'desc'); // [{ createdAt: '2024-12-05' }, { createdAt: '2024-12-01' }]
 */
export const sortByDate = (objectsArray, datePropertyName, sortDirection = 'desc') => {
  try {
    if (!Array.isArray(objectsArray)) {
      throw new Error('First parameter must be an array');
    }

    if (typeof datePropertyName !== 'string') {
      throw new Error('Date property name must be a string');
    }

    return [...objectsArray].sort((firstObject, secondObject) => {
      const firstDate = new Date(firstObject[datePropertyName]);
      const secondDate = new Date(secondObject[datePropertyName]);
      
      if (sortDirection === 'asc') {
        return firstDate - secondDate;
      } else {
        return secondDate - firstDate;
      }
    });
  } catch (error) {
    console.error('Error sorting by date:', error);
    return objectsArray;
  }
};