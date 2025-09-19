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
            lastTransaction: invoice.invoice_timestamp
          });
        } else {
          // Update with latest transaction if newer
          const existing = customerMap.get(normalizedPhone);
          if (new Date(invoice.invoice_timestamp) > new Date(existing.lastTransaction)) {
            existing.lastTransaction = invoice.invoice_timestamp;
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

module.exports = router;
