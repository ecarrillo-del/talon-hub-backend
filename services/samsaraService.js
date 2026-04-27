/**
 * Samsara Fleet Service
 * Handles all interactions with Samsara API
 * Docs: https://developers.samsara.com/reference/list-vehicles
 */

const axios = require('axios');
const config = require('../config/environment');
const logger = require('../utils/logger');
const { handleExternalAPIError } = require('../utils/errorHandler');

/**
 * Create a formatted service error for Samsara API failures
 */
function createSamsaraError(message, originalError = null) {
  const error = new Error(message);
  error.service = 'Samsara';
  error.code = 'SERVICE_UNAVAILABLE';
  error.details = 'Please contact admin to verify Samsara API token and connectivity';
  error.originalError = originalError;
  return error;
}

// Samsara API client
const samsaraClient = axios.create({
  baseURL: config.SAMSARA.BASE_URL,
  headers: {
    'Authorization': `Bearer ${config.SAMSARA.API_TOKEN || ''}`
  }
});

/**
 * Get all vehicles with real-time locations
 * @returns {Promise<Array>} - Array of vehicles with GPS data
 */
async function getVehicles() {
  try {
    if (!config.SAMSARA.API_TOKEN) {
      throw createSamsaraError('Samsara API token not configured');
    }

    // Real API call
    const response = await samsaraClient.get('/vehicles');
    return response.data.data || [];
  } catch (error) {
    if (error.service === 'Samsara') {
      logger.error(`Samsara API unavailable: ${error.message}`);
      throw error;
    }

    const { statusCode, message } = handleExternalAPIError(error);
    logger.error(`Failed to fetch vehicles from Samsara: ${message}`, error);
    throw createSamsaraError(`Failed to fetch vehicles: ${message}`, error);
  }
}

/**
 * Get vehicle locations
 * Optionally filter by specific vehicle IDs
 * @param {Array} vehicleIds - Optional array of vehicle IDs
 * @returns {Promise<Array>} - Array of vehicle locations
 */
async function getVehicleLocations(vehicleIds = null) {
  try {
    if (!config.SAMSARA.API_TOKEN) {
      throw createSamsaraError('Samsara API token not configured');
    }

    // Real API call
    const params = vehicleIds ? { ids: vehicleIds.join(',') } : {};
    const response = await samsaraClient.get('/fleet/vehicles/locations', { params });

    return response.data.data || [];
  } catch (error) {
    if (error.service === 'Samsara') {
      logger.error(`Samsara API unavailable: ${error.message}`);
      throw error;
    }

    const { statusCode, message } = handleExternalAPIError(error);
    logger.error(`Failed to fetch vehicle locations from Samsara: ${message}`, error);
    throw createSamsaraError(`Failed to fetch vehicle locations: ${message}`, error);
  }
}

/**
 * Get all drivers
 * @returns {Promise<Array>} - Array of drivers
 */
async function getDrivers() {
  try {
    if (!config.SAMSARA.API_TOKEN) {
      throw createSamsaraError('Samsara API token not configured');
    }

    // Real API call
    const response = await samsaraClient.get('/drivers');
    return response.data.data || [];
  } catch (error) {
    if (error.service === 'Samsara') {
      logger.error(`Samsara API unavailable: ${error.message}`);
      throw error;
    }

    const { statusCode, message } = handleExternalAPIError(error);
    logger.error(`Failed to fetch drivers from Samsara: ${message}`, error);
    throw createSamsaraError(`Failed to fetch drivers: ${message}`, error);
  }
}

/**
 * Get Hours of Service (HOS) logs for a driver
 * @param {string} driverId - Driver ID
 * @param {Object} params - Filter parameters (startTime, endTime)
 * @returns {Promise<Array>} - HOS logs
 */
async function getHOSLogs(driverId, params = {}) {
  try {
    if (!config.SAMSARA.API_TOKEN) {
      throw createSamsaraError('Samsara API token not configured');
    }

    // Real API call
    const response = await samsaraClient.get(
      `/drivers/${driverId}/hos-logs`,
      { params }
    );

    return response.data.data || [];
  } catch (error) {
    if (error.service === 'Samsara') {
      logger.error(`Samsara API unavailable: ${error.message}`);
      throw error;
    }

    const { statusCode, message } = handleExternalAPIError(error);
    logger.error(`Failed to fetch HOS logs for driver ${driverId} from Samsara: ${message}`, error);
    throw createSamsaraError(`Failed to fetch HOS logs: ${message}`, error);
  }
}

