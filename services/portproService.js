/**
 * PortPro TMS Service
 * Handles all interactions with PortPro API
 * Docs: Contact PortPro for API documentation
 */

const axios = require('axios');
const config = require('../config/environment');
const logger = require('../utils/logger');
const { handleExternalAPIError } = require('../utils/errorHandler');

/**
 * Create a formatted service error for PortPro API failures
 */
function createPortProError(message, originalError = null) {
  const error = new Error(message);
  error.service = 'PortPro';
  error.code = 'SERVICE_UNAVAILABLE';
  error.details = 'Please contact admin to verify PortPro API credentials and connectivity';
  error.originalError = originalError;
  return error;
}

/**
 * Get all loads from PortPro
 * @param {Object} filters - Filter options (customerId, status, dateRange)
 * @returns {Promise<Array>} - Array of loads
 */
async function getLoads(filters = {}) {
  try {
    if (!config.PORTPRO.API_KEY) {
      throw createPortProError('PortPro API key not configured');
    }

    // Real API call
    const params = {
      api_key: config.PORTPRO.API_KEY,
      ...filters
    };

    const response = await axios.get(
      `${config.PORTPRO.BASE_URL}/loads`,
      { params }
    );

    return response.data.loads || [];
  } catch (error) {
    if (error.service === 'PortPro') {
      logger.error(`PortPro API unavailable: ${error.message}`);
      throw error;
    }

    const { statusCode, message } = handleExternalAPIError(error);
    logger.error(`Failed to fetch loads from PortPro: ${message}`, error);
    throw createPortProError(`Failed to fetch loads: ${message}`, error);
  }
}

/**
 * Get unbilled loads
 * @param {Object} filters - Filter options (daysUnbilled, customerId)
 * @returns {Promise<Array>} - Array of unbilled loads
 */
async function getUnbilledLoads(filters = {}) {
  try {
    if (!config.PORTPRO.API_KEY) {
      throw createPortProError('PortPro API key not configured');
    }

    // Real API call
    const params = {
      api_key: config.PORTPRO.API_KEY,
      billing_status: 'unbilled',
      ...filters
    };

    const response = await axios.get(
      `${config.PORTPRO.BASE_URL}/loads`,
      { params }
    );

    return response.data.loads || [];
  } catch (error) {
    if (error.service === 'PortPro') {
      logger.error(`PortPro API unavailable: ${error.message}`);
      throw error;
    }

    const { statusCode, message } = handleExternalAPIError(error);
    logger.error(`Failed to fetch unbilled loads from PortPro: ${message}`, error);
    throw createPortProError(`Failed to fetch unbilled loads: ${message}`, error);
  }
}

/**
 * Get all customers from PortPro
 * @returns {Promise<Array>} - Array of customers
 */
async function getCustomers() {
  try {
    if (!config.PORTPRO.API_KEY) {
      throw createPortProError('PortPro API key not configured');
    }

    // Real API call
    const response = await axios.get(
      `${config.PORTPRO.BASE_URL}/customers`,
      {
        params: { api_key: config.PORTPRO.API_KEY }
      }
    );

    return response.data.customers || [];
  } catch (error) {
    if (error.service === 'PortPro') {
      logger.error(`PortPro API unavailable: ${error.message}`);
      throw error;
    }

    const { statusCode, message } = handleExternalAPIError(error);
    logger.error(`Failed to fetch customers from PortPro: ${message}`, error);
    throw createPortProError(`Failed to fetch customers: ${message}`, error);
  }
}

/**
 * Get customer details
 * @param {string} customerId - Customer ID
 * @returns {Promise<Object>} - Customer details
 */
