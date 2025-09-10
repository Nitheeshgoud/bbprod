import mongoose from 'mongoose';

const analyticsSchema = new mongoose.Schema({
  vendorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  storeId: {
    type: String,
    required: false // null means all stores
  },
  date: {
    type: Date,
    required: true
  },
  // Daily metrics
  revenue: {
    type: Number,
    default: 0
  },
  orders: {
    type: Number,
    default: 0
  },
  customers: {
    type: Number,
    default: 0
  },
  newCustomers: {
    type: Number,
    default: 0
  },
  returningCustomers: {
    type: Number,
    default: 0
  },
  avgOrderValue: {
    type: Number,
    default: 0
  },
  // Customer visits for charts
  visits: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

// Compound index for efficient queries
analyticsSchema.index({ vendorId: 1, date: -1 });
analyticsSchema.index({ vendorId: 1, storeId: 1, date: -1 });

const Analytics = mongoose.model('Analytics', analyticsSchema);

export default Analytics;
