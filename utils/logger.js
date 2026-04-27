/**
 * Logger Utility
 * Provides consistent logging throughout the application
 * Includes timestamps and log levels
 */

const config = require('../config/environment');

const LOG_LEVELS = {
  error: 0,
  warn: 1,
  info: 2,
  debug: 3
};

const currentLogLevel = LOG_LEVELS[config.LOG_LEVEL] || LOG_LEVELS.info;

const logger = {
  error: (message, error = null) => {
    console.error(`[ERROR] ${new Date().toISOString()} - ${message}`);
    if (error) console.error(error);
  },

  warn: (message) => {
    if (currentLogLevel >= LOG_LEVELS.warn) {
      console.warn(`[WARN] ${new Date().toISOString()} - ${message}`);
    }
  },

  info: (message) => {
    if (currentLogLevel >= LOG_LEVELS.info) {
      console.log(`[INFO] ${new Date().toISOString()} - ${message}`);
    }
  },

  debug: (message, data = null) => {
    if (currentLogLevel >= LOG_LEVELS.debug) {
      console.log(`[DEBUG] ${new Date().toISOString()} - ${message}`);
      if (data) console.log(data);
    }
  }
};

module.exports = logger;
