# BillBox Backend Documentation

## Table of Contents
1. [Tech Stack Overview](#tech-stack-overview)
2. [Architecture & Structure](#architecture--structure)
3. [APIs and Endpoints](#apis-and-endpoints)
4. [Authentication & Authorization](#authentication--authorization)
5. [Data Models & Storage](#data-models--storage)
6. [Third-Party Integrations](#third-party-integrations)
7. [Tools & DevOps](#tools--devops)
8. [Environment Configuration](#environment-configuration)
9. [Deployment Guide](#deployment-guide)
10. [Error Handling & Logging](#error-handling--logging)

---

## Tech Stack Overview

### Core Technologies
- **Runtime**: Node.js
- **Framework**: Express.js 4.18.2
- **Language**: JavaScript (ES6+)
- **Package Manager**: npm

### Database & Storage
- **Primary Database**: AWS DynamoDB
- **Tables**: 
  - `Invoices` (main transaction data)
  - `StoreWhatsAppConfig` (store authentication & WhatsApp config)
- **AWS SDK**: @aws-sdk/client-dynamodb v3.400.0, @aws-sdk/lib-dynamodb v3.400.0
- **Region**: ap-south-2 (Asia Pacific - Hyderabad)

### Authentication & Security
- **JWT**: jsonwebtoken v9.0.2
- **Token Expiry**: 24 hours
- **CORS**: cors v2.8.5 (enabled for all origins)

### Third-Party Integrations
- **WhatsApp Business API**: Meta Graph API v22.0
- **HTTP Client**: axios v1.12.2
- **Logging**: winston v3.17.0 with daily rotation

### Development Tools
- **Process Manager**: nodemon v3.0.1 (development)
- **Environment**: dotenv v16.3.1

---

## Architecture & Structure

### Directory Structure
```
backend/
├── config/
│   ├── dynamodb.js          # DynamoDB client configuration
│   └── logger.js             # Winston logging setup
├── middleware/
│   └── auth.js               # JWT authentication middleware
├── routes/
│   ├── analytics.js          # Analytics & KPI endpoints
│   ├── auth.js               # Authentication endpoints
│   └── whatsapp.js           # WhatsApp messaging & webhook endpoints
├── services/
│   ├── analyticsService.js   # Business logic for analytics
│   ├── eventBuffer.js        # In-memory event storage
│   └── whatsappService.js    # WhatsApp API wrapper
├── logs/                     # Log files (auto-generated)
├── .env                      # Environment variables
├── .env.example              # Environment template
├── package.json              # Dependencies & scripts
└── server.js                 # Main application entry point
```

### Architecture Pattern
- **Monolithic Structure**: Single Express.js application
- **Multi-Tenancy**: Store-based isolation using `store_id`
- **Layered Architecture**:
  - **Routes**: HTTP endpoint handlers
  - **Services**: Business logic layer
  - **Config**: Infrastructure configuration
  - **Middleware**: Cross-cutting concerns (auth, logging)

### Data Flow
1. **Request** → **Auth Middleware** → **Route Handler** → **Service Layer** → **DynamoDB**
2. **WhatsApp Webhooks** → **Event Buffer** → **Analytics Processing**
3. **JWT Authentication** → **Store Config Lookup** → **WhatsApp API Integration**

---

## APIs and Endpoints

### Base Configuration
- **Port**: 5050 (configurable via PORT env var)
- **Base URL**: `http://localhost:5050`
- **Content-Type**: `application/json`
- **Request Limit**: 10MB

### Authentication Endpoints

#### POST /api/auth/login
**Description**: Authenticate store user and get JWT token

**Request Body**:
```json
{
  "franchise_id": "string",
  "store_id": "string", 
  "password": "string"
}
```

**Response (200)**:
```json
{
  "token": "jwt_token_string",
  "store_id": "string",
  "franchise_id": "string",
  "whatsapp_api_url": "string",
  "access_token": "string"
}
```

**Error Responses**:
- `400`: Missing required fields
- `401`: Invalid credentials
- `500`: Internal server error

---

### Analytics Endpoints

#### GET /api/analytics/stores
**Description**: Get all unique stores from invoice data

**Headers**: `Authorization: Bearer <jwt_token>`

**Response (200)**:
```json
[
  {
    "store_id": "string",
    "name": "Store {store_id}"
  }
]
```

#### GET /api/analytics/invoices?storeId={id}
**Description**: Get invoices for a specific store

**Query Parameters**:
- `storeId` (required): Store identifier or "ALL"

**Response (200)**:
```json
[
  {
    "customer_phone": "string",
    "invoice_id": "string", 
    "invoice_date": "ISO_date_string",
    "total_amount": number
  }
]
```

#### GET /api/analytics/kpis?storeId={id}&from={date}&to={date}
**Description**: Get KPI metrics for a store

**Query Parameters**:
- `storeId` (required): Store identifier
- `from` (optional): Start date filter
- `to` (optional): End date filter

**Response (200)**:
```json
{
  "totalCustomers": number,
  "repeatCustomerRate": number,
  "avgTransactionValue": number,
  "newCustomersThisMonth": number
}
```

#### GET /api/analytics/customers?storeId={id}
**Description**: Get unique customers for a store

**Response (200)**:
```json
[
  {
    "phone": "string",
    "name": "string",
    "lastTransaction": "ISO_date_string"
  }
]
```

---

### WhatsApp Endpoints

#### GET /api/whatsapp/webhook
**Description**: WhatsApp webhook verification

**Query Parameters**:
- `hub.mode`: "subscribe"
- `hub.verify_token`: Verification token
- `hub.challenge`: Challenge string

**Response (200)**: Returns challenge string if verification succeeds

#### POST /api/whatsapp/webhook
**Description**: Receive WhatsApp webhooks (message status updates, incoming messages)

**Request Body**: WhatsApp webhook payload

**Response (200)**: "OK"

#### GET /api/whatsapp/events?format={json|html}
**Description**: Get webhook events from in-memory buffer

**Response (200)**: Array of events or HTML table

#### GET /api/whatsapp/logs?format={json|html}
**Description**: Get system logs

**Response (200)**: Array of log entries or HTML table

#### GET /api/whatsapp/analytics?format={json|html}
**Description**: Get user analytics from events

**Response (200)**: User analytics data or HTML report

#### GET /api/whatsapp/chat/:userId
**Description**: Get chat history for specific user

**Response (200)**:
```json
[
  {
    "id": "string",
    "type": "received|sent",
    "text": "string",
    "timestamp": "ISO_date_string",
    "from": "customer|vendor"
  }
]
```

#### POST /api/whatsapp/chat/:userId/send
**Description**: Send message to specific user

**Request Body**:
```json
{
  "message": "string"
}
```

**Response (200)**:
```json
{
  "success": true,
  "messageId": "string",
  "timestamp": "ISO_date_string",
  "whatsappResponse": {}
}
```

#### GET /api/whatsapp/customers?storeId={id}
**Description**: Get customers from invoice data for WhatsApp campaigns

**Response (200)**:
```json
[
  {
    "phone": "string"
  }
]
```

#### GET /api/whatsapp/campaigns?storeId={id}
**Description**: Get recent campaigns for a store

**Response (200)**:
```json
[
  {
    "campaignName": "string",
    "customerPhone": "string",
    "customerName": "string",
    "sentDate": "ISO_date_string",
    "status": "delivered|failed"
  }
]
```

#### POST /api/whatsapp/campaigns/send
**Description**: Send campaign to multiple customers

**Request Body**:
```json
{
  "name": "string",
  "message": "string",
  "storeId": "string",
  "recipients": [
    {
      "phone": "string",
      "name": "string"
    }
  ]
}
```

**Response (200)**:
```json
{
  "success": true,
  "campaignName": "string",
  "totalRecipients": number,
  "successCount": number,
  "failureCount": number,
  "results": []
}
```

---

### Utility Endpoints

#### GET /health
**Description**: Health check endpoint

**Response (200)**:
```json
{
  "status": "ok",
  "timestamp": "ISO_date_string",
  "service": "BillBox WhatsApp Analytics Backend"
}
```

#### GET /
**Description**: Root endpoint

**Response (200)**: "BillBox WhatsApp Analytics Backend - Service is running"

---

## Authentication & Authorization

### JWT Implementation
- **Algorithm**: HS256
- **Secret**: Configurable via `JWT_SECRET` environment variable
- **Expiry**: 24 hours
- **Payload Structure**:
```json
{
  "franchise_id": "string",
  "store_id": "string",
  "iat": timestamp
}
```

### Authentication Flow
1. **Login**: POST `/api/auth/login` with credentials
2. **Token Generation**: JWT signed with store information
3. **Token Usage**: Include in `Authorization: Bearer <token>` header
4. **Token Validation**: Middleware verifies and enriches request with user context
5. **WhatsApp Config**: Automatically fetched and attached to request context

### Protected Routes
- All `/api/**` routes except `/api/auth/login`
- Non-API routes (health, root) are public

### Store-Level Security
- Each store has isolated access to their own data
- WhatsApp configuration is store-specific
- Multi-tenant architecture with `store_id` filtering

---

## Data Models & Storage

### DynamoDB Tables

#### Invoices Table
**Primary Key**: Composite or single (implementation dependent)

**Attributes**:
```json
{
  "store_id": "string",           // Store identifier
  "customer_phone": "string",     // Customer phone number
  "customer_name": "string",      // Customer name (optional)
  "invoice_id": "string",         // Unique invoice identifier
  "invoice_date": "string",       // ISO date string
  "invoice_timestamp": "string",  // Timestamp for analytics
  "total_amount": "number",       // Invoice total amount
  "customer_number": "string"     // Alternative customer identifier
}
```

**Usage**:
- Analytics and KPI calculations
- Customer identification for WhatsApp campaigns
- Revenue tracking and reporting

#### StoreWhatsAppConfig Table
**Primary Key**: `store_id`

**Attributes**:
```json
{
  "store_id": "string",           // Primary key
  "franchise_id": "string",       // Franchise identifier
  "password": "string",           // Store authentication password
  "whatsapp_api_url": "string",   // WhatsApp API endpoint
  "access_token": "string"        // WhatsApp access token
}
```

**Usage**:
- Store authentication
- WhatsApp API configuration per store
- Multi-tenant access control

### In-Memory Storage

#### Event Buffer
**Purpose**: Store recent WhatsApp events for analytics
**Size Limit**: 100 events (configurable)
**Event Types**: message, status, campaign, sent

**Event Structure**:
```json
{
  "id": "string",
  "type": "message|status|campaign|sent",
  "timestamp": "ISO_date_string",
  "from": "string",              // For incoming messages
  "recipient": "string",         // For outgoing messages/statuses
  "text": "string",              // Message content
  "status": "string",            // For status events
  "campaignName": "string",      // For campaign events
  "customerName": "string"       // For campaign events
}
```

#### Log Buffer
**Purpose**: Store recent application logs
**Size Limit**: 500 entries (configurable)
**Access**: Via `/api/whatsapp/logs` endpoint

---

## Third-Party Integrations

### WhatsApp Business API (Meta Graph API)

#### Configuration
- **API Version**: v22.0
- **Base URL**: `https://graph.facebook.com/v22.0/{phone_number_id}/messages`
- **Authentication**: Bearer token per store
- **Message Types**: text, interactive (lists, buttons)

#### Message Format
```json
{
  "messaging_product": "whatsapp",
  "recipient_type": "individual",
  "to": "phone_number",
  "type": "text",
  "text": {
    "preview_url": false,
    "body": "message_content"
  }
}
```

#### Webhook Events
- **Message Status**: sent, delivered, read, failed
- **Incoming Messages**: text, interactive responses
- **Verification**: Token-based webhook verification

#### Interactive Messages
- **Lists**: Multi-option selection menus
- **Buttons**: Quick reply buttons
- **Context**: Reply to specific messages

### AWS Services

#### DynamoDB
- **Region**: ap-south-2
- **SDK Version**: v3.400.0
- **Client**: DynamoDBDocumentClient for simplified operations
- **Operations**: Scan, Query, GetItem

#### IAM Requirements
- DynamoDB read/write permissions for configured tables
- Regional access to ap-south-2

---

## Tools & DevOps

### Development Workflow
```bash
# Install dependencies
npm install

# Development with auto-reload
npm run dev

# Production start
npm start
```

### Environment Management
- **Development**: `.env` file with local configuration
- **Production**: Environment variables via deployment platform
- **Template**: `.env.example` provides required variables

### Logging Strategy
- **Library**: Winston with daily rotation
- **Levels**: error, warn, info, debug
- **Outputs**: 
  - Console (development)
  - Daily rotating files (`logs/whatsapp-YYYY-MM-DD.log`)
  - In-memory buffer (API access)
- **Retention**: 3 days for log files
- **Max Size**: 1MB per log file

### Error Handling
- **Global Error Middleware**: Catches unhandled errors
- **Structured Logging**: All errors logged with context
- **HTTP Status Codes**: Proper status codes for different error types
- **Client-Safe Messages**: Internal errors masked from clients

### Monitoring Endpoints
- **Health Check**: `/health` - Service status
- **Logs**: `/api/whatsapp/logs` - Recent application logs
- **Events**: `/api/whatsapp/events` - WhatsApp event history
- **Analytics**: `/api/whatsapp/analytics` - User interaction analytics

---

## Environment Configuration

### Required Environment Variables

```bash
# Server Configuration
PORT=5050
NODE_ENV=development

# AWS Configuration  
AWS_REGION=ap-south-2
DYNAMODB_TABLE=Invoices
STORE_WHATSAPP_CONFIG_TABLE=StoreWhatsAppConfig

# WhatsApp API Configuration
WHATSAPP_ACCESS_TOKEN=your_access_token
WHATSAPP_PHONE_NUMBER_ID=your_phone_number_id
GRAPH_API_VERSION=v22.0
WEBHOOK_VERIFY_TOKEN=your_webhook_token

# Security
JWT_SECRET=your_jwt_secret

# Logging (Optional)
LOG_LEVEL=info
LOG_BUFFER_SIZE=500
EVENTS_BUFFER_SIZE=100
```

### Configuration Validation
- **Startup Check**: Validates WhatsApp credentials on server start
- **Missing Variables**: Logs warnings for missing non-critical variables
- **Required Variables**: Server fails to start if critical variables missing

---

## Deployment Guide

### Prerequisites
- Node.js 16+ runtime
- AWS credentials configured
- DynamoDB tables created
- WhatsApp Business API access

### Deployment Steps

1. **Environment Setup**:
```bash
# Clone repository
git clone <repository_url>
cd billbox-backend

# Install dependencies
npm install --production
```

2. **Environment Configuration**:
```bash
# Copy and configure environment
cp .env.example .env
# Edit .env with production values
```

3. **AWS Setup**:
```bash
# Configure AWS credentials
aws configure
# Or use IAM roles in cloud deployment
```

4. **Database Setup**:
```bash
# Ensure DynamoDB tables exist:
# - Invoices (with appropriate schema)
# - StoreWhatsAppConfig (with store_id as primary key)
```

5. **Start Application**:
```bash
# Production start
npm start

# Or with process manager
pm2 start server.js --name billbox-backend
```

### Cloud Deployment Options

#### AWS EC2
- Use Amazon Linux 2 or Ubuntu
- Install Node.js via NodeSource
- Configure security groups for port 5050
- Use IAM roles for DynamoDB access

#### AWS Elastic Beanstalk
- Create Node.js application
- Upload source code
- Configure environment variables
- Auto-scaling and load balancing included

#### Docker Deployment
```dockerfile
FROM node:16-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install --production
COPY . .
EXPOSE 5050
CMD ["npm", "start"]
```

### Production Considerations
- **Process Management**: Use PM2 or similar for process monitoring
- **Reverse Proxy**: Nginx for SSL termination and load balancing
- **Monitoring**: CloudWatch or similar for application monitoring
- **Backup**: DynamoDB point-in-time recovery enabled
- **Security**: VPC configuration, security groups, WAF if needed

---

## Error Handling & Logging

### Error Categories

#### Authentication Errors (401/403)
```json
{
  "error": "Access token required"
}
{
  "error": "Invalid or expired token"
}
```

#### Validation Errors (400)
```json
{
  "error": "storeId parameter is required"
}
{
  "error": "franchise_id, store_id, and password are required"
}
```

#### Not Found Errors (404)
```json
{
  "error": "Store configuration not found"
}
```

#### Server Errors (500)
```json
{
  "error": "Internal server error",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

### Logging Structure

#### Log Levels
- **ERROR**: System errors, failed operations
- **WARN**: Missing configuration, validation failures
- **INFO**: Successful operations, system events
- **DEBUG**: Detailed execution information

#### Log Format
```json
{
  "timestamp": "2024-01-01T00:00:00.000Z",
  "level": "INFO",
  "message": "Login successful",
  "franchise_id": "franchise_123",
  "store_id": "store_456"
}
```

#### Context Enrichment
- **Request Context**: URL, method, user information
- **Error Context**: Stack traces, error codes
- **Business Context**: Store IDs, customer information
- **Performance Context**: Response times, operation counts

### Monitoring & Alerting

#### Key Metrics
- **Request Rate**: Requests per minute/hour
- **Error Rate**: 4xx/5xx response percentages
- **Response Time**: Average/P95/P99 response times
- **WhatsApp API**: Success/failure rates for message sending
- **Authentication**: Login success/failure rates

#### Health Indicators
- **Database Connectivity**: DynamoDB response times
- **Memory Usage**: Node.js heap utilization
- **Event Buffer**: Buffer size and processing rates
- **Log Buffer**: Log generation rates and error frequencies

---

## API Rate Limiting & Security

### Current Implementation
- **No Rate Limiting**: Currently not implemented
- **CORS**: Enabled for all origins
- **Request Size**: Limited to 10MB

### Recommended Enhancements
- **Rate Limiting**: Implement per-store rate limiting
- **Input Validation**: Add request schema validation
- **CORS**: Restrict to specific domains in production
- **API Keys**: Consider API key authentication for additional security
- **Request Logging**: Log all API requests for audit trails

---

## Testing & Quality Assurance

### Current State
- **No Automated Tests**: Testing framework not implemented
- **Manual Testing**: Via API endpoints and health checks

### Recommended Testing Strategy

#### Unit Tests
```javascript
// Example test structure
describe('AnalyticsService', () => {
  test('should calculate KPIs correctly', () => {
    // Test KPI calculations
  });
});
```

#### Integration Tests
```javascript
// Example API test
describe('POST /api/auth/login', () => {
  test('should authenticate valid credentials', () => {
    // Test authentication flow
  });
});
```

#### Testing Tools
- **Framework**: Jest or Mocha
- **API Testing**: Supertest
- **Mocking**: AWS SDK mocks for DynamoDB
- **Coverage**: Istanbul/NYC for code coverage

---

This documentation provides a comprehensive overview of the BillBox backend architecture, APIs, and operational procedures. For additional technical details or specific implementation questions, refer to the source code in the respective service files.
