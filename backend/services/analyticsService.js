const { docClient } = require('../config/dynamodb');
const { ScanCommand, QueryCommand } = require('@aws-sdk/lib-dynamodb');

const TABLE_NAME = process.env.DYNAMODB_TABLE || 'Invoices';

class AnalyticsService {
  // Get all unique stores from DynamoDB
  async getStores() {
    try {
      const command = new ScanCommand({
        TableName: TABLE_NAME,
        ProjectionExpression: 'store_id'
      });
      
      const result = await docClient.send(command);
      const uniqueStores = [...new Set(result.Items.map(item => item.store_id))];
      
      return uniqueStores.map(storeId => ({
        store_id: storeId,
        name: `Store ${storeId}`
      }));
    } catch (error) {
      console.error('Error fetching stores:', error);
      throw error;
    }
  }

  // Get invoices for a specific store
  async getInvoices(storeId) {
    try {
      let command;
      
      if (storeId === 'ALL') {
        // Get all invoices
        command = new ScanCommand({
          TableName: TABLE_NAME,
          ProjectionExpression: 'customer_phone, invoice_id, invoice_timestamp, total_amount'
        });
      } else {
        // Get invoices for specific store
        command = new ScanCommand({
          TableName: TABLE_NAME,
          FilterExpression: 'store_id = :storeId',
          ExpressionAttributeValues: {
            ':storeId': storeId
          },
          ProjectionExpression: 'customer_phone, invoice_id, invoice_timestamp, total_amount'
        });
      }
      
      const result = await docClient.send(command);
      
      // Transform the data to match frontend expectations
      return result.Items.map(item => ({
        customer_phone: item.customer_phone || 'N/A',
        invoice_id: item.invoice_id,
        invoice_timestamp: item.invoice_timestamp,
        total_amount: parseFloat(item.total_amount) || 0
      }));
    } catch (error) {
      console.error('Error fetching invoices:', error);
      throw error;
    }
  }

  // Get KPI metrics for a specific store
  async getKPIs(storeId, fromDate, toDate) {
    try {
      let command;
      
      if (storeId === 'ALL') {
        command = new ScanCommand({
          TableName: TABLE_NAME,
          ProjectionExpression: 'customer_phone, invoice_timestamp, total_amount'
        });
      } else {
        command = new ScanCommand({
          TableName: TABLE_NAME,
          FilterExpression: 'store_id = :storeId',
          ExpressionAttributeValues: {
            ':storeId': storeId
          },
          ProjectionExpression: 'customer_phone, invoice_timestamp, total_amount'
        });
      }
      
      const result = await docClient.send(command);
      const invoices = result.Items.map(item => ({
        customer_phone: item.customer_phone || 'N/A',
        invoice_timestamp: item.invoice_timestamp,
        total_amount: parseFloat(item.total_amount) || 0
      }));

      // Filter by date range if provided
      let filteredInvoices = invoices;
      if (fromDate || toDate) {
        filteredInvoices = invoices.filter(invoice => {
          const invoiceDate = new Date(invoice.invoice_timestamp);
          if (fromDate && invoiceDate < new Date(fromDate)) return false;
          if (toDate && invoiceDate > new Date(toDate)) return false;
          return true;
        });
      }

      // Calculate KPIs
      const totalCustomers = new Set(filteredInvoices.map(inv => inv.customer_phone)).size;
      
      // Calculate repeat customer rate
      const customerCounts = {};
      filteredInvoices.forEach(inv => {
        customerCounts[inv.customer_phone] = (customerCounts[inv.customer_phone] || 0) + 1;
      });
      const repeatCustomers = Object.values(customerCounts).filter(count => count > 1).length;
      const repeatCustomerRate = totalCustomers > 0 ? (repeatCustomers / totalCustomers * 100) : 0;

      // Calculate average transaction value
      const totalRevenue = filteredInvoices.reduce((sum, inv) => sum + inv.total_amount, 0);
      const avgTransactionValue = filteredInvoices.length > 0 ? totalRevenue / filteredInvoices.length : 0;

      // Calculate new customers this month
      const currentMonth = new Date();
      const startOfMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1);
      const thisMonthInvoices = filteredInvoices.filter(inv => 
        new Date(inv.invoice_timestamp) >= startOfMonth
      );
      const thisMonthCustomers = new Set(thisMonthInvoices.map(inv => inv.customer_phone));
      
      // Find customers who had no invoices before this month
      const beforeThisMonth = filteredInvoices.filter(inv => 
        new Date(inv.invoice_timestamp) < startOfMonth
      );
      const existingCustomers = new Set(beforeThisMonth.map(inv => inv.customer_phone));
      const newCustomersThisMonth = Array.from(thisMonthCustomers).filter(
        customer => !existingCustomers.has(customer)
      ).length;

      return {
        totalCustomers,
        repeatCustomerRate: Math.round(repeatCustomerRate * 100) / 100,
        avgTransactionValue: Math.round(avgTransactionValue * 100) / 100,
        newCustomersThisMonth
      };
    } catch (error) {
      console.error('Error fetching KPIs:', error);
      throw error;
    }
  }
}

module.exports = new AnalyticsService();
