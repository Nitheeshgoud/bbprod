# BillBox Customer PWA Testing Guide

## 🚀 Quick Start

### Prerequisites
- Frontend running on: `http://localhost:8081`
- Backend running on: `http://localhost:5050`
- MongoDB connected and ready

### Demo Credentials
- **Demo Phone Numbers**: `+911234567890`, `+919876543210`, `+918888888888`
- **Demo OTP**: `123456` (always works for demo numbers)
- **Real Phone Numbers**: Use your actual number for real SMS testing

## 📱 Testing Flow

### 1. Landing Page (`/customer`)
**What to Test:**
- [ ] Hero section with neon gradients loads properly
- [ ] Feature cards display with animations
- [ ] "Get Started" button navigates to auth
- [ ] Role toggle in navbar works (Vendor ↔ Customer)
- [ ] Responsive design on mobile/desktop

**Expected Behavior:**
- Smooth animations on scroll
- Gradient backgrounds render correctly
- Navigation is intuitive

### 2. Authentication (`/customer/auth`)
**What to Test:**
- [ ] Phone number input validation
- [ ] OTP sending with demo numbers
- [ ] OTP verification (use `123456` for demo)
- [ ] Resend OTP functionality with cooldown
- [ ] Error handling for invalid OTP
- [ ] Success redirect to dashboard

**Demo Flow:**
1. Enter `+911234567890`
2. Click "Send OTP"
3. Enter `123456`
4. Should redirect to `/customer/dashboard`

### 3. Dashboard (`/customer/dashboard`)
**What to Test:**
- [ ] KPI cards load with animations
- [ ] Charts render properly (Recharts)
- [ ] Smart nudges display at top
- [ ] Period selector (week/month/year) works
- [ ] Budget alerts show when applicable
- [ ] AI insights section displays
- [ ] Export functionality

**Expected Data:**
- Mock spending data with trends
- Category breakdowns
- Budget usage percentages
- AI-powered insights

### 4. Bill Vault (`/customer/bills`)
**What to Test:**
- [ ] Grid/List view toggle works
- [ ] Search functionality filters bills
- [ ] Category filters work properly
- [ ] Date range picker functions
- [ ] Sort options change order
- [ ] Bill cards display correctly
- [ ] PDF download buttons (mock)
- [ ] Share functionality

**Mock Data:**
- 20+ sample bills across categories
- Various stores and amounts
- Different dates and statuses

### 5. Rewards (`/customer/rewards`)
**What to Test:**
- [ ] Loyalty stats display correctly
- [ ] Level progress bar animates
- [ ] Available rewards show claim buttons
- [ ] Spin wheel functionality works
- [ ] Badge collection displays
- [ ] Leaderboard shows rankings
- [ ] Reward claiming triggers confetti

**Gamification Features:**
- Points system with levels
- Badge achievements
- Spin wheel with random rewards
- Community leaderboard

### 6. Eco Impact (`/customer/eco-impact`)
**What to Test:**
- [ ] Animated counters work properly
- [ ] Monthly trend chart displays
- [ ] Community impact stats
- [ ] Eco challenges show progress
- [ ] Challenge joining functionality
- [ ] Eco tips display correctly
- [ ] Share impact feature

**Environmental Metrics:**
- Paper saved calculations
- Trees saved counter
- Carbon footprint reduction
- Water conservation metrics

## 🔧 PWA Features Testing

### Installation
**What to Test:**
- [ ] Install prompt appears (may need to wait)
- [ ] "Add to Home Screen" works on mobile
- [ ] App icon appears correctly
- [ ] Standalone mode launches properly

### Offline Functionality
**What to Test:**
- [ ] Service worker registers successfully
- [ ] Cached pages load offline
- [ ] Background sync queues actions
- [ ] Push notifications (if enabled)

### Performance
**What to Test:**
- [ ] Fast loading times
- [ ] Smooth animations
- [ ] Responsive interactions
- [ ] Memory usage reasonable

## 🧪 Backend Integration Testing

### OTP Flow
```bash
# Test OTP sending
curl -X POST http://localhost:5050/api/auth/send-otp \
  -H "Content-Type: application/json" \
  -d '{"phoneNumber": "+911234567890"}'

# Test OTP verification
curl -X POST http://localhost:5050/api/auth/verify-otp \
  -H "Content-Type: application/json" \
  -d '{"phoneNumber": "+911234567890", "otp": "123456"}'
```

### Health Check
```bash
curl http://localhost:5050/health
```

## 🐛 Common Issues & Solutions

### Frontend Issues
- **Blank page**: Check console for errors, ensure all imports are correct
- **Styles not loading**: Verify Tailwind CSS is working
- **Charts not rendering**: Check Recharts compatibility
- **PWA not installing**: Ensure HTTPS or localhost, check manifest

### Backend Issues
- **Port conflicts**: Kill existing processes with `pkill -f "node src/server.js"`
- **MongoDB connection**: Verify connection string in `.env`
- **SMS not working**: Check SMS provider configuration
- **CORS errors**: Ensure frontend URL is in CORS whitelist

### Integration Issues
- **API calls failing**: Check network tab, verify endpoints
- **Authentication not persisting**: Check localStorage and JWT handling
- **Mock data not loading**: Verify mock API service functions

## 📊 Performance Benchmarks

### Target Metrics
- **First Contentful Paint**: < 1.5s
- **Largest Contentful Paint**: < 2.5s
- **Cumulative Layout Shift**: < 0.1
- **First Input Delay**: < 100ms

### PWA Score
- **Performance**: 90+
- **Accessibility**: 90+
- **Best Practices**: 90+
- **SEO**: 80+
- **PWA**: 100

## 🔍 Browser Testing

### Recommended Browsers
- [ ] Chrome (latest) - Primary target
- [ ] Safari (iOS/macOS) - PWA support
- [ ] Firefox (latest) - Web standards
- [ ] Edge (latest) - Windows users

### Mobile Testing
- [ ] iOS Safari - PWA installation
- [ ] Android Chrome - Native-like experience
- [ ] Responsive breakpoints
- [ ] Touch interactions

## 🚀 Deployment Testing

### Pre-deployment Checklist
- [ ] All environment variables configured
- [ ] Build process completes successfully
- [ ] Service worker generates correctly
- [ ] Manifest file is valid
- [ ] All routes work in production build

### Production URLs
- Frontend: TBD (Netlify/Vercel)
- Backend: TBD (Railway/Render)
- Database: MongoDB Atlas (connected)

## 📝 Test Results Template

```markdown
## Test Session: [Date]

### Environment
- Frontend: http://localhost:8081
- Backend: http://localhost:5050
- Browser: [Browser Name/Version]
- Device: [Desktop/Mobile]

### Results
- [ ] Landing Page: ✅/❌
- [ ] Authentication: ✅/❌
- [ ] Dashboard: ✅/❌
- [ ] Bill Vault: ✅/❌
- [ ] Rewards: ✅/❌
- [ ] Eco Impact: ✅/❌
- [ ] PWA Features: ✅/❌

### Issues Found
1. [Issue description]
2. [Issue description]

### Notes
[Additional observations]
```

## 🎯 Success Criteria

The BillBox Customer PWA is ready for production when:
- ✅ All core features work without errors
- ✅ PWA installation and offline functionality work
- ✅ Backend integration is seamless
- ✅ Performance meets target benchmarks
- ✅ Mobile experience is native-like
- ✅ Accessibility standards are met
- ✅ Cross-browser compatibility confirmed
