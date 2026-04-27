/**
 * Dashboard Controller
 * Handles /api/dashboard endpoints
 * Returns consolidated financial and operational metrics
 */

const logger = require('../utils/logger');
const manualDataService = require('../services/manualDataService');

/**
 * GET /api/dashboard?scenario=base
 * Returns dashboard metrics for the specified scenario
 * Scenario can be: base, bull, bear
 */
async function getDashboard(req, res, next) {
  try {
    const scenario = req.query.scenario || 'base';

    // Validate scenario
    if (!['base', 'bull', 'bear'].includes(scenario)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid scenario. Must be: base, bull, or bear'
      });
    }

    // Get data from manual data service (database)
    const result = await manualDataService.getDashboardData(scenario);

    logger.info(`Dashboard fetched with scenario: ${scenario}`);
    return res.json(result);
  } catch (error) {
    logger.error('Dashboard error', error);
    next(error);
  }
}

/**
 * GET /api/dashboard/scenarios
 * Returns all available scenarios with summary data
 */
async function getScenarios(req, res, next) {
  try {
    // Fetch all scenarios from manual data service
    const [baseData, bullData, bearData] = await Promise.all([
      manualDataService.getDashboardData('base'),
      manualDataService.getDashboardData('bull'),
      manualDataService.getDashboardData('bear')
    ]);

    const scenarios = [
      {
        name: 'base',
        label: 'Base Case',
        ...baseData.data.summary
      },
      {
        name: 'bull',
        label: 'Bullish (+20%)',
        ...bullData.data.summary
      },
      {
        name: 'bear',
        label: 'Bearish (-20%)',
        ...bearData.data.summary
      }
    ];

    logger.info('Scenarios fetched');
    return res.json({
      success: true,
      data: scenarios
    });
  } catch (error) {
    logger.error('Scenarios error', error);
    next(error);
  }
}

/**
 * GET /api/dashboard/health
 * Returns API health and connection status for all integrations
 */
async function getHealth(req, res, next) {
  try {
    // Import services
    const qbService = require('../services/quickbooksService');
    const portproService = require('../services/portproService');
    const samsaraService = require('../services/samsaraService');

    // Check connections in parallel
    const [qbConnected, portproConnected, samsaraConnected] = await Promise.allSettled([
      qbService.isConnected(),
      portproService.isConnected(),
      samsaraService.isConnected()
    ]);

    const health = {
      success: true,
      status: 'healthy',
      timestamp: new Date().toISOString(),
      integrations: {
        quickbooks: {
          connected: qbConnected.value || false,
          status: qbConnected.value ? 'connected' : 'using mock data'
        },
        portpro: {
          connected: portproConnected.value || false,
          status: portproConnected.value ? 'connected' : 'using mock data'
        },
        samsara: {
          connected: samsaraConnected.value || false,
          status: samsaraConnected.value ? 'connected' : 'using mock data'
        }
      },
      api: {
        version: '1.0.0',
        uptime: process.uptime(),
        environment: process.env.NODE_ENV || 'development'
      }
    };

    logger.info('Health check completed');
    return res.json(health);
  } catch (error) {
    logger.error('Health check error', error);
    next(error);
  }
}

module.exports = {
  getDashboard,
  getScenarios,
  getHealth
};
