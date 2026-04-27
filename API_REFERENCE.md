# Talon Hub Backend API Reference

Complete endpoint documentation with examples and response formats.

## Base URL

```
Local:      http://localhost:5000/api
Production: https://your-backend-url.com/api
```

---

## Dashboard Endpoints

### GET /dashboard

Returns financial dashboard metrics with scenarios.

**Query Parameters:**
- `scenario`: `base` | `bull` | `bear` (default: `base`)

**Example:**
```bash
curl "http://localhost:5000/api/dashboard?scenario=base"
```

**Response:**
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
      "revenue": [12500, 13200, 12800, 14100, ...],
      "expenses": [8200, 8400, 8100, 8600, ...],
      "weeks": ["Week 1", "Week 2", ...]
    }
  },
  "timestamp": "2024-04-26T10:30:00Z"
}
```

---

### GET /dashboard/scenarios

Returns all scenario summaries for comparison.

**Example:**
```bash
curl http://localhost:5000/api/dashboard/scenarios
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "name": "base",
      "label": "Base Case",
      "projectedEndingCash": 450000,
      "totalRevenue": 328400,
      "totalExpenses": 205200,
      "netProfit": 123200
    },
    {
      "name": "bull",
      "label": "Bullish (+20%)",
      "projectedEndingCash": 520000,
      "totalRevenue": 394080,
      "totalExpenses": 184680,
      "netProfit": 209400
    },
    {
      "name": "bear",
      "label": "Bearish (-20%)",
      "projectedEndingCash": 320000,
      "totalRevenue": 262720,
      "totalExpenses": 225720,
      "netProfit": 37000
    }
  ],
  "timestamp": "2024-04-26T10:30:00Z"
}
```

---

### GET /dashboard/health

Returns API health and integration status.

**Example:**
```bash
curl http://localhost:5000/api/dashboard/health
```

**Response:**
```json
{
  "success": true,
  "status": "healthy",
  "timestamp": "2024-04-26T10:30:00Z",
  "integrations": {
    "quickbooks": {
      "connected": true,
      "status": "connected"
    },
    "portpro": {
      "connected": false,
      "status": "using mock data"
    },
    "samsara": {
      "connected": true,
      "status": "connected"
    }
  },
  "api": {
    "version": "1.0.0",
    "uptime": 3600,
    "environment": "development"
  }
}
```

---

## Reconciliation Endpoints

### GET /recon

Returns complete reconciliation overview.

**Example:**
```bash
curl http://localhost:5000/api/recon
```

**Response:**
```json
{
  "success": true,
  "data": {
    "unbilledLoads": [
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
    "statusDistribution": {
      "pending": 12,
      "dispatched": 25,
      "in_transit": 18,
      "delivered": 42,
      "invoiced": 103
    },
    "revenueByCustomer": [
      {
        "customerId": "CUST-001",
        "name": "ABC Manufacturing",
        "revenue": 45200,
        "loadCount": 8
      }
    ],
    "customers": [...],
    "summary": {
      "totalUnbilledRevenue": 7500,
      "totalUnbilledLoads": 3,
      "averageDaysUnbilled": 5
    }
  },
  "timestamp": "2024-04-26T10:30:00Z"
}
```

---

### GET /recon/unbilled

Returns unbilled loads with optional filtering.

**Query Parameters:**
- `customerId`: Filter by customer
- `minDaysUnbilled`: Minimum days unbilled

**Example:**
```bash
curl "http://localhost:5000/api/recon/unbilled?minDaysUnbilled=5"
```

**Response:**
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

---

### GET /recon/status

Returns load status distribution.

**Example:**
```bash
curl http://localhost:5000/api/recon/status
```

**Response:**
```json
{
  "success": true,
  "data": {
    "distribution": {
      "pending": 12,
      "dispatched": 25,
      "in_transit": 18,
      "delivered": 42,
      "invoiced": 103
    },
    "percentages": {
      "pending": "5.30%",
      "dispatched": "11.05%",
      "in_transit": "7.97%",
      "delivered": "18.58%",
      "invoiced": "45.59%"
    },
    "totalLoads": 200
  },
  "timestamp": "2024-04-26T10:30:00Z"
}
```

---

### GET /recon/revenue

Returns revenue analysis by customer.

**Query Parameters:**
- `startDate`: Start date (YYYY-MM-DD)
- `endDate`: End date (YYYY-MM-DD)
- `limit`: Max results (default: all)

**Example:**
```bash
curl "http://localhost:5000/api/recon/revenue?limit=5"
```

**Response:**
```json
{
  "success": true,
  "data": {
    "customers": [
      {
        "customerId": "CUST-001",
        "name": "ABC Manufacturing",
        "revenue": 45200,
        "loadCount": 8
      }
    ],
    "totalRevenue": 128600,
    "count": 4,
    "topCustomer": {
      "customerId": "CUST-001",
      "name": "ABC Manufacturing",
      "revenue": 45200,
      "loadCount": 8
    }
  },
  "timestamp": "2024-04-26T10:30:00Z"
}
```

---

### GET /recon/customers

Returns customer list.

**Query Parameters:**
- `search`: Search by name or email
- `limit`: Max results

**Example:**
```bash
curl "http://localhost:5000/api/recon/customers?search=ABC"
```

**Response:**
```json
{
  "success": true,
  "data": {
    "customers": [
      {
        "customerId": "CUST-001",
        "name": "ABC Manufacturing",
        "contactEmail": "john@abc-manufacturing.com",
        "totalRevenue": 125600,
        "activeLoads": 3
      }
    ],
    "count": 1,
    "totalCustomers": 4
  },
  "timestamp": "2024-04-26T10:30:00Z"
}
```

---

### POST /recon/load/:loadId/bill

Mark a load as billed.

**Example:**
```bash
curl -X POST http://localhost:5000/api/recon/load/LOAD-001/bill
```

**Response:**
```json
{
  "success": true,
  "data": {
    "message": "Load LOAD-001 marked as billed",
    "load": {
      "loadId": "LOAD-001",
      "status": "invoiced",
      "updatedAt": "2024-04-26T10:30:00Z"
    }
  },
  "timestamp": "2024-04-26T10:30:00Z"
}
```

---

## QuickBooks Endpoints

### GET /quickbooks

Returns QuickBooks summary.

**Example:**
```bash
curl http://localhost:5000/api/quickbooks
```

**Response:**
```json
{
  "success": true,
  "data": {
    "invoices": [...],
    "agingReport": {
      "current": 8200,
      "days30": 5400,
      "days60": 2100,
      "days90": 1300,
      "over90": 800
    },
    "cashFlow": {
      "startingCash": 250000,
      "totalInflows": 185600,
      "totalOutflows": 128400,
      "endingCash": 307200
    },
    "summary": {
      "totalInvoices": 3,
      "openInvoices": 1,
      "paidInvoices": 1,
      "overdueInvoices": 1,
      "totalOutstanding": 17800
    }
  },
  "timestamp": "2024-04-26T10:30:00Z"
}
```

---

### GET /quickbooks/invoices

Returns invoices with optional filtering.

**Query Parameters:**
- `status`: `open` | `paid` | `overdue`
- `customerId`: Filter by customer
- `startDate`: Start date (YYYY-MM-DD)
- `endDate`: End date (YYYY-MM-DD)

**Example:**
```bash
curl "http://localhost:5000/api/quickbooks/invoices?status=overdue"
```

**Response:**
```json
{
  "success": true,
  "data": {
    "invoices": [
      {
        "invoiceId": "INV-001",
        "customerId": "CUST-001",
        "customerName": "ABC Manufacturing",
        "amount": 3500,
        "issueDate": "2024-04-10",
        "dueDate": "2024-05-10",
        "status": "open",
        "daysOverdue": 0
      }
    ],
    "count": 1,
    "totalAmount": 3500,
    "statistics": {
      "open": 1,
      "paid": 1,
      "overdue": 1,
      "overdueAmount": 2800
    }
  },
  "timestamp": "2024-04-26T10:30:00Z"
}
```

---

### GET /quickbooks/aging

Returns accounts receivable aging report.

**Example:**
```bash
curl http://localhost:5000/api/quickbooks/aging
```

**Response:**
```json
{
  "success": true,
  "data": {
    "aging": {
      "current": 8200,
      "days30": 5400,
      "days60": 2100,
      "days90": 1300,
      "over90": 800
    },
    "percentages": {
      "current": "27.59%",
      "days30": "18.21%",
      "days60": "7.09%",
      "days90": "4.39%",
      "over90": "2.70%"
    },
    "total": 29700,
    "riskLevel": "medium",
    "dsoMetric": 45
  },
  "timestamp": "2024-04-26T10:30:00Z"
}
```

---

### GET /quickbooks/cashflow

Returns cash flow summary.

**Query Parameters:**
- `startDate`: Start date (YYYY-MM-DD)
- `endDate`: End date (YYYY-MM-DD)

**Example:**
```bash
curl http://localhost:5000/api/quickbooks/cashflow
```

**Response:**
```json
{
  "success": true,
  "data": {
    "startingCash": 250000,
    "totalInflows": 185600,
    "totalOutflows": 128400,
    "endingCash": 307200,
    "netFlow": 57200,
    "flowRatio": "1.45",
    "endingCashPercentage": "19.29%"
  },
  "timestamp": "2024-04-26T10:30:00Z"
}
```

---

### POST /quickbooks/payment

Record a payment.

**Request Body:**
```json
{
  "invoiceId": "INV-001",
  "amount": 2500,
  "customerId": "CUST-001",
  "method": "check",
  "date": "2024-04-26"
}
```

**Example:**
```bash
curl -X POST http://localhost:5000/api/quickbooks/payment \
  -H "Content-Type: application/json" \
  -d '{
    "invoiceId": "INV-001",
    "amount": 2500,
    "customerId": "CUST-001",
    "method": "check"
  }'
