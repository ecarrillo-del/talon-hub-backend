/**
 * Claude API Service
 * Generates AI-powered executive briefs from current metrics
 * Docs: https://docs.anthropic.com/claude/reference/getting-started-with-the-api
 */

const axios = require('axios');
const config = require('../config/environment');
const logger = require('../utils/logger');

const CLAUDE_API_URL = 'https://api.anthropic.com/v1/messages';

/**
 * Generate executive brief from current metrics
 * @param {Object} metrics - Current dashboard metrics
 * @returns {Promise<string>} - AI-generated brief
 */
async function generateBrief(metrics) {
  try {
    if (!config.CLAUDE.API_KEY) {
      logger.warn('Claude API key not configured, returning template brief');
      return generateTemplateBrief(metrics);
    }

    const prompt = buildBriefPrompt(metrics);

    const response = await axios.post(
      CLAUDE_API_URL,
      {
        model: 'claude-opus-4-1',
        max_tokens: 1024,
        messages: [
          {
            role: 'user',
            content: prompt
          }
        ]
      },
      {
        headers: {
          'x-api-key': config.CLAUDE.API_KEY,
          'anthropic-version': '2023-06-01',
          'content-type': 'application/json'
        }
      }
    );

    // Extract text from response
    const briefText = response.data.content[0].text;
    logger.info('Generated AI brief successfully');

    return briefText;
  } catch (error) {
    logger.error('Failed to generate AI brief, using template', error);
    return generateTemplateBrief(metrics);
  }
}

/**
 * Build the prompt for Claude
 * @param {Object} metrics - Metrics object
 * @returns {string} - Formatted prompt
 */
function buildBriefPrompt(metrics) {
  const {
    startingCash = 0,
    totalRevenue = 0,
    totalExpenses = 0,
    endingCash = 0,
    unbilledLoads = 0,
    activeVehicles = 0,
    safetyAlerts = 0,
    overdueDays = 0
  } = metrics;

  return `You are a logistics operations expert. Generate a 3-4 sentence executive brief based on these operational metrics:

Starting Cash: $${startingCash.toLocaleString()}
24-Week Revenue: $${totalRevenue.toLocaleString()}
24-Week Expenses: $${totalExpenses.toLocaleString()}
Projected Ending Cash: $${endingCash.toLocaleString()}
Unbilled Loads: ${unbilledLoads}
Active Vehicles: ${activeVehicles}
Recent Safety Alerts: ${safetyAlerts}
Average Days Overdue: ${overdueDays}

Focus on:
1. Current cash position and trend
2. Key operational challenges (if any)
3. Recommendation for focus areas

Keep it concise and actionable.`;
}

/**
 * Generate a template brief when Claude API is unavailable
 * @param {Object} metrics - Metrics object
 * @returns {string} - Template brief
 */
function generateTemplateBrief(metrics) {
  const {
    startingCash = 0,
    endingCash = 0,
    unbilledLoads = 0,
    safetyAlerts = 0
  } = metrics;

  const cashChange = endingCash - startingCash;
  const cashTrend = cashChange > 0 ? 'improved' : 'declined';
  const alerts = safetyAlerts > 0 ? ` with ${safetyAlerts} safety alerts to address` : '';

  return `Current Operations Summary: Starting cash of $${startingCash.toLocaleString()} has ${cashTrend} to $${endingCash.toLocaleString()} with ${unbilledLoads} unbilled loads pending revenue recognition${alerts}. Focus on completing load invoicing and maintaining fleet safety standards.`;
}

/**
 * Generate cost analysis brief
 * @param {Object} costData - Cost analysis data
 * @returns {Promise<string>}
 */
async function analyzeCosts(costData) {
  try {
    if (!config.CLAUDE.API_KEY) {
      return 'Cost analysis feature requires Claude API configuration.';
    }

    const prompt = `Analyze these logistics costs and provide 2-3 recommendations:
Fuel Costs: ${costData.fuel}
Labor Costs: ${costData.labor}
Maintenance: ${costData.maintenance}
Insurance: ${costData.insurance}
Other: ${costData.other}

Focus on cost reduction opportunities.`;

    const response = await axios.post(
      CLAUDE_API_URL,
      {
        model: 'claude-opus-4-1',
        max_tokens: 512,
        messages: [{ role: 'user', content: prompt }]
      },
      {
        headers: {
          'x-api-key': config.CLAUDE.API_KEY,
          'anthropic-version': '2023-06-01',
          'content-type': 'application/json'
        }
      }
    );

    return response.data.content[0].text;
  } catch (error) {
    logger.error('Failed to analyze costs', error);
    return 'Cost analysis currently unavailable.';
  }
}

module.exports = {
  generateBrief,
  analyzeCosts
};
