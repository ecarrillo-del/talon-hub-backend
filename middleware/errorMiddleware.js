/**
 * Express Error Handling Middleware
 * Catches errors from all route handlers and sends standardized responses
 */

const logger = require('../utils/logger');

/**
 * Main error handling middleware
 * Must be the last middleware registered in Express
 */
function errorHandler(err, req, res, next) {
  logger.error(`Error in ${req.method} ${req.path}`, err);

  // Set default status code and message
  let statusCode = err.statusCode || 500;
  let message = err.message || 'Internal server error';

  // Handle specific error types
  if (err.name === 'ValidationError') {
    statusCode = 400;
    message = 'Validation error: ' + err.message;
  } else if (err.name === 'UnauthorizedError') {
    statusCode = 401;
    message = 'Unauthorized access';
  } else if (err.name === 'NotFoundError') {
    statusCode = 404;
    message = 'Resource not found';
  }

  // Send response
  return res.status(statusCode).json({
    success: false,
    error: {
      message,
      timestamp: new Date().toISOString(),
      ...(process.env.NODE_ENV === 'development' && {
        stack: err.stack,
        details: err.message
      })
    }
  });
}

module.exports = errorHandler;
