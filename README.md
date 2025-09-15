# BillBox - Digital Receipt Management Platform

BillBox is a modern digital receipt and bill management platform that bridges the gap between vendors and customers. Built with cutting-edge technology, it enables seamless digital receipt delivery, customer engagement, and business analytics.

## 🚀 Features

### For Vendors
- **Digital Receipt Delivery**: Send receipts via WhatsApp, SMS, or email
- **Customer Database Management**: Build and manage customer relationships
- **Analytics Dashboard**: Track sales, customer behavior, and insights
- **Campaign Management**: Create targeted marketing campaigns
- **Multi-location Support**: Manage multiple stores from one dashboard

### For Customers
- **Digital Receipt Storage**: Organize receipts in one secure place
- **Expense Tracking**: Automatic categorization and spending analysis
- **Warranty Management**: Track warranties and return policies
- **Smart Notifications**: Get reminders and special offers

## 🛠 Tech Stack

### Frontend
- React 18 + TypeScript + Vite
- Tailwind CSS + Shadcn/ui
- Framer Motion for animations
- React Router for navigation

### Backend
- Node.js + Express + MongoDB
- JWT authentication
- Winston logging
- SMS integration (Twilio, MSG91, Gupshup)

## 📦 Quick Start

### Prerequisites
- Node.js 18+
- MongoDB
- npm/yarn

### Installation & Setup

1. **Clone the repository**
```bash
git clone https://github.com/your-username/billbox.git
cd billbox
```

2. **Backend Setup**
```bash
cd backend
npm install
npm run dev
```

3. **Frontend Setup**
```bash
cd frontend
npm install
npm run dev
```

4. **Access the application**
- Frontend: http://localhost:5173
- Backend API: http://localhost:5050

## 🔧 Configuration

### Environment Variables

Create `.env` files in both frontend and backend directories:

**Backend `.env`:**
```env
PORT=5050
MONGODB_URI=mongodb://localhost:27017/billbox
JWT_SECRET=your-jwt-secret
SMS_MODE=mock
```

**Frontend `.env`:**
```env
VITE_API_URL=http://localhost:5050
```

## 🏗 Project Structure

```
billbox/
├── backend/                 # Node.js API server
│   ├── src/
│   │   ├── controllers/     # Route handlers
│   │   ├── middleware/      # Express middleware
│   │   ├── models/          # MongoDB models
│   │   ├── routes/          # API routes
│   │   ├── services/        # Business logic
│   │   └── utils/           # Helper functions
│   └── package.json
├── frontend/                # React application
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── pages/           # Page components
│   │   ├── contexts/        # React contexts
│   │   ├── hooks/           # Custom hooks
│   │   └── utils/           # Utility functions
│   └── package.json
└── README.md
```

## 🚀 Production Deployment

### Build for Production
**Database Migration:**
```bash
cd backend
npx prisma migrate dev --name init
npx prisma generate
```

### 2. Running the Application

**Start Backend:**
```bash
cd backend
npm install
npm run dev
# Server runs on http://localhost:5050
```

**Start Frontend:**
```bash
cd frontend
npm install
npm run dev
# App runs on http://localhost:8080
```

### 3. Environment Variables

**Frontend (.env):**
```env
VITE_API_BASE_URL=http://localhost:5050
```

**Backend (.env):**
```env
# Database Configuration (choose one)
DATABASE_URL="postgresql://username:password@host:port/database"  # For PostgreSQL
MONGODB_URI="mongodb+srv://username:password@cluster.mongodb.net/billbox"  # For MongoDB

# Authentication
JWT_SECRET="your-super-secret-jwt-key-here"

# AWS S3 Configuration (for bill storage)
AWS_ACCESS_KEY_ID="your-aws-access-key"
AWS_SECRET_ACCESS_KEY="your-aws-secret-key"
AWS_REGION="ap-south-1"
AWS_S3_BUCKET="your-billbox-bucket-name"
```

**Note:** The project currently uses MongoDB. For PostgreSQL setup, update the database configuration and run Prisma migrations.

## 🔐 Authentication Flow

**Custom JWT Authentication System:**

1. **User Registration/Login** → User enters credentials in custom forms
2. **Frontend Validation** → Client-side validation with React Hook Form + Zod
3. **API Authentication** → Backend validates credentials and generates JWT tokens
4. **Token Management** → Frontend stores JWT in localStorage with automatic refresh
5. **Role-Based Access** → System routes users based on role (Vendor/Customer)
6. **Vendor Onboarding** → New vendors redirected to registration form
7. **Dashboard Access** → Registered vendors access comprehensive dashboard