```

**Response:**
```json
{
  "success": true,
  "data": {
    "message": "Payment of $2500 recorded for invoice INV-001",
    "payment": {
      "paymentId": "PAY-1703000000000",
      "invoiceId": "INV-001",
      "amount": 2500,
      "customerId": "CUST-001",
      "method": "check",
      "recordedAt": "2024-04-26T10:30:00Z"
    }
  },
  "timestamp": "2024-04-26T10:30:00Z"
}
```

---

## Samsara Endpoints

### GET /samsara

Returns complete fleet overview.

**Example:**
```bash
curl http://localhost:5000/api/samsara
```

**Response:**
```json
{
  "success": true,
  "data": {
    "vehicles": [...],
    "drivers": [...],
    "safetyAlerts": [...],
    "summary": {
      "totalVehicles": 3,
      "activeVehicles": 2,
      "inTransitVehicles": 1,
      "idleVehicles": 0,
      "totalDrivers": 2,
      "recentAlerts": 2
    }
  },
  "timestamp": "2024-04-26T10:30:00Z"
}
```

---

### GET /samsara/vehicles

Returns vehicle list.

**Query Parameters:**
- `vehicleIds`: Comma-separated vehicle IDs

**Example:**
```bash
curl http://localhost:5000/api/samsara/vehicles
```

**Response:**
```json
{
  "success": true,
  "data": {
    "vehicles": [
      {
        "vehicleId": "VH-001",
        "name": "Truck 001",
        "vin": "1HGCM82633A123456",
        "licensePlate": "TAL-001",
        "status": "active",
        "location": {
          "latitude": 41.8781,
          "longitude": -87.6298,
          "address": "Chicago, IL"
        },
        "lastUpdate": "2024-04-26T10:30:00Z"
      }
    ],
    "count": 3,
    "statusBreakdown": {
      "active": 2,
      "in_transit": 1,
      "idle": 0
    }
  },
  "timestamp": "2024-04-26T10:30:00Z"
}
```

---

### GET /samsara/locations

Returns real-time vehicle locations.

**Example:**
```bash
curl http://localhost:5000/api/samsara/locations
```

**Response:**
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

---

### GET /samsara/drivers

Returns driver list.

**Query Parameters:**
- `search`: Search by name
- `vehicleId`: Filter by vehicle

**Example:**
```bash
curl http://localhost:5000/api/samsara/drivers
```

**Response:**
```json
{
  "success": true,
  "data": {
    "drivers": [
      {
        "driverId": "DRV-001",
        "name": "John Smith",
        "vehicleId": "VH-001",
        "status": "active",
        "hosStatus": "off_duty",
        "hoursRemaining": 14
      }
    ],
    "count": 2,
    "statistics": {
      "totalDrivers": 2,
      "currentlyDriving": 1,
      "atRiskHOS": 0
    }
  },
  "timestamp": "2024-04-26T10:30:00Z"
}
```

---

### GET /samsara/drivers/:driverId/hos

Returns HOS logs for a driver.

**Query Parameters:**
- `startTime`: Start time (ISO 8601)
- `endTime`: End time (ISO 8601)

**Example:**
```bash
curl http://localhost:5000/api/samsara/drivers/DRV-001/hos
```

**Response:**
```json
{
  "success": true,
  "data": {
    "driverId": "DRV-001",
    "hosLogs": [
      {
        "driverId": "DRV-001",
        "status": "off_duty",
        "hoursRemaining": 14,
        "lastUpdated": "2024-04-26T10:30:00Z"
      }
    ],
    "status": {
      "driverId": "DRV-001",
      "status": "off_duty",
      "hoursRemaining": 14
    }
  },
  "timestamp": "2024-04-26T10:30:00Z"
}
```

---

### GET /samsara/vehicles/:vehicleId/trips

Returns trip history.

**Query Parameters:**
- `startTime`: Start time (ISO 8601)
- `endTime`: End time (ISO 8601)

**Example:**
```bash
curl "http://localhost:5000/api/samsara/vehicles/VH-001/trips?startTime=2024-04-01T00:00:00Z&endTime=2024-04-26T00:00:00Z"
```

**Response:**
```json
{
  "success": true,
  "data": {
    "vehicleId": "VH-001",
    "trips": [
      {
        "tripId": "TRIP-001",
        "vehicleId": "VH-001",
        "startTime": "2024-04-26T09:30:00Z",
        "endTime": "2024-04-26T10:30:00Z",
        "distance": 125.5,
        "driverId": "DRV-001"
      }
    ],
    "count": 1,
    "statistics": {
      "totalDistance": "125.5",
      "averageDistance": "125.5"
    }
  },
  "timestamp": "2024-04-26T10:30:00Z"
}
```

---

### GET /samsara/alerts

Returns safety alerts.

**Query Parameters:**
- `severity`: `critical` | `high` | `medium` | `low`
- `startTime`: Start time (ISO 8601)
- `endTime`: End time (ISO 8601)
- `limit`: Max results

**Example:**
```bash
curl "http://localhost:5000/api/samsara/alerts?severity=high"
```

**Response:**
```json
{
  "success": true,
  "data": {
    "alerts": [
      {
        "alertId": "ALERT-001",
        "vehicleId": "VH-002",
        "driverId": "DRV-002",
        "type": "speeding",
        "severity": "medium",
        "description": "Speeding violation on I-70",
        "timestamp": "2024-04-26T10:28:00Z"
      }
    ],
    "count": 2,
    "alertTypes": {
      "speeding": 1,
      "harsh_braking": 1
    },
    "severityBreakdown": {
      "critical": 0,
      "high": 0,
      "medium": 1,
      "low": 1
    }
  },
  "timestamp": "2024-04-26T10:30:00Z"
}
```

---

## Brief Endpoints

### POST /brief

Generate AI-powered executive brief.

**Request Body:**
```json
{
  "scenario": "base"
}
```

**Example:**
```bash
curl -X POST http://localhost:5000/api/brief \
  -H "Content-Type: application/json" \
  -d '{"scenario": "base"}'
