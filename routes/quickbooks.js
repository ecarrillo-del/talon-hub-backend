/**
 * QuickBooks Routes
 * GET /api/quickbooks - Main QB endpoint
 * GET /api/quickbooks/invoices - Invoices
 * GET /api/quickbooks/aging - Aging report
 * GET /api/quickbooks/cashflow - Cash flow summary
 * GET /api/quickbooks/customers - QB customers
 * POST /api/quickbooks/payment - Record payment
 */

const express = require('express');
const router = express.Router();
const qbController = require('../controllers/quickbooksController');

router.get('/', qbController.getQuickBooksData);
router.get('/invoices', qbController.getInvoices);
router.get('/aging', qbController.getAging);
router.get('/cashflow', qbController.getCashFlow);
router.get('/customers', qbController.getCustomers);
router.post('/payment', qbController.recordPayment);

module.exports = router;
