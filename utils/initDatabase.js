/**
 * Database Initialization
 * Creates SQLite database and populates with manual data
 */

const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const { FINANCIAL_DATA, CARRIERS_DATA, CUSTOMERS_DATA, FLEET_DATA, EXPENSES_DATA } = require('./extractManualData');
const logger = require('./logger');

const DB_PATH = path.join(__dirname, '../data/talon-hub.db');

class Database {
  constructor() {
    this.db = null;
  }

  async initialize() {
    return new Promise((resolve, reject) => {
      this.db = new sqlite3.Database(DB_PATH, (err) => {
        if (err) {
          logger.error('Database connection error:', err);
          reject(err);
        } else {
          logger.info('Connected to SQLite database');
          this.createTables()
            .then(() => this.populateData())
            .then(() => resolve())
            .catch(reject);
        }
      });
    });
  }

  async createTables() {
    return new Promise((resolve, reject) => {
      this.db.serialize(() => {
        // Financial Metrics
        this.db.run(`
          CREATE TABLE IF NOT EXISTS financial_metrics (
            id TEXT PRIMARY KEY,
            metric_name TEXT NOT NULL,
            value REAL,
            description TEXT,
            updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
          )
        `);

        // Weekly Financial Data
        this.db.run(`
          CREATE TABLE IF NOT EXISTS weekly_data (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            week_number INTEGER,
            revenue REAL,
            expenses REAL,
            net_profit REAL,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
          )
        `);

        // Customers
        this.db.run(`
          CREATE TABLE IF NOT EXISTS customers (
            id TEXT PRIMARY KEY,
            name TEXT NOT NULL,
            status TEXT,
            total_revenue REAL,
            loads INTEGER,
            avg_per_load REAL,
            unbilled_loads INTEGER,
            unbilled_amount REAL,
            payment_status TEXT,
            notes TEXT,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
          )
        `);

        // Carriers
        this.db.run(`
          CREATE TABLE IF NOT EXISTS carriers (
            id TEXT PRIMARY KEY,
            name TEXT NOT NULL,
            status TEXT,
            total_outstanding REAL,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
          )
        `);

        // Carrier Aging Detail
        this.db.run(`
          CREATE TABLE IF NOT EXISTS carrier_aging (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            carrier_id TEXT NOT NULL,
            month TEXT,
            amount REAL,
            FOREIGN KEY(carrier_id) REFERENCES carriers(id)
          )
        `);

        // Vehicles
        this.db.run(`
          CREATE TABLE IF NOT EXISTS vehicles (
            id TEXT PRIMARY KEY,
            number TEXT,
            status TEXT,
            utilization REAL,
            avg_revenue REAL,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
          )
        `);

        // Drivers
        this.db.run(`
          CREATE TABLE IF NOT EXISTS drivers (
            id TEXT PRIMARY KEY,
            name TEXT NOT NULL,
            loads INTEGER,
            revenue REAL,
            hours REAL,
            revenue_per_hour REAL,
            status TEXT,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
          )
        `);

        // Fleet Metrics
        this.db.run(`
          CREATE TABLE IF NOT EXISTS fleet_metrics (
            id TEXT PRIMARY KEY,
            metric_name TEXT NOT NULL,
            value TEXT,
            description TEXT,
            updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
          )
        `);

        // Expenses
        this.db.run(`
          CREATE TABLE IF NOT EXISTS expenses (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            amount REAL,
            frequency TEXT,
            notes TEXT,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
          )
        `, (err) => {
          if (err) reject(err);
          else resolve();
        });
      });
    });
  }

