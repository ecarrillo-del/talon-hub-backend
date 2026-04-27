/**
 * Manual Data Service
 * Fetches data from SQLite database (manually entered hub data)
 */

const db = require('../utils/initDatabase');
const logger = require('../utils/logger');

class ManualDataService {

  async getDashboardData(scenario = 'base') {
    try {
      const financials = await db.all('SELECT * FROM financial_metrics');
      const weeklyData = await db.all('SELECT * FROM weekly_data ORDER BY week_number');
      const customers = await db.all('SELECT * FROM customers');

      // Convert to object format
      const metricsObj = {};
      financials.forEach(m => {
        metricsObj[m.metric_name] = m.value;
      });

      // Apply scenario multipliers
      let revenue = metricsObj.totalRevenue;
      if (scenario === 'bull') {
        revenue *= 1.2;
      } else if (scenario === 'bear') {
        revenue *= 0.8;
      }

      // Calculate aggregates
      const weeklyRevenue = weeklyData.map(w => w.revenue);
      const weeklyExpenses = weeklyData.map(w => w.expenses);

      return {
        success: true,
        data: {
          scenario,
          summary: {
            startingCash: metricsObj.startingCash,
            projectedEndingCash: metricsObj.projectedEndingCash,
            netCashFlow: metricsObj.netCashFlow,
            totalRevenue: revenue,
            totalExpenses: metricsObj.totalExpenses,
            netProfit: metricsObj.netProfit * (scenario === 'bull' ? 1.2 : scenario === 'bear' ? 0.8 : 1),
            profitMargin: ((revenue - metricsObj.totalExpenses) / revenue * 100).toFixed(2) + '%'
          },
          metrics: {
            avgWeeklyRevenue: (weeklyRevenue.reduce((a, b) => a + b, 0) / weeklyRevenue.length).toFixed(0),
            avgWeeklyExpenses: (weeklyExpenses.reduce((a, b) => a + b, 0) / weeklyExpenses.length).toFixed(0),
            carrierAccountsPayable: metricsObj.carrierAP,
            cashOnHand: metricsObj.startingCash
          },
          weeklyData: {
            revenue: weeklyRevenue,
            expenses: weeklyExpenses
          }
        }
      };
    } catch (error) {
      logger.error('Error fetching dashboard data:', error);
      throw {
        code: 'DATA_FETCH_ERROR',
        message: 'Failed to fetch dashboard data from database',
        details: error.message
      };
    }
  }

  async getReconData() {
    try {
      const customers = await db.all('SELECT * FROM customers WHERE unbilled_loads > 0');
      const totalUnbilled = await db.get(
        'SELECT SUM(unbilled_amount) as total FROM customers'
      );

      return {
        success: true,
        data: {
          summary: {
            totalOutstanding: totalUnbilled?.total || 0,
            unbilledLoadCount: customers.reduce((sum, c) => sum + c.unbilled_loads, 0),
            customerCount: customers.length
          },
          byCustomer: customers.map(c => ({
            customerId: c.id,
            customerName: c.name,
            unbilledLoads: c.unbilled_loads,
            unbilledAmount: c.unbilled_amount,
            paymentStatus: c.payment_status
          }))
        }
      };
    } catch (error) {
      logger.error('Error fetching reconciliation data:', error);
      throw {
        code: 'DATA_FETCH_ERROR',
        message: 'Failed to fetch reconciliation data',
        details: error.message
      };
    }
  }

  async getOperationsData() {
    try {
      const vehicles = await db.all('SELECT * FROM vehicles');
      const drivers = await db.all('SELECT * FROM drivers');
      const metrics = await db.all('SELECT * FROM fleet_metrics');

      const metricsObj = {};
      metrics.forEach(m => {
        metricsObj[m.metric_name] = isNaN(m.value) ? m.value : parseFloat(m.value);
      });

      return {
        success: true,
        data: {
          vehicles: vehicles.map(v => ({
            id: v.id,
            number: v.number,
            status: v.status,
            utilization: v.utilization + '%',
            avgRevenue: v.avg_revenue
          })),
          drivers: drivers.map(d => ({
            id: d.id,
            name: d.name,
            loads: d.loads,
            revenue: d.revenue,
            hours: d.hours,
            revenuePerHour: d.revenue_per_hour,
            status: d.status
          })),
          metrics: metricsObj
        }
      };
    } catch (error) {
      logger.error('Error fetching operations data:', error);
      throw {
        code: 'DATA_FETCH_ERROR',
        message: 'Failed to fetch operations data',
        details: error.message
      };
    }
  }

  async getExpensesData() {
    try {
      const expenses = await db.all('SELECT * FROM expenses ORDER BY amount DESC');
      const total = await db.get('SELECT SUM(amount) as total FROM expenses');

      return {
        success: true,
        data: {
          expenses: expenses.map(e => ({
            id: e.id,
            name: e.name,
            amount: e.amount,
            frequency: e.frequency,
            notes: e.notes
          })),
          summary: {
            totalWeekly: total?.total || 0,
            recurringItems: expenses.length
          }
        }
      };
    } catch (error) {
      logger.error('Error fetching expenses data:', error);
      throw {
        code: 'DATA_FETCH_ERROR',
        message: 'Failed to fetch expenses data',
        details: error.message
      };
    }
  }

  async getCustomersData() {
    try {
      const customers = await db.all('SELECT * FROM customers ORDER BY total_revenue DESC');

      return {
        success: true,
        data: {
          customers: customers.map(c => ({
            id: c.id,
            name: c.name,
            status: c.status,
            totalRevenue: c.total_revenue,
            loads: c.loads,
            avgPerLoad: c.avg_per_load,
            unbilledLoads: c.unbilled_loads,
            unbilledAmount: c.unbilled_amount,
            paymentStatus: c.payment_status,
            notes: c.notes
          })),
          summary: {
            totalCustomers: customers.length,
            totalRevenue: customers.reduce((sum, c) => sum + (c.total_revenue || 0), 0),
            totalOutstanding: customers.reduce((sum, c) => sum + (c.unbilled_amount || 0), 0)
          }
        }
      };
    } catch (error) {
      logger.error('Error fetching customers data:', error);
      throw {
        code: 'DATA_FETCH_ERROR',
        message: 'Failed to fetch customers data',
        details: error.message
      };
    }
  }
}

module.exports = new ManualDataService();
