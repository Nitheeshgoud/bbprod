import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Customer from '../models/Customer.js';
import Store from '../models/Store.js';
import Campaign from '../models/Campaign.js';
import Analytics from '../models/Analytics.js';
import CampaignTemplate from '../models/CampaignTemplate.js';
import User from '../models/user.js';

dotenv.config();

// Connect to MongoDB
const connectDB = async () => {
  try {
    await mongoose.connect('mongodb+srv://sreethamjakkula09:mtjnya3lIBWMRw8c@backenddb.fu87ust.mongodb.net/billbox');
    console.log('Connected to MongoDB');
  } catch (error) {
    console.error('MongoDB connection error:', error);
    process.exit(1);
  }
};

// Create a test vendor user
const createTestVendor = async () => {
  const existingVendor = await User.findOne({ email: 'vendor@billbox.com' });
  if (existingVendor) {
    console.log('Test vendor already exists');
    return existingVendor._id;
  }

  const vendor = await User.create({
    username: 'Test Vendor',
    email: 'vendor@billbox.com',
    password: 'password123',
    role: 'vendor'
  });

  console.log('Created test vendor:', vendor._id);
  return vendor._id;
};

// Seed customers data
const seedCustomers = async (vendorId) => {
  console.log('Seeding customers...');
  
  const customers = Array.from({ length: 50 }, (_, i) => ({
    vendorId,
    phoneNumber: `+91 98765 432${String(i).padStart(2, '0')}`,
    name: `Customer ${i + 1}`,
    email: `customer${i + 1}@example.com`,
    totalVisits: Math.floor(Math.random() * 20) + 1,
    totalSpent: Math.floor(Math.random() * 50000) + 1000,
    lastVisit: new Date(Date.now() - Math.random() * 90 * 24 * 60 * 60 * 1000), // Random date within last 90 days
    isRepeated: Math.random() > 0.4,
    customerType: ['New', 'Regular', 'Premium', 'High Spender'][Math.floor(Math.random() * 4)],
    isNewThisMonth: Math.random() > 0.7,
    isRepeat: Math.random() > 0.3,
    storeId: ['store_kphb_123', 'store_miyapur_456'][Math.floor(Math.random() * 2)]
  }));

  await Customer.deleteMany({ vendorId });
  await Customer.insertMany(customers);
  console.log(`Seeded ${customers.length} customers`);
};

// Seed stores data
const seedStores = async (vendorId) => {
  console.log('Seeding stores...');
  
  const stores = [
    {
      vendorId,
      storeId: 'store_kphb_123',
      name: 'KPHB Branch',
      address: '123 KPHB Colony, Hyderabad, Telangana 500072',
      phone: '+91 40 1234 5678',
      managerName: 'Rajesh Kumar',
      managerPhone: '+91 98765 43210',
      type: 'Retail',
      status: 'Active',
      monthlyRevenue: 125000,
      monthlyOrders: 450,
      avgOrderValue: 278,
      customerCount: 320
    },
    {
      vendorId,
      storeId: 'store_miyapur_456',
      name: 'Miyapur Branch',
      address: '456 Miyapur Road, Hyderabad, Telangana 500049',
      phone: '+91 40 9876 5432',
      managerName: 'Priya Sharma',
      managerPhone: '+91 98765 43211',
      type: 'Retail',
      status: 'Active',
      monthlyRevenue: 98000,
      monthlyOrders: 380,
      avgOrderValue: 258,
      customerCount: 280
    }
  ];

  await Store.deleteMany({ vendorId });
  await Store.insertMany(stores);
  console.log(`Seeded ${stores.length} stores`);
};

// Seed analytics data
const seedAnalytics = async (vendorId) => {
  console.log('Seeding analytics...');
  
  const analytics = [];
  const endDate = new Date();
  const startDate = new Date();
  startDate.setMonth(endDate.getMonth() - 6);

  // Generate daily analytics for the past 6 months
  for (let d = new Date(startDate); d <= endDate; d.setDate(d.getDate() + 1)) {
    analytics.push({
      vendorId,
      date: new Date(d),
      revenue: Math.floor(Math.random() * 5000) + 2000,
      orders: Math.floor(Math.random() * 50) + 10,
      customers: Math.floor(Math.random() * 30) + 5,
      newCustomers: Math.floor(Math.random() * 10) + 1,
      returningCustomers: Math.floor(Math.random() * 20) + 5,
      avgOrderValue: Math.floor(Math.random() * 200) + 150,
      visits: Math.floor(Math.random() * 100) + 50
    });
  }

  await Analytics.deleteMany({ vendorId });
  await Analytics.insertMany(analytics);
  console.log(`Seeded ${analytics.length} analytics records`);
};

