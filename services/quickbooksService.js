/**
 * QuickBooks Online Service
 * Handles all interactions with QuickBooks API
 * Docs: https://developer.intuit.com/app/developer/qbo/docs/api/accounting/most-used/invoice
 */

const axios = require('axios');
const config = require('../config/environment');
const logger = require('../utils/logger');
const { handleExternalAPIError } = require('../utils/errorHandler');

/**
 * Create a formatted service error for QuickBooks API failures
 */
function createQuickBooksError(message, originalError = null) {
  const error = new Error(message);
  error.service = 'QuickBooks';
  error.code = 'SERVICE_UNAVAILABLE';
  error.details = 'Please contact admin to verify QuickBooks API credentials and connectivity';
  error.originalError = originalError;
  return error;
}

/**
 * Get all invoices from QuickBooks
 * @param {Object} filters - Filter options (customerId, status, dateRange)
 * @returns {Promise<Array>} - Array of invoices
 */
async function getInvoices(filters = {}) {
  try {
    if (!config.QB.ACCESS_TOKEN || !config.QB.REALM_ID) {
      throw createQuickBooksError('QuickBooks API credentials not configured');
    }

    // Real API call
    const query = "select * from Invoice";
    const response = await axios.get(
      `${config.QB.BASE_URL}/v2/company/${config.QB.REALM_ID}/query`,
      {
        params: { query },
        headers: {
          'Authorization': `Bearer ${config.QB.ACCESS_TOKEN}`,
          'Accept': 'application/json'
        }
      }
    );

    return response.data.QueryResponse.Invoice || [];
  } catch (error) {
    if (error.service === 'QuickBooks') {
      logger.error(`QuickBooks API unavailable: ${error.message}`);
      throw error;
    }

    const { statusCode, message } = handleExternalAPIError(error);
    logger.error(`Failed to fetch invoices from QuickBooks: ${message}`, error);
    throw createQuickBooksError(`Failed to fetch invoices: ${message}`, error);
  }
}

/**
 * Get aging report from QuickBooks
 * Shows breakdown of receivables by age
 * @returns {Promise<Object>} - Aging report data
 */
async function getAgingReport() {
  try {
    if (!config.QB.ACCESS_TOKEN || !config.QB.REALM_ID) {
      throw createQuickBooksError('QuickBooks API credentials not configured');
    }

    // Real API call - would use a custom endpoint or calculate from invoices
    const invoices = await getInvoices();
    const today = new Date();

    const aging = {
      current: 0,
      days30: 0,
      days60: 0,
      days90: 0,
      over90: 0
    };

    invoices.forEach(invoice => {
      if (invoice.status !== 'paid') {
        const dueDate = new Date(invoice.dueDate);
        const daysOverdue = Math.floor((today - dueDate) / (1000 * 60 * 60 * 24));

        if (daysOverdue <= 0) aging.current += invoice.amount;
        else if (daysOverdue <= 30) aging.days30 += invoice.amount;
        else if (daysOverdue <= 60) aging.days60 += invoice.amount;
        else if (daysOverdue <= 90) aging.days90 += invoice.amount;
        else aging.over90 += invoice.amount;
      }
    });

    return aging;
  } catch (error) {
    if (error.service === 'QuickBooks') {
      logger.error(`QuickBooks API unavailable: ${error.message}`);
      throw error;
    }

    logger.error('Failed to fetch aging report from QuickBooks', error);
    throw createQuickBooksError(`Failed to fetch aging report: ${error.message}`, error);
  }
}

/**
 * Get cash flow summary from QuickBooks
 * @param {Object} params - Date range parameters (startDate, endDate)
 * @returns {Promise<Object>} - Cash flow summary
 */
async function getCashFlowSummary(params = {}) {
  try {
    if (!config.QB.ACCESS_TOKEN || !config.QB.REALM_ID) {
      throw createQuickBooksError('QuickBooks API credentials not configured');
    }

    // Real API call would generate cash flow statement
    logger.debug('Fetching real QB cash flow data');
    // This would call the actual QB endpoint
    throw createQuickBooksError('QuickBooks cash flow endpoint not fully implemented');
  } catch (error) {
    if (error.service === 'QuickBooks') {
      logger.error(`QuickBooks API unavailable: ${error.message}`);
      throw error;
    }

    logger.error('Failed to fetch cash flow summary from QuickBooks', error);
    throw createQuickBooksError(`Failed to fetch cash flow summary: ${error.message}`, error);
  }
}

/**
 * Get customer list from QuickBooks
 * @returns {Promise<Array>} - Array of customers
 */
async function getCustomers() {
  try {
    if (!config.QB.ACCESS_TOKEN || !config.QB.REALM_ID) {
      throw createQuickBooksError('QuickBooks API credentials not configured');
    }

    // Real API call
    const query = "select * from Customer";
    const response = await axios.get(
      `${config.QB.BASE_URL}/v2/company/${config.QB.REALM_ID}/query`,
      {
        params: { query },
        headers: {
          'Authorization': `Bearer ${config.QB.ACCESS_TOKEN}`,
          'Accept': 'application/json'
        }
      }
    );

    return response.data.QueryResponse.Customer || [];
  } catch (error) {
    if (error.service === 'QuickBooks') {
      logger.error(`QuickBooks API unavailable: ${error.message}`);
      throw error;
    }

    const { statusCode, message } = handleExternalAPIError(error);
    logger.error(`Failed to fetch customers from QuickBooks: ${message}`, error);
    throw createQuickBooksError(`Failed to fetch customers: ${message}`, error);
  }
}

/**
 * Record a payment in QuickBooks
 * @param {Object} paymentData - Payment details (invoiceId, amount, method, etc)
 * @returns {Promise<Object>} - Payment record confirmation
 */
async function recordPayment(paymentData) {
  try {
    if (!config.QB.ACCESS_TOKEN || !config.QB.REALM_ID) {
      throw createQuickBooksError('QuickBooks API credentials not configured');
    }

    // Real API call would create a payment in QB
    logger.debug('Recording real QB payment');
    // This would call the actual QB endpoint
    throw createQuickBooksError('QuickBooks payment recording endpoint not fully implemented');
  } catch (error) {
    if (error.service === 'QuickBooks') {
      logger.error(`QuickBooks API unavailable: ${error.message}`);
      throw error;
    }

    logger.error('Failed to record payment in QuickBooks', error);
    throw createQuickBooksError(`Failed to record payment: ${error.message}`, error);
  }
}

/**
 * Check if QB connection is valid
 * @returns {Promise<Boolean>}
 */
async function isConnected() {
  try {
    if (!config.QB.ACCESS_TOKEN || !config.QB.REALM_ID) {
      return false;
    }

    // Try a simple query to validate connection
    const response = await axios.get(
      `${config.QB.BASE_URL}/v2/company/${config.QB.REALM_ID}/query`,
      {
        params: { query: "select * from Account maxresults 1" },
        headers: {
          'Authorization': `Bearer ${config.QB.ACCESS_TOKEN}`,
          'Accept': 'application/json'
        }
      }
    );

    return response.status === 200;
  } catch (error) {
    logger.debug('QuickBooks connection check failed', error.message);
    return false;
  }
}

module.exports = {
  getInvoices,
  getAgingReport,
  getCashFlowSummary,
  getCustomers,
  recordPayment,
  isConnected
};
