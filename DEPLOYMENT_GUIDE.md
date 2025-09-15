# BillBox Customer PWA Deployment Guide

## 🚀 Production Deployment

### Frontend Deployment (Netlify/Vercel)

#### Netlify Deployment
```bash
# Build the project
cd frontend
npm run build

# Deploy to Netlify
npx netlify-cli deploy --prod --dir=dist
```

**Netlify Configuration (`netlify.toml`):**
```toml
[build]
  publish = "dist"
  command = "npm run build"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200

[build.environment]
  VITE_API_BASE_URL = "https://your-backend-url.com"
  VITE_VAPID_PUBLIC_KEY = "your-vapid-key"

[[headers]]
  for = "/sw.js"
  [headers.values]
    Cache-Control = "no-cache"

[[headers]]
  for = "/manifest.json"
  [headers.values]
    Content-Type = "application/manifest+json"
```

#### Vercel Deployment
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
cd frontend
vercel --prod
```

**Vercel Configuration (`vercel.json`):**
```json
{
  "builds": [
    {
      "src": "package.json",
      "use": "@vercel/static-build",
      "config": {
        "distDir": "dist"
      }
    }
  ],
  "routes": [
    {
      "src": "/sw.js",
      "headers": {
        "Cache-Control": "no-cache"
      }
    },
    {
      "src": "/(.*)",
      "dest": "/index.html"
    }
  ]
}
```

### Backend Deployment (Railway/Render)

#### Railway Deployment
```bash
# Install Railway CLI
npm install -g @railway/cli

# Login and deploy
cd backend
railway login
railway init
railway up
```

**Railway Configuration:**
- Environment: Node.js
- Build Command: `npm install`
- Start Command: `npm start`
- Port: 5050

#### Render Deployment
1. Connect GitHub repository
2. Select backend folder
3. Configure environment variables
4. Deploy with auto-deploy enabled

**Render Configuration:**
- Environment: Node.js
- Build Command: `npm install`
- Start Command: `npm start`
- Port: 5050

### Environment Variables

#### Frontend (.env.production)
```env
VITE_API_BASE_URL=https://your-backend-url.com
VITE_VAPID_PUBLIC_KEY=your-vapid-public-key
VITE_APP_VERSION=1.0.0
```

#### Backend (.env.production)
```env
NODE_ENV=production
PORT=5050
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/billbox
JWT_SECRET=your-super-secure-jwt-secret
JWT_REFRESH_SECRET=your-super-secure-refresh-secret

# SMS Configuration
SMS_MODE=gupshup
GUPSHUP_USERNAME=your-username
GUPSHUP_PASSWORD=your-password
GUPSHUP_SENDER_ID=your-sender-id
GUPSHUP_PE_ID=your-pe-id
GUPSHUP_TEMPLATE_ID=your-template-id

# CORS Origins
CORS_ORIGINS=https://your-frontend-url.com,https://your-domain.com
```

## 🔧 Build Optimization

### Frontend Build
```bash
cd frontend

# Install dependencies
npm ci --production

# Build with optimizations
npm run build

# Preview build locally
npm run preview
```

### Backend Optimization
```bash
cd backend

# Install production dependencies only
npm ci --production

