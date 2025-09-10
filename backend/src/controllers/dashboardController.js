import Customer from '../models/Customer.js';
import Store from '../models/Store.js';
import Campaign from '../models/Campaign.js';
import Analytics from '../models/Analytics.js';
import CampaignTemplate from '../models/CampaignTemplate.js';

// GET /api/dashboard/overview
export const getDashboardOverview = async (req, res) => {
  try {
    const vendorId = req.user.id;
    
    // Get total customers
    const totalCustomers = await Customer.countDocuments({ vendorId });
    
    // Get repeat customers
    const repeatCustomers = await Customer.countDocuments({ 
      vendorId, 
      isRepeated: true 
    });
    
    // Calculate repeat rate
    const repeatRate = totalCustomers > 0 ? Math.round((repeatCustomers / totalCustomers) * 100) : 0;
    
    // Get average transaction value
    const customerData = await Customer.find({ vendorId });
    const avgTransactionValue = customerData.length > 0 
      ? Math.round(customerData.reduce((sum, c) => sum + c.totalSpent, 0) / customerData.length)
      : 0;
    
    // Get new customers this month
    const startOfMonth = new Date();
    startOfMonth.setDate(1);
    startOfMonth.setHours(0, 0, 0, 0);
    
    const newCustomersThisMonth = await Customer.countDocuments({
      vendorId,
      createdAt: { $gte: startOfMonth }
    });

    res.json({
      totalCustomers,
      repeatRate,
      avgTransactionValue,
      newCustomersThisMonth
    });
  } catch (error) {
    console.error('Dashboard overview error:', error);
    res.status(500).json({ error: 'Failed to fetch dashboard overview' });
  }
};

// GET /api/dashboard/customers
export const getCustomers = async (req, res) => {
  try {
    const vendorId = req.user.id;
    const { search, limit = 50 } = req.query;
    
    let query = { vendorId };
    if (search) {
      query.phoneNumber = { $regex: search, $options: 'i' };
    }
    
    const customers = await Customer.find(query)
      .sort({ lastVisit: -1 })
      .limit(parseInt(limit));
    
    res.json(customers);
  } catch (error) {
    console.error('Get customers error:', error);
    res.status(500).json({ error: 'Failed to fetch customers' });
  }
};

// GET /api/dashboard/analytics
export const getAnalytics = async (req, res) => {
  try {
    const vendorId = req.user.id;
    const { timeRange = 'monthly' } = req.query;
    
    const endDate = new Date();
    const startDate = new Date();
    
    if (timeRange === 'weekly') {
      startDate.setDate(endDate.getDate() - 42); // 6 weeks
    } else {
      startDate.setMonth(endDate.getMonth() - 6); // 6 months
    }
    
    const analytics = await Analytics.find({
      vendorId,
      date: { $gte: startDate, $lte: endDate }
    }).sort({ date: 1 });
    
    // Group by week or month
    const groupedData = {};
    analytics.forEach(record => {
      let key;
      if (timeRange === 'weekly') {
        const weekStart = new Date(record.date);
        weekStart.setDate(weekStart.getDate() - weekStart.getDay());
        key = weekStart.toISOString().split('T')[0];
      } else {
        key = record.date.toISOString().slice(0, 7); // YYYY-MM
      }
      
      if (!groupedData[key]) {
        groupedData[key] = { revenue: 0, visits: 0, newCustomers: 0, returningCustomers: 0 };
      }
      
      groupedData[key].revenue += record.revenue;
      groupedData[key].visits += record.visits;
      groupedData[key].newCustomers += record.newCustomers;
      groupedData[key].returningCustomers += record.returningCustomers;
    });
    
    const labels = Object.keys(groupedData).sort();
    const revenueData = labels.map(key => groupedData[key].revenue);
    const visitsData = labels.map(key => groupedData[key].visits);
    const newVsReturning = {
      new: labels.reduce((sum, key) => sum + groupedData[key].newCustomers, 0),
      returning: labels.reduce((sum, key) => sum + groupedData[key].returningCustomers, 0)
    };
    
    res.json({
      labels,
      revenue: revenueData,
      visits: visitsData,
      newVsReturning
    });
  } catch (error) {
    console.error('Get analytics error:', error);
    res.status(500).json({ error: 'Failed to fetch analytics' });
  }
};

// GET /api/dashboard/stores
export const getStores = async (req, res) => {
  try {
    const vendorId = req.user.id;
    
    const stores = await Store.find({ vendorId }).sort({ createdAt: -1 });
    
    res.json(stores);
  } catch (error) {
    console.error('Get stores error:', error);
    res.status(500).json({ error: 'Failed to fetch stores' });
  }
};

// GET /api/dashboard/campaigns
export const getCampaigns = async (req, res) => {
  try {
    const vendorId = req.user.id;
    const { limit = 10 } = req.query;
    
    const campaigns = await Campaign.find({ vendorId })
      .sort({ createdAt: -1 })
      .limit(parseInt(limit));
    
    res.json(campaigns);
  } catch (error) {
    console.error('Get campaigns error:', error);
    res.status(500).json({ error: 'Failed to fetch campaigns' });
  }
};

// GET /api/dashboard/campaign-templates
export const getCampaignTemplates = async (req, res) => {
  try {
    const templates = await CampaignTemplate.find({ isActive: true })
      .sort({ category: 1, name: 1 });
    
    res.json(templates);
  } catch (error) {
    console.error('Get campaign templates error:', error);
    res.status(500).json({ error: 'Failed to fetch campaign templates' });
  }
};
