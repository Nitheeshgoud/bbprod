import mongoose from 'mongoose';

const campaignSchema = new mongoose.Schema({
  vendorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  campaignId: {
    type: String,
    required: true,
    unique: true
  },
  name: {
    type: String,
    required: true
  },
  type: {
    type: String,
    enum: ['promotional', 'transactional', 'festival', 'announcement'],
    required: true
  },
  channels: [{
    type: String,
    enum: ['whatsapp', 'sms', 'email']
  }],
  content: {
    whatsapp: String,
    sms: String,
    email: String,
    emailSubject: String
  },
  recipients: {
    type: Number,
    default: 0
  },
  delivered: {
    type: Number,
    default: 0
  },
  opened: {
    type: Number,
    default: 0
  },
  clicked: {
    type: Number,
    default: 0
  },
  status: {
    type: String,
    enum: ['draft', 'scheduled', 'sending', 'delivered', 'failed'],
    default: 'draft'
  },
  scheduledDate: {
    type: Date,
    required: false
  },
  sentDate: {
    type: Date,
    required: false
  },
  targetAudience: {
    type: String,
    enum: ['all', 'high_spenders', 'premium', 'new_customers', 'repeat_customers', 'last_100'],
    default: 'all'
  },
  cost: {
    type: Number,
    default: 0
  },
  roi: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

// Index for efficient queries
campaignSchema.index({ vendorId: 1, createdAt: -1 });
campaignSchema.index({ status: 1 });

const Campaign = mongoose.model('Campaign', campaignSchema);

export default Campaign;
