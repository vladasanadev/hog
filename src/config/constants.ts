// Constants and Configuration

export const SUBSCRIPTION_PLANS = {
  free: {
    tier: 'free' as const,
    name: 'Free',
    price: 0,
    features: [
      'Connect 1 social media account',
      'Basic analytics (7 days)',
      'Manual content posting',
      '5 AI agent engagements/month',
    ],
    limits: {
      platforms: 1,
      postsPerMonth: 10,
      agentEngagements: 5,
      analyticsHistory: 7,
      advancedFeatures: false,
    },
  },
  basic: {
    tier: 'basic' as const,
    name: 'Basic',
    price: 29,
    features: [
      'Connect up to 3 platforms',
      'Basic analytics (30 days)',
      'Automated content scheduling',
      '50 AI agent engagements/month',
      'Content strategy suggestions',
    ],
    limits: {
      platforms: 3,
      postsPerMonth: 50,
      agentEngagements: 50,
      analyticsHistory: 30,
      advancedFeatures: false,
    },
  },
  pro: {
    tier: 'pro' as const,
    name: 'Pro',
    price: 99,
    features: [
      'Connect unlimited platforms',
      'Advanced analytics (90 days)',
      'Full automation suite',
      '200 AI agent engagements/month',
      'Personalized content strategies',
      'Priority support',
      'A/B testing',
    ],
    limits: {
      platforms: -1, // unlimited
      postsPerMonth: 200,
      agentEngagements: 200,
      analyticsHistory: 90,
      advancedFeatures: true,
    },
  },
  enterprise: {
    tier: 'enterprise' as const,
    name: 'Enterprise',
    price: 299,
    features: [
      'Everything in Pro',
      'Unlimited AI agent engagements',
      'Unlimited posts',
      'Full analytics history',
      'Dedicated account manager',
      'Custom integrations',
      'White-label options',
      'Advanced blockchain features',
    ],
    limits: {
      platforms: -1,
      postsPerMonth: -1, // unlimited
      agentEngagements: -1, // unlimited
      analyticsHistory: -1, // unlimited
      advancedFeatures: true,
    },
  },
};

export const SUPPORTED_PLATFORMS = {
  x: {
    name: 'X (Twitter)',
    icon: '𝕏',
    color: '#000000',
    maxVideoSize: 512 * 1024 * 1024, // 512MB
    maxVideoDuration: 140, // seconds
    supportsVideo: true,
  },
  tiktok: {
    name: 'TikTok',
    icon: '♪',
    color: '#000000',
    maxVideoSize: 287.6 * 1024 * 1024, // 287.6MB
    maxVideoDuration: 180, // seconds
    supportsVideo: true,
  },
  instagram: {
    name: 'Instagram',
    icon: '📷',
    color: '#E4405F',
    maxVideoSize: 100 * 1024 * 1024, // 100MB
    maxVideoDuration: 90, // seconds for reels
    supportsVideo: true,
  },
  base: {
    name: 'Base',
    icon: '🔵',
    color: '#0052FF',
    maxVideoSize: -1,
    maxVideoDuration: -1,
    supportsVideo: false,
  },
};

export const AGENT_PERSONALITIES = [
  { value: 'professional', label: 'Professional', description: 'Business-focused and formal' },
  { value: 'casual', label: 'Casual', description: 'Friendly and approachable' },
  { value: 'humorous', label: 'Humorous', description: 'Witty and entertaining' },
  { value: 'inspirational', label: 'Inspirational', description: 'Motivating and uplifting' },
  { value: 'educational', label: 'Educational', description: 'Informative and teaching-focused' },
];

export const ENGAGEMENT_STYLES = [
  { value: 'active', label: 'Active', description: 'Frequent engagement with followers' },
  { value: 'moderate', label: 'Moderate', description: 'Balanced engagement approach' },
  { value: 'passive', label: 'Passive', description: 'Minimal, strategic engagement' },
];

// API Routes
export const API_ROUTES = {
  // Auth
  AUTH_LOGIN: '/api/auth/login',
  AUTH_SIGNUP: '/api/auth/signup',
  AUTH_LOGOUT: '/api/auth/logout',
  
  // Social Media
  CONNECT_PLATFORM: '/api/social/connect',
  DISCONNECT_PLATFORM: '/api/social/disconnect',
  GET_ACCOUNTS: '/api/social/accounts',
  SYNC_ACCOUNT: '/api/social/sync',
  
  // Content
  CREATE_POST: '/api/content/create',
  UPLOAD_MEDIA: '/api/content/upload',
  SCHEDULE_POST: '/api/content/schedule',
  GET_POSTS: '/api/content/posts',
  
  // Agent
  CREATE_AGENT: '/api/agent/create',
  UPDATE_AGENT: '/api/agent/update',
  TRAIN_AGENT: '/api/agent/train',
  GET_AGENT: '/api/agent/get',
  AGENT_ENGAGE: '/api/agent/engage',
  
  // Analytics
  GET_ANALYTICS: '/api/analytics/get',
  GET_INSIGHTS: '/api/analytics/insights',
  GET_STRATEGY: '/api/analytics/strategy',
  
  // Blockchain
  CONNECT_WALLET: '/api/blockchain/connect',
  STAKE_TOKENS: '/api/blockchain/stake',
  GET_BALANCE: '/api/blockchain/balance',
};

export const FEATURE_FLAGS = {
  ENABLE_BASE_BLOCKCHAIN: false, // Enable when ready
  ENABLE_TOKEN_STAKING: false,
  ENABLE_AB_TESTING: false,
  ENABLE_ADVANCED_ANALYTICS: true,
};

