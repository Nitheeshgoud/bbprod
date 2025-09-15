import mongoose from 'mongoose';

const storeSchema = new mongoose.Schema({
  vendorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  storeId: {
    type: String,
    required: true,
    unique: true,
    index: true
  },
  name: {
    type: String,
    required: true
  },
  address: {
    type: String,
    required: true
  },
  phone: {
    type: String,
    required: true
  },
  managerName: {
    type: String,
    required: true
  },
  managerPhone: {
    type: String,
    required: true
  },
  type: {
    type: String,
    enum: ['Retail', 'Restaurant', 'Service', 'Other'],
    default: 'Retail'
  },
  status: {
    type: String,
    enum: ['Active', 'Inactive', 'Maintenance'],
    default: 'Active'
  },
  // Analytics data
  monthlyRevenue: {
    type: Number,
    default: 0
  },
  monthlyOrders: {
    type: Number,
    default: 0
  },
  avgOrderValue: {
    type: Number,
    default: 0
  },
  customerCount: {
    type: Number,
    default: 0
  },
  whatsappOptIn: {
    type: Boolean,
    default: true
  },
  workingHours: {
    type: String,
    default: '9:00 AM - 9:00 PM'
  }
}, {
  timestamps: true
});

// Index for efficient queries - removed duplicate storeId index
storeSchema.index({ vendorId: 1 });

const Store = mongoose.model('Store', storeSchema);

export default Store;
