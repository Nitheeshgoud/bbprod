const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5050';

// Get auth token from localStorage
const getAuthToken = () => {
  return localStorage.getItem('token');
};

// Create headers with auth token
const getAuthHeaders = () => {
  const token = getAuthToken();
  return {
    'Content-Type': 'application/json',
    'Authorization': token ? `Bearer ${token}` : ''
  };
};

// Dashboard API service
export const dashboardApi = {
  // Get dashboard overview KPIs
  async getOverview() {
    const response = await fetch(`${API_BASE_URL}/api/dashboard/overview`, {
      headers: getAuthHeaders()
    });
    
    if (!response.ok) {
      throw new Error('Failed to fetch dashboard overview');
    }
    
    return response.json();
  },

  // Get customers data
  async getCustomers(search = '', limit = 50) {
    const params = new URLSearchParams();
    if (search) params.append('search', search);
    if (limit) params.append('limit', limit.toString());
    
    const response = await fetch(`${API_BASE_URL}/api/dashboard/customers?${params}`, {
      headers: getAuthHeaders()
    });
    
    if (!response.ok) {
      throw new Error('Failed to fetch customers');
    }
    
    return response.json();
  },

  // Get analytics data for charts
  async getAnalytics(timeRange = 'monthly') {
    const response = await fetch(`${API_BASE_URL}/api/dashboard/analytics?timeRange=${timeRange}`, {
      headers: getAuthHeaders()
    });
    
    if (!response.ok) {
      throw new Error('Failed to fetch analytics');
    }
    
    return response.json();
  },

  // Get stores data
  async getStores() {
    const response = await fetch(`${API_BASE_URL}/api/dashboard/stores`, {
      headers: getAuthHeaders()
    });
    
    if (!response.ok) {
      throw new Error('Failed to fetch stores');
    }
    
    return response.json();
  },

  // Get campaigns data
  async getCampaigns(limit = 10) {
    const response = await fetch(`${API_BASE_URL}/api/dashboard/campaigns?limit=${limit}`, {
      headers: getAuthHeaders()
    });
    
    if (!response.ok) {
      throw new Error('Failed to fetch campaigns');
    }
    
    return response.json();
  },

  // Get campaign templates
  async getCampaignTemplates() {
    const response = await fetch(`${API_BASE_URL}/api/dashboard/campaign-templates`, {
      headers: getAuthHeaders()
    });
    
    if (!response.ok) {
      throw new Error('Failed to fetch campaign templates');
    }
    
    return response.json();
  }
};
