/**
 * Dashboard Routes
 * GET /api/dashboard - Main dashboard endpoint
 * GET /api/dashboard/scenarios - Available scenarios
 * GET /api/dashboard/health - API health check
 */

const express = require('express');
const router = express.Router();
const dashboardController = require('../controllers/dashboardController');

router.get('/', dashboardController.getDashboard);
router.get('/scenarios', dashboardController.getScenarios);
router.get('/health', dashboardController.getHealth);

module.exports = router;
