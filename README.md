# BillBox - Vendor Management Platform

A comprehensive SaaS platform for vendors to manage their business operations, including customer management, campaign marketing, business analytics, and multi-store operations.

## 🚀 Features

### Authentication & User Management
- **Custom authentication system** with JWT tokens
- **Role-based access control** (Vendor/Customer)
- **Secure login/signup flow** with form validation
- **Session management** with automatic token refresh

### Vendor Registration System
- **Complete vendor profile setup** with store information
- **Form validation** with inline error display
- **Business type categorization** (Grocery, Pharmacy, Electronics, etc.)
- **Store metadata collection** (address, phone, working hours, WhatsApp opt-in)
- **Automatic redirect logic** - new vendors go to registration, existing vendors go to dashboard

### Comprehensive Vendor Dashboard
- **Real-time business analytics** with interactive charts
- **Customer management system** with search, filtering, and export
- **Revenue tracking and KPI monitoring**
- **Multi-store management** with individual store performance
- **Subscription billing management** with usage tracking
- **Advanced campaign system** for customer communication

### Campaign Management
- **Multi-channel campaigns** (WhatsApp, SMS, Email)
- **Template library** with pre-built marketing messages
- **Campaign scheduling** and automation
- **Customer segmentation** and targeting
- **Real-time campaign analytics** and delivery tracking
- **Template customization** with dynamic content

### Customer Analytics
- **Customer insights dashboard** with spending patterns
- **Customer segmentation** (High Spender, Premium, Regular, New)
- **Purchase history tracking** and analytics
- **Customer lifetime value** calculations
- **Retention and churn analysis**

## 🛠️ Tech Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for fast development and building
- **Tailwind CSS** for styling
- **Radix UI** and **Shadcn/ui** for UI components
- **React Router DOM** for routing
- **Chart.js** and **Recharts** for data visualization
- **Framer Motion** for animations
- **React Hook Form** with **Zod** for form validation

### Backend
- **Node.js** with Express
- **Prisma ORM** for database operations
- **PostgreSQL** database
- **JWT** for API authentication
- **AWS SDK** for S3 integration

### Development Tools
- **ESLint** and **TypeScript** for code quality
- **Nodemon** for backend development
- **PostCSS** and **Autoprefixer** for CSS processing

## 📁 Project Structure

```
Sreethamgoud-BillBox-website-version1/
├── frontend/                 # React frontend application
│   ├── src/
│   │   ├── pages/           # Page components
│   │   │   ├── Index.tsx    # Landing page
│   │   │   ├── Login.tsx    # Login page
│   │   │   ├── Signup.tsx   # Signup page
│   │   │   ├── VendorRegistration.tsx # Vendor registration form
│   │   │   ├── VendorDashboard.tsx # Comprehensive vendor dashboard
│   │   │   └── CustomerDashboard.tsx # Customer dashboard
│   │   ├── components/      # Reusable UI components (70+ components)
│   │   │   ├── ui/          # Shadcn/ui components
│   │   │   └── ...          # Custom components
│   │   ├── contexts/        # React contexts for state management
│   │   ├── hooks/           # Custom React hooks
│   │   ├── services/        # API service functions
│   │   ├── utils/           # Utility functions
│   │   └── lib/             # Library configurations
│   ├── public/              # Static assets
│   └── package.json
├── backend/                  # Node.js backend API
│   ├── src/
│   │   ├── controllers/     # Business logic
│   │   ├── routes/          # API routes
│   │   ├── middleware/      # Authentication middleware
│   │   └── models/          # Database models
│   ├── prisma/              # Database schema and migrations
│   └── package.json
├── README.md
├── S3_INTEGRATION_GUIDE.md  # AWS S3 setup guide
└── .gitignore
```

## 🔧 Setup Instructions

### 1. Database Setup

**Database Options:**
The project supports both PostgreSQL (via Prisma) and MongoDB. Current setup uses MongoDB.

**Prisma Schema (PostgreSQL):**
- `Vendor` table: Stores vendor profile information (id, userId, fullName, phone, email, businessType, gstin)
- `Store` table: Stores store details with vendor relationship (id, vendorId, name, address, phone, type, whatsappOptIn, workingHours)
- `Bill` table: Stores bill information with S3 integration (id, storeId, vendorId, customerEmail, amount, filename, s3Key, metadata)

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
