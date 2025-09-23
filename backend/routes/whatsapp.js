const express = require('express');
const axios = require('axios');
const router = express.Router();
const { logger, getLogBuffer } = require('../config/logger');
const whatsappService = require('../services/whatsappService');
const EventBuffer = require('../services/eventBuffer');
const analyticsService = require('../services/analyticsService');

// Official WhatsApp Cloud API send message function
async function sendMessage(to, body, whatsappApiUrl, accessToken) {
  if (!accessToken || !whatsappApiUrl) {
    throw new Error('WhatsApp credentials not configured');
  }
  
  const response = await axios({
    url: whatsappApiUrl,
    method: 'post',
    headers: {
      'Authorization': `Bearer ${accessToken}`,
      'Content-Type': 'application/json'
    },
    data: {
      messaging_product: 'whatsapp',
      recipient_type: 'individual',
      to,
      type: 'text',
      text: {
        preview_url: false,
        body
      }
    }
  });
  return response.data;
}

// GET /webhook - Webhook verification
router.get('/webhook', (req, res) => {
  const mode = req.query['hub.mode'];
  const token = req.query['hub.verify_token'];
  const challenge = req.query['hub.challenge'];

  logger.info('Webhook verification attempt', { mode, token: token ? 'provided' : 'missing' });

  if (mode === 'subscribe' && token === process.env.WEBHOOK_VERIFY_TOKEN) {
    logger.info('Webhook verified successfully', { challenge });
    res.status(200).send(challenge);
  } else {
    logger.warn('Webhook verification failed', { mode, token, expectedToken: process.env.WEBHOOK_VERIFY_TOKEN });
    res.status(403).send('Forbidden');
  }
});

// POST /webhook - Receive WhatsApp webhooks
router.post('/webhook', async (req, res) => {
  try {
    const body = req.body;
    
    // Respond quickly to avoid timeout
    res.status(200).send('OK');

    logger.info('Webhook received', { 
      object: body.object,
      entries: body.entry?.length || 0 
    });

    if (body.object === 'whatsapp_business_account') {
      for (const entry of body.entry || []) {
        for (const change of entry.changes || []) {
          await processWebhookChange(change);
        }
      }
    }
  } catch (error) {
    logger.error('Error processing webhook', { error: error.message, stack: error.stack });
    // Still return 200 to avoid retries
    if (!res.headersSent) {
      res.status(200).send('OK');
    }
  }
});

async function processWebhookChange(change) {
  const { field, value } = change;
  
  if (field !== 'messages') {
    logger.debug('Ignoring non-message webhook', { field });
    return;
  }

  // Process message statuses
  if (value.statuses) {
    for (const status of value.statuses) {
      const event = {
        id: status.id,
        type: 'status',
        status: status.status,
        timestamp: new Date(parseInt(status.timestamp) * 1000).toISOString(),
        recipient: status.recipient_id
      };
      
      EventBuffer.addEvent(event);
      logger.info('Status update processed', { 
        messageId: status.id, 
        status: status.status, 
        recipient: status.recipient_id 
      });
    }
  }

  // Process incoming messages
  if (value.messages) {
    for (const message of value.messages) {
      const event = {
        id: message.id,
        type: 'message',
        from: message.from,
        timestamp: new Date(parseInt(message.timestamp) * 1000).toISOString(),
        text: message.text?.body || message.interactive?.list_reply?.title || message.interactive?.button_reply?.title || 'Non-text message'
      };
      
      EventBuffer.addEvent(event);
      
      // Process message and send appropriate response
      await handleIncomingMessage(message);
    }
  }
}

