const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const analyticsRoutes = require('./routes/analytics');
const whatsappRoutes = require('./routes/whatsapp');
const authRoutes = require('./routes/auth');
const authenticateToken = require('./middleware/auth');
const { logger } = require('./config/logger');

const app = express();
const PORT = process.env.PORT || 5050;

// Create logs directory if it doesn't exist
const logsDir = path.join(__dirname, 'logs');
if (!fs.existsSync(logsDir)) {
  fs.mkdirSync(logsDir, { recursive: true });
}

// Validate WhatsApp environment variables on startup
function validateEnvironment() {
  const required = ['WHATSAPP_ACCESS_TOKEN', 'WHATSAPP_PHONE_NUMBER_ID', 'WEBHOOK_VERIFY_TOKEN'];
  const missing = required.filter(key => !process.env[key] || process.env[key].includes('placeholder'));
  
  if (missing.length > 0) {
    logger.warn('Missing or placeholder WhatsApp environment variables', { missing });
    console.warn('⚠️  Missing WhatsApp credentials:', missing.join(', '));
  } else {
    logger.info('WhatsApp environment variables validated successfully');
  }
}

// Middleware
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Auth middleware (protects all /api/** routes except /api/auth/login)
app.use(authenticateToken);

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/analytics', analyticsRoutes);
app.use('/api/whatsapp', whatsappRoutes);

// Health check
app.get('/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    timestamp: new Date().toISOString(),
    service: 'BillBox WhatsApp Analytics Backend'
  });
});

// Root endpoint
app.get('/', (req, res) => {
  res.send('BillBox WhatsApp Analytics Backend - Service is running');
});

// Error handling middleware
app.use((error, req, res, next) => {
  logger.error('Unhandled error', { 
    error: error.message, 
    stack: error.stack,
    url: req.url,
    method: req.method
  });
  
  res.status(500).json({ 
    error: 'Internal server error',
    timestamp: new Date().toISOString()
  });
});

// Validate environment and start server
validateEnvironment();

app.listen(PORT, () => {
  logger.info('Server started successfully', { port: PORT });
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📊 Analytics: http://localhost:${PORT}/api/analytics`);
  console.log(`💬 WhatsApp: http://localhost:${PORT}/api/whatsapp`);
  console.log(`🔍 Health: http://localhost:${PORT}/health`);
});
