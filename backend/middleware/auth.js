const jwt = require('jsonwebtoken');
const { DynamoDBClient } = require('@aws-sdk/client-dynamodb');
const { DynamoDBDocumentClient, GetCommand } = require('@aws-sdk/lib-dynamodb');
const { logger } = require('../config/logger');

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';
const STORE_WHATSAPP_CONFIG_TABLE = process.env.STORE_WHATSAPP_CONFIG_TABLE || 'StoreWhatsAppConfig';

// Initialize DynamoDB client
const client = new DynamoDBClient({ region: process.env.AWS_REGION || 'ap-south-2' });
const docClient = DynamoDBDocumentClient.from(client);

// JWT authentication middleware
const authenticateToken = async (req, res, next) => {
  // Skip auth for login endpoint
  if (req.path === '/api/auth/login') {
    return next();
  }

  // Skip auth for non-API routes
  if (!req.path.startsWith('/api/')) {
    return next();
  }

  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

  if (!token) {
    logger.warn('No token provided', { path: req.path });
    return res.status(401).json({ error: 'Access token required' });
  }

  jwt.verify(token, JWT_SECRET, async (err, user) => {
    if (err) {
      logger.warn('Invalid token', { path: req.path, error: err.message });
      return res.status(403).json({ error: 'Invalid or expired token' });
    }

    try {
      // Fetch WhatsApp configuration for the store
      const command = new GetCommand({
        TableName: STORE_WHATSAPP_CONFIG_TABLE,
        Key: { store_id: user.store_id }
      });

      const result = await docClient.send(command);
      
      if (result.Item) {
        // Add WhatsApp config to user context
        req.user = {
          ...user,
          whatsapp_api_url: result.Item.whatsapp_api_url,
          access_token: result.Item.access_token
        };
      } else {
        req.user = user;
      }

      next();
    } catch (error) {
      logger.error('Error fetching WhatsApp config', { 
        store_id: user.store_id, 
        error: error.message 
      });
      req.user = user;
      next();
    }
  });
};

module.exports = authenticateToken;