// Seed campaigns data
const seedCampaigns = async (vendorId) => {
  console.log('Seeding campaigns...');
  
  const campaigns = [
    {
      vendorId,
      campaignId: 'camp_001',
      name: 'Festival Greetings - Diwali 2025',
      type: 'festival',
      channels: ['whatsapp', 'sms'],
      content: {
        whatsapp: 'Wishing you a very Happy Diwali! 🪔 May this festival bring joy and prosperity to your family.',
        sms: 'Happy Diwali! May this festival of lights illuminate your life with happiness and success.'
      },
      recipients: 450,
      delivered: 445,
      opened: 380,
      clicked: 45,
      status: 'delivered',
      sentDate: new Date('2024-11-01'),
      targetAudience: 'all',
      cost: 225,
      roi: 15.2
    },
    {
      vendorId,
      campaignId: 'camp_002',
      name: 'New Year Sale 2025',
      type: 'promotional',
      channels: ['whatsapp', 'email'],
      content: {
        whatsapp: '🎉 New Year Special! Get 30% off on all items. Valid till Jan 15th. Shop now!',
        email: 'Welcome 2025 with amazing discounts! Get 30% off on all products.',
        emailSubject: 'New Year Sale - 30% Off Everything!'
      },
      recipients: 320,
      delivered: 315,
      opened: 280,
      clicked: 85,
      status: 'delivered',
      sentDate: new Date('2025-01-01'),
      targetAudience: 'premium',
      cost: 480,
      roi: 22.8
    }
  ];

  await Campaign.deleteMany({ vendorId });
  await Campaign.insertMany(campaigns);
  console.log(`Seeded ${campaigns.length} campaigns`);
};

// Seed campaign templates
const seedCampaignTemplates = async () => {
  console.log('Seeding campaign templates...');
  
  const templates = [
    {
      templateId: 'welcome',
      name: 'Welcome Message',
      category: 'transactional',
      description: 'Welcome new customers to your store',
      content: {
        whatsapp: 'Welcome to our store! 🎉 Thank you for choosing us. We\'re excited to serve you!',
        sms: 'Welcome! Thank you for choosing our store. We look forward to serving you.',
        email: 'Welcome to our family! We\'re thrilled to have you as our customer.',
        emailSubject: 'Welcome to Our Store!'
      }
    },
    {
      templateId: 'festival_diwali',
      name: 'Diwali Greetings',
      category: 'festival',
      description: 'Send warm Diwali wishes to customers',
      content: {
        whatsapp: 'Wishing you a very Happy Diwali! 🪔 May this festival bring joy and prosperity to your family.',
        sms: 'Happy Diwali! May this festival of lights illuminate your life with happiness and success.',
        email: 'May the festival of lights brighten your life with happiness, health, and prosperity. Happy Diwali!',
        emailSubject: 'Happy Diwali from Our Family to Yours!'
      }
    },
    {
      templateId: 'sale_announcement',
      name: 'Sale Announcement',
      category: 'promotional',
      description: 'Announce special sales and offers',
      content: {
        whatsapp: '🎉 MEGA SALE ALERT! Get up to 50% off on all items. Limited time offer. Shop now!',
        sms: 'SALE: Up to 50% off on all products! Limited time offer. Visit us today!',
        email: 'Don\'t miss our biggest sale of the year! Up to 50% off on everything.',
        emailSubject: 'MEGA SALE - Up to 50% Off Everything!'
      }
    }
  ];

  await CampaignTemplate.deleteMany({});
  await CampaignTemplate.insertMany(templates);
  console.log(`Seeded ${templates.length} campaign templates`);
};

// Main seeding function
const seedDatabase = async () => {
  try {
    await connectDB();
    
    console.log('Starting database seeding...');
    
    // Create test vendor
    const vendorId = await createTestVendor();
    
    // Seed all collections
    await seedCustomers(vendorId);
    await seedStores(vendorId);
    await seedAnalytics(vendorId);
    await seedCampaigns(vendorId);
    await seedCampaignTemplates();
    
    console.log('✅ Database seeding completed successfully!');
    console.log('\n📋 Test Credentials:');
    console.log('Email: vendor@billbox.com');
    console.log('Password: password123');
    console.log('Role: vendor');
    
  } catch (error) {
    console.error('❌ Seeding failed:', error);
  } finally {
    await mongoose.connection.close();
    console.log('Database connection closed');
  }
};

// Run the seeding
seedDatabase();
