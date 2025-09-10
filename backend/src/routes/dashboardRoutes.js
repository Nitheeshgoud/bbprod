import express from 'express';
import { 
  getDashboardOverview, 
  getCustomers, 
  getAnalytics, 
  getStores, 
  getCampaigns, 
  getCampaignTemplates 
} from '../controllers/dashboardController.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

// All dashboard routes require authentication
router.use(authenticateToken);

// Dashboard overview with KPIs
router.get('/overview', getDashboardOverview);

// Customer data
router.get('/customers', getCustomers);

// Analytics data for charts
router.get('/analytics', getAnalytics);

// Store data
router.get('/stores', getStores);

// Campaign data
router.get('/campaigns', getCampaigns);

// Campaign templates
router.get('/campaign-templates', getCampaignTemplates);

export default router;
