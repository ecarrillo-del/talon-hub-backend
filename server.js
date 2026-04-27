/**
 * Talon Hub Backend API Server
 * Main entry point
 *
 * This server provides a consolidated API for the Talon Hub Dashboard frontend
 * It integrates with PortPro TMS, QuickBooks Online, and Samsara Fleet APIs
 *
 * Environment: Local development (localhost:5000) or Cloud (Railway/Render)
 */

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');

// Import configuration and middleware
const config = require('./config/environment');
const logger = require('./utils/logger');
const errorHandler = require('./middleware/errorMiddleware');

// Import routes
const dashboardRoutes = require('./routes/dashboard');
const reconRoutes = require('./routes/recon');
const quickbooksRoutes = require('./routes/quickbooks');
const samsaraRoutes = require('./routes/samsara');
const briefRoutes = require('./routes/brief');

// Initialize Express app
const app = express();

// Trust proxy (needed for ngrok and other reverse proxies like cloudflare)
app.set('trust proxy', 1);

// Initialize database
const database = require('./utils/initDatabase');
database.initialize().catch(err => {
  logger.error('Failed to initialize database:', err);
  process.exit(1);
});

// CORS configuration FIRST - before Helmet and other middleware
// This must run before any other middleware that might set headers
app.use((req, res, next) => {
  // Allow all origins (not using credentials)
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS, PATCH');
  res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  res.header('Access-Control-Max-Age', '3600');

  // Handle preflight OPTIONS requests
  if (req.method === 'OPTIONS') {
    return res.sendStatus(200);
  }

  next();
});

// Security middleware
// Disable Helmet's CORP header to allow cross-origin requests from Magic Patterns
app.use(helmet({
  crossOriginResourcePolicy: false,
  frameguard: false // Allow embedding in iframes
}));

// Logging middleware
app.use(morgan('dev'));

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});
app.use('/api/', limiter);

// Body parser middleware
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// Health check endpoint (no rate limiting)
app.get('/health', (req, res) => {
  res.json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});


// API Routes
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/recon', reconRoutes);
app.use('/api/quickbooks', quickbooksRoutes);
app.use('/api/samsara', samsaraRoutes);
app.use('/api/brief', briefRoutes);

// Root endpoint - API documentation
app.get('/api', (req, res) => {
  res.json({
    success: true,
    message: 'Talon Hub Backend API',
    version: '1.0.0',
    endpoints: {
      dashboard: {
        description: 'Financial dashboard metrics',
        endpoints: [
          'GET /api/dashboard?scenario=base|bull|bear',
          'GET /api/dashboard/scenarios',
          'GET /api/dashboard/health'
        ]
      },
      recon: {
        description: 'Billing reconciliation and load analysis',
        endpoints: [
          'GET /api/recon',
          'GET /api/recon/unbilled',
          'GET /api/recon/status',
          'GET /api/recon/revenue',
          'GET /api/recon/customers',
          'POST /api/recon/load/:loadId/bill'
        ]
      },
      quickbooks: {
        description: 'QuickBooks data and invoicing',
        endpoints: [
          'GET /api/quickbooks',
          'GET /api/quickbooks/invoices',
          'GET /api/quickbooks/aging',
          'GET /api/quickbooks/cashflow',
          'GET /api/quickbooks/customers',
          'POST /api/quickbooks/payment'
        ]
      },
      samsara: {
        description: 'Fleet management and tracking',
        endpoints: [
          'GET /api/samsara',
          'GET /api/samsara/vehicles',
          'GET /api/samsara/locations',
          'GET /api/samsara/drivers',
          'GET /api/samsara/drivers/:driverId/hos',
          'GET /api/samsara/vehicles/:vehicleId/trips',
          'GET /api/samsara/alerts'
        ]
      },
      brief: {
        description: 'AI-powered executive briefs',
        endpoints: [
          'POST /api/brief',
          'POST /api/brief/analyze-costs',
          'GET /api/brief/template'
        ]
      }
    }
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: {
      message: 'Not found',
      path: req.path,
      method: req.method
    }
  });
});

// Error handler middleware (must be last)
app.use(errorHandler);

// Start server
const PORT = config.PORT;
app.listen(PORT, () => {
  logger.info(`
    ========================================
    Talon Hub Backend API Server
    ========================================
    Environment: ${config.NODE_ENV}
    Port: ${PORT}
    URL: http://localhost:${PORT}
    Frontend: ${config.FRONTEND_URL}

    API Documentation: http://localhost:${PORT}/api
    Health Check: http://localhost:${PORT}/health
    ========================================
  `);
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (err) => {
  logger.error('Unhandled Rejection', err);
  process.exit(1);
});

module.exports = app;
