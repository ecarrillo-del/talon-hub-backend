/**
 * Environment Configuration
 * Loads and validates environment variables
 * This ensures all required credentials are configured before the app starts
 */

require('dotenv').config();

const config = {
  // Server
  NODE_ENV: process.env.NODE_ENV || 'development',
  PORT: process.env.PORT || 5000,
  FRONTEND_URL: process.env.FRONTEND_URL || 'http://localhost:3000',

  // QuickBooks Online
  QB: {
    CLIENT_ID: process.env.QB_CLIENT_ID,
    CLIENT_SECRET: process.env.QB_CLIENT_SECRET,
    REALM_ID: process.env.QB_REALM_ID,
    ACCESS_TOKEN: process.env.QB_ACCESS_TOKEN,
    REFRESH_TOKEN: process.env.QB_REFRESH_TOKEN,
    BASE_URL: 'https://quickbooks.api.intuit.com'
  },

  // PortPro TMS
  PORTPRO: {
    API_KEY: process.env.PORTPRO_API_KEY,
    BASE_URL: process.env.PORTPRO_API_URL || process.env.PORTPRO_BASE_URL || 'https://api.portpro.com/v1'
  },

  // Samsara Fleet
  SAMSARA: {
    API_TOKEN: process.env.SAMSARA_ACCESS_TOKEN || process.env.SAMSARA_API_TOKEN,
    BASE_URL: process.env.SAMSARA_API_URL || process.env.SAMSARA_BASE_URL || 'https://api.samsara.com/v1'
  },

  // Claude API
  CLAUDE: {
    API_KEY: process.env.CLAUDE_API_KEY
  },

  // Feature Flags
  USE_MOCK_DATA: process.env.USE_MOCK_DATA === 'true',
  LOG_LEVEL: process.env.LOG_LEVEL || 'info'
};

/**
 * Validates that we have at least some configuration
 * In development, we can use mock data if credentials aren't provided
 * In production, all credentials should be provided
 */
function validateConfig() {
  if (config.NODE_ENV === 'production') {
    const required = [
      'QB.ACCESS_TOKEN',
      'PORTPRO.API_KEY',
      'SAMSARA.API_TOKEN'
    ];

    required.forEach(key => {
      const [section, field] = key.split('.');
      if (!config[section][field]) {
        throw new Error(`Missing required environment variable: ${key}`);
      }
    });
  }

  // Log configuration status
  const hasQB = !!config.QB.ACCESS_TOKEN;
  const hasPortPro = !!config.PORTPRO.API_KEY;
  const hasSamsara = !!config.SAMSARA.API_TOKEN;

  console.log('Configuration Status:');
  console.log(`  QuickBooks: ${hasQB ? 'Configured' : 'Using mock data'}`);
  console.log(`  PortPro: ${hasPortPro ? 'Configured' : 'Using mock data'}`);
  console.log(`  Samsara: ${hasSamsara ? 'Configured' : 'Using mock data'}`);
  console.log(`  Mock Data Mode: ${config.USE_MOCK_DATA ? 'ON' : 'OFF'}`);
}

validateConfig();

module.exports = config;
