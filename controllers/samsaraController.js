/**
 * Samsara Controller
 * Handles /api/samsara endpoints
 * Returns vehicle locations, driver status, and safety data from manual data service
 * Real-time data (locations, HOS logs, trips, alerts) requires Samsara API connection
 */

const logger = require('../utils/logger');
const manualDataService = require('../services/manualDataService');
const { asyncHandler } = require('../utils/errorHandler');

/**
 * GET /api/samsara
 * Returns complete fleet overview from manual data
 * Note: Real-time data requires active Samsara API connection
 */
const getSamsaraData = asyncHandler(async (req, res) => {
  const operationsData = await manualDataService.getOperationsData();

  const response = {
    success: true,
    data: {
      vehicles: operationsData.data.vehicles,
      drivers: operationsData.data.drivers,
      metrics: operationsData.data.metrics,
      summary: {
        totalVehicles: operationsData.data.vehicles.length,
        activeVehicles: operationsData.data.vehicles.filter(v => v.status === 'active').length,
        totalDrivers: operationsData.data.drivers.length,
        fleetUtilization: operationsData.data.metrics.fleetUtilization,
        safetyScore: operationsData.data.metrics.safetyScore,
        note: 'Real-time locations, HOS logs, and safety alerts require Samsara API connection'
      }
    },
    timestamp: new Date().toISOString()
  };

  logger.info('Samsara fleet data fetched from manual data service');
  return res.json(response);
});

/**
 * GET /api/samsara/vehicles
 * Returns all vehicles from manual data
 * Query params: vehicleIds (comma-separated)
 */
const getVehicles = asyncHandler(async (req, res) => {
  const { vehicleIds } = req.query;

  const operationsData = await manualDataService.getOperationsData();
  let vehicles = operationsData.data.vehicles;

  // Filter by IDs if provided
  if (vehicleIds) {
    const ids = vehicleIds.split(',').map(id => id.trim());
    vehicles = vehicles.filter(v => ids.includes(v.id));
  }

  const response = {
    success: true,
    data: {
      vehicles,
      count: vehicles.length,
      statusBreakdown: {
        active: vehicles.filter(v => v.status === 'active').length,
        inactive: vehicles.filter(v => v.status !== 'active').length
      }
    },
    timestamp: new Date().toISOString()
  };

  logger.info(`Vehicles fetched: ${vehicles.length} vehicles from manual data`);
  return res.json(response);
});

/**
 * GET /api/samsara/locations
 * Returns real-time vehicle locations for map display
 * NOTE: Requires active Samsara API connection
 */
const getLocations = asyncHandler(async (req, res) => {
  logger.error('Real-time location request made but Samsara API not connected');

  return res.status(503).json({
    success: false,
    error: {
      code: 'SAMSARA_NOT_CONNECTED',
      message: 'Samsara Fleet API is not connected',
      details: 'Real-time vehicle locations require active connection to Samsara. Please contact administrator to verify Samsara API credentials and connectivity.',
      action: 'Contact admin to verify Samsara configuration'
    },
    timestamp: new Date().toISOString()
  });
});

/**
 * GET /api/samsara/drivers
 * Returns all drivers from manual data
 * Query params: search
 * Note: HOS status and hours remaining require Samsara API connection
 */
const getDrivers = asyncHandler(async (req, res) => {
  const { search } = req.query;

  const operationsData = await manualDataService.getOperationsData();
  let drivers = operationsData.data.drivers;

  // Apply search filter if provided
  if (search) {
    const searchLower = search.toLowerCase();
    drivers = drivers.filter(d =>
      d.name.toLowerCase().includes(searchLower)
    );
  }

  const response = {
    success: true,
    data: {
      drivers,
      count: drivers.length,
      statistics: {
        totalDrivers: drivers.length,
        activeDrivers: drivers.filter(d => d.status === 'active').length,
        avgRevenuePerDriver: drivers.length > 0
          ? (drivers.reduce((sum, d) => sum + (d.revenue || 0), 0) / drivers.length).toFixed(0)
          : 0
      }
    },
    timestamp: new Date().toISOString()
  };

  logger.info(`Drivers fetched: ${drivers.length} drivers from manual data`);
  return res.json(response);
});

