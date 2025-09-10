import mongoose from 'mongoose';

const customerSchema = new mongoose.Schema({
  vendorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  phoneNumber: {
    type: String,
    required: true,
    index: true
  },
  name: {
    type: String,
    required: false
  },
  email: {
    type: String,
    required: false
  },
  totalVisits: {
    type: Number,
    default: 1
  },
  totalSpent: {
    type: Number,
    default: 0
  },
  lastVisit: {
    type: Date,
    default: Date.now
  },
  isRepeated: {
    type: Boolean,
    default: false
  },
  customerType: {
    type: String,
    enum: ['New', 'Regular', 'Premium', 'High Spender'],
    default: 'New'
  },
  isNewThisMonth: {
    type: Boolean,
    default: true
  },
  isRepeat: {
    type: Boolean,
    default: false
  },
  storeId: {
    type: String,
    required: false
  }
}, {
  timestamps: true
});

// Index for efficient queries
customerSchema.index({ vendorId: 1, phoneNumber: 1 });
customerSchema.index({ vendorId: 1, lastVisit: -1 });

const Customer = mongoose.model('Customer', customerSchema);

export default Customer;
