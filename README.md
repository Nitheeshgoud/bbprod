# BillBox WhatsApp Analytics Backend

A production-ready WhatsApp Cloud API webhook service with comprehensive analytics, logging, and message handling capabilities.

## Features

### Core Webhook Functionality
- ✅ **GET /webhook**: Webhook verification endpoint
- ✅ **POST /webhook**: Receives and processes WhatsApp webhooks
- ✅ **Message Status Tracking**: Logs delivery, read, sent, failed statuses
- ✅ **Interactive Message Support**: Lists and buttons with reply handling

### Message Handling
- ✅ **"hello"** → Replies with "Hello. How are you?"
- ✅ **"list"** → Sends interactive list with 2 sections, 3 rows
- ✅ **"buttons"** → Sends 2 reply buttons
- ✅ **Interactive Replies** → Acknowledges selected options with ID and title

### Explorer Routes
- ✅ **GET /events**: Last N webhook events (JSON/HTML formats)
- ✅ **GET /logs**: System logs with rotating file storage (JSON/HTML formats)
- ✅ **GET /analytics**: User analytics aggregated by WhatsApp number (JSON/HTML formats)

### WhatsApp API Integration
- ✅ **Send Text Messages**: Direct text message sending
- ✅ **Reply to Messages**: Context-aware replies with message ID
- ✅ **Interactive Lists**: Structured list messages per WhatsApp docs
- ✅ **Reply Buttons**: Interactive button messages
- ✅ **Error Handling**: Robust error handling with retry-safe requests

## Setup Instructions

### 1. Environment Configuration

Copy the environment template:
```bash
cp .env.example .env
```

Update `.env` with your WhatsApp credentials:
```bash
# Server Configuration
PORT=5050
NODE_ENV=development

# WhatsApp Cloud API Configuration
WHATSAPP_ACCESS_TOKEN=your_long_lived_access_token_here
WHATSAPP_PHONE_NUMBER_ID=740039215861889
GRAPH_API_VERSION=v22.0
WEBHOOK_VERIFY_TOKEN=123456789

# Buffer Configuration
EVENTS_BUFFER_SIZE=100
LOG_BUFFER_SIZE=500
LOG_LEVEL=info

# DynamoDB Configuration
AWS_REGION=ap-south-2
DYNAMODB_TABLE=Invoices
```

### 2. Installation

```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### 3. Running the Services

```bash
# Start backend (from backend directory)
npm start

# Start frontend (from frontend directory)
npm run dev
```

The services will be available at:
- **Backend**: http://localhost:5050
- **Frontend**: http://localhost:8082
- **Analytics Page**: http://localhost:8082/analytics

## Webhook Setup

### 1. Public Tunnel Setup

Use ngrok to expose your local server:
```bash
# Install ngrok if not already installed
npm install -g ngrok

# Create public tunnel
ngrok http 5050
```

Copy the HTTPS URL (e.g., `https://abc123.ngrok-free.app`)

### 2. Meta Developer Console Configuration

