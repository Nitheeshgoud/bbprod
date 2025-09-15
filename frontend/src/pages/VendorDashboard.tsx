import React, { useState, useRef, useEffect, useMemo } from 'react';
import { Chart, registerables } from 'chart.js';
// TODO: Re-enable real API calls after backend integration
import { useAuth } from '../contexts/AuthContext';
import { mockDashboardData, mockSidebarData } from '../data/mockData.js';

// Register Chart.js components
Chart.register(...registerables);

// --- HELPER & MOCK DATA ---
const cn = (...classes) => classes.filter(Boolean).join(' ');

// --- ICONS (lucide-react style) ---
const LayoutDashboard = (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/></svg>;
const BarChart3 = (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/></svg>;
const StoreIcon = (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7"/><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4"/><path d="M2 7h20"/><path d="M22 7v3a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7"/></svg>;
const CreditCard = (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="14" x="2" y="5" rx="2"/><line x1="2" x2="22" y1="10" y2="10"/></svg>;
const LogOut = (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/></svg>;
const Users = (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>;
const UserCheck = (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><polyline points="16 11 18 13 22 9"/></svg>;
const UserX = (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="17" x2="22" y1="8" y2="13"/><line x1="22" x2="17" y1="8" y2="13"/></svg>;
const Crown = (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m2 4 3 12h14l3-12-6 7-4-7-4 7-6-7z"/><path d="M12 20v-2"/></svg>;
const ChevronDown = (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>;
const Download = (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>;
const Plus = (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="M12 5v14"/></svg>;
const Search = (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>;
const Filter = (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>;
const MessageCircle = (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>;
const Send = (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>;
const Eye = (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>;
const Calendar = (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/></svg>;
const Clock = (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>;
const Target = (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>;
const TrendingUp = (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>;
const X = (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="M6 6l12 12"/></svg>;
const Zap = (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/></svg>;
const Settings = (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/></svg>;
const Key = (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15.5 7.5 2.3 2.3a1 1 0 0 0 1.4 0l2.1-2.1a1 1 0 0 0 0-1.4L19 4"/><path d="m21 2-9.6 9.6"/><circle cx="7.5" cy="15.5" r="5.5"/></svg>;
const Webhook = (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 16.98h-5.99c-1.1 0-1.95.94-2.48 1.9A4 4 0 0 1 2 17c.01-.7.2-1.4.57-2"/><path d="m6 17 3.13-5.78c.53-.97.1-2.18-.5-3.1a4 4 0 1 1 6.89-4.06"/><path d="m12 6 3.13 5.73C15.66 12.7 16.9 13 18 13a4 4 0 0 1 0 8"/></svg>;
const UserPlus = (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="19" x2="19" y1="8" y2="14"/><line x1="22" x2="16" y1="11" y2="11"/></svg>;
const FileText = (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/></svg>;
const Palette = (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></svg>;
const Copy = (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>;
const Mail = (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-10 5L2 7"/></svg>;
const Phone = (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>;
const MapPin = (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>;
const Save = (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/><path d="M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7"/><path d="M7 3v4a1 1 0 0 0 1 1h8"/></svg>;
const Bell = (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>;
const Receipt = (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"/><path d="M12 18V6"/></svg>;
const Smartphone = (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/></svg>;
const CheckSquare = (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 11 12 14 22 4"/><rect width="21" height="21" x="3" y="3" rx="2" ry="2"/></svg>;
const Square = (props) => <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/></svg>;

// --- MOCK DATA & TYPES ---
// Store data for development and testing
const mockStores = [ 
  { id: 'all', name: 'All Stores' }, 
  { id: 'store_kphb_123', name: 'KPHB Branch' }, 
  { id: 'store_miyapur_456', name: 'Miyapur Branch' }
];

// Customer data for development and testing
const mockCustomerData = Array.from({ length: 50 }, (_, i) => ({ 
  id: `cust_${i + 1}`, 
  phoneNumber: `+91 98765 432${String(i).padStart(2, '0')}`, 
  totalVisits: Math.floor(Math.random() * 20) + 1, 
  totalSpent: Math.floor(Math.random() * 5000) + 50, 
  firstVisit: new Date(2024, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1).toISOString(), 
  lastVisit: new Date(2025, 6, Math.floor(Math.random() * 30) + 1).toISOString(), 
  isRepeated: Math.random() > 0.3, 
}));

// Detailed customer data for analytics and management
const mockDetailedCustomers = Array.from({ length: 50 }, (_, i) => {
  const names = ['Cora Balistreri', 'Vera Brekke', 'Thelma Turcotte', 'Cecilia Flatley', 'Victor Langworth', 'Angie Dietrich-Tillman', 'Rajesh Kumar', 'Priya Sharma', 'Amit Patel', 'Sneha Reddy', 'Vikram Singh', 'Kavya Nair', 'Arjun Gupta', 'Meera Joshi', 'Rohit Agarwal', 'Pooja Mehta', 'Sanjay Verma', 'Ritu Kapoor', 'Manoj Tiwari', 'Deepika Rao'];
  const totalSpent = Math.floor(Math.random() * 50000) + 1000;
  const isNewThisMonth = Math.random() > 0.7;
  const lastPurchaseDate = isNewThisMonth 
    ? new Date(2025, 8, Math.floor(Math.random() * 6) + 1) // September 2025
    : new Date(2025, Math.floor(Math.random() * 8), Math.floor(Math.random() * 30) + 1);
  
  let customerType = 'Regular';
  if (totalSpent > 25000) customerType = 'High Spender';
  else if (totalSpent > 10000) customerType = 'Premium';
  else if (isNewThisMonth) customerType = 'New Customer';
  
  return {
    id: `cust_${i + 1}`,
    name: names[i % names.length] || `Customer ${i + 1}`,
    email: `customer${i + 1}@example.com`,
    whatsapp: `+91 ${9000000000 + i}`,
    totalSpent: totalSpent,
    lastPurchase: lastPurchaseDate.toISOString(),
    type: customerType,
    isNewThisMonth: isNewThisMonth,
    isRepeat: Math.random() > 0.4,
    totalOrders: Math.floor(Math.random() * 15) + 1
  };
});

// Reports data for analytics dashboard
const mockReportsData = {
  revenue: {
    weekly: [12000, 15000, 18000, 14000, 16000, 20000, 22000],
    monthly: [85000, 92000, 78000, 105000, 98000, 115000]
  },
  kpis: {
    totalRevenue: 850000,
    totalOrders: 2450,
    avgOrderValue: 347,
    growthRate: 12.5
  }
};

// Store details for multi-location management
const mockStoreDetails = [
  {
    id: 'store_kphb_123',
    name: 'KPHB Branch',
    address: '123 KPHB Phase 1, Hyderabad',
    manager: 'Rajesh Kumar',
    phone: '+91 98765 43210',
    revenue: 45000,
    orders: 156,
    status: 'active',
    lastSync: '2025-01-06 21:45:00'
  },
  {
    id: 'store_miyapur_456', 
    name: 'Miyapur Branch',
    address: '456 Miyapur Main Road, Hyderabad',
    manager: 'Priya Sharma',
    phone: '+91 98765 43211',
    revenue: 38000,
    orders: 134,
    status: 'active',
    lastSync: '2025-01-06 21:30:00'
  }
];

// Billing and subscription data
const mockBillingData = {
  currentPlan: {
    name: 'Professional',
    price: 2999,
    billing: 'monthly',
    features: ['Unlimited Bills', 'Advanced Analytics', 'Multi-Store Support', 'Priority Support']
  },
  subscription: {
    status: 'active',
    nextBilling: '2025-09-30',
    autoRenew: true
  },
  usage: {
    billsProcessed: 1247,
    billsLimit: 5000,
    storageUsed: 2.3,
    storageLimit: 10
  },
  paymentHistory: [
    { date: '2025-01-01', amount: 2999, status: 'paid', method: 'UPI' },
    { date: '2024-12-01', amount: 2999, status: 'paid', method: 'Card' },
    { date: '2024-11-01', amount: 2999, status: 'paid', method: 'UPI' }
  ]
};

// Campaign templates for marketing automation
const mockCampaignTemplates = [
  {
    id: 'welcome',
    name: 'Welcome Message',
    category: 'Onboarding',
    message: `🎉 Welcome to {{store_name}}!\n\nThank you for choosing us, {{customer_name}}! We're excited to serve you.\n\n✨ Get 10% OFF on your next visit\nUse code: WELCOME10\n\nValid till: {{expiry_date}}\n\nVisit us soon! 🛍️`,
    variables: ['store_name', 'customer_name', 'expiry_date']
  },
  {
    id: 'special_offer',
    name: 'Special Offer',
    category: 'Promotion',
    message: `🔥 SPECIAL OFFER ALERT! 🔥\n\nHi {{customer_name}},\n\nGet {{discount}}% OFF on all items!\n💰 Save big on your favorite products\n\n🏃‍♂️ Hurry! Offer valid till {{expiry_date}}\n\nShop now at {{store_name}}! 🛒`,
    variables: ['customer_name', 'discount', 'expiry_date', 'store_name']
  },
  {
    id: 'festival_greetings',
    name: 'Festival Greetings',
    category: 'Seasonal',
    message: `🪔 {{festival_name}} Wishes! 🪔\n\nDear {{customer_name}},\n\nMay this {{festival_name}} bring joy, prosperity and happiness to you and your family! ✨\n\n🎁 Special Festival Offer: {{discount}}% OFF\nCode: {{festival_code}}\n\nCelebrate with us at {{store_name}}! 🎉`,
    variables: ['festival_name', 'customer_name', 'discount', 'festival_code', 'store_name']
  },
  {
    id: 'product_launch',
    name: 'Product Launch',
    category: 'Announcement',
    message: `🚀 NEW ARRIVAL ALERT! 🚀\n\nHi {{customer_name}},\n\nExciting news! We've just launched {{product_name}}!\n\n✨ Be among the first to try it\n🎯 Special launch price: ₹{{price}}\n\nVisit {{store_name}} today! 🏪`,
    variables: ['customer_name', 'product_name', 'price', 'store_name']
  },
  {
    id: 'birthday_wish',
    name: 'Birthday Wishes',
    category: 'Personal',
    message: `🎂 Happy Birthday {{customer_name}}! 🎂\n\nWishing you a fantastic year ahead filled with joy and success! 🎉\n\n🎁 Birthday Special: {{discount}}% OFF\nCode: BIRTHDAY{{year}}\n\nCelebrate with us at {{store_name}}! 🥳`,
    variables: ['customer_name', 'discount', 'year', 'store_name']
  },
  {
    id: 'winback',
    name: 'Win-Back Campaign',
    category: 'Retention',
    message: `💔 We miss you, {{customer_name}}!\n\nIt's been a while since your last visit to {{store_name}}.\n\n🎯 Come back and get {{discount}}% OFF\nCode: COMEBACK{{month}}\n\nWe'd love to see you again! ❤️`,
    variables: ['customer_name', 'store_name', 'discount', 'month']
  }
];

// Recent campaign history and performance data
const mockRecentCampaigns = [
  {
    id: 'camp_001',
    name: 'Festival Greetings - Diwali 2025',
    recipients: 203,
    sentDate: '2025-09-05',
    status: 'delivered',
    cost: 101.50,
    deliveryRate: 98.5,
    openRate: 87.2,
    clickRate: 23.4,
    revenue: 15420
  },
  {
    id: 'camp_002',
    name: 'Product Launch - Winter Collection',
    recipients: 150,
    sentDate: '2025-09-03',
    status: 'delivered',
    cost: 75.00,
    deliveryRate: 96.7,
    openRate: 82.1,
    clickRate: 31.2,
    revenue: 8750
  },
  {
    id: 'camp_003',
    name: 'Welcome Message - New Customers',
    recipients: 234,
    sentDate: '2025-09-02',
    status: 'delivered',
    cost: 117.00,
    deliveryRate: 99.1,
    openRate: 91.3,
    clickRate: 45.6,
    revenue: 12340
  },
  {
    id: 'camp_004',
    name: 'Special Offer - Weekend Sale',
    recipients: 104,
    sentDate: '2025-09-01',
    status: 'delivered',
    cost: 52.00,
    deliveryRate: 97.1,
    openRate: 85.6,
    clickRate: 28.8,
    revenue: 6890
  },
  {
    id: 'camp_005',
    name: 'Birthday Wishes - September',
    recipients: 67,
    sentDate: '2025-08-31',
    status: 'delivered',
    cost: 33.50,
    deliveryRate: 100.0,
    openRate: 94.0,
    clickRate: 52.2,
    revenue: 4560
  }
];

// Customer segmentation options for targeted campaigns
const mockRecipientOptions = [
  { id: 'all', label: 'All Customers', count: mockDetailedCustomers.length },
  { id: 'high_spenders', label: 'High Spenders', count: mockDetailedCustomers.filter(c => c.type === 'High Spender').length },
  { id: 'premium', label: 'Premium Customers', count: mockDetailedCustomers.filter(c => c.type === 'Premium').length },
  { id: 'new_customers', label: 'New This Month', count: mockDetailedCustomers.filter(c => c.isNewThisMonth).length },
  { id: 'repeat_customers', label: 'Repeat Customers', count: mockDetailedCustomers.filter(c => c.isRepeat).length },
  { id: 'last_100', label: 'Last 100 Customers', count: Math.min(100, mockDetailedCustomers.length) }
];

// --- UI COMPONENTS ---

const Sidebar = ({ activeSection, setActiveSection, handleLogout }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, count: null },
    { id: 'reports', label: 'Reports', icon: BarChart3, count: null },
    { id: 'stores', label: 'Stores', icon: StoreIcon, count: mockStoreDetails.length },
    { id: 'customers', label: 'Customers', icon: Users, count: mockDashboardData.stats.totalCustomers },
    { id: 'campaigns', label: 'Campaigns', icon: Send, count: mockDashboardData.campaigns.length },
    { id: 'billing', label: 'Billing', icon: CreditCard, count: null },
    { id: 'settings', label: 'Settings', icon: Settings, count: null }
  ];

  return (
    <aside className="w-64 bg-gray-800 text-white flex flex-col flex-shrink-0 h-screen sticky top-0">
        <div className="flex items-center h-20 px-6 flex-shrink-0">
            <svg className="h-8 w-8 text-indigo-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>
            <h1 className="ml-3 text-2xl font-bold">BillBox</h1>
        </div>
        <nav className="flex-1 px-4 py-6 space-y-2">
            {menuItems.map(item => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveSection(item.id)}
                  className={cn(
                    "flex items-center justify-between p-3 w-full text-left rounded-lg transition-colors",
                    isActive 
                      ? "bg-gray-700 text-white" 
                      : "text-gray-400 hover:bg-gray-700 hover:text-white"
                  )}
                >
                  <div className="flex items-center">
                    <Icon className="h-6 w-6" />
                    <span className="ml-4 font-semibold">{item.label}</span>
                  </div>
                  {item.count && (
                    <span className="bg-indigo-500 text-white text-xs px-2 py-1 rounded-full">
                      {item.count}
                    </span>
                  )}
                </button>
              );
            })}
        </nav>
        <div className="px-4 py-6">
            <button
              onClick={handleLogout}
              className="flex items-center p-3 w-full text-left text-gray-400 hover:bg-gray-700 hover:text-white rounded-lg transition-colors"
            >
                <LogOut className="h-6 w-6" />
                <span className="ml-4 font-semibold">Logout</span>
            </button>
        </div>
    </aside>
  );
};

const DashboardHeader = () => (
    <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
        <div>
            <h2 className="text-3xl font-bold text-white">Good morning, Vasanth!</h2>
            <p className="text-gray-400 mt-1">Here's what's happening with your business today.</p>
        </div>
        <div className="flex items-center space-x-4 mt-4 sm:mt-0">
             <label htmlFor="store-selector" className="text-sm text-gray-400">Viewing Store:</label>
            <select id="store-selector" className="bg-gray-700 border border-gray-600 text-white text-sm rounded-lg focus:ring-indigo-500 focus:border-indigo-500 p-2.5">
                {mockStores.map(store => <option key={store.id} value={store.id}>{store.name}</option>)}
            </select>
        </div>
    </header>
);

const InstallSoftwareBanner = () => (
    <div className="bg-indigo-500/20 p-6 rounded-xl flex flex-col sm:flex-row items-center justify-between mb-8 border border-indigo-500/30">
        <div>
            <h3 className="text-lg font-bold text-white">Install BillBox Software</h3>
            <p className="text-gray-300 mt-1 text-sm">Get started with our desktop application to manage your bills efficiently</p>
        </div>
        <a href="#" className="bg-white text-gray-800 font-semibold px-5 py-2.5 rounded-lg mt-4 sm:mt-0 flex items-center hover:bg-gray-200 transition-colors">
            <Download className="h-5 w-5 mr-2" />
            Download Now
        </a>
    </div>
);


const StatCard = ({ title, value, valueColor = 'text-white' }) => (
    <div className="bg-gray-800 p-6 rounded-xl">
        <h3 className="text-gray-400 text-sm font-medium">{title}</h3>
        <p className={cn("text-3xl lg:text-4xl font-bold mt-2", valueColor)}>{value}</p>
    </div>
);

const SummaryKpiSection = ({ overview, loading }) => {
    if (loading || !overview) {
        return (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {[1, 2, 3, 4].map(i => (
                    <div key={i} className="bg-gray-800 p-6 rounded-xl animate-pulse">
                        <div className="h-4 bg-gray-700 rounded mb-2"></div>
                        <div className="h-8 bg-gray-700 rounded"></div>
                    </div>
                ))}
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <StatCard title="Total Customers" value={overview.totalCustomers.toLocaleString()} />
            <StatCard title="Repeat Customer Rate" value={`${overview.repeatRate}%`} valueColor="text-green-400" />
            <StatCard title="Avg. Transaction Value" value={`₹${overview.avgTransactionValue.toLocaleString()}`} />
            <StatCard title="New Customers (This Month)" value={overview.newCustomersThisMonth.toLocaleString()} />
        </div>
    );
};

const ChartCard = ({ title, children, timeUnitSelector = null }) => (
    <div className="bg-gray-800 p-6 rounded-xl h-full">
        <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-white">{title}</h3>
            {timeUnitSelector}
        </div>
        <div className="h-64">{children}</div>
    </div>
);

const CustomerAnalyticsSection = ({ analytics, loading }) => {
    const visitsChartRef = useRef(null);
    const newVsReturningChartRef = useRef(null);
    
    useEffect(() => {
        if (loading || !analytics) return;
        
        const chartInstances = [];
        
        if (visitsChartRef.current) {
            const visitsCtx = visitsChartRef.current.getContext('2d');
            chartInstances.push(new Chart(visitsCtx, { 
                type: 'bar', 
                data: { 
                    labels: analytics.labels || ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'], 
                    datasets: [{ 
                        label: 'Visits', 
                        data: analytics.visits || [120, 150, 180, 130, 160, 200], 
                        backgroundColor: 'rgba(99, 102, 241, 0.7)' 
                    }] 
                }, 
                options: { 
                    responsive: true, 
                    maintainAspectRatio: false, 
                    plugins: { legend: { display: false } }, 
                    scales: { 
                        y: { beginAtZero: true, grid: { color: 'rgba(255, 255, 255, 0.1)' }, ticks: { color: '#9CA3AF' } }, 
                        x: { grid: { display: false }, ticks: { color: '#9CA3AF' } } 
                    } 
                } 
            }));
        }
        
        if (newVsReturningChartRef.current && analytics.newVsReturning) {
            const newVsReturningCtx = newVsReturningChartRef.current.getContext('2d');
            chartInstances.push(new Chart(newVsReturningCtx, { 
                type: 'doughnut', 
                data: { 
                    labels: ['New Customers', 'Returning Customers'], 
                    datasets: [{ 
                        data: [analytics.newVsReturning.new, analytics.newVsReturning.returning], 
                        backgroundColor: ['#4f46e5', '#a5b4fc'], 
                        borderWidth: 0 
                    }] 
                }, 
                options: { 
                    responsive: true, 
                    maintainAspectRatio: false, 
                    cutout: '70%', 
                    plugins: { legend: { position: 'bottom', labels: { color: '#9CA3AF' } } } 
                } 
            }));
        }
        
        return () => chartInstances.forEach(chart => chart.destroy());
    }, [analytics, loading]);
    
    if (loading || !analytics) {
        return (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
                <div className="lg:col-span-2">
                    <div className="bg-gray-800 p-6 rounded-xl h-80 animate-pulse">
                        <div className="h-6 bg-gray-700 rounded mb-4 w-32"></div>
                        <div className="h-64 bg-gray-700 rounded"></div>
                    </div>
                </div>
                <div>
                    <div className="bg-gray-800 p-6 rounded-xl h-80 animate-pulse">
                        <div className="h-6 bg-gray-700 rounded mb-4 w-40"></div>
                        <div className="h-64 bg-gray-700 rounded"></div>
                    </div>
                </div>
            </div>
        );
    }
    
    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            <div className="lg:col-span-2"><ChartCard title="Visits Over Time"><canvas ref={visitsChartRef}></canvas></ChartCard></div>
            <div><ChartCard title="New vs Returning Customers"><canvas ref={newVsReturningChartRef}></canvas></ChartCard></div>
        </div>
    );
};

const CustomerExplorerSection = ({ customers, loading, onSearch }) => {
    const [filter, setFilter] = useState('');
    
    const handleSearchChange = (e) => {
        const value = e.target.value;
        setFilter(value);
        onSearch(value);
    };
    
    const displayCustomers = customers || [];
    return (
        <div className="bg-gray-800 p-6 rounded-xl">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4">
                <h3 className="text-lg font-semibold text-white">Customer Explorer</h3>
                <div className="flex items-center space-x-2 mt-4 sm:mt-0">
                    <input type="text" placeholder="Search phone..." value={filter} onChange={handleSearchChange} className="text-sm bg-gray-700 border-gray-600 text-white rounded-md focus:ring-2 focus:ring-indigo-500 w-40"/>
                    <button className="flex items-center text-sm bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors"><Download className="h-4 w-4 mr-2" />Export CSV</button>
                </div>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left text-gray-400">
                    <thead className="text-xs text-gray-400 uppercase bg-gray-700/50">
                        <tr>
                            <th scope="col" className="px-6 py-3">Phone Number</th><th scope="col" className="px-6 py-3">Total Visits</th><th scope="col" className="px-6 py-3">Total Spent</th><th scope="col" className="px-6 py-3">Last Visit</th><th scope="col" className="px-6 py-3">Repeated?</th>
                        </tr>
                    </thead>
                    <tbody>
                        {displayCustomers.slice(0, 10).map(c => (
                            <tr key={c.id} className="border-b border-gray-700 hover:bg-gray-700/50">
                                <td className="px-6 py-4 font-medium text-white whitespace-nowrap">{c.phoneNumber}</td>
                                <td className="px-6 py-4">{c.totalVisits}</td>
                                <td className="px-6 py-4">₹{c.totalSpent.toLocaleString()}</td>
                                <td className="px-6 py-4">{new Date(c.lastVisit).toLocaleDateString()}</td>
                                <td className="px-6 py-4"><span className={cn("px-2 py-1 text-xs font-medium rounded-full", c.isRepeated ? "bg-green-900 text-green-300" : "bg-gray-700 text-gray-300")}>{c.isRepeated ? 'Yes' : 'No'}</span></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

// --- REPORTS SECTION ---
// Analytics and reporting dashboard for business insights
const ReportsSection = () => {
  const [timeRange, setTimeRange] = useState('monthly');
  const revenueChartRef = useRef(null);
  
  useEffect(() => {
    if (revenueChartRef.current) {
      const ctx = revenueChartRef.current.getContext('2d');
      const chart = new Chart(ctx, {
        type: 'line',
        data: {
          labels: timeRange === 'weekly' 
            ? ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6', 'Week 7']
            : ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
          datasets: [{
            label: 'Revenue',
            data: timeRange === 'weekly' ? mockReportsData.revenue.weekly : mockReportsData.revenue.monthly,
            borderColor: '#6366f1',
            backgroundColor: 'rgba(99, 102, 241, 0.1)',
            tension: 0.4,
            fill: true
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false }
          },
          scales: {
            y: {
              beginAtZero: true,
              grid: { color: 'rgba(255, 255, 255, 0.1)' },
              ticks: { color: '#9CA3AF' }
            },
            x: {
              grid: { display: false },
              ticks: { color: '#9CA3AF' }
            }
          }
        }
      });
      return () => chart.destroy();
    }
  }, [timeRange]);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold text-white">Analytics & Reports</h2>
        <select 
          value={timeRange} 
          onChange={(e) => setTimeRange(e.target.value)}
          className="bg-gray-700 border border-gray-600 text-white text-sm rounded-lg focus:ring-indigo-500 focus:border-indigo-500 p-2.5"
        >
          <option value="weekly">Weekly</option>
          <option value="monthly">Monthly</option>
        </select>
      </div>
      
      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Total Revenue" value={`₹${mockReportsData.kpis.totalRevenue.toLocaleString()}`} valueColor="text-green-400" />
        <StatCard title="Total Orders" value={mockReportsData.kpis.totalOrders.toLocaleString()} />
        <StatCard title="Avg Order Value" value={`₹${mockReportsData.kpis.avgOrderValue}`} />
        <StatCard title="Growth Rate" value={`${mockReportsData.kpis.growthRate}%`} valueColor="text-blue-400" />
      </div>
      
      {/* Revenue Chart */}
      <div className="bg-gray-800 p-6 rounded-xl">
        <h3 className="text-lg font-semibold text-white mb-4">Revenue Trend</h3>
        <div className="h-80">
          <canvas ref={revenueChartRef}></canvas>
        </div>
      </div>
    </div>
  );
};

// --- STORES SECTION ---
// Multi-location store management interface
const StoresSection = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold text-white">Store Management</h2>
        <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors">
          Add New Store
        </button>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {mockStoreDetails.map(store => (
          <div key={store.id} className="bg-gray-800 p-6 rounded-xl">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-xl font-semibold text-white">{store.name}</h3>
                <p className="text-gray-400 text-sm">{store.address}</p>
              </div>
              <span className={cn(
                "px-2 py-1 text-xs font-medium rounded-full",
                store.status === 'active' ? "bg-green-900 text-green-300" : "bg-red-900 text-red-300"
              )}>
                {store.status}
              </span>
            </div>
            
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-400">Manager:</span>
                <span className="text-white">{store.manager}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Phone:</span>
                <span className="text-white">{store.phone}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Monthly Revenue:</span>
                <span className="text-green-400 font-semibold">₹{store.revenue.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Orders:</span>
                <span className="text-white">{store.orders}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Last Sync:</span>
                <span className="text-white text-sm">{new Date(store.lastSync).toLocaleString()}</span>
              </div>
            </div>
            
            <div className="flex space-x-2 mt-4">
              <button className="flex-1 bg-indigo-600 text-white py-2 px-4 rounded-lg hover:bg-indigo-700 transition-colors text-sm">
                View Details
              </button>
              <button className="flex-1 bg-gray-700 text-white py-2 px-4 rounded-lg hover:bg-gray-600 transition-colors text-sm">
                Settings
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// --- CAMPAIGNS SECTION ---
// Marketing campaign management and automation
const CampaignsSection = () => {
  const [selectedRecipients, setSelectedRecipients] = useState('all');
  const [campaignMessage, setCampaignMessage] = useState('');
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [showPreview, setShowPreview] = useState(false);
  const [isScheduled, setIsScheduled] = useState(false);
  const [scheduleDate, setScheduleDate] = useState('');
  const [scheduleTime, setScheduleTime] = useState('');
  const [showWhatsAppPreview, setShowWhatsAppPreview] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [showSaveTemplateModal, setShowSaveTemplateModal] = useState(false);
  const [templateName, setTemplateName] = useState('');
  const [templateCategory, setTemplateCategory] = useState('promotional');

  // Enhanced Campaign Modal States
  const [selectedDeliveryMethods, setSelectedDeliveryMethods] = useState<string[]>([]);
  const [campaignContent, setCampaignContent] = useState({
    whatsapp: '',
    emailSubject: '',
    emailBody: ''
  });
  const [isScheduledSend, setIsScheduledSend] = useState(false);
  const [scheduledDateTime, setScheduledDateTime] = useState('');
  const [showPreviewModal, setShowPreviewModal] = useState(false);
  const [previewMethod, setPreviewMethod] = useState<string>('whatsapp');
  const [campaignName, setCampaignName] = useState('');
  const [showCampaignModal, setShowCampaignModal] = useState(false);
  
  // Analytics chart refs
  const campaignPerformanceRef = useRef(null);
  const roiTrendRef = useRef(null);
  
  // Calculate campaign statistics
  const totalCampaigns = mockRecentCampaigns.length;
  const activeCampaigns = mockRecentCampaigns.filter(c => c.status === 'delivered').length;
  const totalMessagesSent = mockRecentCampaigns.reduce((sum, c) => sum + c.recipients, 0);
  const totalRevenue = mockRecentCampaigns.reduce((sum, c) => sum + c.revenue, 0);
  const avgROI = totalRevenue / mockRecentCampaigns.reduce((sum, c) => sum + c.cost, 0);
  
  // Get recipient count and cost
  const selectedOption = mockRecipientOptions.find(opt => opt.id === selectedRecipients);
  const recipientCount = selectedOption ? selectedOption.count : 0;
  const estimatedCost = recipientCount * 0.50; // ₹0.50 per message
  
  // Initialize analytics charts
  useEffect(() => {
    const chartInstances = [];
    
    // Campaign Performance Chart
    if (campaignPerformanceRef.current) {
      const ctx = campaignPerformanceRef.current.getContext('2d');
      chartInstances.push(new Chart(ctx, {
        type: 'bar',
        data: {
          labels: ['Delivery Rate', 'Open Rate', 'Click Rate', 'Response Rate'],
          datasets: [{
            label: 'Performance %',
            data: [97.8, 88.4, 35.2, 18.7],
            backgroundColor: ['#10b981', '#6366f1', '#f59e0b', '#ef4444'],
            borderRadius: 8,
            borderSkipped: false
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false }
          },
          scales: {
            y: {
              beginAtZero: true,
              max: 100,
              grid: { color: 'rgba(255, 255, 255, 0.1)' },
              ticks: { color: '#9CA3AF' }
            },
            x: {
              grid: { display: false },
              ticks: { color: '#9CA3AF' }
            }
          }
        }
      }));
    }
    
    // ROI Trend Chart
    if (roiTrendRef.current) {
      const ctx = roiTrendRef.current.getContext('2d');
      chartInstances.push(new Chart(ctx, {
        type: 'line',
        data: {
          labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
          datasets: [{
            label: 'ROI',
            data: [12.5, 15.8, 18.2, 22.1],
            borderColor: '#10b981',
            backgroundColor: 'rgba(16, 185, 129, 0.1)',
            tension: 0.4,
            fill: true,
            pointBackgroundColor: '#10b981',
            pointBorderColor: '#ffffff',
            pointBorderWidth: 2
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false }
          },
          scales: {
            y: {
              beginAtZero: true,
              grid: { color: 'rgba(255, 255, 255, 0.1)' },
              ticks: { 
                color: '#9CA3AF',
                callback: function(value) { return value + 'x'; }
              }
            },
            x: {
              grid: { display: false },
              ticks: { color: '#9CA3AF' }
            }
          }
        }
      }));
    }
    
    return () => chartInstances.forEach(chart => chart.destroy());
  }, []);
  
  // Handle template selection
  const handleTemplateSelect = (template) => {
    setSelectedTemplate(template);
    setCampaignMessage(template.message);
    setCampaignName(template.name);
    
    // Auto-fill enhanced campaign modal content for all delivery methods
    setCampaignContent(prev => ({
      whatsapp: template.message,
      emailSubject: template.name,
      emailBody: template.message
    }));
  };
  
  // Handle delivery method selection
  const handleDeliveryMethodToggle = (method) => {
    setSelectedDeliveryMethods(prev => 
      prev.includes(method) 
        ? prev.filter(m => m !== method)
        : [...prev, method]
    );
  };

  // Handle campaign content update
  const handleContentChange = (method, field, value) => {
    setCampaignContent(prev => ({
      ...prev,
      [field]: value
    }));
  };

  // Calculate estimated reach
  const getEstimatedReach = () => {
    const selectedOption = mockRecipientOptions.find(opt => opt.id === selectedRecipients);
    return selectedOption ? selectedOption.count : 0;
  };

  // Calculate estimated cost
  const getEstimatedCost = () => {
    const reach = getEstimatedReach();
    let cost = 0;
    
    selectedDeliveryMethods.forEach(method => {
      switch(method) {
        case 'whatsapp':
          cost += reach * 0.50; // ₹0.50 per WhatsApp message
          break;
        case 'sms':
          cost += reach * 0.30; // ₹0.30 per SMS
          break;
        case 'email':
          cost += reach * 0.10; // ₹0.10 per email
          break;
      }
    });
    
    return cost;
  };

  // Check if campaign content is valid for sending
  const isContentValid = () => {
    if (selectedDeliveryMethods.length === 0) return false;
    
    const hasWhatsAppOrSms = selectedDeliveryMethods.includes('whatsapp') || selectedDeliveryMethods.includes('sms');
    const hasEmail = selectedDeliveryMethods.includes('email');
    
    if (hasWhatsAppOrSms && !campaignContent.whatsapp.trim()) return false;
    if (hasEmail && (!campaignContent.emailSubject.trim() || !campaignContent.emailBody.trim())) return false;
    
    return true;
  };

  // Handle campaign send
  const handleSendCampaign = () => {
    setShowCampaignModal(true);
  };


  // Handle final campaign submission
  const handleSubmitCampaign = () => {
    // Send campaign to selected recipients
    // TODO: Implement real campaign sending API
    // console.log('Sending campaign:', {
    //   name: campaignName,
    //   recipients: selectedRecipients,
    //   deliveryMethods: selectedDeliveryMethods,
    //   content: campaignContent,
    //   scheduled: isScheduledSend,
    //   scheduledDateTime: scheduledDateTime
    // });
    
    // Close modal first for better UX
    setShowCampaignModal(false);
    
    // Show subtle spark animation
    setShowConfetti(true);
    
    // Auto-hide animation after configured duration
    setTimeout(() => {
      setShowConfetti(false);
    }, SPARK_CONFIG.duration);
    
    // Reset form after animation starts
    setCampaignMessage('');
    setCampaignName('');
    setSelectedTemplate(null);
    setSelectedRecipients('all');
    setSelectedDeliveryMethods(['whatsapp']);
    setCampaignContent({
      whatsapp: '',
      emailSubject: '',
      emailBody: ''
    });
    setIsScheduledSend(false);
    setScheduledDateTime('');
  };
  
  // Handle save template
  const handleSaveTemplate = () => {
    if (!templateName.trim() || !campaignMessage.trim()) return;
    
    // Save campaign template for future use
    // TODO: Implement real template saving API
    // console.log('Saving template:', {
    //   name: templateName,
    //   message: campaignMessage,
    //   category: templateCategory,
    // });
    
    // Reset modal
    setShowSaveTemplateModal(false);
    setTemplateName('');
    setTemplateCategory('promotional');
  };
  
  // Handle export campaigns
  const handleExportCampaigns = () => {
    // Export campaign data to CSV format
    const csvContent = [
      ['Campaign Name', 'Recipients', 'Sent Date', 'Status', 'Delivery Rate', 'Open Rate', 'Click Rate', 'Revenue', 'Cost', 'ROI'],
      ...mockRecentCampaigns.map(campaign => [
        campaign.name,
        campaign.recipients,
        new Date(campaign.sentDate).toLocaleDateString(),
        campaign.status,
        `${campaign.deliveryRate}%`,
        `${campaign.openRate}%`,
        `${campaign.clickRate}%`,
        `₹${campaign.revenue}`,
        `₹${campaign.cost}`,
        `${(campaign.revenue / campaign.cost).toFixed(1)}x`
      ])
    ].map(row => row.join(',')).join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `campaigns-report-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };
  
  // WhatsApp Preview Modal
  const WhatsAppPreviewModal = () => {
    if (!showPreview) return null;
    
    const previewMessage = campaignMessage.replace(/\{\{(\w+)\}\}/g, (match, variable) => {
      const replacements = {
        customer_name: 'Rajesh Kumar',
        store_name: 'KPHB Branch',
        discount: '25',
        expiry_date: 'Dec 31, 2025',
        festival_name: 'Diwali',
        product_name: 'Winter Collection',
        price: '2,999'
      };
      return replacements[variable] || match;
    });
    
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-gray-800 rounded-xl max-w-md w-full max-h-[80vh] overflow-hidden">
          <div className="flex items-center justify-between p-4 border-b border-gray-700">
            <h3 className="text-lg font-semibold text-white">WhatsApp Preview</h3>
            <button
              onClick={() => setShowPreview(false)}
              className="text-gray-400 hover:text-white transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          
          <div className="p-4">
            {/* WhatsApp Interface Mockup */}
            <div className="bg-[#0b141a] rounded-lg p-4 mb-4">
              <div className="flex items-center mb-3 pb-2 border-b border-gray-600">
                <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center mr-3">
                  <span className="text-white text-sm font-semibold">BB</span>
                </div>
                <div>
                  <p className="text-white font-medium">BillBox Store</p>
                  <p className="text-gray-400 text-xs">Online</p>
                </div>
              </div>
              
              <div className="bg-[#005c4b] rounded-lg p-3 ml-8 relative">
                <div className="absolute -left-2 top-3 w-0 h-0 border-t-[6px] border-t-transparent border-r-[12px] border-r-[#005c4b] border-b-[6px] border-b-transparent"></div>
                <p className="text-white text-sm whitespace-pre-wrap">{previewMessage}</p>
                <p className="text-gray-300 text-xs mt-2 text-right">
                  {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} ✓✓
                </p>
              </div>
            </div>
            
            <div className="flex gap-3">
              <button
                onClick={() => setShowPreview(false)}
                className="flex-1 bg-gray-700 text-white py-2 px-4 rounded-lg hover:bg-gray-600 transition-colors"
              >
                Close
              </button>
              <button
                onClick={() => {
                  setShowPreview(false);
                  handleSendCampaign();
                }}
                className="flex-1 bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center"
              >
                <Send className="h-4 w-4 mr-2" />
                Send Now
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };
  
  // Save Template Modal
  const SaveTemplateModal = () => {
    if (!showSaveTemplateModal) return null;
    
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-gray-800 rounded-xl max-w-md w-full">
          <div className="flex items-center justify-between p-4 border-b border-gray-700">
            <h3 className="text-lg font-semibold text-white">Save Template</h3>
            <button
              onClick={() => setShowSaveTemplateModal(false)}
              className="text-gray-400 hover:text-white transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          
          <div className="p-4 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Template Name</label>
              <input
                type="text"
                value={templateName}
                onChange={(e) => setTemplateName(e.target.value)}
                placeholder="e.g., Diwali Special Offer"
                className="w-full px-3 py-2 bg-gray-700 border border-gray-600 text-white rounded-lg focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Category</label>
              <select
                value={templateCategory}
                onChange={(e) => setTemplateCategory(e.target.value)}
                className="w-full px-3 py-2 bg-gray-700 border border-gray-600 text-white rounded-lg focus:ring-2 focus:ring-indigo-500"
              >
                <option value="promotional">Promotional</option>
                <option value="seasonal">Seasonal</option>
                <option value="reminder">Reminder</option>
                <option value="announcement">Announcement</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Message Preview</label>
              <div className="bg-gray-700 p-3 rounded-lg text-sm text-gray-300 max-h-32 overflow-y-auto">
                {campaignMessage || 'No message to save'}
              </div>
            </div>
            
            <div className="flex gap-3 pt-2">
              <button
                onClick={() => setShowSaveTemplateModal(false)}
                className="flex-1 bg-gray-700 text-white py-2 px-4 rounded-lg hover:bg-gray-600 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveTemplate}
                disabled={!templateName.trim() || !campaignMessage.trim()}
                className="flex-1 bg-indigo-600 text-white py-2 px-4 rounded-lg hover:bg-indigo-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Save Template
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Enhanced Campaign Modal
  const EnhancedCampaignModal = () => {
    if (!showCampaignModal) return null;

    const deliveryMethods = [
      { id: 'whatsapp', label: 'WhatsApp', icon: MessageCircle, color: 'text-green-400' },
      { id: 'email', label: 'Email', icon: Mail, color: 'text-blue-400' },
      { id: 'sms', label: 'SMS', icon: Smartphone, color: 'text-purple-400' }
    ];

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-gray-800 rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
          <div className="flex items-center justify-between p-6 border-b border-gray-700">
            <h3 className="text-2xl font-semibold text-white">Send Campaign</h3>
            <button
              onClick={() => setShowCampaignModal(false)}
              className="text-gray-400 hover:text-white transition-colors"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          <div className="p-6 space-y-8">
            {/* Template Selection */}
            <div>
              <h4 className="text-lg font-semibold text-white mb-4">Choose Template</h4>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Select Template</label>
                  <select
                    value={selectedTemplate?.id || ''}
                    onChange={(e) => {
                      if (e.target.value === '') {
                        // Clear template selection
                        setSelectedTemplate(null);
                        setCampaignContent({
                          whatsapp: '',
                          emailSubject: '',
                          emailBody: ''
                        });
                        setCampaignName('');
                        setCampaignMessage('');
                      } else {
                        const template = mockCampaignTemplates.find(t => t.id === e.target.value);
                        if (template) {
                          handleTemplateSelect(template);
                        }
                      }
                    }}
                    className="w-full px-4 py-3 bg-gray-700 border border-gray-600 text-white rounded-lg focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="">Choose a template...</option>
                    {mockCampaignTemplates.map(template => (
                      <option key={template.id} value={template.id}>
                        {template.name} ({template.category})
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Campaign Name</label>
                  <input
                    type="text"
                    value={campaignName}
                    onChange={(e) => setCampaignName(e.target.value)}
                    placeholder={selectedTemplate ? selectedTemplate.name : "Enter campaign name..."}
                    className="w-full px-4 py-3 bg-gray-700 border border-gray-600 text-white rounded-lg focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              </div>
              {!selectedTemplate && (
                <div className="mt-4 p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg">
                  <div className="flex items-center">
                    <div className="w-2 h-2 bg-blue-400 rounded-full mr-2"></div>
                    <span className="text-sm font-medium text-blue-300">💡 Pro Tip</span>
                  </div>
                  <p className="text-sm text-gray-400 mt-1">
                    Select a template above to automatically fill in your message content. You can then customize it as needed!
                  </p>
                </div>
              )}
              {selectedTemplate && (
                <div className="mt-4 p-4 bg-green-500/10 border border-green-500/30 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center">
                      <div className="w-2 h-2 bg-green-400 rounded-full mr-2"></div>
                      <span className="text-sm font-medium text-green-300">Template Loaded: {selectedTemplate.name}</span>
                    </div>
                    <span className="text-xs text-indigo-400 bg-indigo-500/20 px-2 py-1 rounded">
                      {selectedTemplate.category}
                    </span>
                  </div>
                  <p className="text-sm text-gray-400 whitespace-pre-wrap">
                    {selectedTemplate.message.substring(0, 150)}
                    {selectedTemplate.message.length > 150 && '...'}
                  </p>
                  <p className="text-xs text-green-400 mt-2">
                    ✓ Content automatically filled in message fields below. You can edit as needed.
                  </p>
                </div>
              )}
            </div>

            {/* Delivery Methods */}
            <div>
              <h4 className="text-lg font-semibold text-white mb-4">Choose Delivery Methods</h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {deliveryMethods.map(method => {
                  const Icon = method.icon;
                  const isSelected = selectedDeliveryMethods.includes(method.id);
                  return (
                    <button
                      key={method.id}
                      onClick={() => handleDeliveryMethodToggle(method.id)}
                      className={cn(
                        "flex items-center p-4 rounded-lg border-2 transition-all",
                        isSelected
                          ? "border-indigo-500 bg-indigo-500/10"
                          : "border-gray-600 hover:border-gray-500 bg-gray-700/50"
                      )}
                    >
                      <div className="flex items-center">
                        {isSelected ? (
                          <CheckSquare className="h-5 w-5 text-indigo-400 mr-3" />
                        ) : (
                          <Square className="h-5 w-5 text-gray-400 mr-3" />
                        )}
                        <Icon className={cn("h-6 w-6 mr-3", method.color)} />
                        <span className="text-white font-medium">{method.label}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Campaign Content */}
            <div>
              <h4 className="text-lg font-semibold text-white mb-4">Campaign Content</h4>
              <div className="space-y-6">
                {/* WhatsApp/SMS Content */}
                {(selectedDeliveryMethods.includes('whatsapp') || selectedDeliveryMethods.includes('sms')) && (
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      {selectedDeliveryMethods.includes('whatsapp') && selectedDeliveryMethods.includes('sms') 
                        ? 'WhatsApp & SMS Message' 
                        : selectedDeliveryMethods.includes('whatsapp') 
                        ? 'WhatsApp Message' 
                        : 'SMS Message'}
                    </label>
                    <textarea
                      value={campaignContent.whatsapp}
                      onChange={(e) => handleContentChange('text', 'whatsapp', e.target.value)}
                      placeholder={selectedTemplate ? "Template content loaded. You can edit it here..." : "Type your message here... Use {{customer_name}}, {{store_name}} for personalization"}
                      rows={6}
                      className="w-full px-4 py-3 bg-gray-700 border border-gray-600 text-white rounded-lg focus:ring-2 focus:ring-indigo-500 resize-none"
                    />
                    <div className="flex justify-between mt-2 text-sm text-gray-400">
                      <span>Characters: {campaignContent.whatsapp.length}/1000</span>
                      <span>
                        Cost: ₹{(getEstimatedReach() * (selectedDeliveryMethods.includes('whatsapp') ? 0.50 : 0) + 
                                 getEstimatedReach() * (selectedDeliveryMethods.includes('sms') ? 0.30 : 0)).toFixed(2)}
                      </span>
                    </div>
                  </div>
                )}

                {/* Email Content */}
                {selectedDeliveryMethods.includes('email') && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">Email Subject</label>
                      <input
                        type="text"
                        value={campaignContent.emailSubject}
                        onChange={(e) => handleContentChange('email', 'emailSubject', e.target.value)}
                        placeholder={selectedTemplate ? "Template subject loaded. You can edit it here..." : "Enter email subject..."}
                        className="w-full px-4 py-3 bg-gray-700 border border-gray-600 text-white rounded-lg focus:ring-2 focus:ring-indigo-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">Email Body</label>
                      <textarea
                        value={campaignContent.emailBody}
                        onChange={(e) => handleContentChange('email', 'emailBody', e.target.value)}
                        placeholder={selectedTemplate ? "Template content loaded. You can edit it here..." : "Type your email content here... Use {{customer_name}}, {{store_name}} for personalization"}
                        rows={8}
                        className="w-full px-4 py-3 bg-gray-700 border border-gray-600 text-white rounded-lg focus:ring-2 focus:ring-indigo-500 resize-none"
                      />
                      <div className="flex justify-between mt-2 text-sm text-gray-400">
                        <span>Characters: {campaignContent.emailBody.length}/5000</span>
                        <span>Cost: ₹{(getEstimatedReach() * 0.10).toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Campaign Details */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Estimated Reach */}
              <div className="bg-gray-700/50 p-4 rounded-lg">
                <h5 className="text-sm font-medium text-gray-300 mb-2">Estimated Reach</h5>
                <div className="flex items-center">
                  <Users className="h-5 w-5 text-indigo-400 mr-2" />
                  <span className="text-2xl font-bold text-white">{getEstimatedReach().toLocaleString()}</span>
                  <span className="text-gray-400 ml-2">customers</span>
                </div>
              </div>

              {/* Total Cost */}
              <div className="bg-gray-700/50 p-4 rounded-lg">
                <h5 className="text-sm font-medium text-gray-300 mb-2">Total Estimated Cost</h5>
                <div className="flex items-center">
                  <CreditCard className="h-5 w-5 text-yellow-400 mr-2" />
                  <span className="text-2xl font-bold text-white">₹{getEstimatedCost().toFixed(2)}</span>
                </div>
              </div>
            </div>

            {/* Scheduling */}
            <div>
              <div className="flex items-center mb-4">
                <input
                  type="checkbox"
                  id="scheduleModal"
                  checked={isScheduledSend}
                  onChange={(e) => setIsScheduledSend(e.target.checked)}
                  className="w-4 h-4 text-indigo-600 bg-gray-700 border-gray-600 rounded focus:ring-indigo-500"
                />
                <label htmlFor="scheduleModal" className="ml-2 text-lg font-medium text-white">
                  Schedule Campaign
                </label>
              </div>

              {isScheduledSend && (
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Date & Time</label>
                  <input
                    type="datetime-local"
                    value={scheduledDateTime}
                    onChange={(e) => setScheduledDateTime(e.target.value)}
                    className="w-full px-4 py-3 bg-gray-700 border border-gray-600 text-white rounded-lg focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 pt-4">
              <button
                onClick={() => setShowPreviewModal(true)}
                disabled={!isContentValid()}
                className="flex-1 flex items-center justify-center bg-gray-700 text-white py-3 px-6 rounded-lg hover:bg-gray-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Eye className="h-4 w-4 mr-2" />
                Preview
              </button>
              <button
                onClick={() => setShowCampaignModal(false)}
                className="flex-1 bg-gray-600 text-white py-3 px-6 rounded-lg hover:bg-gray-500 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSubmitCampaign}
                disabled={!isContentValid()}
                className="flex-1 flex items-center justify-center bg-green-600 text-white py-3 px-6 rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isScheduledSend ? (
                  <>
                    <Calendar className="h-4 w-4 mr-2" />
                    Schedule Campaign
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4 mr-2" />
                    Send Now
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Preview Modal
  const PreviewModal = () => {
    if (!showPreviewModal) return null;

    const renderPreview = () => {
      switch(previewMethod) {
        case 'whatsapp':
          return (
            <div className="bg-[#0b141a] rounded-lg p-4">
              <div className="flex items-center mb-3 pb-2 border-b border-gray-600">
                <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center mr-3">
                  <span className="text-white text-sm font-semibold">BB</span>
                </div>
                <div>
                  <p className="text-white font-medium">BillBox Store</p>
                  <p className="text-gray-400 text-xs">Online</p>
                </div>
              </div>
              <div className="bg-[#005c4b] rounded-lg p-3 ml-8 relative">
                <div className="absolute -left-2 top-3 w-0 h-0 border-t-[6px] border-t-transparent border-r-[12px] border-r-[#005c4b] border-b-[6px] border-b-transparent"></div>
                <p className="text-white text-sm whitespace-pre-wrap">
                  {campaignContent.whatsapp.replace(/\{\{(\w+)\}\}/g, (match, variable) => {
                    const replacements = {
                      customer_name: 'Rajesh Kumar',
                      store_name: 'KPHB Branch'
                    };
                    return replacements[variable] || match;
                  })}
                </p>
                <p className="text-gray-300 text-xs mt-2 text-right">
                  {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} ✓✓
                </p>
              </div>
            </div>
          );
        case 'email':
          return (
            <div className="bg-white rounded-lg p-4 text-black">
              <div className="border-b border-gray-200 pb-3 mb-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-600">From: BillBox Store &lt;noreply@billbox.com&gt;</span>
                  <span className="text-sm text-gray-600">{new Date().toLocaleDateString()}</span>
                </div>
                <h3 className="text-lg font-semibold">{campaignContent.emailSubject || 'Email Subject'}</h3>
              </div>
              <div className="whitespace-pre-wrap">
                {campaignContent.emailBody.replace(/\{\{(\w+)\}\}/g, (match, variable) => {
                  const replacements = {
                    customer_name: 'Rajesh Kumar',
                    store_name: 'KPHB Branch'
                  };
                  return replacements[variable] || match;
                })}
              </div>
            </div>
          );
        case 'sms':
          return (
            <div className="bg-gray-100 rounded-lg p-4">
              <div className="flex items-center mb-3">
                <Smartphone className="h-5 w-5 text-gray-600 mr-2" />
                <span className="text-sm text-gray-600">SMS Preview</span>
              </div>
              <div className="bg-blue-500 text-white p-3 rounded-lg max-w-xs">
                <p className="text-sm">
                  {campaignContent.whatsapp.replace(/\{\{(\w+)\}\}/g, (match, variable) => {
                    const replacements = {
                      customer_name: 'Rajesh Kumar',
                      store_name: 'KPHB Branch'
                    };
                    return replacements[variable] || match;
                  })}
                </p>
                <p className="text-xs text-blue-100 mt-2 text-right">
                  {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            </div>
          );
        default:
          return null;
      }
    };

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-gray-800 rounded-xl max-w-md w-full">
          <div className="flex items-center justify-between p-4 border-b border-gray-700">
            <h3 className="text-lg font-semibold text-white">Campaign Preview</h3>
            <button
              onClick={() => setShowPreviewModal(false)}
              className="text-gray-400 hover:text-white transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="p-4">
            {/* Preview Method Selector */}
            <div className="flex gap-2 mb-4">
              {selectedDeliveryMethods.map(method => (
                <button
                  key={method}
                  onClick={() => setPreviewMethod(method)}
                  className={cn(
                    "px-3 py-1 text-sm rounded-lg transition-colors",
                    previewMethod === method
                      ? "bg-indigo-600 text-white"
                      : "bg-gray-700 text-gray-300 hover:bg-gray-600"
                  )}
                >
                  {method.charAt(0).toUpperCase() + method.slice(1)}
                </button>
              ))}
            </div>

            {/* Preview Content */}
            <div className="mb-4">
              {renderPreview()}
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setShowPreviewModal(false)}
                className="flex-1 bg-gray-700 text-white py-2 px-4 rounded-lg hover:bg-gray-600 transition-colors"
              >
                Close
              </button>
              <button
                onClick={() => {
                  setShowPreviewModal(false);
                  handleSubmitCampaign();
                }}
                className="flex-1 bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center"
              >
                <Send className="h-4 w-4 mr-2" />
                Send Campaign
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Spark Animation Configuration - Subtle and Professional
  const SPARK_CONFIG = {
    enabled: true, // Set to false to disable animation
    duration: 1000, // Animation duration in milliseconds (1 second)
    sparkCount: 6, // Number of subtle spark particles
    colors: ['#10b981', '#3b82f6', '#8b5cf6'] // Green, Blue, Purple - professional colors
  };

  // Subtle Spark Animation Component
  const SparkAnimation = () => {
    if (!showConfetti || !SPARK_CONFIG.enabled) return null;
    
    return (
      <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
        {/* Minimal Success Notification */}
        <div className="absolute top-8 right-8">
          <div className="bg-green-500/10 backdrop-blur-sm border border-green-400/20 rounded-lg px-4 py-2 animate-pulse">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-sm text-green-300 font-medium">Campaign sent</span>
            </div>
          </div>
        </div>

        {/* Subtle Spark Effects */}
        {Array.from({ length: SPARK_CONFIG.sparkCount }).map((_, i) => {
          const delay = i * 100;
          const color = SPARK_CONFIG.colors[i % SPARK_CONFIG.colors.length];
          const angle = (i * 60) % 360; // Distribute evenly in circle
          const radius = 30 + Math.random() * 20;
          
          // Calculate position in a small circle around center
          const centerX = 50;
          const centerY = 50;
          const x = centerX + Math.cos((angle * Math.PI) / 180) * (radius / 100) * 100;
          const y = centerY + Math.sin((angle * Math.PI) / 180) * (radius / 100) * 100;
          
          return (
            <div
              key={`spark-${i}`}
              className="absolute animate-ping"
              style={{
                left: `${x}%`,
                top: `${y}%`,
                animationDelay: `${delay}ms`,
                animationDuration: '0.8s',
                animationIterationCount: '1'
              }}
            >
              <div
                className="w-1 h-1 rounded-full"
                style={{ 
                  backgroundColor: color,
                  boxShadow: `0 0 4px ${color}`
                }}
              />
            </div>
          );
        })}
      </div>
    );
  };
  
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold text-white">WhatsApp Campaigns</h2>
          <p className="text-gray-400 mt-1">Create and send promotional messages to your customers</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={handleExportCampaigns}
            className="flex items-center bg-gray-700 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition-colors"
          >
            <Download className="h-4 w-4 mr-2" />
            Export Reports
          </button>
          <button 
            onClick={() => setShowSaveTemplateModal(true)}
            disabled={!campaignMessage.trim()}
            className="flex items-center bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Plus className="h-4 w-4 mr-2" />
            Save Template
          </button>
        </div>
      </div>
      
      {/* Campaign Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-gray-800 p-6 rounded-xl">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-gray-400 text-sm font-medium">Total Campaigns</h3>
              <p className="text-3xl font-bold text-white mt-2">{totalCampaigns}</p>
            </div>
            <Target className="h-8 w-8 text-indigo-400" />
          </div>
        </div>
        
        <div className="bg-gray-800 p-6 rounded-xl">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-gray-400 text-sm font-medium">Messages Sent</h3>
              <p className="text-3xl font-bold text-green-400 mt-2">{totalMessagesSent.toLocaleString()}</p>
            </div>
            <Send className="h-8 w-8 text-green-400" />
          </div>
        </div>
        
        <div className="bg-gray-800 p-6 rounded-xl">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-gray-400 text-sm font-medium">Revenue Generated</h3>
              <p className="text-3xl font-bold text-yellow-400 mt-2">₹{totalRevenue.toLocaleString()}</p>
            </div>
            <TrendingUp className="h-8 w-8 text-yellow-400" />
          </div>
        </div>
        
        <div className="bg-gray-800 p-6 rounded-xl">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-gray-400 text-sm font-medium">Average ROI</h3>
              <p className="text-3xl font-bold text-purple-400 mt-2">{avgROI.toFixed(1)}x</p>
            </div>
            <Zap className="h-8 w-8 text-purple-400" />
          </div>
        </div>
      </div>
      
      {/* Campaign Creation */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Create Campaign Form */}
        <div className="lg:col-span-2 bg-gray-800 p-6 rounded-xl">
          <h3 className="text-xl font-semibold text-white mb-6">Create Campaign</h3>
          
          <div className="space-y-6">
            {/* Campaign Name */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Campaign Name</label>
              <input
                type="text"
                value={campaignName}
                onChange={(e) => setCampaignName(e.target.value)}
                placeholder="e.g., Diwali Special Offer 2025"
                className="w-full px-4 py-2 bg-gray-700 border border-gray-600 text-white rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              />
            </div>
            
            {/* Recipients */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Recipients</label>
              <select
                value={selectedRecipients}
                onChange={(e) => setSelectedRecipients(e.target.value)}
                className="w-full px-4 py-2 bg-gray-700 border border-gray-600 text-white rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              >
                {mockRecipientOptions.map(option => (
                  <option key={option.id} value={option.id}>
                    {option.label} ({option.count} customers)
                  </option>
                ))}
              </select>
            </div>
            
            {/* Message Template */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Message</label>
              <textarea
                value={campaignMessage}
                onChange={(e) => setCampaignMessage(e.target.value)}
                placeholder="Type your message here... Use {{customer_name}}, {{store_name}} for personalization"
                rows={8}
                className="w-full px-4 py-2 bg-gray-700 border border-gray-600 text-white rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 resize-none"
              />
              <p className="text-sm text-gray-400 mt-2">
                Characters: {campaignMessage.length}/1000 | Estimated cost: ₹{estimatedCost.toFixed(2)}
              </p>
            </div>
            
            {/* Scheduling */}
            <div>
              <div className="flex items-center mb-3">
                <input
                  type="checkbox"
                  id="schedule"
                  checked={isScheduled}
                  onChange={(e) => setIsScheduled(e.target.checked)}
                  className="w-4 h-4 text-indigo-600 bg-gray-700 border-gray-600 rounded focus:ring-indigo-500"
                />
                <label htmlFor="schedule" className="ml-2 text-sm font-medium text-gray-300">
                  Schedule for later
                </label>
              </div>
              
              {isScheduled && (
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-1">Date</label>
                    <input
                      type="date"
                      value={scheduleDate}
                      onChange={(e) => setScheduleDate(e.target.value)}
                      className="w-full px-3 py-2 bg-gray-700 border border-gray-600 text-white rounded-lg focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-1">Time</label>
                    <input
                      type="time"
                      value={scheduleTime}
                      onChange={(e) => setScheduleTime(e.target.value)}
                      className="w-full px-3 py-2 bg-gray-700 border border-gray-600 text-white rounded-lg focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                </div>
              )}
            </div>
            
            {/* Action Buttons */}
            <div className="flex gap-4">
              <button
                onClick={() => setShowPreview(true)}
                disabled={!campaignMessage.trim()}
                className="flex-1 flex items-center justify-center bg-gray-700 text-white py-3 px-6 rounded-lg hover:bg-gray-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Eye className="h-4 w-4 mr-2" />
                Preview
              </button>
              <button
                onClick={handleSendCampaign}
                disabled={!campaignMessage.trim() || !campaignName.trim()}
                className="flex-1 flex items-center justify-center bg-green-600 text-white py-3 px-6 rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isScheduled ? (
                  <>
                    <Calendar className="h-4 w-4 mr-2" />
                    Schedule Campaign
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4 mr-2" />
                    Send Campaign
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
        
        {/* Quick Templates */}
        <div className="bg-gray-800 p-6 rounded-xl">
          <h3 className="text-lg font-semibold text-white mb-4">Quick Templates</h3>
          <div className="space-y-3">
            {mockCampaignTemplates.map(template => (
              <button
                key={template.id}
                onClick={() => handleTemplateSelect(template)}
                className={cn(
                  "w-full text-left p-4 rounded-lg border transition-colors",
                  selectedTemplate?.id === template.id
                    ? "border-indigo-500 bg-indigo-500/10"
                    : "border-gray-600 hover:border-gray-500 bg-gray-700/50"
                )}
              >
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium text-white">{template.name}</h4>
                  <span className="text-xs px-2 py-1 bg-gray-600 text-gray-300 rounded">
                    {template.category}
                  </span>
                </div>
                <p className="text-sm text-gray-400 line-clamp-2">
                  {template.message.substring(0, 80)}...
                </p>
              </button>
            ))}
          </div>
        </div>
      </div>
      
      {/* Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-gray-800 p-6 rounded-xl">
          <h3 className="text-lg font-semibold text-white mb-4">Campaign Performance</h3>
          <div className="h-64">
            <canvas ref={campaignPerformanceRef}></canvas>
          </div>
        </div>
        
        <div className="bg-gray-800 p-6 rounded-xl">
          <h3 className="text-lg font-semibold text-white mb-4">ROI Trend</h3>
          <div className="h-64">
            <canvas ref={roiTrendRef}></canvas>
          </div>
        </div>
      </div>
      
      {/* Recent Campaigns */}
      <div className="bg-gray-800 p-6 rounded-xl">
        <h3 className="text-lg font-semibold text-white mb-6">Recent Campaigns</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left text-gray-400">
            <thead className="text-xs text-gray-400 uppercase bg-gray-700/50">
              <tr>
                <th scope="col" className="px-6 py-3">Campaign Name</th>
                <th scope="col" className="px-6 py-3">Recipients</th>
                <th scope="col" className="px-6 py-3">Sent Date</th>
                <th scope="col" className="px-6 py-3">Status</th>
                <th scope="col" className="px-6 py-3">Performance</th>
                <th scope="col" className="px-6 py-3">Revenue</th>
                <th scope="col" className="px-6 py-3">ROI</th>
              </tr>
            </thead>
            <tbody>
              {mockRecentCampaigns.map(campaign => (
                <tr key={campaign.id} className="border-b border-gray-700 hover:bg-gray-700/50">
                  <td className="px-6 py-4 font-medium text-white whitespace-nowrap">
                    {campaign.name}
                  </td>
                  <td className="px-6 py-4">{campaign.recipients}</td>
                  <td className="px-6 py-4">
                    {new Date(campaign.sentDate).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-1 text-xs font-medium rounded-full bg-green-900 text-green-300">
                      {campaign.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-xs">
                      <div>📨 {campaign.deliveryRate}%</div>
                      <div>👀 {campaign.openRate}%</div>
                      <div>👆 {campaign.clickRate}%</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 font-semibold text-green-400">
                    ₹{campaign.revenue.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 font-semibold text-purple-400">
                    {(campaign.revenue / campaign.cost).toFixed(1)}x
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      
      {/* Modals and Animations */}
      <WhatsAppPreviewModal />
      <SaveTemplateModal />
      <EnhancedCampaignModal />
      <PreviewModal />
      <SparkAnimation />
    </div>
  );
};

// --- CUSTOMERS SECTION ---
// Customer relationship management and analytics
const CustomersSection = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('All Customers');
  const [currentPage, setCurrentPage] = useState(1);
  const customersPerPage = 10;
  
  // Customer insights chart refs
  const customerTypeChartRef = useRef(null);
  const newCustomersTrendRef = useRef(null);
  
  // Calculate customer statistics
  const totalCustomers = mockDetailedCustomers.length;
  const repeatCustomers = mockDetailedCustomers.filter(c => c.isRepeat).length;
  const newThisMonth = mockDetailedCustomers.filter(c => c.isNewThisMonth).length;
  
  // Filter customers based on search and filter type
  const filteredCustomers = useMemo(() => {
    let filtered = mockDetailedCustomers.filter(customer => {
      const matchesSearch = 
        customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        customer.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        customer.whatsapp.includes(searchTerm);
      
      const matchesFilter = filterType === 'All Customers' || customer.type === filterType;
      
      return matchesSearch && matchesFilter;
    });
    
    return filtered;
  }, [searchTerm, filterType]);
  
  // Pagination
  const totalPages = Math.ceil(filteredCustomers.length / customersPerPage);
  const currentCustomers = filteredCustomers.slice(
    (currentPage - 1) * customersPerPage,
    currentPage * customersPerPage
  );
  
  // Customer type distribution for chart
  const customerTypeData = useMemo(() => {
    const types = {};
    mockDetailedCustomers.forEach(customer => {
      types[customer.type] = (types[customer.type] || 0) + 1;
    });
    return types;
  }, []);
  
  // Initialize charts
  useEffect(() => {
    const chartInstances = [];
    
    // Customer Type Distribution Chart
    if (customerTypeChartRef.current) {
      const ctx = customerTypeChartRef.current.getContext('2d');
      chartInstances.push(new Chart(ctx, {
        type: 'doughnut',
        data: {
          labels: Object.keys(customerTypeData),
          datasets: [{
            data: Object.values(customerTypeData),
            backgroundColor: ['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'],
            borderWidth: 0
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          cutout: '60%',
          plugins: {
            legend: {
              position: 'bottom',
              labels: { color: '#9CA3AF', font: { size: 12 } }
            }
          }
        }
      }));
    }
    
    // New Customers Trend (Last 30 days)
    if (newCustomersTrendRef.current) {
      const ctx = newCustomersTrendRef.current.getContext('2d');
      const trendData = [2, 5, 3, 8, 6, 4, 7, 9, 5, 6, 8, 4, 7, 3, 9, 6, 5, 8, 7, 4, 6, 9, 5, 7, 8, 6, 4, 7, 5, 8];
      chartInstances.push(new Chart(ctx, {
        type: 'line',
        data: {
          labels: Array.from({length: 30}, (_, i) => `Day ${i + 1}`),
          datasets: [{
            label: 'New Customers',
            data: trendData,
            borderColor: '#10b981',
            backgroundColor: 'rgba(16, 185, 129, 0.1)',
            tension: 0.4,
            fill: true,
            pointRadius: 0,
            pointHoverRadius: 4
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { display: false }
          },
          scales: {
            y: {
              beginAtZero: true,
              grid: { color: 'rgba(255, 255, 255, 0.1)' },
              ticks: { color: '#9CA3AF', font: { size: 10 } }
            },
            x: {
              grid: { display: false },
              ticks: { display: false }
            }
          }
        }
      }));
    }
    
    return () => chartInstances.forEach(chart => chart.destroy());
  }, [customerTypeData]);
  
  // Handle WhatsApp click
  const handleWhatsAppClick = (whatsapp) => {
    const cleanNumber = whatsapp.replace(/\D/g, '');
    window.open(`https://wa.me/${cleanNumber}`, '_blank');
  };
  
  // Handle export customers
  const handleExportCustomers = () => {
    // Export customer data to CSV format
    const csvContent = [
      ['Name', 'Email', 'WhatsApp', 'Total Spent', 'Last Purchase', 'Type'],
      ...filteredCustomers.map(customer => [
        customer.name,
        customer.email,
        customer.whatsapp,
        `₹${customer.totalSpent}`,
        new Date(customer.lastPurchase).toLocaleDateString(),
        customer.type
      ])
    ].map(row => row.join(',')).join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'customers.csv';
    a.click();
    window.URL.revokeObjectURL(url);
  };
  
  // Get badge color for customer type
  const getBadgeColor = (type) => {
    switch (type) {
      case 'High Spender': return 'bg-purple-900 text-purple-300';
      case 'Premium': return 'bg-blue-900 text-blue-300';
      case 'New Customer': return 'bg-green-900 text-green-300';
      default: return 'bg-gray-700 text-gray-300';
    }
  };
  
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h2 className="text-3xl font-bold text-white">Customers</h2>
        <div className="flex gap-3">
          <button 
            onClick={handleExportCustomers}
            className="flex items-center bg-gray-700 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition-colors"
          >
            <Download className="h-4 w-4 mr-2" />
            Export Customers
          </button>
          <button className="flex items-center bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors">
            <Plus className="h-4 w-4 mr-2" />
            Add Customer
          </button>
        </div>
      </div>
      
      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="bg-gray-800 p-6 rounded-xl">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-gray-400 text-sm font-medium">Total Customers</h3>
              <p className="text-3xl font-bold text-white mt-2">{totalCustomers}</p>
            </div>
            <Users className="h-8 w-8 text-indigo-400" />
          </div>
        </div>
        
        <div className="bg-gray-800 p-6 rounded-xl">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-gray-400 text-sm font-medium">Repeat Customers</h3>
              <p className="text-3xl font-bold text-green-400 mt-2">{repeatCustomers}</p>
            </div>
            <UserCheck className="h-8 w-8 text-green-400" />
          </div>
        </div>
        
        <div className="bg-gray-800 p-6 rounded-xl">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-gray-400 text-sm font-medium">New This Month</h3>
              <p className="text-3xl font-bold text-blue-400 mt-2">{newThisMonth}</p>
            </div>
            <UserX className="h-8 w-8 text-blue-400" />
          </div>
        </div>
      </div>
      
      {/* Customer Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-gray-800 p-6 rounded-xl">
          <h3 className="text-lg font-semibold text-white mb-4">Customer Types</h3>
          <div className="h-64">
            <canvas ref={customerTypeChartRef}></canvas>
          </div>
        </div>
        
        <div className="bg-gray-800 p-6 rounded-xl">
          <h3 className="text-lg font-semibold text-white mb-4">New Customers (Last 30 Days)</h3>
          <div className="h-64">
            <canvas ref={newCustomersTrendRef}></canvas>
          </div>
        </div>
      </div>
      
      {/* Search and Filters */}
      <div className="bg-gray-800 p-6 rounded-xl">
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search by name, email, or WhatsApp..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-gray-700 border border-gray-600 text-white rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>
          
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="pl-10 pr-8 py-2 bg-gray-700 border border-gray-600 text-white rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            >
              <option value="All Customers">All Customers</option>
              <option value="High Spender">High Spenders</option>
              <option value="Premium">Premium</option>
              <option value="Regular">Regular</option>
              <option value="New Customer">New Customers</option>
            </select>
          </div>
        </div>
        
        {/* Customer List Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left text-gray-400">
            <thead className="text-xs text-gray-400 uppercase bg-gray-700/50">
              <tr>
                <th scope="col" className="px-6 py-3">Name</th>
                <th scope="col" className="px-6 py-3">Email</th>
                <th scope="col" className="px-6 py-3">WhatsApp</th>
                <th scope="col" className="px-6 py-3">Total Spent</th>
                <th scope="col" className="px-6 py-3">Last Purchase</th>
                <th scope="col" className="px-6 py-3">Type</th>
              </tr>
            </thead>
            <tbody>
              {currentCustomers.map(customer => (
                <tr key={customer.id} className="border-b border-gray-700 hover:bg-gray-700/50">
                  <td className="px-6 py-4 font-medium text-white whitespace-nowrap">
                    {customer.name}
                  </td>
                  <td className="px-6 py-4 text-gray-300">
                    {customer.email}
                  </td>
                  <td className="px-6 py-4">
                    <button
                      onClick={() => handleWhatsAppClick(customer.whatsapp)}
                      className="flex items-center text-green-400 hover:text-green-300 transition-colors"
                    >
                      <MessageCircle className="h-4 w-4 mr-1" />
                      {customer.whatsapp}
                    </button>
                  </td>
                  <td className="px-6 py-4 font-semibold text-green-400">
                    ₹{customer.totalSpent.toLocaleString()}
                  </td>
                  <td className="px-6 py-4">
                    {new Date(customer.lastPurchase).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "px-2 py-1 text-xs font-medium rounded-full",
                      getBadgeColor(customer.type)
                    )}>
                      {customer.type}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-between items-center mt-6">
            <p className="text-sm text-gray-400">
              Showing {((currentPage - 1) * customersPerPage) + 1} to {Math.min(currentPage * customersPerPage, filteredCustomers.length)} of {filteredCustomers.length} customers
            </p>
            <div className="flex space-x-2">
              <button
                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                className="px-3 py-1 bg-gray-700 text-white rounded hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Previous
              </button>
              <span className="px-3 py-1 bg-indigo-600 text-white rounded">
                {currentPage} of {totalPages}
              </span>
              <button
                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                disabled={currentPage === totalPages}
                className="px-3 py-1 bg-gray-700 text-white rounded hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// --- BILLING SECTION ---
// Subscription and billing management interface
const BillingSection = () => {
  const { currentPlan, subscription, usage, paymentHistory } = mockBillingData;
  
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-white">Billing & Subscription</h2>
      
      {/* Current Plan */}
      <div className="bg-gray-800 p-6 rounded-xl">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-xl font-semibold text-white flex items-center">
              <Crown className="h-5 w-5 text-yellow-400 mr-2" />
              {currentPlan.name} Plan
            </h3>
            <p className="text-gray-400">₹{currentPlan.price}/{currentPlan.billing}</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-400">Next billing: {subscription.nextBilling}</p>
            <span className={cn(
              "px-2 py-1 text-xs font-medium rounded-full",
              subscription.status === 'active' ? "bg-green-900 text-green-300" : "bg-red-900 text-red-300"
            )}>
              {subscription.status}
            </span>
          </div>
        </div>
        
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
          {currentPlan.features.map((feature, index) => (
            <div key={index} className="flex items-center text-sm text-gray-300">
              <UserCheck className="h-4 w-4 text-green-400 mr-2" />
              {feature}
            </div>
          ))}
        </div>
        
        <div className="flex space-x-4">
          <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors">
            Upgrade Plan
          </button>
          <button className="bg-gray-700 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition-colors">
            Manage Subscription
          </button>
        </div>
      </div>
      
      {/* Usage Stats */}
      <div className="bg-gray-800 p-6 rounded-xl">
        <h3 className="text-lg font-semibold text-white mb-4">Usage Statistics</h3>
        <div className="space-y-4">
          <div>
            <div className="flex justify-between text-sm mb-1">
              <span className="text-gray-400">Bills Processed</span>
              <span className="text-white">{usage.billsProcessed} / {usage.billsLimit}</span>
            </div>
            <div className="w-full bg-gray-700 rounded-full h-2">
              <div 
                className="bg-indigo-600 h-2 rounded-full" 
                style={{ width: `${(usage.billsProcessed / usage.billsLimit) * 100}%` }}
              ></div>
            </div>
          </div>
          
          <div>
            <div className="flex justify-between text-sm mb-1">
              <span className="text-gray-400">Storage Used</span>
              <span className="text-white">{usage.storageUsed} GB / {usage.storageLimit} GB</span>
            </div>
            <div className="w-full bg-gray-700 rounded-full h-2">
              <div 
                className="bg-green-600 h-2 rounded-full" 
                style={{ width: `${(usage.storageUsed / usage.storageLimit) * 100}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Payment History */}
      <div className="bg-gray-800 p-6 rounded-xl">
        <h3 className="text-lg font-semibold text-white mb-4">Payment History</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left text-gray-400">
            <thead className="text-xs text-gray-400 uppercase bg-gray-700/50">
              <tr>
                <th scope="col" className="px-6 py-3">Date</th>
                <th scope="col" className="px-6 py-3">Amount</th>
                <th scope="col" className="px-6 py-3">Method</th>
                <th scope="col" className="px-6 py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {paymentHistory.map((payment, index) => (
                <tr key={index} className="border-b border-gray-700">
                  <td className="px-6 py-4 text-white">{payment.date}</td>
                  <td className="px-6 py-4 text-white">₹{payment.amount}</td>
                  <td className="px-6 py-4">{payment.method}</td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-1 text-xs font-medium rounded-full bg-green-900 text-green-300">
                      {payment.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// --- SETTINGS SECTION ---
// Account settings and configuration management
const SettingsSection = () => {
  // Store Information State
  const [storeInfo, setStoreInfo] = useState({
    storeName: 'Tech Gadgets Store',
    ownerName: 'John Smith',
    email: 'john@techgadgets.com',
    phone: '+91 9876543210',
    address: '123 Electronics Plaza, MG Road, Bangalore, Karnataka 560001'
  });

  // Preferences State
  const [preferences, setPreferences] = useState({
    emailNotifications: true,
    smsNotifications: false,
    autoSendReceipts: true,
    darkMode: true
  });

  // Team Management State
  const [teamMembers, setTeamMembers] = useState([
    { id: 1, name: 'Sarah Johnson', email: 'sarah@techgadgets.com', role: 'Manager', status: 'Active' },
    { id: 2, name: 'Mike Chen', email: 'mike@techgadgets.com', role: 'Analyst', status: 'Active' }
  ]);

  // Integration keys for external services
  const [apiKeys, setApiKeys] = useState([
    { id: 1, name: 'WhatsApp Business API', key: 'waba_****_****_****_1234', created: '2024-01-15', status: 'Active' },
    { id: 2, name: 'Payment Gateway', key: 'pg_****_****_****_5678', created: '2024-02-01', status: 'Active' }
  ]);

  // Modal States
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [showApiKeyModal, setShowApiKeyModal] = useState(false);
  const [newInvite, setNewInvite] = useState({ email: '', role: 'Analyst' });
  const [newApiKey, setNewApiKey] = useState({ name: '', description: '' });

  // Handlers
  const handleSaveStoreInfo = () => {
    // Save store information
    // TODO: Implement real store info saving API
    // console.log('Saving store info:', storeInfo);
  };

  const handleTogglePreference = (key) => {
    setPreferences(prev => ({ ...prev, [key]: !prev[key] }));
    // Update user preferences
  };

  const handleInviteTeamMember = () => {
    if (!newInvite.email) return;
    // Send team member invitation
    setTeamMembers(prev => [...prev, {
      id: Date.now(),
      name: newInvite.email.split('@')[0],
      email: newInvite.email,
      role: newInvite.role,
      status: 'Pending'
    }]);
    setNewInvite({ email: '', role: 'Analyst' });
    setShowInviteModal(false);
  };

  const handleCreateApiKey = () => {
    if (!newApiKey.name) return;
    // Generate new API key for integration
    const generatedKey = `ak_${Math.random().toString(36).substring(2, 15)}_${Math.random().toString(36).substring(2, 15)}`;
    setApiKeys(prev => [...prev, {
      id: Date.now(),
      name: newApiKey.name,
      key: generatedKey,
      created: new Date().toISOString().split('T')[0],
      status: 'Active'
    }]);
    setNewApiKey({ name: '', description: '' });
    setShowApiKeyModal(false);
  };

  const handleExportData = (format) => {
    // TODO: Implement real export - GET /api/vendor/export
    const data = format === 'csv' ? 'CSV Export Data' : 'PDF Export Data';
    const blob = new Blob([data], { type: format === 'csv' ? 'text/csv' : 'application/pdf' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `billbox-data-${new Date().toISOString().split('T')[0]}.${format}`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h2 className="text-3xl font-bold text-white">Settings</h2>
        <p className="text-gray-400 mt-1">Manage your store profile and preferences</p>
      </div>

      {/* Store Information & Billing */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Store Information */}
        <div className="bg-gray-800 p-6 rounded-xl">
          <h3 className="text-xl font-semibold text-white mb-6">Store Information</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Store Name</label>
              <input
                type="text"
                value={storeInfo.storeName}
                onChange={(e) => setStoreInfo(prev => ({ ...prev, storeName: e.target.value }))}
                className="w-full px-4 py-2 bg-gray-700 border border-gray-600 text-white rounded-lg focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Owner Name</label>
              <input
                type="text"
                value={storeInfo.ownerName}
                onChange={(e) => setStoreInfo(prev => ({ ...prev, ownerName: e.target.value }))}
                className="w-full px-4 py-2 bg-gray-700 border border-gray-600 text-white rounded-lg focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Email</label>
              <input
                type="email"
                value={storeInfo.email}
                onChange={(e) => setStoreInfo(prev => ({ ...prev, email: e.target.value }))}
                className="w-full px-4 py-2 bg-gray-700 border border-gray-600 text-white rounded-lg focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Phone</label>
              <input
                type="tel"
                value={storeInfo.phone}
                onChange={(e) => setStoreInfo(prev => ({ ...prev, phone: e.target.value }))}
                className="w-full px-4 py-2 bg-gray-700 border border-gray-600 text-white rounded-lg focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Address</label>
              <textarea
                value={storeInfo.address}
                onChange={(e) => setStoreInfo(prev => ({ ...prev, address: e.target.value }))}
                rows={3}
                className="w-full px-4 py-2 bg-gray-700 border border-gray-600 text-white rounded-lg focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <button
              onClick={handleSaveStoreInfo}
              className="w-full flex items-center justify-center bg-indigo-600 text-white py-3 px-6 rounded-lg hover:bg-indigo-700 transition-colors"
            >
              <Save className="h-4 w-4 mr-2" />
              Save Changes
            </button>
          </div>
        </div>

        {/* Billing & Usage */}
        <div className="bg-gray-800 p-6 rounded-xl">
          <h3 className="text-xl font-semibold text-white mb-6">Billing & Usage</h3>
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-gray-400 text-sm">Current Plan</p>
                <p className="text-2xl font-bold text-white">Pro Plan</p>
              </div>
              <div className="text-right">
                <p className="text-gray-400 text-sm">₹0.50 per message</p>
                <p className="text-gray-400 text-sm">No monthly fee</p>
              </div>
            </div>
            
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-400">Messages sent this month</span>
                <span className="text-white font-semibold">1,247</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Cost this month</span>
                <span className="text-white font-semibold">₹623.50</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Next billing date</span>
                <span className="text-white font-semibold">Dec 1, 2024</span>
              </div>
            </div>

            <button className="w-full flex items-center justify-center bg-gray-700 text-white py-3 px-6 rounded-lg hover:bg-gray-600 transition-colors">
              <FileText className="h-4 w-4 mr-2" />
              View Billing History
            </button>
          </div>
        </div>
      </div>

      {/* Preferences & Theme */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Preferences */}
        <div className="bg-gray-800 p-6 rounded-xl">
          <h3 className="text-xl font-semibold text-white mb-6">Preferences</h3>
          <div className="space-y-4">
            {[
              { key: 'emailNotifications', label: 'Email Notifications', desc: 'Receive email updates about your account' },
              { key: 'smsNotifications', label: 'SMS Notifications', desc: 'Get SMS alerts for important updates' },
              { key: 'autoSendReceipts', label: 'Auto-send receipts', desc: 'Automatically send e-bills to customers' }
            ].map(pref => (
              <div key={pref.key} className="flex items-center justify-between">
                <div>
                  <p className="text-white font-medium">{pref.label}</p>
                  <p className="text-gray-400 text-sm">{pref.desc}</p>
                </div>
                <button
                  onClick={() => handleTogglePreference(pref.key)}
                  className={cn(
                    "relative inline-flex h-6 w-11 items-center rounded-full transition-colors",
                    preferences[pref.key] ? "bg-indigo-600" : "bg-gray-600"
                  )}
                >
                  <span
                    className={cn(
                      "inline-block h-4 w-4 transform rounded-full bg-white transition-transform",
                      preferences[pref.key] ? "translate-x-6" : "translate-x-1"
                    )}
                  />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Theme Preferences */}
        <div className="bg-gray-800 p-6 rounded-xl">
          <h3 className="text-xl font-semibold text-white mb-6">Theme Preferences</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white font-medium">Dark Mode</p>
                <p className="text-gray-400 text-sm">Use dark theme for better visibility</p>
              </div>
              <button
                onClick={() => handleTogglePreference('darkMode')}
                className={cn(
                  "relative inline-flex h-6 w-11 items-center rounded-full transition-colors",
                  preferences.darkMode ? "bg-indigo-600" : "bg-gray-600"
                )}
              >
                <span
                  className={cn(
                    "inline-block h-4 w-4 transform rounded-full bg-white transition-transform",
                    preferences.darkMode ? "translate-x-6" : "translate-x-1"
                  )}
                />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Advanced Features */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Team Management */}
        <div className="bg-gray-800 p-6 rounded-xl">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-semibold text-white">Team Management</h3>
            <button
              onClick={() => setShowInviteModal(true)}
              className="flex items-center bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors"
            >
              <UserPlus className="h-4 w-4 mr-2" />
              Invite Member
            </button>
          </div>
          <div className="space-y-3">
            {teamMembers.map(member => (
              <div key={member.id} className="flex items-center justify-between p-3 bg-gray-700 rounded-lg">
                <div>
                  <p className="text-white font-medium">{member.name}</p>
                  <p className="text-gray-400 text-sm">{member.email}</p>
                </div>
                <div className="text-right">
                  <span className={cn(
                    "px-2 py-1 text-xs rounded-full",
                    member.role === 'Admin' ? "bg-purple-900 text-purple-300" :
                    member.role === 'Manager' ? "bg-blue-900 text-blue-300" :
                    "bg-green-900 text-green-300"
                  )}>
                    {member.role}
                  </span>
                  <p className="text-gray-400 text-xs mt-1">{member.status}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* API Keys & Webhooks */}
        <div className="bg-gray-800 p-6 rounded-xl">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-semibold text-white">API Keys & Webhooks</h3>
            <button
              onClick={() => setShowApiKeyModal(true)}
              className="flex items-center bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors"
            >
              <Key className="h-4 w-4 mr-2" />
              Create Key
            </button>
          </div>
          <div className="space-y-3">
            {apiKeys.map(apiKey => (
              <div key={apiKey.id} className="p-3 bg-gray-700 rounded-lg">
                <div className="flex justify-between items-start mb-2">
                  <p className="text-white font-medium">{apiKey.name}</p>
                  <span className="px-2 py-1 text-xs bg-green-900 text-green-300 rounded-full">
                    {apiKey.status}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <code className="text-gray-400 text-sm font-mono">{apiKey.key}</code>
                  <button className="text-gray-400 hover:text-white">
                    <Copy className="h-4 w-4" />
                  </button>
                </div>
                <p className="text-gray-500 text-xs mt-1">Created: {apiKey.created}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Data Export */}
      <div className="bg-gray-800 p-6 rounded-xl">
        <h3 className="text-xl font-semibold text-white mb-6">Data Export</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <button
            onClick={() => handleExportData('csv')}
            className="flex items-center justify-center bg-gray-700 text-white py-3 px-4 rounded-lg hover:bg-gray-600 transition-colors"
          >
            <Download className="h-4 w-4 mr-2" />
            Export CSV
          </button>
          <button
            onClick={() => handleExportData('pdf')}
            className="flex items-center justify-center bg-gray-700 text-white py-3 px-4 rounded-lg hover:bg-gray-600 transition-colors"
          >
            <FileText className="h-4 w-4 mr-2" />
            Export PDF
          </button>
          <button className="flex items-center justify-center bg-gray-700 text-white py-3 px-4 rounded-lg hover:bg-gray-600 transition-colors">
            <Users className="h-4 w-4 mr-2" />
            Customer Data
          </button>
          <button className="flex items-center justify-center bg-gray-700 text-white py-3 px-4 rounded-lg hover:bg-gray-600 transition-colors">
            <Send className="h-4 w-4 mr-2" />
            Campaign Reports
          </button>
        </div>
      </div>

      {/* Modals */}
      {showInviteModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-gray-800 rounded-xl max-w-md w-full">
            <div className="flex items-center justify-between p-4 border-b border-gray-700">
              <h3 className="text-lg font-semibold text-white">Invite Team Member</h3>
              <button onClick={() => setShowInviteModal(false)} className="text-gray-400 hover:text-white">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="p-4 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Email</label>
                <input
                  type="email"
                  value={newInvite.email}
                  onChange={(e) => setNewInvite(prev => ({ ...prev, email: e.target.value }))}
                  className="w-full px-3 py-2 bg-gray-700 border border-gray-600 text-white rounded-lg focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Role</label>
                <select
                  value={newInvite.role}
                  onChange={(e) => setNewInvite(prev => ({ ...prev, role: e.target.value }))}
                  className="w-full px-3 py-2 bg-gray-700 border border-gray-600 text-white rounded-lg focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="Analyst">Analyst</option>
                  <option value="Manager">Manager</option>
                  <option value="Admin">Admin</option>
                </select>
              </div>
              <div className="flex gap-3 pt-2">
                <button
                  onClick={() => setShowInviteModal(false)}
                  className="flex-1 bg-gray-700 text-white py-2 px-4 rounded-lg hover:bg-gray-600 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleInviteTeamMember}
                  className="flex-1 bg-indigo-600 text-white py-2 px-4 rounded-lg hover:bg-indigo-700 transition-colors"
                >
                  Send Invite
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {showApiKeyModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-gray-800 rounded-xl max-w-md w-full">
            <div className="flex items-center justify-between p-4 border-b border-gray-700">
              <h3 className="text-lg font-semibold text-white">Create API Key</h3>
              <button onClick={() => setShowApiKeyModal(false)} className="text-gray-400 hover:text-white">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="p-4 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Key Name</label>
                <input
                  type="text"
                  value={newApiKey.name}
                  onChange={(e) => setNewApiKey(prev => ({ ...prev, name: e.target.value }))}
                  placeholder="e.g., Mobile App Integration"
                  className="w-full px-3 py-2 bg-gray-700 border border-gray-600 text-white rounded-lg focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Description</label>
                <textarea
                  value={newApiKey.description}
                  onChange={(e) => setNewApiKey(prev => ({ ...prev, description: e.target.value }))}
                  placeholder="Optional description..."
                  rows={3}
                  className="w-full px-3 py-2 bg-gray-700 border border-gray-600 text-white rounded-lg focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <div className="flex gap-3 pt-2">
                <button
                  onClick={() => setShowApiKeyModal(false)}
                  className="flex-1 bg-gray-700 text-white py-2 px-4 rounded-lg hover:bg-gray-600 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleCreateApiKey}
                  className="flex-1 bg-indigo-600 text-white py-2 px-4 rounded-lg hover:bg-indigo-700 transition-colors"
                >
                  Create Key
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// --- Main App Component ---
export default function App() {
  const [activeSection, setActiveSection] = useState('dashboard');
  const { setToken, setRole, setUsername } = useAuth();
  
  // TODO: Replace with real API calls after backend integration
  const dashboardData = {
    overview: {
      totalCustomers: mockDashboardData.stats.totalCustomers,
      repeatRate: 78.5,
      avgTransactionValue: mockDashboardData.stats.avgOrderValue,
      newCustomersThisMonth: 45
    },
    analytics: {
      visits: [120, 150, 180, 130, 160, 200],
      newVsReturning: [65, 35],
      labels: mockDashboardData.salesData.labels
    },
    customers: mockDashboardData.customers,
    loading: false,
    setCustomerSearch: () => {} // Mock function
  };
  
  // TODO: Replace with proper logout API call - POST /api/auth/logout
  // Security: Invalidate session on server, clear all auth tokens
  const handleLogout = () => {
    // Clear authentication state
    setToken(null);
    setRole(null);
    setUsername(null);
    
    // Redirect to login page
    // In a real app, you'd use router.push('/login') or similar
    window.location.href = '/login';
  };
  
  const renderContent = () => {
    switch (activeSection) {
      case 'reports':
        return <ReportsSection />;
      case 'stores':
        return <StoresSection />;
      case 'customers':
        return <CustomersSection />;
      case 'campaigns':
        return <CampaignsSection />;
      case 'billing':
        return <BillingSection />;
      case 'settings':
        return <SettingsSection />;
      case 'dashboard':
      default:
        return (
          <>
            <DashboardHeader />
            <InstallSoftwareBanner />
            <SummaryKpiSection overview={dashboardData.overview} loading={dashboardData.loading} />
            <CustomerAnalyticsSection analytics={dashboardData.analytics} loading={dashboardData.loading} />
            <CustomerExplorerSection 
              customers={dashboardData.customers} 
              loading={dashboardData.loading} 
              onSearch={dashboardData.setCustomerSearch} 
            />
          </>
        );
    }
  };
  
  return (
    <div className="bg-gray-900 min-h-screen">
        <div className="flex">
            <Sidebar 
              activeSection={activeSection}
              setActiveSection={setActiveSection}
              handleLogout={handleLogout}
            />
            <div className="flex-1 flex flex-col h-screen">
                <main className="flex-1 p-6 sm:p-8 overflow-y-auto">
                    {renderContent()}
                </main>
            </div>
        </div>
    </div>
  );
}

/*
=== API INTEGRATION GUIDE ===

REPLACING MOCK DATA WITH REAL APIs:

1. REPORTS SECTION:
   - Replace mockReportsData with: GET /api/vendor/analytics
   - Add loading states and error handling
   - Include time range filters in API calls
   - Example: fetchAnalytics(vendorId, timeRange, storeId?)

2. STORES SECTION:
   - Replace mockStoreDetails with: GET /api/vendor/stores
   - Add CRUD operations: POST, PUT, DELETE /api/vendor/stores/:id
   - Real-time sync status updates via WebSocket
   - Example: fetchStores(vendorId), updateStore(storeId, data)

3. BILLING SECTION:
   - Replace mockBillingData with: GET /api/vendor/billing
   - Payment processing: POST /api/vendor/billing/payment
   - Subscription management: PUT /api/vendor/subscription
   - Example: fetchBilling(vendorId), processPayment(paymentData)

4. DASHBOARD SECTION:
   - Replace mockCustomerData with: GET /api/vendor/customers
   - Add pagination and filtering
   - Export functionality: GET /api/vendor/customers/export
   - Example: fetchCustomers(vendorId, filters, pagination)

=== MULTI-TENANT VENDOR ISOLATION BEST PRACTICES ===

DATABASE SECURITY:
- Add vendor_id column to ALL tenant-specific tables
- Use Row Level Security (RLS) policies in PostgreSQL
- Create database views that auto-filter by vendor_id
- Never trust client-side vendor_id - always use JWT claims

API SECURITY:
- Include vendor_id in JWT token payload
- Validate vendor_id on EVERY API request
- Use middleware to automatically filter queries by vendor_id
- Implement rate limiting per vendor

EXAMPLE SECURE API ENDPOINTS:
```
GET /api/vendor/reports
Headers: Authorization: Bearer <jwt_token>
JWT Payload: { vendor_id: "vendor_123", role: "vendor" }
Query: SELECT * FROM reports WHERE vendor_id = $1
```

FRONTEND SECURITY:
- Never expose other vendors' data in API responses
- Implement proper error handling (don't leak sensitive info)
- Use HTTPS only with secure cookie settings
- Validate all user inputs on both client and server

MONITORING & COMPLIANCE:
- Log all data access attempts with vendor_id
- Monitor for suspicious cross-tenant access patterns
- Implement audit trails for sensitive operations
- Regular security penetration testing

DEPLOYMENT CONSIDERATIONS:
- Use environment-specific API endpoints
- Implement proper CORS policies
- Set up CDN for static assets
- Database connection pooling with tenant isolation
*/
