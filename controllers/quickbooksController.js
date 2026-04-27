/**
 * QuickBooks Controller
 * Handles /api/quickbooks endpoints
 * Returns invoices, aging reports, and cash flow data
 * NOTE: All endpoints require active QuickBooks Online OAuth connection
 */

const logger = require('../utils/logger');
const { asyncHandler } = require('../utils/errorHandler');

/**
 * GET /api/quickbooks
 * Returns summary of QuickBooks data
 * NOTE: Requires active QuickBooks OAuth connection
 */
const getQuickBooksData = asyncHandler(async (req, res) => {
  logger.error('QuickBooks data request made but QuickBooks API not connected');

  return res.status(503).json({
    success: false,
    error: {
      code: 'QUICKBOOKS_NOT_CONNECTED',
      message: 'QuickBooks Online API is not connected',
      details: 'QuickBooks data requires active OAuth connection. Please contact administrator to complete QuickBooks authentication.',
      action: 'Contact admin to set up QuickBooks OAuth connection'
    },
    timestamp: new Date().toISOString()
  });
});

/**
 * GET /api/quickbooks/invoices
 * Returns invoices with optional filtering
 * NOTE: Requires active QuickBooks OAuth connection
 */
const getInvoices = asyncHandler(async (req, res) => {
  logger.error('QuickBooks invoices request made but QuickBooks API not connected');

  return res.status(503).json({
    success: false,
    error: {
      code: 'QUICKBOOKS_NOT_CONNECTED',
      message: 'QuickBooks Online API is not connected',
      details: 'Invoice data requires active OAuth connection to QuickBooks. Please contact administrator to complete QuickBooks authentication.',
      action: 'Contact admin to set up QuickBooks OAuth connection'
    },
    timestamp: new Date().toISOString()
  });
});

/**
 * GET /api/quickbooks/aging
 * Returns accounts receivable aging report
 * NOTE: Requires active QuickBooks OAuth connection
 */
const getAging = asyncHandler(async (req, res) => {
  logger.error('QuickBooks aging report request made but QuickBooks API not connected');

  return res.status(503).json({
    success: false,
    error: {
      code: 'QUICKBOOKS_NOT_CONNECTED',
      message: 'QuickBooks Online API is not connected',
      details: 'Aging report requires active OAuth connection to QuickBooks. Please contact administrator to complete QuickBooks authentication.',
      action: 'Contact admin to set up QuickBooks OAuth connection'
    },
    timestamp: new Date().toISOString()
  });
});

/**
 * GET /api/quickbooks/cashflow
 * Returns cash flow summary
 * NOTE: Requires active QuickBooks OAuth connection
 */
const getCashFlow = asyncHandler(async (req, res) => {
  logger.error('QuickBooks cash flow request made but QuickBooks API not connected');

  return res.status(503).json({
    success: false,
    error: {
      code: 'QUICKBOOKS_NOT_CONNECTED',
      message: 'QuickBooks Online API is not connected',
      details: 'Cash flow data requires active OAuth connection to QuickBooks. Please contact administrator to complete QuickBooks authentication.',
      action: 'Contact admin to set up QuickBooks OAuth connection'
    },
    timestamp: new Date().toISOString()
  });
});

/**
 * GET /api/quickbooks/customers
 * Returns customer list from QuickBooks
 * NOTE: Requires active QuickBooks OAuth connection
 */
const getCustomers = asyncHandler(async (req, res) => {
  logger.error('QuickBooks customers request made but QuickBooks API not connected');

  return res.status(503).json({
    success: false,
    error: {
      code: 'QUICKBOOKS_NOT_CONNECTED',
      message: 'QuickBooks Online API is not connected',
      details: 'Customer data requires active OAuth connection to QuickBooks. Please contact administrator to complete QuickBooks authentication.',
      action: 'Contact admin to set up QuickBooks OAuth connection'
    },
    timestamp: new Date().toISOString()
  });
});

/**
 * POST /api/quickbooks/payment
 * Record a payment in QuickBooks
 * NOTE: Requires active QuickBooks OAuth connection
 */
const recordPayment = asyncHandler(async (req, res) => {
  const { invoiceId, amount, customerId } = req.body;

  // Validate required fields
  if (!invoiceId || !amount || !customerId) {
    return res.status(400).json({
      success: false,
      error: {
        code: 'INVALID_REQUEST',
        message: 'Missing required fields: invoiceId, amount, customerId'
      }
    });
  }

  logger.error(`Payment recording request made but QuickBooks API not connected. Invoice: ${invoiceId}`);

  return res.status(503).json({
    success: false,
    error: {
      code: 'QUICKBOOKS_NOT_CONNECTED',
      message: 'QuickBooks Online API is not connected',
      details: 'Payment recording requires active OAuth connection to QuickBooks. Please contact administrator to complete QuickBooks authentication.',
      action: 'Contact admin to set up QuickBooks OAuth connection'
    },
    timestamp: new Date().toISOString()
  });
});

/**
 * Helper: Calculate DSO (Days Sales Outstanding)
 */
function calculateDSO(aging) {
  const total = Object.values(aging).reduce((a, b) => a + b, 0);
  if (total === 0) return 0;

  // Simplified DSO calculation based on aging buckets
  const dso = (
    (aging.current * 0) +
    (aging.days30 * 15) +
    (aging.days60 * 45) +
    (aging.days90 * 75) +
    (aging.over90 * 120)
  ) / total;

  return Math.round(dso);
}

/**
 * Helper: Calculate risk level
 */
function calculateRiskLevel(aging) {
  const total = Object.values(aging).reduce((a, b) => a + b, 0);
  if (total === 0) return 'low';

  const over60 = aging.days60 + aging.days90 + aging.over90;
  const riskPercentage = (over60 / total) * 100;

  if (riskPercentage > 30) return 'high';
  if (riskPercentage > 15) return 'medium';
  return 'low';
}

module.exports = {
  getQuickBooksData,
  getInvoices,
  getAging,
  getCashFlow,
  getCustomers,
  recordPayment
};
