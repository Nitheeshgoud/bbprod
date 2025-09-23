const express = require('express');
const router = express.Router();
const analyticsService = require('../services/analyticsService');

// GET /api/analytics/stores - Get all unique stores
router.get('/stores', async (req, res) => {
  try {
    const stores = await analyticsService.getStores();
    res.json(stores);
  } catch (error) {
    console.error('Error in /stores endpoint:', error);
    res.status(500).json({ error: 'Failed to fetch stores' });
  }
});

// GET /api/analytics/invoices?storeId=... - Get invoices for a store
router.get('/invoices', async (req, res) => {
  try {
    const { storeId } = req.query;
    
    if (!storeId) {
      return res.status(400).json({ error: 'storeId parameter is required' });
    }
    
    const invoices = await analyticsService.getInvoices(storeId);
    res.json(invoices);
  } catch (error) {
    console.error('Error in /invoices endpoint:', error);
    res.status(500).json({ error: 'Failed to fetch invoices' });
  }
});

// GET /api/analytics/kpis?storeId=...&from=...&to=... - Get KPI metrics
router.get('/kpis', async (req, res) => {
  try {
    const { storeId, from, to } = req.query;
    
    if (!storeId) {
      return res.status(400).json({ error: 'storeId parameter is required' });
    }
    
    const kpis = await analyticsService.getKPIs(storeId, from, to);
    res.json(kpis);
  } catch (error) {
    console.error('Error in /kpis endpoint:', error);
    res.status(500).json({ error: 'Failed to fetch KPIs' });
  }
});

// GET /api/customers?storeId=... - Get customers for a store
router.get('/customers', async (req, res) => {
  try {
    const { storeId } = req.query;
    
    if (!storeId) {
      return res.status(400).json({ error: 'storeId parameter is required' });
    }
    
    const invoices = await analyticsService.getInvoices(storeId);
    
    // Function to normalize phone numbers
    const normalizePhone = (phone) => {
      if (!phone || typeof phone !== 'string') return null;
      // Remove all non-digit characters
      const cleaned = phone.replace(/\D/g, '');
      // Must be at least 10 digits
      if (cleaned.length < 10) return null;
      return cleaned;
    };
    
    // Extract unique customers with normalized phone numbers
    const customerMap = new Map();
    
    invoices.forEach(invoice => {
      const normalizedPhone = normalizePhone(invoice.customer_phone);
      
      if (normalizedPhone) {
        if (!customerMap.has(normalizedPhone)) {
          customerMap.set(normalizedPhone, {
            phone: normalizedPhone,
            name: invoice.customer_name || `Customer ${normalizedPhone}`,
            lastTransaction: invoice.invoice_date
          });
        } else {
          // Update with latest transaction if newer
          const existing = customerMap.get(normalizedPhone);
          if (new Date(invoice.invoice_date) > new Date(existing.lastTransaction)) {
            existing.lastTransaction = invoice.invoice_date;
            if (invoice.customer_name) {
              existing.name = invoice.customer_name;
            }
          }
        }
      }
    });
    
    const customers = Array.from(customerMap.values()).sort((a, b) => 
      new Date(b.lastTransaction).getTime() - new Date(a.lastTransaction).getTime()
    );
    
    console.log(`Found ${customers.length} unique customers for store ${storeId}`);
    res.json(customers);
  } catch (error) {
    console.error('Error in /customers endpoint:', error);
    res.status(500).json({ error: 'Failed to fetch customers' });
  }
});

