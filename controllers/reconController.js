/**
 * Recon Controller
 * Handles /api/recon endpoints
 * Returns billing reconciliation data and load analysis from manual data service
 */

const logger = require('../utils/logger');
const manualDataService = require('../services/manualDataService');
const { asyncHandler } = require('../utils/errorHandler');

/**
 * GET /api/recon
 * Returns unbilled loads, status distribution, and revenue analysis
 */
const getRecon = asyncHandler(async (req, res) => {
  const [
    reconData,
    customersData
  ] = await Promise.all([
    manualDataService.getReconData(),
    manualDataService.getCustomersData()
  ]);

  // Format unbilled loads from customer data
  const unbilledLoads = reconData.data.byCustomer
    .filter(c => c.unbilledLoads > 0)
    .map(c => ({
      customerId: c.customerId,
      customerName: c.customerName,
      loadCount: c.unbilledLoads,
      totalAmount: c.unbilledAmount,
      paymentStatus: c.paymentStatus
    }));

  // Calculate status distribution (using payment status as proxy)
  const statusDistribution = {
    unbilled: reconData.data.summary.unbilledLoadCount,
    partial: reconData.data.byCustomer.filter(c => c.paymentStatus === 'partial').reduce((sum, c) => sum + c.unbilledLoads, 0),
    current: reconData.data.byCustomer.filter(c => c.paymentStatus === 'current').reduce((sum, c) => sum + c.unbilledLoads, 0)
  };

  // Revenue by customer from customersData
  const revenueByCustomer = customersData.data.customers.map(c => ({
    customerId: c.id,
    customerName: c.name,
    totalRevenue: c.totalRevenue,
    loads: c.loads,
    avgPerLoad: c.avgPerLoad
  }));

  const response = {
    success: true,
    data: {
      unbilledLoads,
      statusDistribution,
      revenueByCustomer,
      customers: customersData.data.customers,
      summary: {
        totalUnbilledRevenue: reconData.data.summary.totalOutstanding,
        totalUnbilledLoads: reconData.data.summary.unbilledLoadCount,
        totalCustomers: reconData.data.summary.customerCount,
        totalRevenue: customersData.data.summary.totalRevenue
      }
    },
    timestamp: new Date().toISOString()
  };

  logger.info('Recon data fetched from manual data service');
  return res.json(response);
});

/**
 * GET /api/recon/unbilled
 * Returns unbilled loads with optional filtering
 * Query params: customerId
 */
const getUnbilled = asyncHandler(async (req, res) => {
  const { customerId } = req.query;

  const reconData = await manualDataService.getReconData();

  // Get unbilled loads, optionally filtered by customer
  let unbilledLoads = reconData.data.byCustomer.filter(c => c.unbilledLoads > 0);

  if (customerId) {
    unbilledLoads = unbilledLoads.filter(c => c.customerId === customerId);
  }

  const totalRevenue = unbilledLoads.reduce((sum, load) => sum + load.unbilledAmount, 0);

  const response = {
    success: true,
    data: {
      loads: unbilledLoads,
      count: unbilledLoads.length,
      totalRevenue,
      summary: {
        totalUnbilledAmount: totalRevenue,
        totalUnbilledLoadCount: unbilledLoads.reduce((sum, c) => sum + c.unbilledLoads, 0)
      }
    },
    timestamp: new Date().toISOString()
  };

  logger.info(`Unbilled loads fetched: ${unbilledLoads.length} customers with unbilled loads`);
  return res.json(response);
});

/**
 * GET /api/recon/status
 * Returns load status distribution based on payment status
 */
