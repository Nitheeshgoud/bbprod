// Central mock data for BillBox dashboard
// TODO: Replace with real API calls after backend integration

export const mockDashboardData = {
  // KPI Stats
  stats: {
    totalRevenue: 125000,
    monthlyRevenue: 15000,
    totalCustomers: 1250,
    activeCustomers: 890,
    inactiveCustomers: 360,
    totalReceipts: 3420,
    avgOrderValue: 85.50,
    conversionRate: 12.5,
    customerRetention: 78.3
  },

  // Recent Activity Feed
  recentActivity: [
    { id: 1, type: 'receipt', customer: 'John Doe', amount: 45.99, time: '2 mins ago', status: 'completed' },
    { id: 2, type: 'signup', customer: 'Jane Smith', amount: null, time: '15 mins ago', status: 'new' },
    { id: 3, type: 'receipt', customer: 'Mike Johnson', amount: 123.45, time: '1 hour ago', status: 'completed' },
    { id: 4, type: 'receipt', customer: 'Sarah Wilson', amount: 67.89, time: '2 hours ago', status: 'completed' },
    { id: 5, type: 'campaign', customer: 'Marketing Team', amount: null, time: '3 hours ago', status: 'sent' }
  ],

  // Sales Chart Data
  salesData: {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [{
      label: 'Sales',
      data: [12000, 19000, 15000, 25000, 22000, 30000],
      borderColor: 'rgb(59, 130, 246)',
      backgroundColor: 'rgba(59, 130, 246, 0.1)',
      tension: 0.4
    }]
  },

  // Customer Growth Chart
  customerGrowth: {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [{
      label: 'New Customers',
      data: [65, 89, 120, 151, 180, 210],
      backgroundColor: 'rgba(34, 197, 94, 0.8)'
    }]
  },

  // Top Categories
  topCategories: [
    { name: 'Electronics', value: 35, amount: 43750 },
    { name: 'Groceries', value: 28, amount: 35000 },
    { name: 'Clothing', value: 20, amount: 25000 },
    { name: 'Home & Garden', value: 17, amount: 21250 }
  ],

  // Customer List
  customers: [
    { 
      id: 1, 
      name: 'John Doe', 
      email: 'john@example.com', 
      phone: '+1234567890',
      totalSpent: 1250.50, 
      lastPurchase: '2024-01-15',
      status: 'active',
      receipts: 12
    },
    { 
      id: 2, 
      name: 'Jane Smith', 
      email: 'jane@example.com', 
      phone: '+1234567891',
      totalSpent: 890.25, 
      lastPurchase: '2024-01-14',
      status: 'active',
      receipts: 8
    },
    { 
      id: 3, 
      name: 'Mike Johnson', 
      email: 'mike@example.com', 
      phone: '+1234567892',
      totalSpent: 2150.75, 
      lastPurchase: '2024-01-13',
      status: 'active',
      receipts: 18
    },
    { 
      id: 4, 
      name: 'Sarah Wilson', 
      email: 'sarah@example.com', 
      phone: '+1234567893',
      totalSpent: 675.00, 
      lastPurchase: '2024-01-10',
      status: 'inactive',
      receipts: 5
    }
  ],

  // Campaign Data
  campaigns: [
    {
      id: 1,
      name: 'Summer Sale 2024',
      status: 'active',
      sent: 1250,
      opened: 875,
      clicked: 234,
      converted: 45,
      revenue: 12500,
      startDate: '2024-01-01',
      endDate: '2024-01-31'
    },
    {
      id: 2,
      name: 'New Customer Welcome',
      status: 'completed',
      sent: 890,
      opened: 623,
      clicked: 156,
      converted: 78,
      revenue: 8900,
      startDate: '2023-12-01',
      endDate: '2023-12-31'
    },
    {
      id: 3,
      name: 'Holiday Special',
      status: 'draft',
      sent: 0,
      opened: 0,
      clicked: 0,
      converted: 0,
      revenue: 0,
      startDate: '2024-02-01',
      endDate: '2024-02-14'
    }
  ],

  // Receipt Templates
  receiptTemplates: [
    {
      id: 1,
      name: 'Standard Receipt',
      type: 'default',
      isActive: true,
      preview: 'Standard business receipt with logo and contact info'
    },
    {
      id: 2,
      name: 'Promotional Receipt',
      type: 'promotional',
      isActive: false,
      preview: 'Receipt with promotional offers and discounts'
    },
    {
      id: 3,
      name: 'Minimal Receipt',
      type: 'minimal',
      isActive: false,
      preview: 'Clean, minimal receipt design'
    }
  ],

  // Business Profile
  businessProfile: {
    name: 'Demo Store',
    email: 'demo@billbox.com',
    phone: '+1234567890',
    address: '123 Business St, Demo City, DC 12345',
    website: 'https://demo-store.com',
    logo: null,
    businessType: 'Retail',
    taxId: 'TX123456789'
  }
};

// Sidebar Navigation Data
export const mockSidebarData = {
  user: {
    name: 'Demo Vendor',
    email: 'demo@billbox.com',
    role: 'vendor',
    avatar: null
  },
  
  navigation: [
    { id: 'dashboard', label: 'Dashboard', icon: 'LayoutDashboard', active: true },
    { id: 'customers', label: 'Customers', icon: 'Users', count: 1250 },
    { id: 'receipts', label: 'Receipts', icon: 'CreditCard', count: 3420 },
    { id: 'campaigns', label: 'Campaigns', icon: 'MessageCircle', count: 3 },
    { id: 'analytics', label: 'Analytics', icon: 'BarChart3' },
    { id: 'settings', label: 'Settings', icon: 'Settings' }
  ],

  quickStats: {
    todayRevenue: 2450.00,
    todayReceipts: 28,
    pendingCampaigns: 2,
    newCustomers: 5
  }
};

export default mockDashboardData;
