/**
 * Reconciliation Routes
 * GET /api/recon - Main recon endpoint
 * GET /api/recon/unbilled - Unbilled loads
 * GET /api/recon/status - Load status distribution
 * GET /api/recon/revenue - Revenue by customer
 * GET /api/recon/customers - Customer list
 * POST /api/recon/load/:loadId/bill - Mark load as billed
 */

const express = require('express');
const router = express.Router();
const reconController = require('../controllers/reconController');

router.get('/', reconController.getRecon);
router.get('/unbilled', reconController.getUnbilled);
router.get('/status', reconController.getStatusDistribution);
router.get('/revenue', reconController.getRevenue);
router.get('/customers', reconController.getCustomers);
router.post('/load/:loadId/bill', reconController.billLoad);

module.exports = router;