async function getCustomer(customerId) {
  try {
    if (!config.PORTPRO.API_KEY) {
      throw createPortProError('PortPro API key not configured');
    }

    // Real API call
    const response = await axios.get(
      `${config.PORTPRO.BASE_URL}/customers/${customerId}`,
      {
        params: { api_key: config.PORTPRO.API_KEY }
      }
    );

    return response.data;
  } catch (error) {
    if (error.service === 'PortPro') {
      logger.error(`PortPro API unavailable: ${error.message}`);
      throw error;
    }

    const { statusCode, message } = handleExternalAPIError(error);
    logger.error(`Failed to fetch customer ${customerId} from PortPro: ${message}`, error);
    throw createPortProError(`Failed to fetch customer: ${message}`, error);
  }
}

/**
 * Get revenue analysis by customer
 * @param {Object} params - Date range and filter options
 * @returns {Promise<Array>} - Revenue by customer
 */
async function getRevenueByCustomer(params = {}) {
  try {
    if (!config.PORTPRO.API_KEY) {
      throw createPortProError('PortPro API key not configured');
    }

    // Real API call
    const response = await axios.get(
      `${config.PORTPRO.BASE_URL}/reports/revenue-by-customer`,
      {
        params: {
          api_key: config.PORTPRO.API_KEY,
          ...params
        }
      }
    );

    return response.data.data || [];
  } catch (error) {
    if (error.service === 'PortPro') {
      logger.error(`PortPro API unavailable: ${error.message}`);
      throw error;
    }

    const { statusCode, message } = handleExternalAPIError(error);
    logger.error(`Failed to fetch revenue analysis from PortPro: ${message}`, error);
    throw createPortProError(`Failed to fetch revenue analysis: ${message}`, error);
  }
}

/**
 * Get load status distribution
 * @returns {Promise<Object>} - Count of loads by status
 */
async function getLoadStatusDistribution() {
  try {
    if (!config.PORTPRO.API_KEY) {
      throw createPortProError('PortPro API key not configured');
    }

    // Real API call
    const response = await axios.get(
      `${config.PORTPRO.BASE_URL}/reports/load-status`,
      {
        params: { api_key: config.PORTPRO.API_KEY }
      }
    );

    return response.data;
  } catch (error) {
    if (error.service === 'PortPro') {
      logger.error(`PortPro API unavailable: ${error.message}`);
      throw error;
    }

    const { statusCode, message } = handleExternalAPIError(error);
    logger.error(`Failed to fetch load status distribution from PortPro: ${message}`, error);
    throw createPortProError(`Failed to fetch load status distribution: ${message}`, error);
  }
}

/**
 * Update load status
 * @param {string} loadId - Load ID
 * @param {string} status - New status
 * @param {string} notes - Optional notes
 * @returns {Promise<Object>} - Updated load
 */
async function updateLoadStatus(loadId, status, notes = '') {
  try {
    if (!config.PORTPRO.API_KEY) {
      throw createPortProError('PortPro API key not configured');
    }

    // Real API call
    const response = await axios.put(
      `${config.PORTPRO.BASE_URL}/loads/${loadId}`,
      { status, notes },
      {
        params: { api_key: config.PORTPRO.API_KEY }
      }
    );

    return response.data;
  } catch (error) {
    if (error.service === 'PortPro') {
      logger.error(`PortPro API unavailable: ${error.message}`);
      throw error;
    }

    const { statusCode, message } = handleExternalAPIError(error);
    logger.error(`Failed to update load status in PortPro: ${message}`, error);
    throw createPortProError(`Failed to update load status: ${message}`, error);
  }
}

/**
 * Check if PortPro connection is valid
 * @returns {Promise<Boolean>}
 */
async function isConnected() {
  try {
    if (useMockData) {
      return true;
    }

    // Try a simple API call
    const response = await axios.get(
      `${config.PORTPRO.BASE_URL}/customers`,
      {
        params: { api_key: config.PORTPRO.API_KEY }
      }
    );

    return response.status === 200;
  } catch (error) {
    logger.debug('PortPro connection check failed', error.message);
    return false;
  }
}

module.exports = {
  getLoads,
  getUnbilledLoads,
  getCustomers,
  getCustomer,
  getRevenueByCustomer,
  getLoadStatusDistribution,
  updateLoadStatus,
  isConnected
};