# Optional: Use PM2 for process management
npm install -g pm2
pm2 start src/server.js --name "billbox-api"
```

## 📱 PWA Deployment Checklist

### Pre-deployment
- [ ] Service worker builds correctly
- [ ] Manifest.json is valid
- [ ] Icons are optimized (192x192, 512x512)
- [ ] HTTPS is configured
- [ ] All routes work in production build

### Post-deployment
- [ ] PWA installability works
- [ ] Offline functionality tested
- [ ] Push notifications configured
- [ ] Performance audit passes
- [ ] Lighthouse PWA score is 100

## 🌐 Domain Configuration

### Custom Domain Setup
1. **Purchase domain** (e.g., billbox-customer.com)
2. **Configure DNS** to point to deployment platform
3. **Setup SSL certificate** (automatic with Netlify/Vercel)
4. **Update CORS origins** in backend
5. **Update API base URL** in frontend

### Subdomain Strategy
- `app.billbox.com` - Customer PWA
- `vendor.billbox.com` - Vendor dashboard
- `api.billbox.com` - Backend API

## 🔒 Security Configuration

### HTTPS Requirements
- PWA requires HTTPS for service workers
- Use Let's Encrypt certificates (free)
- Configure HSTS headers
- Enable secure cookies

### Content Security Policy
```html
<meta http-equiv="Content-Security-Policy" content="
  default-src 'self';
  script-src 'self' 'unsafe-inline';
  style-src 'self' 'unsafe-inline';
  img-src 'self' data: https:;
  connect-src 'self' https://api.billbox.com;
  manifest-src 'self';
">
```

## 📊 Monitoring & Analytics

### Performance Monitoring
- **Google Analytics 4** for user behavior
- **Sentry** for error tracking
- **Lighthouse CI** for performance monitoring
- **Web Vitals** tracking

### Backend Monitoring
- **Winston** logging (already configured)
- **Health check endpoints** (already implemented)
- **Database connection monitoring**
- **API response time tracking**

## 🔄 CI/CD Pipeline

### GitHub Actions Workflow
```yaml
name: Deploy BillBox PWA

on:
  push:
    branches: [main]

jobs:
  deploy-frontend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: cd frontend && npm ci
      - run: cd frontend && npm run build
      - run: cd frontend && npm run test
      - uses: netlify/actions/cli@master
        with:
          args: deploy --prod --dir=frontend/dist
        env:
          NETLIFY_AUTH_TOKEN: ${{ secrets.NETLIFY_AUTH_TOKEN }}
          NETLIFY_SITE_ID: ${{ secrets.NETLIFY_SITE_ID }}

  deploy-backend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: cd backend && npm ci
      - run: cd backend && npm test
      - uses: railway/cli@v1
        with:
          command: up
        env:
          RAILWAY_TOKEN: ${{ secrets.RAILWAY_TOKEN }}
```

## 🧪 Production Testing

### Smoke Tests
```bash
# Test API health
curl https://api.billbox.com/health

# Test PWA installation
# Visit https://app.billbox.com in Chrome
# Check for install prompt

# Test offline functionality
# Disable network in DevTools
# Navigate between cached pages
```

### Load Testing
```bash
# Install artillery
npm install -g artillery

# Create load test config
artillery quick --count 100 --num 10 https://api.billbox.com/health
```

## 📱 Mobile App Store Submission

### PWA to App Store (Optional)
Using **PWABuilder** or **Capacitor**:

1. **Generate app packages**
2. **Test on physical devices**
3. **Submit to app stores**
4. **Maintain PWA as primary distribution**

## 🔧 Maintenance

### Regular Updates
- [ ] Dependency updates (monthly)
- [ ] Security patches (as needed)
- [ ] Performance optimizations
- [ ] Feature additions
- [ ] Bug fixes

### Monitoring Checklist
- [ ] Server uptime (99.9% target)
- [ ] API response times (<200ms)
- [ ] Error rates (<1%)
- [ ] PWA install rates
- [ ] User engagement metrics

## 🚀 Go-Live Checklist

### Final Verification
- [ ] All environment variables configured
- [ ] Database migrations completed
- [ ] SSL certificates active
- [ ] DNS propagation complete
- [ ] Monitoring systems active
- [ ] Backup systems configured
- [ ] Error tracking enabled
- [ ] Performance baselines established

### Launch Day
1. **Deploy backend** first
2. **Verify API endpoints** working
3. **Deploy frontend** with correct API URLs
4. **Test critical user flows**
5. **Monitor error rates** and performance
6. **Announce launch** to stakeholders

The BillBox Customer PWA is now ready for production deployment with enterprise-grade reliability and performance!