const getStatusDistribution = asyncHandler(async (req, res) => {
  const reconData = await manualDataService.getReconData();

  // Calculate status distribution by payment status
  const distribution = {
    unbilled: reconData.data.byCustomer.filter(c => c.paymentStatus === 'unbilled').reduce((sum, c) => sum + c.unbilledLoads, 0),
    partial: reconData.data.byCustomer.filter(c => c.paymentStatus === 'partial').reduce((sum, c) => sum + c.unbilledLoads, 0),
    current: reconData.data.byCustomer.filter(c => c.paymentStatus === 'current').reduce((sum, c) => sum + c.unbilledLoads, 0)
  };

  // Calculate total loads
  const totalLoads = Object.values(distribution).reduce((a, b) => a + b, 0);

  // Calculate percentages
  const percentages = {};
  for (const [status, count] of Object.entries(distribution)) {
    percentages[status] = totalLoads > 0 ? ((count / totalLoads) * 100).toFixed(2) + '%' : '0%';
  }

  const response = {
    success: true,
    data: {
      distribution,
      percentages,
      totalLoads,
      totalUnbilled: reconData.data.summary.totalOutstanding
    },
    timestamp: new Date().toISOString()
  };

  logger.info('Status distribution fetched from manual data');
  return res.json(response);
});

/**
 * GET /api/recon/revenue
 * Returns revenue analysis by customer
 * Query params: limit
 */
const getRevenue = asyncHandler(async (req, res) => {
  const { limit } = req.query;

  const customersData = await manualDataService.getCustomersData();

  // Map to revenue format and sort by total revenue descending
  const revenueByCustomer = customersData.data.customers.map(c => ({
    customerId: c.id,
    customerName: c.name,
    totalRevenue: c.totalRevenue,
    loads: c.loads,
    avgPerLoad: c.avgPerLoad,
    unbilledLoads: c.unbilledLoads,
    unbilledAmount: c.unbilledAmount
  })).sort((a, b) => b.totalRevenue - a.totalRevenue);

  // Apply limit if specified
  const limited = limit ? revenueByCustomer.slice(0, parseInt(limit)) : revenueByCustomer;

  const response = {
    success: true,
    data: {
      customers: limited,
      totalRevenue: customersData.data.summary.totalRevenue,
      totalOutstanding: customersData.data.summary.totalOutstanding,
      count: limited.length,
      topCustomer: limited[0] || null
    },
    timestamp: new Date().toISOString()
  };

  logger.info('Revenue analysis fetched from manual data');
  return res.json(response);
});

/**
 * GET /api/recon/customers
 * Returns customer list with optional search
 * Query params: search, limit
 */
const getCustomers = asyncHandler(async (req, res) => {
  const { search, limit } = req.query;

  const customersData = await manualDataService.getCustomersData();
  let customers = customersData.data.customers;

  // Apply search filter if provided
  if (search) {
    const searchLower = search.toLowerCase();
    customers = customers.filter(c =>
      c.name.toLowerCase().includes(searchLower)
    );
  }

  // Apply limit if specified
  const limited = limit ? customers.slice(0, parseInt(limit)) : customers;

  const response = {
    success: true,
    data: {
      customers: limited,
      count: limited.length,
      totalCustomers: customersData.data.summary.totalCustomers,
      totalRevenue: customersData.data.summary.totalRevenue,
      totalOutstanding: customersData.data.summary.totalOutstanding
    },
    timestamp: new Date().toISOString()
  };

  logger.info(`Customers fetched: ${limited.length} customers from manual data`);
  return res.json(response);
});

/**
 * POST /api/recon/load/:loadId/bill
 * Mark a load as billed / create invoice
 * NOTE: Requires PortPro API connection
 */
const billLoad = asyncHandler(async (req, res) => {
  const { loadId } = req.params;

  logger.error(`Billing endpoint called but PortPro API not connected. LoadId: ${loadId}`);

  return res.status(503).json({
    success: false,
    error: {
      code: 'PORTPRO_NOT_CONNECTED',
      message: 'PortPro TMS API is not connected',
      details: 'Billing operations require active connection to PortPro. Please contact administrator to verify PortPro API credentials and connectivity.',
      action: 'Contact admin to verify PortPro configuration'
    },
    timestamp: new Date().toISOString()
  });
});

module.exports = {
  getRecon,
  getUnbilled,
  getStatusDistribution,
  getRevenue,
  getCustomers,
  billLoad
};