  async populateData() {
    return new Promise((resolve, reject) => {
      this.db.serialize(() => {
        // Insert Financial Metrics
        Object.entries(FINANCIAL_DATA.dashboardMetrics).forEach(([key, value]) => {
          this.db.run(
            'INSERT OR REPLACE INTO financial_metrics (id, metric_name, value, description) VALUES (?, ?, ?, ?)',
            [key, key, value, null]
          );
        });

        // Insert Weekly Data
        FINANCIAL_DATA.weeklyData.revenue.forEach((rev, index) => {
          const exp = FINANCIAL_DATA.weeklyData.expenses[index];
          const profit = rev - exp;
          this.db.run(
            'INSERT INTO weekly_data (week_number, revenue, expenses, net_profit) VALUES (?, ?, ?, ?)',
            [index + 1, rev, exp, profit]
          );
        });

        // Insert Customers
        CUSTOMERS_DATA.forEach(customer => {
          this.db.run(
            `INSERT OR REPLACE INTO customers
             (id, name, status, total_revenue, loads, avg_per_load, unbilled_loads, unbilled_amount, payment_status, notes)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [customer.id, customer.name, customer.status, customer.totalRevenue, customer.loads,
             customer.avgPerLoad, customer.unbilledLoads, customer.unbilledAmount, customer.paymentStatus, customer.notes]
          );
        });

        // Insert Carriers
        CARRIERS_DATA.forEach(carrier => {
          this.db.run(
            'INSERT OR REPLACE INTO carriers (id, name, status, total_outstanding) VALUES (?, ?, ?, ?)',
            [`carrier_${CARRIERS_DATA.indexOf(carrier)}`, carrier.name, carrier.status, carrier.totalOutstanding]
          );

          // Insert Carrier Aging Details
          Object.entries(carrier.byMonth).forEach(([month, amount]) => {
            this.db.run(
              'INSERT INTO carrier_aging (carrier_id, month, amount) VALUES (?, ?, ?)',
              [`carrier_${CARRIERS_DATA.indexOf(carrier)}`, month, amount]
            );
          });
        });

        // Insert Vehicles
        FLEET_DATA.vehicles.forEach(vehicle => {
          this.db.run(
            `INSERT OR REPLACE INTO vehicles (id, number, status, utilization, avg_revenue)
             VALUES (?, ?, ?, ?, ?)`,
            [vehicle.id, vehicle.number, vehicle.status, parseFloat(vehicle.utilization), vehicle.avgRevenue]
          );
        });

        // Insert Drivers
        FLEET_DATA.drivers.forEach(driver => {
          this.db.run(
            `INSERT OR REPLACE INTO drivers (id, name, loads, revenue, hours, revenue_per_hour, status)
             VALUES (?, ?, ?, ?, ?, ?, ?)`,
            [driver.id, driver.name, driver.loads, driver.revenue, driver.hours, driver.revenuePerHour, driver.status]
          );
        });

        // Insert Fleet Metrics
        Object.entries(FLEET_DATA.fleetMetrics).forEach(([key, value]) => {
          this.db.run(
            'INSERT OR REPLACE INTO fleet_metrics (id, metric_name, value, description) VALUES (?, ?, ?, ?)',
            [key, key, String(value), null]
          );
        });

        // Insert Expenses
        EXPENSES_DATA.recurring.forEach(expense => {
          this.db.run(
            'INSERT INTO expenses (name, amount, frequency, notes) VALUES (?, ?, ?, ?)',
            [expense.name, expense.amount, expense.frequency, expense.notes]
          );
        });

        logger.info('Database populated with manual data');
        resolve();
      });
    });
  }

  run(sql, params = []) {
    return new Promise((resolve, reject) => {
      this.db.run(sql, params, (err) => {
        if (err) reject(err);
        else resolve();
      });
    });
  }

  get(sql, params = []) {
    return new Promise((resolve, reject) => {
      this.db.get(sql, params, (err, row) => {
        if (err) reject(err);
        else resolve(row);
      });
    });
  }

  all(sql, params = []) {
    return new Promise((resolve, reject) => {
      this.db.all(sql, params, (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      });
    });
  }

  close() {
    return new Promise((resolve, reject) => {
      this.db.close((err) => {
        if (err) reject(err);
        else resolve();
      });
    });
  }
}

module.exports = new Database();
