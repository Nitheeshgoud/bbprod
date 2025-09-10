import mongoose from 'mongoose';

const campaignTemplateSchema = new mongoose.Schema({
  templateId: {
    type: String,
    required: true,
    unique: true
  },
  name: {
    type: String,
    required: true
  },
  category: {
    type: String,
    enum: ['promotional', 'transactional', 'festival', 'announcement'],
    required: true
  },
  description: {
    type: String,
    required: true
  },
  content: {
    whatsapp: String,
    sms: String,
    email: String,
    emailSubject: String
  },
  isActive: {
    type: Boolean,
    default: true
  },
  usageCount: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

const CampaignTemplate = mongoose.model('CampaignTemplate', campaignTemplateSchema);

export default CampaignTemplate;