async function handleIncomingMessage(message) {
  const from = message.from;
  const messageId = message.id;
  
  try {
    // Handle text messages
    if (message.type === 'text') {
      const text = message.text.body.toLowerCase().trim();
      
      logger.info('Processing text message', { from, text, messageId });
      
      if (text === 'hello') {
        await whatsappService.replyToMessage(from, 'Hello. How are you?', messageId);
      } else if (text === 'list') {
        await whatsappService.sendInteractiveList(from);
      } else if (text === 'buttons') {
        await whatsappService.sendReplyButtons(from);
      }
    }
    
    // Handle interactive messages
    else if (message.type === 'interactive') {
      const interactive = message.interactive;
      
      if (interactive.type === 'list_reply') {
        const selectedId = interactive.list_reply.id;
        const selectedTitle = interactive.list_reply.title;
        
        logger.info('List reply received', { from, selectedId, selectedTitle });
        
        await whatsappService.sendTextMessage(
          from, 
          `You selected: ${selectedTitle} (ID: ${selectedId})`
        );
      }
      
      else if (interactive.type === 'button_reply') {
        const selectedId = interactive.button_reply.id;
        const selectedTitle = interactive.button_reply.title;
        
        logger.info('Button reply received', { from, selectedId, selectedTitle });
        
        await whatsappService.sendTextMessage(
          from, 
          `You clicked: ${selectedTitle} (ID: ${selectedId})`
        );
      }
    }
  } catch (error) {
    logger.error('Error handling incoming message', { 
      from, 
      messageId, 
      error: error.message 
    });
  }
}

// GET /events - Get webhook events
router.get('/events', (req, res) => {
  const format = req.query.format || 'json';
  
  try {
    if (format === 'html') {
      const html = EventBuffer.getEventsAsHtml();
      res.setHeader('Content-Type', 'text/html');
      res.send(html);
    } else {
      const events = EventBuffer.getEvents();
      res.json(events);
    }
  } catch (error) {
    logger.error('Error fetching events', { error: error.message });
    res.status(500).json({ error: 'Failed to fetch events' });
  }
});

// GET /logs - Get system logs
router.get('/logs', (req, res) => {
  const format = req.query.format || 'json';
  
  try {
    const logs = getLogBuffer();
    
    if (format === 'html') {
      const rows = logs.map(log => `
        <tr>
          <td>${log.timestamp}</td>
          <td><span class="level-${log.level.toLowerCase()}">${log.level}</span></td>
          <td>${log.message}</td>
        </tr>
      `).join('');

      const html = `
        <html>
          <head>
            <title>WhatsApp Service Logs</title>
            <style>
              body { font-family: Arial, sans-serif; margin: 20px; }
              table { border-collapse: collapse; width: 100%; }
              th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
              th { background-color: #f2f2f2; }
              tr:nth-child(even) { background-color: #f9f9f9; }
              .level-error { color: #d32f2f; font-weight: bold; }
              .level-warn { color: #f57c00; font-weight: bold; }
              .level-info { color: #1976d2; }
              .level-debug { color: #388e3c; }
            </style>
          </head>
          <body>
            <h1>WhatsApp Service Logs (${logs.length})</h1>
            <table>
              <thead>
                <tr>
                  <th>Timestamp</th>
                  <th>Level</th>
                  <th>Message</th>
                </tr>
              </thead>
              <tbody>
                ${rows}
              </tbody>
            </table>
          </body>
        </html>
      `;
      
      res.setHeader('Content-Type', 'text/html');
      res.send(html);
    } else {
      res.json(logs);
    }
  } catch (error) {
    logger.error('Error fetching logs', { error: error.message });
    res.status(500).json({ error: 'Failed to fetch logs' });
  }
});

// GET /analytics - Get user analytics
router.get('/analytics', (req, res) => {
  const format = req.query.format || 'json';
  
  try {
    if (format === 'html') {
      const html = EventBuffer.getUserAnalyticsAsHtml();
      res.setHeader('Content-Type', 'text/html');
      res.send(html);
    } else {
      const analytics = EventBuffer.getUserAnalytics();
      res.json(analytics);
    }
  } catch (error) {
    logger.error('Error fetching analytics', { error: error.message });
    res.status(500).json({ error: 'Failed to fetch analytics' });
  }
});

