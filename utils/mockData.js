/**
 * Mock Data Generator
 * Provides realistic mock data for development when API credentials aren't configured
 * Easily replaced with real data once credentials are provided
 */

// Mock Dashboard Data
const mockDashboard = {
  base: {
    startingCash: 250000,
    weeklyRevenue: [
      12500, 13200, 12800, 14100, 13900, 14500, 13200,
      14800, 15200, 14900, 15600, 14200, 15800, 16100,
      15400, 16200, 15900, 16500, 15700, 16800, 16300,
      17100, 16600, 17400
    ],
    weeklyExpenses: [
      8200, 8400, 8100, 8600, 8300, 8500, 8200,
      8700, 8900, 8600, 8800, 8400, 8900, 9000,
      8700, 9100, 8800, 9200, 8900, 9300, 9000,
      9400, 9100, 9500
    ],
    carrierAP: 45000,
    projectedEndCash: 450000
  }
};

// Bull scenario: +20% revenue, -10% expenses
mockDashboard.bull = {
  ...mockDashboard.base,
  weeklyRevenue: mockDashboard.base.weeklyRevenue.map(r => Math.round(r * 1.2)),
  weeklyExpenses: mockDashboard.base.weeklyExpenses.map(e => Math.round(e * 0.9)),
  projectedEndCash: 520000
};

// Bear scenario: -20% revenue, +10% expenses
mockDashboard.bear = {
  ...mockDashboard.base,
  weeklyRevenue: mockDashboard.base.weeklyRevenue.map(r => Math.round(r * 0.8)),
  weeklyExpenses: mockDashboard.base.weeklyExpenses.map(e => Math.round(e * 1.1)),
  projectedEndCash: 320000
};

// Mock Recon Data
const mockRecon = {
  unbilledLoads: [
    {
      loadId: 'LOAD-001',
      customerId: 'CUST-001',
      customerName: 'ABC Manufacturing',
      loadAmount: 2500,
      daysUnbilled: 5,
      origin: 'Chicago, IL',
      destination: 'Detroit, MI',
      status: 'delivered'
    },
    {
      loadId: 'LOAD-002',
      customerId: 'CUST-002',
      customerName: 'XYZ Retail',
      loadAmount: 1800,
      daysUnbilled: 3,
      origin: 'Atlanta, GA',
      destination: 'Charlotte, NC',
      status: 'delivered'
    },
    {
      loadId: 'LOAD-003',
      customerId: 'CUST-001',
      customerName: 'ABC Manufacturing',
      loadAmount: 3200,
      daysUnbilled: 8,
      origin: 'Los Angeles, CA',
      destination: 'Phoenix, AZ',
      status: 'delivered'
    }
  ],
  statusDistribution: {
    pending: 12,
    dispatched: 25,
    in_transit: 18,
    delivered: 42,
    invoiced: 103
  },
  revenueByCustomer: [
    { customerId: 'CUST-001', name: 'ABC Manufacturing', revenue: 45200, loadCount: 8 },
    { customerId: 'CUST-002', name: 'XYZ Retail', revenue: 32800, loadCount: 6 },
    { customerId: 'CUST-003', name: 'Global Logistics', revenue: 28500, loadCount: 5 },
    { customerId: 'CUST-004', name: 'Tech Supplies Co', revenue: 22100, loadCount: 4 }
  ],
  customers: [
    {
      customerId: 'CUST-001',
      name: 'ABC Manufacturing',
      contactEmail: 'john@abc-manufacturing.com',
      totalRevenue: 125600,
      activeLoads: 3
    },
    {
      customerId: 'CUST-002',
      name: 'XYZ Retail',
      contactEmail: 'jane@xyzretail.com',
      totalRevenue: 89200,
      activeLoads: 2
    },
    {
      customerId: 'CUST-003',
      name: 'Global Logistics',
      contactEmail: 'contact@globallogistics.com',
      totalRevenue: 72400,
      activeLoads: 1
    },
    {
      customerId: 'CUST-004',
      name: 'Tech Supplies Co',
      contactEmail: 'sales@techsupplies.com',
      totalRevenue: 56800,
      activeLoads: 0
    }
  ]
};

// Mock QuickBooks Data
const mockQuickBooks = {
  invoices: [
    {
      invoiceId: 'INV-001',
      customerId: 'CUST-001',
      customerName: 'ABC Manufacturing',
      amount: 3500,
      issueDate: '2024-04-10',
      dueDate: '2024-05-10',
      status: 'open',
      daysOverdue: 0
    },
    {
      invoiceId: 'INV-002',
      customerId: 'CUST-002',
      customerName: 'XYZ Retail',
      amount: 2200,
      issueDate: '2024-04-15',
      dueDate: '2024-05-15',
      status: 'paid',
      daysOverdue: 0
    },
    {
      invoiceId: 'INV-003',
      customerId: 'CUST-001',
      customerName: 'ABC Manufacturing',
      amount: 2800,
      issueDate: '2024-03-20',
      dueDate: '2024-04-20',
      status: 'overdue',
      daysOverdue: 6
    }
  ],
  agingReport: {
    current: 8200,
    days30: 5400,
    days60: 2100,
    days90: 1300,
    over90: 800
  },
  cashFlowSummary: {
    startingCash: 250000,
    totalInflows: 185600,
    totalOutflows: 128400,
    endingCash: 307200
  }
};