```

**Response:**
```json
{
  "success": true,
  "data": {
    "scenario": "base",
    "brief": "Current Operations Summary: Starting cash of $250,000 is projected to improve to $450,000 over the 24-week period with $328,400 in revenue and $205,200 in expenses. Monitor cash reserves against operating expenses and process unbilled loads to accelerate cash collection.",
    "metrics": {
      "startingCash": 250000,
      "totalRevenue": 328400,
      "totalExpenses": 205200,
      "endingCash": 450000,
      "unbilledLoads": 3,
      "activeVehicles": 3,
      "safetyAlerts": 2,
      "overdueDays": 6
    }
  },
  "timestamp": "2024-04-26T10:30:00Z"
}
```

---

### GET /brief/template

Get template brief without API call.

**Example:**
```bash
curl "http://localhost:5000/api/brief/template?scenario=base"
```

---

### POST /brief/analyze-costs

Analyze costs and generate recommendations.

**Request Body:**
```json
{
  "fuel": 50000,
  "labor": 120000,
  "maintenance": 35000,
  "insurance": 25000,
  "other": 15000
}
```

**Example:**
```bash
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

---

## Error Responses

All errors follow this format:

```json
{
  "success": false,
  "error": {
    "message": "Invalid scenario. Must be: base, bull, or bear",
    "timestamp": "2024-04-26T10:30:00Z"
  }
}
```

