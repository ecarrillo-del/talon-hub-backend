# Quick Commands Reference

Copy-paste commands to get started immediately.

## Getting Started (2 minutes)

```bash
# Navigate to project
cd talon-hub-backend

# Install dependencies
npm install

# Start the server
npm run dev
```

Server will be at: **http://localhost:5000**

## Test All Endpoints

Copy any of these commands and run them in a new terminal while server is running.

### Dashboard

```bash
# Base scenario
curl http://localhost:5000/api/dashboard

# Bull scenario (+20% revenue)
curl "http://localhost:5000/api/dashboard?scenario=bull"

# Bear scenario (-20% revenue)
curl "http://localhost:5000/api/dashboard?scenario=bear"

# All scenarios
curl http://localhost:5000/api/dashboard/scenarios

# Check API health
curl http://localhost:5000/api/dashboard/health
```

### Reconciliation

```bash
# Everything
curl http://localhost:5000/api/recon

# Unbilled loads
curl http://localhost:5000/api/recon/unbilled

# Unbilled for 5+ days
curl "http://localhost:5000/api/recon/unbilled?minDaysUnbilled=5"

# Unbilled for specific customer
curl "http://localhost:5000/api/recon/unbilled?customerId=CUST-001"

# Load status breakdown
curl http://localhost:5000/api/recon/status

# Revenue by customer
curl http://localhost:5000/api/recon/revenue

# Top 5 customers
curl "http://localhost:5000/api/recon/revenue?limit=5"

# All customers
curl http://localhost:5000/api/recon/customers

# Search customers
curl "http://localhost:5000/api/recon/customers?search=ABC"

# Mark load as billed
curl -X POST http://localhost:5000/api/recon/load/LOAD-001/bill
```

### QuickBooks

```bash
# Everything
curl http://localhost:5000/api/quickbooks

# All invoices
curl http://localhost:5000/api/quickbooks/invoices

# Only overdue invoices
curl "http://localhost:5000/api/quickbooks/invoices?status=overdue"

# Only open invoices
curl "http://localhost:5000/api/quickbooks/invoices?status=open"

# Invoices for one customer
curl "http://localhost:5000/api/quickbooks/invoices?customerId=CUST-001"

# Aging report
curl http://localhost:5000/api/quickbooks/aging

# Cash flow
curl http://localhost:5000/api/quickbooks/cashflow

# QB customers
curl http://localhost:5000/api/quickbooks/customers

# Record a payment
curl -X POST http://localhost:5000/api/quickbooks/payment \
  -H "Content-Type: application/json" \
  -d '{
    "invoiceId": "INV-001",
    "amount": 2500,
    "customerId": "CUST-001",
    "method": "check"
  }'
```

### Samsara Fleet

```bash
# Everything
curl http://localhost:5000/api/samsara

# All vehicles
curl http://localhost:5000/api/samsara/vehicles

# Vehicle locations (for map)
curl http://localhost:5000/api/samsara/locations

# Specific vehicles
curl "http://localhost:5000/api/samsara/locations?vehicleIds=VH-001,VH-002"

# All drivers
curl http://localhost:5000/api/samsara/drivers

# Search drivers
curl "http://localhost:5000/api/samsara/drivers?search=John"

# Driver HOS logs
curl http://localhost:5000/api/samsara/drivers/DRV-001/hos

# Vehicle trips
curl http://localhost:5000/api/samsara/vehicles/VH-001/trips

# Safety alerts
curl http://localhost:5000/api/samsara/alerts

# Only high severity alerts
curl "http://localhost:5000/api/samsara/alerts?severity=high"

# Last 10 alerts
curl "http://localhost:5000/api/samsara/alerts?limit=10"
```

### AI Briefs

```bash
# Generate brief (base scenario)
curl -X POST http://localhost:5000/api/brief \
  -H "Content-Type: application/json" \
  -d '{"scenario": "base"}'

# Bull scenario brief
curl -X POST http://localhost:5000/api/brief \
  -H "Content-Type: application/json" \
  -d '{"scenario": "bull"}'

# Bear scenario brief
curl -X POST http://localhost:5000/api/brief \
  -H "Content-Type: application/json" \
  -d '{"scenario": "bear"}'

# Get template brief (no API call)
curl "http://localhost:5000/api/brief/template?scenario=base"

# Analyze costs
curl -X POST http://localhost:5000/api/brief/analyze-costs \
  -H "Content-Type: application/json" \
  -d '{
    "fuel": 50000,
    "labor": 120000,
    "maintenance": 35000,
    "insurance": 25000,
    "other": 15000
  }'
```

## Configuration

```bash
# View current config
cat .env

# Create env file
cp .env.example .env

# Edit with nano
nano .env

# Edit with VS Code
code .env
```

## Project Commands

```bash
# Install dependencies
npm install

# Start in development mode (auto-reload)
npm run dev

# Start in production mode
npm start

# Stop server
# Press Ctrl+C in terminal

# Check npm version
npm --version

# Check node version
node --version

# Update npm
npm install -g npm

# Clear npm cache
npm cache clean --force

# Reinstall everything
rm -rf node_modules package-lock.json
npm install
```

## Debugging

```bash
# Run with debug logging
LOG_LEVEL=debug npm run dev

# Run on different port
PORT=5001 npm run dev

# Run with environment variable
NODE_ENV=production npm start

# Check if port is available
lsof -i :5000

# Kill process on port
kill -9 <PID>
```

## Deployment (Railway)

