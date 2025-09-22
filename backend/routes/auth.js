const express = require('express');
const jwt = require('jsonwebtoken');
const { docClient } = require('../config/dynamodb');
const { GetCommand } = require('@aws-sdk/lib-dynamodb');
const { logger } = require('../config/logger');

const router = express.Router();

const STORE_CONFIG_TABLE = process.env.STORE_WHATSAPP_CONFIG_TABLE || 'StoreWhatsAppConfig';
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

// POST /auth/login - Authenticate store user
router.post('/login', async (req, res) => {
  const { franchise_id, store_id, password } = req.body;

  // Validate required fields
  if (!franchise_id || !store_id || !password) {
    return res.status(400).json({ 
      error: 'franchise_id, store_id, and password are required' 
    });
  }

  try {
    logger.info('Login attempt', { franchise_id, store_id });

    // Query DynamoDB using only store_id as primary key
    const command = new GetCommand({
      TableName: STORE_CONFIG_TABLE,
      Key: {
        store_id: store_id
      }
    });

    const result = await docClient.send(command);

    // Check if store exists and verify franchise_id and password
    if (!result.Item || 
        result.Item.franchise_id !== franchise_id || 
        result.Item.password !== password) {
      logger.warn('Invalid login credentials', { franchise_id, store_id });
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // Fetch WhatsApp configuration for the store
    const whatsappConfig = result.Item;
    const whatsapp_api_url = whatsappConfig.whatsapp_api_url;
    const access_token = whatsappConfig.access_token;

    if (!whatsapp_api_url || !access_token) {
      logger.warn('Missing WhatsApp configuration for store', { franchise_id, store_id });
      return res.status(400).json({ 
        error: 'WhatsApp configuration not found for this store' 
      });
    }

    // Generate JWT token
    const token = jwt.sign(
      { 
        franchise_id, 
        store_id,
        iat: Math.floor(Date.now() / 1000)
      },
      JWT_SECRET,
      { expiresIn: '24h' }
    );

    logger.info('Login successful', { franchise_id, store_id });

    res.json({
      token,
      store_id,
      franchise_id,
      whatsapp_api_url,
      access_token
    });

  } catch (error) {
    logger.error('Login error', { 
      franchise_id, 
      store_id, 
      error: error.message 
    });
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;