### Common Status Codes

- `200`: Success
- `400`: Bad request (invalid parameters)
- `401`: Unauthorized (missing credentials)
- `404`: Not found
- `429`: Rate limited (too many requests)
- `500`: Server error
- `503`: Service unavailable (external API down)

---

## Rate Limiting

- **Limit**: 100 requests per 15 minutes per IP
- **Headers**: 
  - `RateLimit-Limit`: 100
  - `RateLimit-Remaining`: remaining requests
  - `RateLimit-Reset`: reset time in seconds

---

## Timestamps

All timestamps are ISO 8601 format: `2024-04-26T10:30:00Z`

---

## Testing All Endpoints

```bash
# Dashboard
curl http://localhost:5000/api/dashboard
curl http://localhost:5000/api/dashboard/scenarios
curl http://localhost:5000/api/dashboard/health

# Recon
curl http://localhost:5000/api/recon
curl http://localhost:5000/api/recon/unbilled
curl http://localhost:5000/api/recon/status
curl http://localhost:5000/api/recon/revenue

# QuickBooks
curl http://localhost:5000/api/quickbooks
curl http://localhost:5000/api/quickbooks/invoices
curl http://localhost:5000/api/quickbooks/aging
curl http://localhost:5000/api/quickbooks/cashflow

# Samsara
curl http://localhost:5000/api/samsara
curl http://localhost:5000/api/samsara/vehicles
curl http://localhost:5000/api/samsara/locations
curl http://localhost:5000/api/samsara/drivers
curl http://localhost:5000/api/samsara/alerts

# Brief
curl -X POST http://localhost:5000/api/brief \
  -H "Content-Type: application/json" \
  -d '{"scenario": "base"}'
```

---

For more info, see README.md
