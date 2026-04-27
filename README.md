# Talon Hub Backend API

Production-ready Node.js/Express backend for the Talon Hub Dashboard. This is the source-of-truth API that integrates PortPro TMS, QuickBooks Online, and Samsara Fleet data.

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment

Copy the example file and add your credentials:

```bash
cp .env.example .env
```

Edit `.env` with your API credentials (see [Credentials Setup](#credentials-setup) below).

### 3. Run Local Server

```bash
npm run dev
```

Server will start at `http://localhost:5000`

Test it:
```bash
curl http://localhost:5000/api
```

## Features

- **Real-time Dashboard**: Cash position, revenue, expenses, profit projections
- **Billing Reconciliation**: Unbilled loads, revenue by customer, status tracking
- **Financial Reporting**: Invoices, aging reports, cash flow analysis
- **Fleet Management**: Vehicle locations, driver status, HOS logs, safety alerts
- **AI Briefs**: Claude API integration for executive summaries
- **Mock Data**: Works without credentials for development
- **Error Handling**: Consistent error responses across all endpoints
- **Rate Limiting**: 100 requests per 15 minutes per IP
- **CORS**: Configured for frontend integration
- **Logging**: Request/response logging and debug output

## API Endpoints

### Dashboard
```
GET  /api/dashboard?scenario=base|bull|bear
GET  /api/dashboard/scenarios
GET  /api/dashboard/health
```

### Reconciliation
```
GET  /api/recon
GET  /api/recon/unbilled
GET  /api/recon/status
GET  /api/recon/revenue
GET  /api/recon/customers
POST /api/recon/load/:loadId/bill
```

### QuickBooks
```
GET  /api/quickbooks
GET  /api/quickbooks/invoices
GET  /api/quickbooks/aging
GET  /api/quickbooks/cashflow
GET  /api/quickbooks/customers
POST /api/quickbooks/payment
```

### Samsara
```
GET  /api/samsara
GET  /api/samsara/vehicles
GET  /api/samsara/locations
GET  /api/samsara/drivers
GET  /api/samsara/drivers/:driverId/hos
GET  /api/samsara/vehicles/:vehicleId/trips
GET  /api/samsara/alerts
```

### AI Briefs
```
POST /api/brief
POST /api/brief/analyze-costs
GET  /api/brief/template
```

## Project Structure

```
talon-hub-backend/
├── config/
│   └── environment.js        # Configuration and env validation
├── services/
│   ├── quickbooksService.js  # QB API integration
│   ├── portproService.js     # PortPro TMS integration
│   ├── samsaraService.js     # Samsara Fleet integration
│   └── claudeService.js      # Claude API integration
├── controllers/
│   ├── dashboardController.js
│   ├── reconController.js
│   ├── quickbooksController.js
│   ├── samsaraController.js
│   └── briefController.js
├── routes/
│   ├── dashboard.js
│   ├── recon.js
│   ├── quickbooks.js
│   ├── samsara.js
│   └── brief.js
├── middleware/
│   └── errorMiddleware.js    # Error handling
├── utils/
│   ├── logger.js             # Logging utility
│   ├── errorHandler.js       # Error utilities
│   └── mockData.js           # Mock data for development
├── server.js                 # Main entry point
├── package.json
├── .env.example
└── README.md
```

## Credentials Setup

### QuickBooks Online

1. Go to https://developer.intuit.com
2. Sign in with your Intuit account
3. Create an app in your Developer account
4. Get these credentials:
   - **QB_CLIENT_ID**: OAuth 2.0 Client ID
   - **QB_CLIENT_SECRET**: Client Secret
   - **QB_REALM_ID**: Your QuickBooks Realm ID
   - **QB_ACCESS_TOKEN**: OAuth Access Token (from auth flow)
   - **QB_REFRESH_TOKEN**: OAuth Refresh Token

Add to `.env`:
```
QB_CLIENT_ID=your_client_id
QB_CLIENT_SECRET=your_client_secret
QB_REALM_ID=your_realm_id
QB_ACCESS_TOKEN=your_access_token
QB_REFRESH_TOKEN=your_refresh_token
```

### PortPro TMS

1. Contact your PortPro account manager
2. Request API credentials
3. Get your **PORTPRO_API_KEY**

Add to `.env`:
```
PORTPRO_API_KEY=your_api_key
PORTPRO_BASE_URL=https://api.portpro.com/v1
```

### Samsara Fleet

1. Go to https://app.samsara.com/settings/integrations/developer-settings
2. Create API token
3. Get your **SAMSARA_API_TOKEN**

Add to `.env`:
```
SAMSARA_API_TOKEN=your_api_token
SAMSARA_BASE_URL=https://api.samsara.com
```

### Claude API (Optional)

For AI-powered briefs:

1. Go to https://console.anthropic.com
2. Create API key
3. Get your **CLAUDE_API_KEY**

Add to `.env`:
```
CLAUDE_API_KEY=your_api_key
```

### Testing Without Credentials

The backend includes mock data and will work without any credentials for development:

```
USE_MOCK_DATA=true
```

All endpoints will return realistic mock data. When credentials are provided, they automatically switch to real data.

## Example API Responses

### Dashboard (Base Scenario)

```bash
curl http://localhost:5000/api/dashboard?scenario=base
```

Response:
```json
{
  "success": true,
  "data": {
    "scenario": "base",
    "summary": {
      "startingCash": 250000,
      "projectedEndingCash": 450000,
      "netCashFlow": 200000,
      "totalRevenue": 328400,
      "totalExpenses": 205200,
      "netProfit": 123200,
      "profitMargin": "37.53%"
    },
    "metrics": {
      "avgWeeklyRevenue": 13683,
      "avgWeeklyExpenses": 8550,
      "carrierAccountsPayable": 45000,
      "cashOnHand": 250000
    },
    "weeklyData": {
      "revenue": [12500, 13200, 12800, ...],
      "expenses": [8200, 8400, 8100, ...],
      "weeks": ["Week 1", "Week 2", ...]
    }
  },
  "timestamp": "2024-04-26T10:30:00Z"
}
```

### Unbilled Loads

```bash
curl http://localhost:5000/api/recon/unbilled
```

Response:
```json
{
  "success": true,
  "data": {
    "loads": [
      {
        "loadId": "LOAD-001",
        "customerId": "CUST-001",
        "customerName": "ABC Manufacturing",
        "loadAmount": 2500,
        "daysUnbilled": 5,
        "origin": "Chicago, IL",
        "destination": "Detroit, MI",
        "status": "delivered"
      }
    ],
    "count": 3,
    "totalRevenue": 7500,
    "averageDaysUnbilled": 5
  },
  "timestamp": "2024-04-26T10:30:00Z"
}
```

### Vehicle Locations

```bash
curl http://localhost:5000/api/samsara/locations
```

Response:
```json
{
  "success": true,
  "data": {
    "locations": [
      {
        "vehicleId": "VH-001",
        "name": "Truck 001",
        "latitude": 41.8781,
        "longitude": -87.6298,
        "address": "Chicago, IL",
        "status": "active",
        "lastUpdate": "2024-04-26T10:30:00Z"
      }
    ],
    "count": 3,
    "lastUpdate": "2024-04-26T10:30:00Z"
  },
  "timestamp": "2024-04-26T10:30:00Z"
}
```

## Deployment

### Option 1: Railway (Recommended)

1. Create account at https://railway.app
2. Connect your GitHub repo
3. Create new project, select GitHub repo
4. Add environment variables in Railway dashboard
5. Deploy! (automatic on push to main)

Railway provides:
- Free tier: 500 hours/month
- Auto-deploy from GitHub
- Built-in monitoring
- PostgreSQL/Redis if needed

### Option 2: Render

1. Create account at https://render.com
2. Create new Web Service
3. Connect GitHub repo
4. Set build command: `npm install`
5. Set start command: `npm start`
6. Add environment variables
7. Deploy!

Render provides:
- Free tier: One service
- Auto-deploy from GitHub
- Built-in SSL/TLS
- Good performance

### Environment Variables for Deployment

Set these in your platform's dashboard:

```
NODE_ENV=production
PORT=5000
FRONTEND_URL=https://your-frontend-url.com
QB_CLIENT_ID=xxx
QB_CLIENT_SECRET=xxx
QB_REALM_ID=xxx
QB_ACCESS_TOKEN=xxx
QB_REFRESH_TOKEN=xxx
PORTPRO_API_KEY=xxx
SAMSARA_API_TOKEN=xxx
CLAUDE_API_KEY=xxx
USE_MOCK_DATA=false
LOG_LEVEL=info
```

### Database (Optional)

The current version uses mock data. For persistence, add:

```bash
npm install pg sequelize
```

See `/database` directory for migrations (optional setup).

## Connecting Frontend (Magic Patterns)

Your Magic Patterns frontend should call:

```javascript
const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Example fetch
async function getDashboard(scenario = 'base') {
  const response = await fetch(`${API_BASE}/dashboard?scenario=${scenario}`);
  return response.json();
}

async function getUnbilledLoads() {
  const response = await fetch(`${API_BASE}/recon/unbilled`);
  return response.json();
}

async function getVehicleLocations() {
  const response = await fetch(`${API_BASE}/samsara/locations`);
  return response.json();
}
```

Set `REACT_APP_API_URL` in your `.env`:
```
REACT_APP_API_URL=http://localhost:5000/api  (development)
REACT_APP_API_URL=https://your-backend-url.com/api  (production)
```

## Monitoring & Logs

### Local Development

Logs appear in terminal with timestamps:
```
[INFO] 2024-04-26T10:30:00Z - Dashboard fetched with scenario: base
[ERROR] 2024-04-26T10:31:00Z - Failed to fetch invoices
```

### Production

Logs are printed to stdout. Check your platform's dashboard:

- **Railway**: View → Logs
- **Render**: Logs tab

## Troubleshooting

### "Connection refused" error

Make sure server is running:
```bash
npm run dev
```

### "Cannot find module" error

Reinstall dependencies:
```bash
rm -rf node_modules package-lock.json
npm install
```

### 401 Unauthorized from external APIs

Check your credentials in `.env`. They may have expired. For QuickBooks, refresh tokens may need updating.

### CORS errors in frontend

Make sure `FRONTEND_URL` in `.env` matches your frontend URL:
```
FRONTEND_URL=http://localhost:3000  (dev)
FRONTEND_URL=https://your-frontend.com  (prod)
```

### Slow responses from external APIs

This is normal - PortPro, QuickBooks, and Samsara have varying latency. Consider caching:

```javascript
// In your frontend
const cache = {};
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

async function getCachedDashboard() {
  const now = Date.now();
  if (cache.dashboard && cache.dashboardTime + CACHE_DURATION > now) {
    return cache.dashboard;
  }
  
  const data = await fetch('/api/dashboard').then(r => r.json());
  cache.dashboard = data;
  cache.dashboardTime = now;
  return data;
}
```

## API Reference

See `/API_REFERENCE.md` for detailed endpoint documentation with examples.

## Development

### Adding a New Endpoint

1. Create service in `/services` if needed
2. Create controller in `/controllers`:
   ```javascript
   const getNewData = asyncHandler(async (req, res) => {
     // Your logic here
     return res.json({ success: true, data: {...} });
   });
   ```
3. Add route in `/routes`:
   ```javascript
   router.get('/new-endpoint', controllerFunction);
   ```
4. Register in `server.js`:
   ```javascript
   app.use('/api/new', newRoutes);
   ```

### Testing Endpoints

```bash
# Dashboard
curl http://localhost:5000/api/dashboard

# With query params
curl "http://localhost:5000/api/dashboard?scenario=bull"

# POST with data
curl -X POST http://localhost:5000/api/recon/load/LOAD-001/bill \
  -H "Content-Type: application/json"

# With filters
curl "http://localhost:5000/api/quickbooks/invoices?status=overdue"
```

## Security

- Environment variables never committed (.env in .gitignore)
- Rate limiting on all API endpoints
- CORS configured for frontend domain only
- Helmet.js for HTTP headers
- Input validation on all endpoints
- Error messages don't leak sensitive data in production

## Performance

- Request/response logging
- Async/await error handling
- Parallel requests where possible
- Mock data for instant development
- No database queries to optimize

## Support

### Debugging

Enable debug logging:
```bash
LOG_LEVEL=debug npm run dev
```

### API Status

Check integration health:
```bash
curl http://localhost:5000/api/dashboard/health
```

Returns connection status for all integrations.

## License

ISC - Created for Talon Logistics Inc

---

**Created by**: Emmanuel Carrillo
**For**: Talon Logistics Inc Dashboard
**Email**: e.carrillo@talonlogisticsinc.com
