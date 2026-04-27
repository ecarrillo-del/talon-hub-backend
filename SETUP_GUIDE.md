# Talon Hub Backend - Setup Guide

Step-by-step guide to get the backend running locally and in the cloud.

## Table of Contents

1. [Local Development Setup](#local-development-setup)
2. [Getting API Credentials](#getting-api-credentials)
3. [Running the Server](#running-the-server)
4. [Testing the API](#testing-the-api)
5. [Cloud Deployment](#cloud-deployment)
6. [Connecting the Frontend](#connecting-the-frontend)

---

## Local Development Setup

### Prerequisites

- **Node.js** 14+ (Download from https://nodejs.org)
- **npm** or **yarn** (comes with Node.js)
- **Git** (optional, for version control)

### Verify Installation

```bash
node --version
npm --version
```

### Step 1: Clone or Download the Project

If you have git:
```bash
git clone <your-repo-url> talon-hub-backend
cd talon-hub-backend
```

Or download the ZIP file and extract it:
```bash
cd talon-hub-backend
```

### Step 2: Install Dependencies

```bash
npm install
```

This installs all required packages listed in `package.json`. Takes about 1-2 minutes.

### Step 3: Create .env File

Copy the example:
```bash
cp .env.example .env
```

Now edit `.env` with your favorite editor (VS Code, notepad, etc):
```bash
# Use nano (Mac/Linux)
nano .env

# Or VS Code
code .env

# Or just open in Notepad/Notepad++
```

### Step 4: Add Your Credentials (Optional for Development)

Leave as-is to use mock data, or add your real credentials:

```env
NODE_ENV=development
PORT=5000
FRONTEND_URL=http://localhost:3000

# Add your credentials here (see "Getting API Credentials" section)
QB_CLIENT_ID=xxx
PORTPRO_API_KEY=xxx
SAMSARA_API_TOKEN=xxx
CLAUDE_API_KEY=xxx

USE_MOCK_DATA=false
```

### Step 5: Start the Server

```bash
npm run dev
```

You should see:
```
========================================
Talon Hub Backend API Server
========================================
Environment: development
Port: 5000
URL: http://localhost:5000
Frontend: http://localhost:3000

API Documentation: http://localhost:5000/api
Health Check: http://localhost:5000/health
========================================
```

### Step 6: Test It's Running

Open a new terminal and test:

```bash
curl http://localhost:5000/health
```

Or open in browser: http://localhost:5000/api

---

## Getting API Credentials

### QuickBooks Online Setup

This is the most involved one. Follow carefully.

1. **Create Intuit Developer Account**
   - Go to https://developer.intuit.com
   - Sign in with your Intuit account (or create one)

2. **Create an App**
   - Click "My Apps"
   - Click "Create app"
   - Select "QuickBooks Online + Payments"
   - Give it a name: "Talon Hub Dashboard"
   - Click "Create app"

3. **Get Your Credentials**
   - On the app page, find the "Keys & credentials" section
   - Copy:
     - Client ID
     - Client Secret
   - These go in your `.env` as:
     ```
     QB_CLIENT_ID=your_client_id_here
     QB_CLIENT_SECRET=your_client_secret_here
     ```

4. **Get Access Token (More Complex)**
   - You need to complete OAuth flow once
   - This requires connecting to your actual QB account
   - The quickest way: use Intuit's test dashboard or ask your QB administrator
   - Once you have Access Token:
     ```
     QB_ACCESS_TOKEN=your_access_token_here
     QB_REALM_ID=your_realm_id_here
     QB_REFRESH_TOKEN=your_refresh_token_here
     ```

**Note:** If you don't have QB credentials yet, the backend will use mock data. You can add real credentials later.

### PortPro TMS Setup

PortPro provides API access through your account.

1. **Contact Your PortPro Account Manager**
   - Ask for: "API credentials for Talon Hub integration"
   - They'll provide:
     - API Key
     - API Endpoint URL

2. **Add to .env**
   ```
   PORTPRO_API_KEY=your_api_key_here
   PORTPRO_BASE_URL=https://api.portpro.com/v1
   ```

### Samsara Fleet Setup

Samsara has a straightforward API setup.

1. **Log Into Samsara Dashboard**
   - Go to https://app.samsara.com
   - Sign in with your credentials

2. **Create API Token**
   - Go to Settings → Integrations → Developer Settings
   - Click "Create API Token"
   - Name it: "Talon Hub Dashboard"
   - Copy the token (it's long - be careful!)

3. **Add to .env**
   ```
   SAMSARA_API_TOKEN=your_api_token_here
   ```

### Claude API Setup (Optional)

For AI-powered briefs, you'll need Claude API access.

1. **Create Anthropic Account**
   - Go to https://console.anthropic.com
   - Sign up or sign in

2. **Create API Key**
   - Click "API Keys" in left menu
   - Click "Create Key"
   - Copy the key

3. **Add to .env**
   ```
   CLAUDE_API_KEY=your_api_key_here
   ```

---

## Running the Server

### Development Mode (Recommended)

Includes auto-reload when you change files:

```bash
npm run dev
```

### Production Mode

Single run (what cloud platforms use):

```bash
npm start
```

### Environment Variables

You can override .env with command line:

```bash
PORT=8000 npm start
NODE_ENV=production npm start
```

### Stopping the Server

Press `Ctrl+C` in the terminal.

---

## Testing the API

### Test with cURL

```bash
# Get dashboard
curl http://localhost:5000/api/dashboard

# Get with scenario
curl "http://localhost:5000/api/dashboard?scenario=bull"

# Get unbilled loads
curl http://localhost:5000/api/recon/unbilled

# Get vehicle locations
curl http://localhost:5000/api/samsara/locations

# Check health
curl http://localhost:5000/api/dashboard/health
```

### Test in Browser

Visit these URLs directly:

- http://localhost:5000/api - API docs
- http://localhost:5000/api/dashboard - Dashboard data
- http://localhost:5000/api/dashboard/health - Health check
- http://localhost:5000/api/recon/unbilled - Unbilled loads
- http://localhost:5000/api/samsara/vehicles - Fleet vehicles

### Test with Postman

1. Download Postman: https://www.postman.com/downloads
2. Import this cURL command:
   ```
   curl http://localhost:5000/api/dashboard?scenario=base
   ```
3. Click "Send"

---

## Cloud Deployment

### Option 1: Railway (Recommended)

Railway is the easiest. Free tier gives you 500 hours/month.

**Step 1: Create Account**
- Go to https://railway.app
- Sign up with GitHub (easiest)

**Step 2: Create Project**
- Click "New Project"
- Click "Deploy from GitHub repo"
- Connect your GitHub account
- Select your `talon-hub-backend` repo

**Step 3: Add Environment Variables**
- In Railway dashboard, go to Variables
- Add all variables from your `.env`:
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
  ```

**Step 4: Deploy**
- Railway will automatically deploy when you push to main
- Get your Railway URL (looks like: `https://talon-hub-backend-production.up.railway.app`)

**Step 5: Connect Frontend**
- In your Magic Patterns frontend, set:
  ```
  REACT_APP_API_URL=https://talon-hub-backend-production.up.railway.app/api
  ```

### Option 2: Render

Render is also very simple. One free service included.

**Step 1: Create Account**
- Go to https://render.com
- Sign up (GitHub recommended)

**Step 2: Create Web Service**
- Click "New +"
- Select "Web Service"
- Connect GitHub repo

**Step 3: Configure**
- Name: `talon-hub-backend`
- Environment: `Node`
- Build Command: `npm install`
- Start Command: `npm start`

**Step 4: Add Environment Variables**
- Scroll to "Environment"
- Add all variables from `.env`

**Step 5: Deploy**
- Click "Create Web Service"
- Render will build and deploy
- Get your URL (looks like: `https://talon-hub-backend.onrender.com`)

### Option 3: Heroku

Heroku stopped free tier, but still an option:

```bash
# Install Heroku CLI
npm install -g heroku

# Login
heroku login

# Create app
heroku create talon-hub-backend

# Add environment variables
heroku config:set QB_CLIENT_ID=xxx PORTPRO_API_KEY=xxx ...

# Deploy
git push heroku main

# View logs
heroku logs --tail
```

---

## Connecting the Frontend

Once your backend is running, your Magic Patterns frontend needs to know where to call.

### Configuration

Create/edit `.env` in your frontend project:

```env
# Development (local backend)
REACT_APP_API_URL=http://localhost:5000/api

# Production (cloud backend)
REACT_APP_API_URL=https://talon-hub-backend.railway.app/api
```

### Usage in Code

```javascript
// Example React hook
import { useEffect, useState } from 'react';

function Dashboard() {
  const [dashboard, setDashboard] = useState(null);
  const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

  useEffect(() => {
    fetch(`${API_URL}/dashboard?scenario=base`)
      .then(res => res.json())
      .then(data => setDashboard(data))
      .catch(err => console.error('Failed to fetch:', err));
  }, []);

  return (
    <div>
      {dashboard && (
        <div>
          <h1>Cash Position: ${dashboard.data.summary.startingCash}</h1>
          <p>Projected Ending Cash: ${dashboard.data.summary.projectedEndingCash}</p>
        </div>
      )}
    </div>
  );
}
```

---

## Troubleshooting

### "npm: command not found"

Node.js isn't installed. Download from https://nodejs.org and install.

### "Port 5000 already in use"

Something else is using port 5000. Either:
- Kill the process: `lsof -i :5000` and `kill -9 <PID>`
- Use different port: `PORT=5001 npm run dev`

### "Cannot find module 'express'"

Dependencies aren't installed:
```bash
npm install
```

### "Connection refused" from frontend

Backend isn't running. Start it:
```bash
npm run dev
```

Or check the frontend is using correct API URL in `.env`.

### "401 Unauthorized" errors

API credentials are wrong or expired. Check:
```bash
# Verify credentials in .env
cat .env

# Check logs for which API failed
npm run dev
# Look at error messages
```

### Slow responses

External APIs (QB, PortPro, Samsara) might be slow. Add caching on frontend:

```javascript
const API_CACHE = {};
const CACHE_TIME = 5 * 60 * 1000; // 5 minutes

async function fetchWithCache(url) {
  const now = Date.now();
  if (API_CACHE[url] && API_CACHE[url].time + CACHE_TIME > now) {
    return API_CACHE[url].data;
  }
  
  const response = await fetch(url);
  const data = await response.json();
  API_CACHE[url] = { data, time: now };
  return data;
}
```

---

## Next Steps

1. ✓ Backend running locally
2. ✓ API working (test with cURL/browser)
3. ✓ Cloud deployment ready
4. → Connect Magic Patterns frontend
5. → Test full integration
6. → Deploy frontend to cloud

---

## Getting Help

### Check Logs

During development:
```bash
npm run dev
# Look at console output
```

On Railway/Render:
- Railway: Click "Logs" tab in dashboard
- Render: Click "Logs" in service dashboard

### API Status

```bash
curl http://localhost:5000/api/dashboard/health
```

Returns connection status for all integrations.

### Documentation

- Full docs: `/README.md`
- API reference: `/API_REFERENCE.md`
- Architecture: See code comments

---

## Summary

| Step | Command | Purpose |
|------|---------|---------|
| 1 | `npm install` | Install dependencies |
| 2 | `cp .env.example .env` | Create config file |
| 3 | `nano .env` | Add credentials |
| 4 | `npm run dev` | Start server |
| 5 | `curl http://localhost:5000/api` | Test API |
| 6 | Deploy to Railway/Render | Go live |
| 7 | Add API_URL to frontend | Connect everything |

Good luck! You've got this.

---

For questions, contact: e.carrillo@talonlogisticsinc.com