```bash
# Install Railway CLI
npm install -g @railway/cli

# Login to Railway
railway login

# Create new project
railway init

# Set environment variables
railway variables set PORTPRO_API_KEY=xxx
railway variables set SAMSARA_API_TOKEN=xxx
railway variables set QB_CLIENT_ID=xxx

# Deploy
railway up

# View logs
railway logs

# View status
railway status
```

## Deployment (Render)

```bash
# No CLI needed - use web dashboard at https://render.com

# Push to GitHub
git add .
git commit -m "Initial commit"
git push origin main

# Then create service in Render dashboard
# Service will auto-deploy on push
```

## Testing Tools

### Browser (Easiest)

Just visit these URLs in your browser:
- http://localhost:5000/api
- http://localhost:5000/api/dashboard
- http://localhost:5000/api/samsara/vehicles

### Postman

1. Download: https://www.postman.com/downloads
2. Create new request
3. Paste any cURL command
4. Click Send

### VS Code REST Client

Install extension "REST Client", then create `test.http`:

```http
### Dashboard
GET http://localhost:5000/api/dashboard

### Unbilled
GET http://localhost:5000/api/recon/unbilled

### Vehicles
GET http://localhost:5000/api/samsara/vehicles
```

Click "Send Request" above each one.

## Common Issues & Fixes

```bash
# Port already in use
PORT=5001 npm run dev

# Module not found
npm install

# Permission denied (Mac/Linux)
sudo npm install -g npm

# Can't find npm
# Install Node.js from https://nodejs.org

# API returns 404
# Check the endpoint URL spelling
# See API_REFERENCE.md for correct URLs

# CORS error
# Make sure FRONTEND_URL in .env matches frontend URL

# 401 error
# Check credentials in .env
# Run: cat .env
```

## Useful One-Liners

```bash
# Test all endpoints at once
for endpoint in dashboard recon/unbilled quickbooks/invoices samsara/vehicles; do
  echo "Testing: /api/$endpoint"
  curl -s http://localhost:5000/api/$endpoint | jq '.' | head -5
done

# Pretty print JSON response
curl http://localhost:5000/api/dashboard | jq '.'

# Get just the data portion
curl http://localhost:5000/api/dashboard | jq '.data'

# Count unbilled loads
curl http://localhost:5000/api/recon/unbilled | jq '.data.count'

# Check server response time
time curl http://localhost:5000/api/dashboard > /dev/null

# Watch API for changes (every 5 seconds)
watch -n 5 'curl -s http://localhost:5000/api/dashboard/health | jq .'
```

## File Editing

```bash
# View .env
cat .env

# View package.json
cat package.json

# View logs while running
# Terminal 1: npm run dev
# Terminal 2: tail -f /var/log/myapp.log

# Edit server port in .env
sed -i 's/PORT=5000/PORT=5001/' .env

# Find all API endpoints
grep -r "router\." routes/
```

## Git Commands (If Using GitHub)

```bash
# Initialize repo
git init

# Add files
git add .

# Commit
git commit -m "Initial commit: Talon Hub backend"

# Push to GitHub
git remote add origin https://github.com/YOUR-USERNAME/talon-hub-backend.git
git branch -M main
git push -u origin main

# Update after changes
git add .
git commit -m "Updated endpoints"
git push
```

## JSON Pretty Printing

With jq (install with `brew install jq` on Mac):

```bash
# Pretty print
curl http://localhost:5000/api/dashboard | jq '.'

# Get specific field
curl http://localhost:5000/api/dashboard | jq '.data.summary'

# Get array length
curl http://localhost:5000/api/recon/unbilled | jq '.data.loads | length'

# Filter results
curl http://localhost:5000/api/quickbooks/invoices | jq '.data.invoices[] | select(.status=="overdue")'
```

## Status Checks

```bash
# Is server running?
curl http://localhost:5000/health

# All connections OK?
curl http://localhost:5000/api/dashboard/health

# Which integrations work?
curl http://localhost:5000/api/dashboard/health | jq '.integrations'

# API response time
curl -w "\nTime: %{time_total}s\n" http://localhost:5000/api/dashboard

# Server uptime
curl http://localhost:5000/api/dashboard/health | jq '.api.uptime'
```

## Frontend Integration

```javascript
// In your React/Vue/Angular code
const API_URL = 'http://localhost:5000/api';

// Fetch dashboard
fetch(`${API_URL}/dashboard?scenario=base`)
  .then(r => r.json())
  .then(data => console.log(data));

// Fetch with error handling
async function getUnbilled() {
  try {
    const response = await fetch(`${API_URL}/recon/unbilled`);
    if (!response.ok) throw new Error('Failed to fetch');
    return response.json();
  } catch (error) {
    console.error('Error:', error);
  }
}
```

## Quick Reference

| Task | Command |
|------|---------|
| Start dev | `npm run dev` |
| Start prod | `npm start` |
| Install deps | `npm install` |
| Test API | `curl http://localhost:5000/api/dashboard` |
| Check health | `curl http://localhost:5000/api/dashboard/health` |
| View config | `cat .env` |
| Edit config | `nano .env` |
| Deploy | Push to GitHub + connect Railway |
| View logs | Check Railway/Render dashboard |
| Change port | `PORT=5001 npm run dev` |
| Enable debug | `LOG_LEVEL=debug npm run dev` |

---

**Most common workflow:**

```bash
npm install          # Once
npm run dev         # Every time you want to work
# Press Ctrl+C to stop
```

That's it! See API_REFERENCE.md for endpoint details.