**Security Features:**
- JWT token-based authentication
- Automatic token refresh
- Role-based route protection
- Secure password handling
- Session management
- Multi-tenant data isolation

## 📋 API Endpoints

### Authentication
- `POST /auth/login` - User login with credentials
- `POST /auth/signup` - User registration
- `POST /auth/refresh` - Refresh JWT tokens
- `POST /auth/logout` - User logout

### Vendor Management
- `POST /api/vendor/register` - Register new vendor and store
- `GET /api/vendor/profile` - Get vendor profile information
- `PUT /api/vendor/profile` - Update vendor profile
- `GET /api/vendor/stores` - Get vendor's stores
- `POST /api/vendor/stores` - Add new store

### Customer Management
- `GET /api/vendor/customers` - Get customer list with filtering
- `POST /api/vendor/customers` - Add new customer
- `GET /api/vendor/customers/:id` - Get customer details
- `PUT /api/vendor/customers/:id` - Update customer information

### Campaign Management
- `GET /api/vendor/campaigns` - Get campaign history
- `POST /api/vendor/campaigns/send` - Send new campaign
- `GET /api/vendor/templates` - Get campaign templates
- `POST /api/vendor/templates` - Save new template

### Analytics & Reports
- `GET /api/vendor/analytics/dashboard` - Get dashboard metrics
- `GET /api/vendor/analytics/revenue` - Get revenue analytics
- `GET /api/vendor/analytics/customers` - Get customer analytics
- `GET /api/vendor/reports/export` - Export data as CSV

## 🎯 Key Features Implemented

### Vendor Dashboard Sections
1. **Dashboard Analytics** - KPIs, revenue charts, customer insights
2. **Reports** - Revenue analytics, time-based filtering, export functionality
3. **Stores Management** - Multi-store operations, performance tracking
4. **Billing** - Subscription management, usage monitoring, payment history
5. **Campaigns** - Multi-channel marketing with templates and scheduling

### Customer Management System
- **Customer database** with 50+ mock customers for testing
- **Advanced search and filtering** by name, email, phone, customer type
- **Customer segmentation** (High Spender >₹25k, Premium >₹10k, Regular, New)
- **Export functionality** with CSV download
- **Customer insights** with spending patterns and purchase history
- **WhatsApp integration** for direct customer communication

### Campaign Management Features
- **Template library** with 15+ pre-built marketing templates
- **Multi-channel delivery** (WhatsApp, SMS, Email)
- **Campaign scheduling** with date/time selection
- **Customer targeting** with segmentation options
- **Template customization** with dynamic content
- **Campaign history** and performance tracking
- **Success animations** with professional spark effects

### Form Validation & UX
- **Comprehensive form validation** with inline error display
- **Phone number validation** (10 digits)
- **Email format validation**
- **Required field validation**
- **Real-time validation feedback**
- **Professional UI animations** and transitions

## 🚨 Important Notes

1. **Development Mode**: Currently using mock data for testing and demonstration
2. **CORS Setup**: Backend configured to allow requests from `http://localhost:8080`
3. **Token Storage**: JWT tokens stored in localStorage with automatic refresh
4. **Error Handling**: Comprehensive error handling for network issues and validation failures
5. **Responsive Design**: Fully responsive UI optimized for desktop and mobile
6. **Data Security**: Multi-tenant architecture with vendor-specific data isolation
7. **Performance**: Optimized with lazy loading and efficient state management

## 🔄 Development Workflow

1. **Authentication** → Test custom login/signup flow
2. **Registration** → Test vendor registration form with validation
3. **Dashboard Navigation** → Test all 5 dashboard sections with mock data
4. **Customer Management** → Test search, filtering, and export functionality
5. **Campaign System** → Test template selection, multi-channel delivery
6. **Analytics** → Verify charts, KPIs, and data visualization
7. **API Integration** → Ready for backend integration with documented endpoints

## 🚀 Current Status

### ✅ Completed Features
- Complete vendor dashboard with 5 functional sections
- Customer management system with advanced filtering
- Campaign management with template library
- Multi-store management interface
- Billing and subscription management
- Comprehensive analytics and reporting
- Professional UI/UX with animations
- Form validation and error handling
- Responsive design for all devices

### 🔄 In Progress
- Backend API integration for real data
- Database schema implementation
- Production deployment setup

### 📋 Future Enhancements
- Real-time notifications
- Advanced analytics with ML insights
- Mobile app development
- Third-party integrations (payment gateways, etc.)
- Advanced campaign automation

## 📞 Support

For issues related to:
- **Authentication**: Check JWT token configuration and user credentials
- **Database**: Verify Prisma schema and database connection
- **Frontend**: Check browser console for errors
- **Backend**: Check server logs for API errors
