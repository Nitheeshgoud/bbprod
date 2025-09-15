// App configuration and feature flags

import { FeatureFlags, AppConfig } from '@/types/customer';

export const featureFlags: FeatureFlags = {
  rewards: true,
  leaderboard: true,
  storyMode: true,
  aiInsights: true,
  ecoTracking: true,
  socialSharing: true,
  budgetAlerts: true,
  spinWheel: true,
};

export const appConfig: AppConfig = {
  features: featureFlags,
  limits: {
    maxBillsPerPage: 20,
    maxFileSize: 10 * 1024 * 1024, // 10MB
    maxCategories: 10,
  },
  rewards: {
    pointsPerRupee: 1,
    bonusMultipliers: {
      food: 1.2,
      shopping: 1.0,
      health: 1.5,
      travel: 1.1,
      utilities: 1.0,
      entertainment: 1.1,
      education: 1.3,
      groceries: 1.2,
      fuel: 1.0,
      other: 1.0,
    },
    spinWheelCooldown: 24, // hours
  },
  eco: {
    gramsPerReceipt: 4.5, // average paper receipt weight
    receiptsPerTree: 8333, // approximate receipts saved per tree
    co2PerReceipt: 0.006, // kg CO2 per receipt
  },
};

export const apiConfig = {
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5050/api',
  timeout: 10000,
  retries: 3,
};

export const storageKeys = {
  authTokens: 'billbox_auth_tokens',
  userPreferences: 'billbox_user_preferences',
  userRole: 'billbox_user_role',
  themeMode: 'billbox_theme_mode',
  onboardingComplete: 'billbox_onboarding_complete',
  lastSpinTime: 'billbox_last_spin_time',
  dismissedNudges: 'billbox_dismissed_nudges',
} as const;

export const routes = {
  // Public routes
  home: '/',
  
  // Customer routes
  customer: {
    landing: '/customer',
    auth: {
      login: '/customer/auth/login',
      verify: '/customer/auth/verify',
    },
    dashboard: '/customer/dashboard',
    bills: {
      list: '/customer/bills',
      detail: (id: string) => `/customer/bills/${id}`,
    },
    rewards: '/customer/rewards',
    impact: '/customer/impact',
    settings: '/customer/settings',
    profile: '/customer/profile',
  },
  
  // Vendor routes (existing)
  vendor: {
    dashboard: '/vendor-dashboard',
    registration: '/vendor/registration',
  },
  
  // Shared routes
  privacy: '/privacy-policy',
  terms: '/terms-of-service',
  support: '/support',
} as const;

export const defaultBudgets = {
  food: 5000,
  shopping: 3000,
  health: 2000,
  travel: 2000,
  utilities: 3000,
  entertainment: 1500,
  education: 1000,
  groceries: 4000,
  fuel: 2500,
  other: 1000,
};

export const nudgeMessages = {
  health: [
    "💪 Hey {name}, you invested ₹{amount} in your health this month—keep building a stronger you!",
    "🏃‍♀️ Health is wealth! ₹{amount} spent on wellness this month. You're crushing it!",
    "💚 Your health journey: ₹{amount} invested. Every step counts!",
  ],
  food: [
    "🍔 You enjoyed meals worth ₹{amount}. Maybe try a home cook day? 😉",
    "🍕 Food adventures: ₹{amount} this month. Time for some home cooking magic?",
    "🥗 Tasty spending: ₹{amount}. How about exploring some healthy recipes?",
  ],
  shopping: [
    "👗 Fashion upgrade! ₹{amount} this month—slay mode ON 🔥",
    "🛍️ Shopping spree: ₹{amount}. You've got great taste!",
    "✨ Style investment: ₹{amount}. Looking fabulous has a price!",
  ],
  savings: [
    "🎉 You spent {percent}% less than last month. Smart moves!",
    "💰 Savings superstar! You're {percent}% under budget this month!",
    "🏆 Budget boss! {percent}% savings this month. Keep it up!",
  ],
  eco: [
    "🌱 You've saved {trees} trees this month. Planet Earth says thanks!",
    "♻️ Eco warrior! {receipts} digital receipts = {co2}kg CO₂ saved!",
    "🌍 Green champion: {trees} trees saved through digital receipts!",
  ],
};

export const badgeDefinitions = [
  {
    id: 'first_bill',
    name: 'First Steps',
    description: 'Received your first digital bill',
    emoji: '🎯',
    rarity: 'common' as const,
    requirement: { type: 'bills_count', value: 1 },
  },
  {
    id: 'budget_master',
    name: 'Budget Master',
    description: 'Stayed under budget for 3 consecutive months',
    emoji: '💰',
    rarity: 'rare' as const,
    requirement: { type: 'budget_streak', value: 3 },
  },
  {
    id: 'eco_hero',
    name: 'Eco Hero',
    description: 'Saved 100 paper receipts',
    emoji: '🌱',
    rarity: 'epic' as const,
    requirement: { type: 'receipts_saved', value: 100 },
  },
  {
    id: 'loyalty_legend',
    name: 'Loyalty Legend',
    description: 'Earned 10,000 loyalty points',
    emoji: '⭐',
    rarity: 'legendary' as const,
    requirement: { type: 'points_earned', value: 10000 },
  },
  {
    id: 'health_champion',
    name: 'Health Champion',
    description: 'Spent ₹5000+ on health in a month',
    emoji: '💪',
    rarity: 'rare' as const,
    requirement: { type: 'category_spend', category: 'health', value: 5000 },
  },
  {
    id: 'smart_saver',
    name: 'Smart Saver',
    description: 'Reduced spending by 20% compared to last month',
    emoji: '🧠',
    rarity: 'epic' as const,
    requirement: { type: 'spending_reduction', value: 20 },
  },
];

export const spinWheelRewards = [
  { type: 'points', value: 100, weight: 30, emoji: '⭐' },
  { type: 'points', value: 250, weight: 20, emoji: '🌟' },
  { type: 'points', value: 500, weight: 10, emoji: '✨' },
  { type: 'coupon', value: 50, weight: 15, emoji: '🎫' },
  { type: 'coupon', value: 100, weight: 10, emoji: '🎟️' },
  { type: 'cashback', value: 25, weight: 8, emoji: '💰' },
  { type: 'cashback', value: 50, weight: 5, emoji: '💸' },
  { type: 'none', value: 0, weight: 2, emoji: '😅' },
] as const;
