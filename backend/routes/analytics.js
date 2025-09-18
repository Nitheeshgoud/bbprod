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

module.exports = router;
