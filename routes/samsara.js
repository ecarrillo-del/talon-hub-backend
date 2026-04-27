/**
 * Samsara Routes
 * GET /api/samsara - Main Samsara endpoint
 * GET /api/samsara/vehicles - List vehicles
 * GET /api/samsara/locations - Vehicle locations
 * GET /api/samsara/drivers - List drivers
 * GET /api/samsara/drivers/:driverId/hos - Driver HOS logs
 * GET /api/samsara/vehicles/:vehicleId/trips - Vehicle trips
 * GET /api/samsara/alerts - Safety alerts
 * GET /api/samsara/drivers/:driverId - Driver details
 * GET /api/samsara/vehicles/:vehicleId - Vehicle details
 */

const express = require('express');
const router = express.Router();
const samsaraController = require('../controllers/samsaraController');

router.get('/', samsaraController.getSamsaraData);
router.get('/vehicles', samsaraController.getVehicles);
router.get('/locations', samsaraController.getLocations);
router.get('/drivers', samsaraController.getDrivers);
router.get('/drivers/:driverId/hos', samsaraController.getHOSLogs);
router.get('/vehicles/:vehicleId/trips', samsaraController.getTrips);
router.get('/alerts', samsaraController.getAlerts);
router.get('/drivers/:driverId', samsaraController.getDriver);
router.get('/vehicles/:vehicleId', samsaraController.getVehicle);

module.exports = router;