/**
 * GET /api/samsara/drivers/:driverId/hos
 * Returns Hours of Service logs for a specific driver
 * NOTE: Requires active Samsara API connection
 */
const getHOSLogs = asyncHandler(async (req, res) => {
  const { driverId } = req.params;

  logger.error(`HOS logs request for driver ${driverId} but Samsara API not connected`);

  return res.status(503).json({
    success: false,
    error: {
      code: 'SAMSARA_NOT_CONNECTED',
      message: 'Samsara Fleet API is not connected',
      details: 'Hours of Service logs require active connection to Samsara. Please contact administrator to verify Samsara API credentials and connectivity.',
      action: 'Contact admin to verify Samsara configuration'
    },
    driverId,
    timestamp: new Date().toISOString()
  });
});

/**
 * GET /api/samsara/vehicles/:vehicleId/trips
 * Returns trip history for a vehicle
 * NOTE: Requires active Samsara API connection
 */
const getTrips = asyncHandler(async (req, res) => {
  const { vehicleId } = req.params;

  logger.error(`Trip history request for vehicle ${vehicleId} but Samsara API not connected`);

  return res.status(503).json({
    success: false,
    error: {
      code: 'SAMSARA_NOT_CONNECTED',
      message: 'Samsara Fleet API is not connected',
      details: 'Trip history requires active connection to Samsara. Please contact administrator to verify Samsara API credentials and connectivity.',
      action: 'Contact admin to verify Samsara configuration'
    },
    vehicleId,
    timestamp: new Date().toISOString()
  });
});

/**
 * GET /api/samsara/alerts
 * Returns recent safety alerts
 * NOTE: Requires active Samsara API connection
 */
const getAlerts = asyncHandler(async (req, res) => {
  logger.error('Safety alerts request made but Samsara API not connected');

  return res.status(503).json({
    success: false,
    error: {
      code: 'SAMSARA_NOT_CONNECTED',
      message: 'Samsara Fleet API is not connected',
      details: 'Safety alerts require active connection to Samsara. Please contact administrator to verify Samsara API credentials and connectivity.',
      action: 'Contact admin to verify Samsara configuration'
    },
    timestamp: new Date().toISOString()
  });
});

/**
 * GET /api/samsara/drivers/:driverId
 * Returns detailed driver information from manual data
 */
const getDriver = asyncHandler(async (req, res) => {
  const { driverId } = req.params;

  const operationsData = await manualDataService.getOperationsData();
  const driver = operationsData.data.drivers.find(d => d.id === driverId);

  if (!driver) {
    return res.status(404).json({
      success: false,
      error: {
        code: 'NOT_FOUND',
        message: `Driver ${driverId} not found`,
        details: 'Please verify the driver ID'
      }
    });
  }

  const response = {
    success: true,
    data: driver,
    timestamp: new Date().toISOString()
  };

  logger.info(`Driver details fetched: ${driverId}`);
  return res.json(response);
});

/**
 * GET /api/samsara/vehicles/:vehicleId
 * Returns detailed vehicle information from manual data
 */
const getVehicle = asyncHandler(async (req, res) => {
  const { vehicleId } = req.params;

  const operationsData = await manualDataService.getOperationsData();
  const vehicle = operationsData.data.vehicles.find(v => v.id === vehicleId);

  if (!vehicle) {
    return res.status(404).json({
      success: false,
      error: {
        code: 'NOT_FOUND',
        message: `Vehicle ${vehicleId} not found`,
        details: 'Please verify the vehicle ID'
      }
    });
  }

  const response = {
    success: true,
    data: vehicle,
    timestamp: new Date().toISOString()
  };

  logger.info(`Vehicle details fetched: ${vehicleId}`);
  return res.json(response);
});

module.exports = {
  getSamsaraData,
  getVehicles,
  getLocations,
  getDrivers,
  getHOSLogs,
  getTrips,
  getAlerts,
  getDriver,
  getVehicle
};