// GET /api/analytics/visits-over-time?storeId=... - Get visits over time data
router.get('/visits-over-time', async (req, res) => {
  try {
    const { storeId } = req.query;
    
    if (!storeId) {
      return res.status(400).json({ error: 'storeId parameter is required' });
    }
    
    const invoices = await analyticsService.getInvoices(storeId);
    
    // Comprehensive date parser for multiple formats
    const parseInvoiceDate = (dateString) => {
      if (!dateString) return null;
      
      // Format: DD-MM-YYYY HH:mm:ss (e.g., "27-07-2025 00:00:00")
      let match = dateString.match(/^(\d{1,2})-(\d{1,2})-(\d{4})\s+(\d{1,2}):(\d{2}):(\d{2})$/);
      if (match) {
        const [, day, month, year, hour, minute, second] = match;
        return new Date(year, month - 1, day, hour, minute, second);
      }
      
      // Format: DD-MM-YYYY (e.g., "13-05-2025")
      match = dateString.match(/^(\d{1,2})-(\d{1,2})-(\d{4})$/);
      if (match) {
        const [, day, month, year] = match;
        return new Date(year, month - 1, day);
      }
      
      // Format: DD/MM/YYYY HH:mm:ss (e.g., "13/01/2025 13:54:50")
      match = dateString.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})\s+(\d{1,2}):(\d{2}):(\d{2})$/);
      if (match) {
        const [, day, month, year, hour, minute, second] = match;
        return new Date(year, month - 1, day, hour, minute, second);
      }
      
      // Format: DD/MM/YYYY (e.g., "13/01/2025")
      match = dateString.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
      if (match) {
        const [, day, month, year] = match;
        return new Date(year, month - 1, day);
      }
      
      // Format: DD/MM/YY (e.g., "27/03/20")
      match = dateString.match(/^(\d{1,2})\/(\d{1,2})\/(\d{2})$/);
      if (match) {
        const [, day, month, year] = match;
        const fullYear = parseInt(year) + 2000; // Assume 20xx
        return new Date(fullYear, month - 1, day);
      }
      
      // Format: DDMMYYYY (e.g., "04709720250" - seems malformed, try to extract)
      match = dateString.match(/^(\d{2})(\d{2})(\d{4})/);
      if (match && dateString.length >= 8) {
        const [, day, month, year] = match;
        if (parseInt(month) <= 12 && parseInt(day) <= 31) {
          return new Date(year, month - 1, day);
        }
      }
      
      // Fallback to standard Date parsing
      const fallbackDate = new Date(dateString);
      if (!isNaN(fallbackDate.getTime())) {
        return fallbackDate;
      }
      
      console.warn(`Could not parse date: ${dateString}`);
      return null;
    };
    
    // Group invoices by month
    const monthlyVisits = {};
    
    invoices.forEach(invoice => {
      const date = parseInvoiceDate(invoice.invoice_date);
      if (!date) {
        return; // Skip invalid dates
      }
      
      const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
      
      if (!monthlyVisits[monthKey]) {
        monthlyVisits[monthKey] = 0;
      }
      monthlyVisits[monthKey]++;
    });
    
    // Sort months and prepare data
    const sortedMonths = Object.keys(monthlyVisits).sort();
    const months = sortedMonths.map(month => {
      const [year, monthNum] = month.split('-');
      const date = new Date(year, monthNum - 1);
      return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
    });
    const visits = sortedMonths.map(month => monthlyVisits[month]);
    
    res.json({ months, visits });
  } catch (error) {
    console.error('Error in /visits-over-time endpoint:', error);
    res.status(500).json({ error: 'Failed to fetch visits over time data' });
  }
});

