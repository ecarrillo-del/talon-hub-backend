/**
 * Error Handler Utility
 * Standardizes error responses across the API
 */

const logger = require('./logger');

/**
 * Sends a standardized error response
 * @param {Object} res - Express response object
 * @param {number} statusCode - HTTP status code
 * @param {string} message - Error message
 * @param {Error} error - Optional error object for logging
 */
function sendError(res, statusCode, message, error = null) {
  if (error) {
    logger.error(message, error);
  }

  // Check if error has service-specific properties
  const errorResponse = {
    success: false,
    error: {
      message,
      timestamp: new Date().toISOString()
    }
  };

  // Add service error details if available
  if (error && error.service) {
    errorResponse.error.code = error.code || 'SERVICE_UNAVAILABLE';
    errorResponse.error.service = error.service;
    if (error.details) {
      errorResponse.error.details = error.details;
    }
  }

  // Add development details
  if (process.env.NODE_ENV === 'development' && error) {
    errorResponse.error.debugInfo = error.message;
  }

  return res.status(statusCode).json(errorResponse);
}

/**
 * Handles errors from external API calls
 * @param {Error} error - The error from axios or external service
 * @returns {Object} - Standardized error object
 */
function handleExternalAPIError(error) {
  if (error.response) {
    // API responded with error status
    return {
      statusCode: error.response.status,
      message: `External API error: ${error.response.statusText}`,
      error
    };
  } else if (error.request) {
    // Request was made but no response
    return {
      statusCode: 503,
      message: 'External service unavailable - no response received',
      error
    };
  } else {
    // Other error
    return {
      statusCode: 500,
      message: 'Internal server error',
      error
    };
  }
}

/**
 * Async error wrapper to catch errors in route handlers
 * Usage: router.get('/path', asyncHandler(async (req, res) => { ... }))
 */
function asyncHandler(fn) {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch((error) => {
      // Handle service-specific errors
      if (error.service) {
        const statusCode = error.statusCode || 503;
        return sendError(res, statusCode, error.message, error);
      }
      // Pass other errors to next middleware
      next(error);
    });
  };
}

module.exports = {
  sendError,
  handleExternalAPIError,
  asyncHandler
};
