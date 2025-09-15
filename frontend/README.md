# BillBox Customer PWA

A modern, Gen-Z focused Progressive Web App for digital receipt management and expense tracking.

## 🚀 Features

### Core Features
- **Digital Bill Vault** - Store and organize digital receipts with timeline/grid views
- **Expense Dashboard** - AI-powered insights with KPIs, charts, and budgeting
- **Smart Alerts** - Positive nudges and budget notifications
- **Loyalty & Rewards** - Gamified points system with spin wheel and badges
- **Eco Impact Tracking** - Environmental impact visualization and community challenges
- **PWA Support** - Offline functionality, push notifications, and app-like experience

### Technical Features
- **Role Toggle** - Seamless switching between Vendor and Customer experiences
- **OTP Authentication** - Secure phone number-based authentication
- **Responsive Design** - Mobile-first approach with desktop optimization
- **Dark Mode** - Gen-Z focused dark theme with neon gradients
- **Micro-interactions** - Delightful animations and feedback

## 🛠 Tech Stack

- **Frontend**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS + Shadcn/ui components
- **State Management**: React Context + React Query (planned)
- **Forms**: React Hook Form + Zod validation
- **Charts**: Recharts for data visualization
- **Animations**: Framer Motion for micro-interactions
- **PWA**: Service Worker + Web App Manifest
- **Icons**: Lucide React

## 📱 Customer Pages

### Authentication
- `/customer` - Landing page with hero section and features
- `/customer/auth` - OTP-based authentication flow

### Main App (Protected Routes)
- `/customer/dashboard` - Expense analytics and KPIs
- `/customer/bills` - Bill vault with search and filters
- `/customer/rewards` - Loyalty points, badges, and gamification
- `/customer/eco-impact` - Environmental impact tracking

## 🎨 Design System

### Theme
- **Primary Colors**: Cyan (#06b6d4) to Purple (#8b5cf6) gradients
- **Background**: Dark gradients (black to gray-900)
- **Cards**: Glassmorphism with backdrop blur
- **Typography**: Clean, modern fonts with gradient text effects

### Components
- **KPI Cards** - Animated metric displays with trend indicators
- **Bill Cards** - Rich bill information with actions
- **Reward Cards** - Gamified reward display with claim functionality
- **Smart Alerts** - Contextual notifications with actions
- **Eco Counters** - Animated environmental impact metrics

## 🔧 Development

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation
```bash
cd frontend
npm install
```

### Development Server
```bash
npm run dev
```

### Build for Production
```bash
npm run build
```

### PWA Testing
```bash
npm run preview
```

## 📦 Project Structure

```
src/
├── components/
│   ├── ui/           # Reusable UI components
│   └── layout/       # Layout components (navbar, etc.)
├── pages/
│   └── customer/     # Customer-specific pages
├── contexts/         # React contexts for state management
├── hooks/            # Custom React hooks
├── lib/              # Utility libraries and configurations
├── services/         # API services and mock data
└── types/            # TypeScript type definitions
```

## 🌟 Key Features Implementation

### PWA Support
- Service Worker for offline functionality
- Web App Manifest for installation
- Push notifications support
- Background sync for data updates

### Gamification
- Points system with level progression
- Badge collection and achievements
- Spin wheel for random rewards
- Leaderboards and community challenges

### Smart Analytics
- AI-powered spending insights
- Budget tracking and alerts
- Category-wise expense breakdown
- Monthly trend analysis

### Eco Impact
- Paper savings calculation
- Environmental impact visualization
- Community goals and challenges
- Eco-friendly tips and suggestions

## 🔐 Authentication Flow

1. User enters phone number
2. OTP sent via SMS (multiple provider support)
3. OTP verification with rate limiting
4. JWT token storage and session management
5. Role-based access control

## 📊 Mock Data

The app currently uses mock data for development:
- Sample bills and transactions
- Analytics and insights data
- Rewards and loyalty information
- Eco impact metrics

## 🚀 Deployment

The app is configured for easy deployment to:
- Netlify (with PWA support)
- Vercel
- Any static hosting service

## 🔮 Future Enhancements

- Real-time notifications
- Social sharing features
- Advanced AI insights
- Multi-language support
- Accessibility improvements
- Performance optimizations

## 🤝 Contributing

1. Follow the existing code style and patterns
2. Use TypeScript for all new code
3. Add proper error handling and loading states
4. Test PWA functionality across devices
5. Maintain responsive design principles

## 📄 License

This project is part of the BillBox platform ecosystem.