// GET /api/analytics/customer-types?storeId=... - Get new vs returning customers data
router.get('/customer-types', async (req, res) => {
  try {
    const { storeId } = req.query;
    
    if (!storeId) {
      return res.status(400).json({ error: 'storeId parameter is required' });
    }
    
    const invoices = await analyticsService.getInvoices(storeId);
    
    // Comprehensive date parser for multiple formats
    const parseInvoiceDate = (dateString) => {
      if (!dateString) return null;
      
      // Format: DD-MM-YYYY HH:mm:ss (e.g., "27-07-2025 00:00:00")
      let match = dateString.match(/^(\d{1,2})-(\d{1,2})-(\d{4})\s+(\d{1,2}):(\d{2}):(\d{2})$/);
      if (match) {
        const [, day, month, year, hour, minute, second] = match;
        return new Date(year, month - 1, day, hour, minute, second);
      }
      
      // Format: DD-MM-YYYY (e.g., "13-05-2025")
      match = dateString.match(/^(\d{1,2})-(\d{1,2})-(\d{4})$/);
      if (match) {
        const [, day, month, year] = match;
        return new Date(year, month - 1, day);
      }
      
      // Format: DD/MM/YYYY HH:mm:ss (e.g., "13/01/2025 13:54:50")
      match = dateString.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})\s+(\d{1,2}):(\d{2}):(\d{2})$/);
      if (match) {
        const [, day, month, year, hour, minute, second] = match;
        return new Date(year, month - 1, day, hour, minute, second);
      }
      
      // Format: DD/MM/YYYY (e.g., "13/01/2025")
      match = dateString.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
      if (match) {
        const [, day, month, year] = match;
        return new Date(year, month - 1, day);
      }
      
      // Format: DD/MM/YY (e.g., "27/03/20")
      match = dateString.match(/^(\d{1,2})\/(\d{1,2})\/(\d{2})$/);
      if (match) {
        const [, day, month, year] = match;
        const fullYear = parseInt(year) + 2000; // Assume 20xx
        return new Date(fullYear, month - 1, day);
      }
      
      // Format: DDMMYYYY (e.g., "04709720250" - seems malformed, try to extract)
      match = dateString.match(/^(\d{2})(\d{2})(\d{4})/);
      if (match && dateString.length >= 8) {
        const [, day, month, year] = match;
        if (parseInt(month) <= 12 && parseInt(day) <= 31) {
          return new Date(year, month - 1, day);
        }
      }
      
      // Fallback to standard Date parsing
      const fallbackDate = new Date(dateString);
      if (!isNaN(fallbackDate.getTime())) {
        return fallbackDate;
      }
      
      console.warn(`Could not parse date: ${dateString}`);
      return null;
    };
    
    // Function to normalize phone numbers
    const normalizePhone = (phone) => {
      if (!phone || typeof phone !== 'string') return null;
      const cleaned = phone.replace(/\D/g, '');
      if (cleaned.length < 10) return null;
      return cleaned;
    };
    
    // Track customer transaction history
    const customerTransactions = new Map();
    
    invoices.forEach(invoice => {
      const normalizedPhone = normalizePhone(invoice.customer_phone);
      const date = parseInvoiceDate(invoice.invoice_date);
      
      if (normalizedPhone && date) {
        if (!customerTransactions.has(normalizedPhone)) {
          customerTransactions.set(normalizedPhone, []);
        }
        customerTransactions.get(normalizedPhone).push({
          date: date,
          invoiceId: invoice.invoice_id
        });
      }
    });
    
    // Sort transactions by date for each customer
    customerTransactions.forEach((transactions, phone) => {
      transactions.sort((a, b) => a.date.getTime() - b.date.getTime());
    });
    
    let newCustomers = 0;
    let returningCustomers = 0;
    
    customerTransactions.forEach((transactions, phone) => {
      if (transactions.length === 1) {
        newCustomers++;
      } else {
        returningCustomers++;
      }
    });
    
    res.json({ newCustomers, returningCustomers });
  } catch (error) {
    console.error('Error in /customer-types endpoint:', error);
    res.status(500).json({ error: 'Failed to fetch customer types data' });
  }
});

// GET /api/analytics/campaign-history?storeId=... - Get campaign history for a store
router.get('/campaign-history', async (req, res) => {
  try {
    const { storeId } = req.query;
    
    if (!storeId) {
      return res.status(400).json({ error: 'storeId parameter is required' });
    }
    
    const campaigns = await analyticsService.getCampaignHistory(storeId);
    res.json(campaigns);
  } catch (error) {
    console.error('Error in /campaign-history endpoint:', error);
    res.status(500).json({ error: 'Failed to fetch campaign history' });
  }
});

module.exports = router;