1. Go to [Meta for Developers](https://developers.facebook.com/)
2. Navigate to your WhatsApp Business app
3. Go to WhatsApp > Configuration
4. Set webhook URL: `https://your-ngrok-url.ngrok-free.app/api/whatsapp/webhook`
5. Set verify token: `123456789`
6. Subscribe to message fields: `messages`, `message_deliveries`, `message_reads`

### 3. Webhook Verification Test

Test webhook verification:
```bash
curl "http://localhost:5050/api/whatsapp/webhook?hub.mode=subscribe&hub.verify_token=123456789&hub.challenge=12345"
# Expected response: 12345
```

## API Endpoints

### Webhook Endpoints
- `GET /api/whatsapp/webhook` - Webhook verification
- `POST /api/whatsapp/webhook` - Receive WhatsApp webhooks

### Explorer Endpoints
- `GET /api/whatsapp/events?format=json|html` - Recent webhook events
- `GET /api/whatsapp/logs?format=json|html` - System logs
- `GET /api/whatsapp/analytics?format=json|html` - User analytics

### Analytics Endpoints
- `GET /api/analytics/stores` - Get available stores
- `GET /api/analytics/invoices?storeId=X` - Get invoices for store

### Health Endpoints
- `GET /health` - Service health check
- `GET /` - Service status

## Testing Message Flow

### 1. Send Test Messages

Send these messages to your WhatsApp Business number:

1. **"hello"** - Should receive: "Hello. How are you?"
2. **"list"** - Should receive interactive list with options
3. **"buttons"** - Should receive reply buttons
4. Select options from lists/buttons - Should receive acknowledgment

### 2. Monitor Events

View real-time events:
- **JSON**: http://localhost:5050/api/whatsapp/events
- **HTML**: http://localhost:5050/api/whatsapp/events?format=html

### 3. Check Logs

View system logs:
- **JSON**: http://localhost:5050/api/whatsapp/logs
- **HTML**: http://localhost:5050/api/whatsapp/logs?format=html

### 4. View Analytics

Check user analytics:
- **JSON**: http://localhost:5050/api/whatsapp/analytics
- **HTML**: http://localhost:5050/api/whatsapp/analytics?format=html

## Frontend Analytics Dashboard

Access the analytics dashboard at: http://localhost:8082/analytics

Features:
- **Invoices Tab**: DynamoDB invoice analytics with filtering
- **WhatsApp Tab**: Real-time WhatsApp events, logs, and user analytics
- **Interactive UI**: Load data on-demand with proper loading states
- **Responsive Design**: Works on desktop and mobile devices

## Architecture

### Backend Structure
```
backend/
├── config/
│   ├── dynamodb.js      # DynamoDB configuration
│   └── logger.js        # Winston logging setup
├── services/
│   ├── analyticsService.js  # DynamoDB analytics
│   ├── whatsappService.js   # WhatsApp API client
│   └── eventBuffer.js       # In-memory event storage
├── routes/
│   ├── analytics.js     # Invoice analytics routes
│   └── whatsapp.js      # WhatsApp webhook routes
├── logs/               # Rotating log files
└── server.js          # Express server setup
```

### Key Features
- **Structured Logging**: Winston with rotating files and in-memory buffer
- **Event Buffering**: Configurable in-memory storage for events and analytics
- **Error Handling**: Comprehensive error handling with graceful degradation
- **Security**: Token validation and input sanitization
- **Performance**: Non-blocking webhook processing with quick responses

## Production Deployment

### Environment Variables Validation
The service validates required environment variables on startup and logs warnings for missing credentials.

### Logging
- **Console**: Colored, formatted logs for development
- **File**: Rotating daily log files (1MB max, 3 day retention)
- **Memory**: In-memory buffer for /logs endpoint

### Error Handling
- Webhook processing never blocks responses
- All external API calls have timeouts and retry logic
- Graceful fallbacks for missing data

## Troubleshooting

### Common Issues

1. **Webhook Verification Fails**
   - Check WEBHOOK_VERIFY_TOKEN matches Meta console
   - Ensure ngrok tunnel is active and HTTPS

2. **Messages Not Sending**
   - Verify WHATSAPP_ACCESS_TOKEN is valid and not expired
   - Check WHATSAPP_PHONE_NUMBER_ID is correct
   - Review logs at /api/whatsapp/logs?format=html

3. **No Events Showing**
   - Confirm webhook is receiving POST requests
   - Check Meta console webhook subscription
   - Verify message fields are subscribed

### Debug Commands

```bash
# Test webhook verification
curl "http://localhost:5050/api/whatsapp/webhook?hub.mode=subscribe&hub.verify_token=123456789&hub.challenge=test123"

# Check service health
curl http://localhost:5050/health

# View recent events
curl http://localhost:5050/api/whatsapp/events

# Check logs
curl http://localhost:5050/api/whatsapp/logs
```

## License

MIT License - See LICENSE file for details.
