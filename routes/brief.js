/**
 * Brief Routes
 * POST /api/brief - Generate AI brief
 * POST /api/brief/analyze-costs - Analyze costs
 * GET /api/brief/template - Get template brief
 */

const express = require('express');
const router = express.Router();
const briefController = require('../controllers/briefController');

router.post('/', briefController.generateBrief);
router.post('/analyze-costs', briefController.analyzeCosts);
router.get('/template', briefController.getTemplateBrief);

module.exports = router;