// Mock Samsara Data
const mockSamsara = {
  vehicles: [
    {
      vehicleId: 'VH-001',
      name: 'Truck 001',
      vin: '1HGCM82633A123456',
      licensePlate: 'TAL-001',
      status: 'active',
      location: {
        latitude: 41.8781,
        longitude: -87.6298,
        address: 'Chicago, IL'
      },
      lastUpdate: new Date().toISOString()
    },
    {
      vehicleId: 'VH-002',
      name: 'Truck 002',
      vin: '1HGCM82633A123457',
      licensePlate: 'TAL-002',
      status: 'in_transit',
      location: {
        latitude: 39.7392,
        longitude: -104.9903,
        address: 'Denver, CO'
      },
      lastUpdate: new Date().toISOString()
    },
    {
      vehicleId: 'VH-003',
      name: 'Truck 003',
      vin: '1HGCM82633A123458',
      licensePlate: 'TAL-003',
      status: 'idle',
      location: {
        latitude: 33.7490,
        longitude: -84.3880,
        address: 'Atlanta, GA'
      },
      lastUpdate: new Date().toISOString()
    }
  ],
  drivers: [
    {
      driverId: 'DRV-001',
      name: 'John Smith',
      vehicleId: 'VH-001',
      status: 'active',
      hosStatus: 'off_duty',
      hoursRemaining: 14
    },
    {
      driverId: 'DRV-002',
      name: 'Maria Garcia',
      vehicleId: 'VH-002',
      status: 'active',
      hosStatus: 'driving',
      hoursRemaining: 6
    }
  ],
  safetyAlerts: [
    {
      alertId: 'ALERT-001',
      vehicleId: 'VH-002',
      driverId: 'DRV-002',
      type: 'speeding',
      severity: 'medium',
      description: 'Speeding violation on I-70',
      timestamp: new Date(Date.now() - 2 * 60000).toISOString()
    },
    {
      alertId: 'ALERT-002',
      vehicleId: 'VH-001',
      driverId: 'DRV-001',
      type: 'harsh_braking',
      severity: 'low',
      description: 'Harsh braking event detected',
      timestamp: new Date(Date.now() - 30 * 60000).toISOString()
    }
  ]
};

// Mock PortPro Data
const mockPortPro = {
  loads: [
    {
      loadId: 'LOAD-001',
      customerId: 'CUST-001',
      customerName: 'ABC Manufacturing',
      origin: 'Chicago, IL',
      destination: 'Detroit, MI',
      status: 'in_transit',
      revenue: 2500,
      pickupDate: '2024-04-20',
      deliveryDate: '2024-04-23',
      driverId: 'DRV-001'
    },
    {
      loadId: 'LOAD-002',
      customerId: 'CUST-002',
      customerName: 'XYZ Retail',
      origin: 'Atlanta, GA',
      destination: 'Charlotte, NC',
      status: 'delivered',
      revenue: 1800,
      pickupDate: '2024-04-18',
      deliveryDate: '2024-04-19',
      driverId: 'DRV-002'
    }
  ]
};

// Mock Notifications
const mockNotifications = {
  alerts: [
    {
      id: 'notif-001',
      type: 'cash_threshold',
      severity: 'high',
      message: 'Cash balance below 30-day threshold',
      timestamp: new Date(Date.now() - 1 * 60000).toISOString(),
      data: { currentCash: 125000, threshold: 200000 }
    },
    {
      id: 'notif-002',
      type: 'unbilled_loads',
      severity: 'medium',
      message: '5 loads remain unbilled for over 5 days',
      timestamp: new Date(Date.now() - 15 * 60000).toISOString(),
      data: { count: 5, daysUnbilled: 5 }
    },
    {
      id: 'notif-003',
      type: 'hos_violation',
      severity: 'high',
      message: 'Driver HOS violation risk: Maria Garcia approaching limit',
      timestamp: new Date(Date.now() - 30 * 60000).toISOString(),
      data: { driverId: 'DRV-002', hoursRemaining: 1 }
    }
  ]
};

module.exports = {
  mockDashboard,
  mockRecon,
  mockQuickBooks,
  mockSamsara,
  mockPortPro,
  mockNotifications
};
