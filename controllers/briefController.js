/**
 * Brief Controller
 * Handles /api/brief endpoint
 * Generates AI-powered executive briefs using manual data
 */

const logger = require('../utils/logger');
const manualDataService = require('../services/manualDataService');
const { asyncHandler } = require('../utils/errorHandler');

/**
 * POST /api/brief
 * Generates an AI-powered executive brief based on current metrics
 * Body: { scenario: 'base' | 'bull' | 'bear' }
 * NOTE: Requires Claude API configuration
 */
const generateBrief = asyncHandler(async (req, res) => {
  const { scenario = 'base' } = req.body;

  // Validate scenario
  if (!['base', 'bull', 'bear'].includes(scenario)) {
    return res.status(400).json({
      success: false,
      error: {
        code: 'INVALID_REQUEST',
        message: 'Invalid scenario. Must be: base, bull, or bear'
      }
    });
  }

  // Get current metrics from manual data service
  const dashboardData = await manualDataService.getDashboardData(scenario);
  const reconData = await manualDataService.getReconData();
  const operationsData = await manualDataService.getOperationsData();

  // Prepare metrics for brief
  const metrics = {
    scenario,
    startingCash: dashboardData.data.summary.startingCash,
    totalRevenue: dashboardData.data.summary.totalRevenue,
    totalExpenses: dashboardData.data.summary.totalExpenses,
    netProfit: dashboardData.data.summary.netProfit,
    projectedEndingCash: dashboardData.data.summary.projectedEndingCash,
    unbilledLoads: reconData.data.summary.unbilledLoadCount,
    unbilledAmount: reconData.data.summary.totalOutstanding,
    activeVehicles: operationsData.data.vehicles.filter(v => v.status === 'active').length,
    totalVehicles: operationsData.data.vehicles.length,
    activeDrivers: operationsData.data.drivers.filter(d => d.status === 'active').length
  };

  logger.error(`Brief generation request for scenario: ${scenario} but Claude API not configured`);

  return res.status(503).json({
    success: false,
    error: {
      code: 'CLAUDE_API_NOT_CONFIGURED',
      message: 'Claude API is not configured',
      details: 'AI brief generation requires Claude API configuration. Please contact administrator to set up Claude API credentials.',
      action: 'Contact admin to configure Claude API'
    },
    metrics, // Return metrics so frontend can show static brief if needed
    timestamp: new Date().toISOString()
  });
});

/**
 * POST /api/brief/analyze-costs
 * Generates cost analysis recommendations
 * NOTE: Requires Claude API configuration
 */
const analyzeCosts = asyncHandler(async (req, res) => {
  const { fuel, labor, maintenance, insurance, other } = req.body;

  // Validate required fields
  if (!fuel || !labor || !maintenance || !insurance) {
    return res.status(400).json({
      success: false,
      error: {
        code: 'INVALID_REQUEST',
        message: 'Missing required cost fields: fuel, labor, maintenance, insurance'
      }
    });
  }

  const costData = {
    fuel: parseFloat(fuel),
    labor: parseFloat(labor),
    maintenance: parseFloat(maintenance),
    insurance: parseFloat(insurance),
    other: parseFloat(other) || 0
  };

  const total = Object.values(costData).reduce((a, b) => a + b, 0);

  logger.error('Cost analysis request made but Claude API not configured');

  return res.status(503).json({
    success: false,
    error: {
      code: 'CLAUDE_API_NOT_CONFIGURED',
      message: 'Claude API is not configured',
      details: 'Cost analysis requires Claude API configuration. Please contact administrator to set up Claude API credentials.',
      action: 'Contact admin to configure Claude API'
    },
    costs: costData,
    total,
    percentages: {
      fuel: ((costData.fuel / total) * 100).toFixed(2) + '%',
      labor: ((costData.labor / total) * 100).toFixed(2) + '%',
      maintenance: ((costData.maintenance / total) * 100).toFixed(2) + '%',
      insurance: ((costData.insurance / total) * 100).toFixed(2) + '%',
      other: ((costData.other / total) * 100).toFixed(2) + '%'
    },
    timestamp: new Date().toISOString()
  });
});

/**
 * GET /api/brief/template
 * Returns a static brief template using manual data
 * Useful for testing without Claude API
 */
const getTemplateBrief = asyncHandler(async (req, res) => {
  const { scenario = 'base' } = req.query;

  // Validate scenario
  if (!['base', 'bull', 'bear'].includes(scenario)) {
    return res.status(400).json({
      success: false,
      error: {
        code: 'INVALID_REQUEST',
        message: 'Invalid scenario. Must be: base, bull, or bear'
      }
    });
  }

  // Get current metrics from manual data service
  const dashboardData = await manualDataService.getDashboardData(scenario);
  const reconData = await manualDataService.getReconData();
  const operationsData = await manualDataService.getOperationsData();

  const metrics = {
    scenario,
    startingCash: dashboardData.data.summary.startingCash,
    totalRevenue: dashboardData.data.summary.totalRevenue,
    totalExpenses: dashboardData.data.summary.totalExpenses,
    netProfit: dashboardData.data.summary.netProfit,
    projectedEndingCash: dashboardData.data.summary.projectedEndingCash,
    unbilledLoads: reconData.data.summary.unbilledLoadCount,
    unbilledAmount: reconData.data.summary.totalOutstanding,
    activeVehicles: operationsData.data.vehicles.filter(v => v.status === 'active').length,
    totalVehicles: operationsData.data.vehicles.length
  };

  // Generate template brief from real data
  const templateBrief = `
Operations Summary (${scenario.toUpperCase()} Scenario):

Current Position: Starting cash of $${metrics.startingCash.toLocaleString()} is projected to ${metrics.projectedEndingCash > metrics.startingCash ? 'improve' : 'decline'} to $${metrics.projectedEndingCash.toLocaleString()}.

Key Metrics:
- Total Revenue: $${metrics.totalRevenue.toLocaleString()}
- Total Expenses: $${metrics.totalExpenses.toLocaleString()}
- Net Profit: $${metrics.netProfit.toLocaleString()}
- Profit Margin: ${dashboardData.data.summary.profitMargin}

Operational Status:
- ${metrics.activeVehicles} of ${metrics.totalVehicles} vehicles in active operation
- ${metrics.unbilledLoads} loads pending billing ($${metrics.unbilledAmount.toLocaleString()} outstanding)
- Fleet utilization: ${operationsData.data.metrics.fleetUtilization}

Priority Actions:
1. Process ${metrics.unbilledLoads} unbilled loads to accelerate cash collection ($${metrics.unbilledAmount.toLocaleString()})
2. Monitor cash reserves ($${metrics.projectedEndingCash.toLocaleString()} projected) against operating expenses
3. Optimize fleet utilization at ${operationsData.data.metrics.fleetUtilization}
    `.trim();

  const response = {
    success: true,
    data: {
      scenario,
      brief: templateBrief,
      metrics,
      note: 'This is a static template brief from manual data. Configure Claude API for AI-generated insights.'
    },
    timestamp: new Date().toISOString()
  };

  logger.info(`Template brief fetched for scenario: ${scenario}`);
  return res.json(response);
});

module.exports = {
  generateBrief,
  analyzeCosts,
  getTemplateBrief
};