// GET /chat/:userId - Get chat history for specific user
router.get('/chat/:userId', (req, res) => {
  const { userId } = req.params;
  
  try {
    const events = EventBuffer.getEvents();
    const userEvents = events.filter(event => 
      (event.type === 'message' && event.from === userId) ||
      (event.type === 'status' && event.recipient === userId)
    );
    
    // Transform events into chat messages
    const chatHistory = userEvents.map(event => ({
      id: event.id,
      type: event.type === 'message' ? 'received' : 'sent',
      text: event.text || `Status: ${event.status}`,
      timestamp: event.timestamp,
      from: event.type === 'message' ? 'customer' : 'vendor'
    })).sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());
    
    logger.info('Chat history retrieved', { userId, messageCount: chatHistory.length });
    res.json(chatHistory);
  } catch (error) {
    logger.error('Error fetching chat history', { userId, error: error.message });
    res.status(500).json({ error: 'Failed to fetch chat history' });
  }
});

// POST /chat/:userId/send - Send message to specific user
router.post('/chat/:userId/send', async (req, res) => {
  const { userId } = req.params;
  const { message } = req.body;
  
  if (!message || !message.trim()) {
    return res.status(400).json({ error: 'Message text is required' });
  }
  
  try {
    logger.info('Sending message to user', { userId, message });
    
    // Get WhatsApp config from request user context
    const whatsappApiUrl = req.user.whatsapp_api_url;
    const accessToken = req.user.access_token;
    
    if (!whatsappApiUrl || !accessToken) {
      return res.status(400).json({ error: 'WhatsApp configuration not found' });
    }
    
    // Send message using official WhatsApp Cloud API format
    const result = await sendMessage(userId, message.trim(), whatsappApiUrl, accessToken);
    
    // Create event for sent message
    const event = {
      id: result.messages?.[0]?.id || `sent_${Date.now()}`,
      type: 'sent',
      text: message.trim(),
      timestamp: new Date().toISOString(),
      recipient: userId
    };
    
    // Add to event buffer
    EventBuffer.addEvent(event);
    
    logger.info('Message sent successfully', { userId, messageId: event.id });
    res.json({ 
      success: true, 
      messageId: event.id,
      timestamp: event.timestamp,
      whatsappResponse: result
    });
  } catch (error) {
    logger.error('Error sending message', { userId, message, error: error.message });
    res.status(500).json({ 
      error: 'Failed to send message',
      details: error.message
    });
  }
});

// GET /customers - Get unique customers for a store from invoices
router.get('/customers', async (req, res) => {
  const { storeId } = req.query;
  
  if (!storeId) {
    return res.status(400).json({ error: 'storeId is required' });
  }
  
  try {
    logger.info('Fetching customers for store from invoices', { storeId });
    
    // Use analytics service to get invoices for the store
    const analyticsService = require('../services/analyticsService');
    const invoices = await analyticsService.getInvoices(storeId);
    
    // Extract unique customer phone numbers from invoices
    const customerPhones = new Set();
    
    invoices.forEach(invoice => {
      if (invoice.customer_phone) {
        customerPhones.add(invoice.customer_phone);
      }
    });
    
    // Convert to array of customer objects
    const customers = Array.from(customerPhones).map(phone => ({
      phone: phone
    }));
    
    logger.info('Customers retrieved from invoices', { storeId, count: customers.length });
    res.json(customers);
  } catch (error) {
    logger.error('Error fetching customers from invoices', { storeId, error: error.message });
    res.status(500).json({ error: 'Failed to fetch customers' });
  }
});

// GET /campaigns - Get recent campaigns for a store (per customer rows)
router.get('/campaigns', async (req, res) => {
  const { storeId } = req.query;
  
  if (!storeId) {
    return res.status(400).json({ error: 'storeId is required' });
  }
  
  try {
    logger.info('Fetching campaigns for store', { storeId });
    
    // Get campaign events from event buffer
    const events = EventBuffer.getEvents();
    const campaignEvents = events.filter(event => event.type === 'campaign');
    
    // Transform events into per-customer campaign rows
    const campaigns = campaignEvents.map(event => ({
      campaignName: event.campaignName || 'Unknown Campaign',
      customerPhone: event.recipient,
      customerName: event.customerName || `Customer ${event.recipient}`,
      sentDate: event.timestamp,
      status: event.success !== false ? 'delivered' : 'failed'
    }));
    
    // Sort by most recent first
    campaigns.sort((a, b) => new Date(b.sentDate).getTime() - new Date(a.sentDate).getTime());
    
    logger.info('Campaigns retrieved', { storeId, count: campaigns.length });
    res.json(campaigns);
  } catch (error) {
    logger.error('Error fetching campaigns', { storeId, error: error.message });
    res.status(500).json({ error: 'Failed to fetch campaigns' });
  }
});

