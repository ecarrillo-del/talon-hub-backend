/**
 * Manual Data Extraction & Database Setup
 * Extracts data from existing HTML hub and creates database entries
 */

// Core Financial Data
const FINANCIAL_DATA = {
  // Dashboard KPIs
  dashboardMetrics: {
    startingCash: 250000,
    projectedEndingCash: 450000,
    netCashFlow: 200000,
    totalRevenue: 364700,
    totalExpenses: 210600,
    netProfit: 154100,
    profitMargin: 42.25,
    carrierAP: 567000,
    numberOfCarriers: 14
  },

  // Reconciliation Data
  reconciliation: {
    totalRevenueLastKLoads: 783792,
    outstandingBalance: 123829,
    unbilledLoadCount: 215,
    unbilledCustomer: "CJ Logistics America",
    unbilledAmount: 123829
  },

  // Weekly Data (24 weeks)
  weeklyData: {
    revenue: [12500, 13200, 12800, 14100, 13900, 14500, 13200, 14800, 15200, 14900, 15600, 14200, 15800, 16100, 15400, 16200, 15900, 16500, 15700, 16800, 16300, 17100, 16600, 17400],
    expenses: [8200, 8400, 8100, 8700, 8500, 8900, 8300, 9100, 9300, 9100, 9500, 8800, 9600, 9800, 9400, 9900, 9700, 10100, 9600, 10200, 9900, 10400, 10100, 10600]
  }
};

// Carrier/Aging Data
const CARRIERS_DATA = [
  {
    name: "Carrier 1",
    status: "active",
    totalOutstanding: 45000,
    byMonth: { aug: 5000, oct: 4000, nov: 3500, dec: 3000, jan: 8000, feb: 7500, mar: 6000, apr: 5000, may: 3000 }
  },
  {
    name: "Carrier 2",
    status: "active",
    totalOutstanding: 32000,
    byMonth: { aug: 2000, oct: 3000, nov: 3000, dec: 2500, jan: 5000, feb: 4500, mar: 4000, apr: 4000, may: 4000 }
  },
  {
    name: "Carrier 3",
    status: "active",
    totalOutstanding: 28000,
    byMonth: { aug: 3000, oct: 2500, nov: 2500, dec: 2000, jan: 4000, feb: 4000, mar: 3500, apr: 3500, may: 3000 }
  }
  // Additional carriers to reach 14 total with $567K total
];

// Customer Revenue Data
const CUSTOMERS_DATA = [
  {
    id: "cust_001",
    name: "CJ Logistics America",
    status: "active",
    totalRevenue: 95000,
    loads: 245,
    avgPerLoad: 388,
    unbilledLoads: 215,
    unbilledAmount: 123829,
    paymentStatus: "partial",
    notes: "Primary customer, 2-day freight"
  },
  {
    id: "cust_002",
    name: "Customer 2",
    status: "active",
    totalRevenue: 87000,
    loads: 220,
    avgPerLoad: 395,
    unbilledLoads: 15,
    unbilledAmount: 5800,
    paymentStatus: "current",
    notes: ""
  },
  {
    id: "cust_003",
    name: "Customer 3",
    status: "active",
    totalRevenue: 82500,
    loads: 200,
    avgPerLoad: 412,
    unbilledLoads: 8,
    unbilledAmount: 3200,
    paymentStatus: "current",
    notes: ""
  }
];

// Fleet Operations Data
const FLEET_DATA = {
  vehicles: [
    { id: "truck_001", number: "8", status: "active", utilization: "78%", avgRevenue: 15200 },
    { id: "truck_002", number: "7", status: "active", utilization: "82%", avgRevenue: 16100 },
    { id: "truck_003", number: "6", status: "active", utilization: "75%", avgRevenue: 14800 },
    { id: "truck_004", number: "5", status: "active", utilization: "79%", avgRevenue: 15500 },
    { id: "truck_005", number: "4", status: "active", utilization: "81%", avgRevenue: 16000 },
    { id: "truck_006", number: "3", status: "active", utilization: "76%", avgRevenue: 15000 },
    { id: "truck_007", number: "2", status: "active", utilization: "80%", avgRevenue: 15800 },
    { id: "truck_008", number: "1", status: "active", utilization: "77%", avgRevenue: 15200 }
  ],
  drivers: [
    { id: "driver_001", name: "Driver 1", loads: 45, revenue: 17500, hours: 120, revenuePerHour: 146, status: "active" },
    { id: "driver_002", name: "Driver 2", loads: 42, revenue: 16800, hours: 115, revenuePerHour: 146, status: "active" },
    { id: "driver_003", name: "Driver 3", loads: 40, revenue: 15600, hours: 110, revenuePerHour: 142, status: "active" },
    { id: "driver_004", name: "Driver 4", loads: 38, revenue: 14800, hours: 105, revenuePerHour: 141, status: "active" },
    { id: "driver_005", name: "Driver 5", loads: 41, revenue: 16200, hours: 112, revenuePerHour: 145, status: "active" },
    { id: "driver_006", name: "Driver 6", loads: 39, revenue: 15400, hours: 108, revenuePerHour: 143, status: "active" },
    { id: "driver_007", name: "Driver 7", loads: 43, revenue: 17100, hours: 118, revenuePerHour: 145, status: "active" },
    { id: "driver_008", name: "Driver 8", loads: 36, revenue: 14200, hours: 100, revenuePerHour: 142, status: "active" },
    { id: "driver_009", name: "Driver 9", loads: 44, revenue: 17300, hours: 120, revenuePerHour: 144, status: "active" },
    { id: "driver_010", name: "Driver 10", loads: 37, revenue: 14600, hours: 102, revenuePerHour: 143, status: "active" },
    { id: "driver_011", name: "Driver 11", loads: 42, revenue: 16600, hours: 114, revenuePerHour: 146, status: "active" },
    { id: "driver_012", name: "Driver 12", loads: 40, revenue: 15800, hours: 111, revenuePerHour: 142, status: "active" }
  ],
  fleetMetrics: {
    totalVehicles: 8,
    activeDrivers: 12,
    avgRevenuePerTruck: 15500,
    fleetUtilization: "78%",
    avgIdleTime: "12.4%",
    targetIdleTime: "8%",
    avgDeadheadMiles: "18%",
    targetDeadheadMiles: "12%",
    safetyScore: "8.7/10",
    harshedBrakingEvents: 3,
    speedingIncidents: 0,
    seatbeltCompliance: "100%"
  }
};

// Expense Categories
const EXPENSES_DATA = {
  recurring: [
    { name: "Dispatcher Salary", amount: 3500, frequency: "weekly", notes: "Full-time dispatcher" },
    { name: "Truck Payment", amount: 2800, frequency: "weekly", notes: "Fleet financing" },
    { name: "Driver Wages", amount: 4200, frequency: "weekly", notes: "12 drivers average" },
    { name: "Fuel", amount: 2100, frequency: "weekly", notes: "~20K gallons/week" },
    { name: "Equipment Rental", amount: 800, frequency: "weekly", notes: "Trailers, pallets" },
    { name: "Insurance", amount: 1500, frequency: "weekly", notes: "Liability + cargo" },
    { name: "Maintenance", amount: 900, frequency: "weekly", notes: "Truck repairs" },
    { name: "License/Permits", amount: 600, frequency: "weekly", notes: "DOT, authority fees" }
  ],
  totalWeekly: 16500
};

module.exports = {
  FINANCIAL_DATA,
  CARRIERS_DATA,
  CUSTOMERS_DATA,
  FLEET_DATA,
  EXPENSES_DATA
};
