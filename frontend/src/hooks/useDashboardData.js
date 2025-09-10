import { useState, useEffect } from 'react';
import { dashboardApi } from '../services/dashboardApi.js';

export const useDashboardData = () => {
  const [data, setData] = useState({
    overview: null,
    customers: [],
    analytics: null,
    stores: [],
    campaigns: [],
    templates: [],
    loading: true,
    error: null
  });

  const [filters, setFilters] = useState({
    customerSearch: '',
    timeRange: 'monthly'
  });

  // Fetch all dashboard data
  const fetchDashboardData = async () => {
    try {
      setData(prev => ({ ...prev, loading: true, error: null }));

      const [overview, customers, analytics, stores, campaigns, templates] = await Promise.all([
        dashboardApi.getOverview(),
        dashboardApi.getCustomers(filters.customerSearch),
        dashboardApi.getAnalytics(filters.timeRange),
        dashboardApi.getStores(),
        dashboardApi.getCampaigns(),
        dashboardApi.getCampaignTemplates()
      ]);

      setData({
        overview,
        customers,
        analytics,
        stores,
        campaigns,
        templates,
        loading: false,
        error: null
      });
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error);
      setData(prev => ({
        ...prev,
        loading: false,
        error: error.message
      }));
    }
  };

  // Fetch customers with search
  const searchCustomers = async (search = '') => {
    try {
      const customers = await dashboardApi.getCustomers(search);
      setData(prev => ({ ...prev, customers }));
    } catch (error) {
      console.error('Failed to search customers:', error);
    }
  };

  // Update time range for analytics
  const updateTimeRange = async (timeRange) => {
    try {
      setFilters(prev => ({ ...prev, timeRange }));
      const analytics = await dashboardApi.getAnalytics(timeRange);
      setData(prev => ({ ...prev, analytics }));
    } catch (error) {
      console.error('Failed to update analytics:', error);
    }
  };

  // Initial data fetch
  useEffect(() => {
    fetchDashboardData();
  }, []);

  // Refetch customers when search changes
  useEffect(() => {
    if (filters.customerSearch !== '') {
      const debounceTimer = setTimeout(() => {
        searchCustomers(filters.customerSearch);
      }, 300);
      return () => clearTimeout(debounceTimer);
    } else {
      searchCustomers('');
    }
  }, [filters.customerSearch]);

  return {
    ...data,
    filters,
    setCustomerSearch: (search) => setFilters(prev => ({ ...prev, customerSearch: search })),
    updateTimeRange,
    refetch: fetchDashboardData
  };
};