// POST /campaigns/send - Send a campaign to customers
router.post('/campaigns/send', async (req, res) => {
  const { name, message, storeId, recipients } = req.body;
  
  if (!name || !message || !storeId || !recipients || !Array.isArray(recipients)) {
    return res.status(400).json({ error: 'name, message, storeId, and recipients array are required' });
  }
  
  try {
    logger.info('Sending campaign', { name, storeId, recipientCount: recipients.length });
    
    if (recipients.length === 0) {
      return res.status(400).json({ error: 'No recipients provided' });
    }
    
    // Send messages to selected customers using proper WhatsApp API format
    const results = [];
    for (const recipient of recipients) {
      try {
        // Get WhatsApp config from request user context
        const whatsappApiUrl = req.user.whatsapp_api_url;
        const accessToken = req.user.access_token;
        
        if (!whatsappApiUrl || !accessToken) {
          throw new Error('WhatsApp configuration not found');
        }
        
        // Use the exact WhatsApp API format specified
        const result = await sendMessage(recipient.phone, message, whatsappApiUrl, accessToken);
        
        const sentAt = new Date().toISOString();
        
        results.push({
          phone: recipient.phone,
          name: recipient.name,
          success: true,
          messageId: result.messages?.[0]?.id,
          status: 'sent',
          sentDate: sentAt
        });
        
        // Insert campaign detail into campaignDetailsStore table
        await analyticsService.insertCampaignDetail({
          store_id: storeId,
          sent_at: sentAt,
          campaign_name: name,
          customer_phone: recipient.phone,
          customer_name: recipient.name,
          status: 'delivered'
        });
        
        // Add event to buffer with campaign details
        const event = {
          id: result.messages?.[0]?.id || `campaign_${Date.now()}_${recipient.phone}`,
          type: 'campaign',
          text: message,
          timestamp: sentAt,
          recipient: recipient.phone,
          campaignName: name,
          customerName: recipient.name
        };
        EventBuffer.addEvent(event);
        
      } catch (error) {
        logger.error('Failed to send message to customer', { phone: recipient.phone, error: error.message });
        const sentAt = new Date().toISOString();
        
        results.push({
          phone: recipient.phone,
          name: recipient.name,
          success: false,
          status: 'failed',
          error: error.message,
          sentDate: sentAt
        });
        
        // Insert failed campaign detail into campaignDetailsStore table
        try {
          await analyticsService.insertCampaignDetail({
            store_id: storeId,
            sent_at: sentAt,
            campaign_name: name,
            customer_phone: recipient.phone,
            customer_name: recipient.name,
            status: 'failed'
          });
        } catch (dbError) {
          logger.error('Failed to insert campaign detail to DB', { phone: recipient.phone, error: dbError.message });
        }
      }
    }
    
    const successCount = results.filter(r => r.success).length;
    const failureCount = results.filter(r => !r.success).length;
    
    logger.info('Campaign sent', { 
      name, 
      storeId, 
      totalRecipients: recipients.length,
      successCount,
      failureCount
    });
    
    res.json({
      success: true,
      campaignName: name,
      totalRecipients: recipients.length,
      successCount,
      failureCount,
      results
    });
    
  } catch (error) {
    logger.error('Error sending campaign', { name, storeId, error: error.message });
    res.status(500).json({ 
      error: 'Failed to send campaign',
      details: error.message
    });
  }
});

module.exports = router;