/**
 * Get trip history for a vehicle
 * @param {string} vehicleId - Vehicle ID
 * @param {Object} params - Date range parameters (startTime, endTime)
 * @returns {Promise<Array>} - Array of trips
 */
async function getTrips(vehicleId, params = {}) {
  try {
    if (!config.SAMSARA.API_TOKEN) {
      throw createSamsaraError('Samsara API token not configured');
    }

    // Real API call
    const response = await samsaraClient.get(
      `/vehicles/${vehicleId}/trips`,
      { params }
    );

    return response.data.data || [];
  } catch (error) {
    if (error.service === 'Samsara') {
      logger.error(`Samsara API unavailable: ${error.message}`);
      throw error;
    }

    const { statusCode, message } = handleExternalAPIError(error);
    logger.error(`Failed to fetch trips for vehicle ${vehicleId} from Samsara: ${message}`, error);
    throw createSamsaraError(`Failed to fetch trips: ${message}`, error);
  }
}

/**
 * Get safety alerts and harsh driving events
 * @param {Object} params - Filter parameters (startTime, endTime, severity)
 * @returns {Promise<Array>} - Array of alerts
 */
async function getSafetyAlerts(params = {}) {
  try {
    if (!config.SAMSARA.API_TOKEN) {
      throw createSamsaraError('Samsara API token not configured');
    }

    // Real API call
    const response = await samsaraClient.get('/fleet/safety/events', { params });
    return response.data.data || [];
  } catch (error) {
    if (error.service === 'Samsara') {
      logger.error(`Samsara API unavailable: ${error.message}`);
      throw error;
    }

    const { statusCode, message } = handleExternalAPIError(error);
    logger.error(`Failed to fetch safety alerts from Samsara: ${message}`, error);
    throw createSamsaraError(`Failed to fetch safety alerts: ${message}`, error);
  }
}

/**
 * Get driver details
 * @param {string} driverId - Driver ID
 * @returns {Promise<Object>} - Driver details
 */
async function getDriver(driverId) {
  try {
    if (!config.SAMSARA.API_TOKEN) {
      throw createSamsaraError('Samsara API token not configured');
    }

    // Real API call
    const response = await samsaraClient.get(`/drivers/${driverId}`);
    return response.data.data;
  } catch (error) {
    if (error.service === 'Samsara') {
      logger.error(`Samsara API unavailable: ${error.message}`);
      throw error;
    }

    const { statusCode, message } = handleExternalAPIError(error);
    logger.error(`Failed to fetch driver ${driverId} from Samsara: ${message}`, error);
    throw createSamsaraError(`Failed to fetch driver: ${message}`, error);
  }
}

/**
 * Get vehicle details
 * @param {string} vehicleId - Vehicle ID
 * @returns {Promise<Object>} - Vehicle details
 */
async function getVehicle(vehicleId) {
  try {
    if (!config.SAMSARA.API_TOKEN) {
      throw createSamsaraError('Samsara API token not configured');
    }

    // Real API call
    const response = await samsaraClient.get(`/vehicles/${vehicleId}`);
    return response.data.data;
  } catch (error) {
    if (error.service === 'Samsara') {
      logger.error(`Samsara API unavailable: ${error.message}`);
      throw error;
    }

    const { statusCode, message } = handleExternalAPIError(error);
    logger.error(`Failed to fetch vehicle ${vehicleId} from Samsara: ${message}`, error);
    throw createSamsaraError(`Failed to fetch vehicle: ${message}`, error);
  }
}

/**
 * Check if Samsara connection is valid
 * @returns {Promise<Boolean>}
 */
async function isConnected() {
  try {
    if (!config.SAMSARA.API_TOKEN) {
      return false;
    }

    // Try a simple API call
    const response = await samsaraClient.get('/vehicles', { params: { limit: 1 } });
    return response.status === 200;
  } catch (error) {
    logger.debug('Samsara connection check failed', error.message);
    return false;
  }
}

module.exports = {
  getVehicles,
  getVehicleLocations,
  getDrivers,
  getHOSLogs,
  getTrips,
  getSafetyAlerts,
  getDriver,
  getVehicle,
  isConnected
};
