// Core Types for Hogle AI Social Media Agent

// User and Authentication
export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  subscriptionTier: SubscriptionTier;
  createdAt: Date;
  updatedAt: Date;
}

export type SubscriptionTier = 'free' | 'basic' | 'pro' | 'enterprise';

// Social Media Platforms
export type SocialPlatform = 'x' | 'tiktok' | 'instagram' | 'base';

export interface SocialMediaAccount {
  id: string;
  userId: string;
  platform: SocialPlatform;
  username: string;
  accessToken?: string;
  refreshToken?: string;
  isConnected: boolean;
  connectedAt: Date;
  lastSyncAt?: Date;
}

// Hog Agent (AI Avatar)
export interface HogAgent {
  id: string;
  userId: string;
  name: string;
  personality: AgentPersonality;
  trainingData: TrainingData[];
  isActive: boolean;
  createdAt: Date;
  lastTrainedAt?: Date;
}

export interface AgentPersonality {
  tone: string; // e.g., "professional", "casual", "humorous"
  interests: string[];
  writingStyle: string;
  engagementStyle: 'active' | 'moderate' | 'passive';
  customPrompts: string[];
}

export interface TrainingData {
  id: string;
  type: 'post' | 'comment' | 'style-guide';
  content: string;
  metadata?: Record<string, any>;
  createdAt: Date;
}

// Content Management
export interface ContentPost {
  id: string;
  userId: string;
  title?: string;
  content: string;
  mediaUrl?: string;
  mediaType?: 'video' | 'image' | 'text';
  platforms: SocialPlatform[];
  scheduledFor?: Date;
  status: ContentStatus;
  createdAt: Date;
  publishedAt?: Date;
}

export type ContentStatus = 'draft' | 'scheduled' | 'published' | 'failed';

export interface UploadOptions {
  platforms: SocialPlatform[];
  caption?: string;
  hashtags?: string[];
  scheduledTime?: Date;
  autoOptimize: boolean;
}

// Analytics
export interface AnalyticsData {
  userId: string;
  platform: SocialPlatform;
  period: 'day' | 'week' | 'month' | 'year';
  metrics: PlatformMetrics;
  insights: Insight[];
  generatedAt: Date;
}

export interface PlatformMetrics {
  followers: number;
  followersGrowth: number;
  engagement: number;
  engagementRate: number;
  impressions: number;
  reach: number;
  posts: number;
  topContent: TopContent[];
}

export interface TopContent {
  id: string;
  type: 'post' | 'video' | 'reel';
  url: string;
  engagement: number;
  impressions: number;
}

export interface Insight {
  type: 'growth' | 'engagement' | 'content' | 'audience';
  title: string;
  description: string;
  priority: 'low' | 'medium' | 'high';
  actionable: boolean;
  recommendation?: string;
}

// Strategy & Recommendations
export interface ContentStrategy {
  id: string;
  userId: string;
  platform: SocialPlatform;
  recommendations: Recommendation[];
  optimalPostingTimes: Date[];
  contentIdeas: ContentIdea[];
  targetAudience: AudienceInsight;
  generatedAt: Date;
}

export interface Recommendation {
  category: 'content' | 'timing' | 'engagement' | 'growth';
  title: string;
  description: string;
  impact: 'low' | 'medium' | 'high';
  effort: 'low' | 'medium' | 'high';
}

export interface ContentIdea {
  id: string;
  title: string;
  description: string;
  platform: SocialPlatform[];
  trendScore: number;
  hashtags: string[];
}

export interface AudienceInsight {
  demographics: {
    ageGroups: Record<string, number>;
    locations: Record<string, number>;
    interests: string[];
  };
  behavior: {
    activeHours: number[];
    activeDays: string[];
    contentPreferences: string[];
  };
}

// Blockchain Integration (for future Base integration)
export interface TokenStaking {
  userId: string;
  amount: number;
  stakedAt: Date;
  unlockDate: Date;
  unlockedFeatures: string[];
  rewardRate: number;
}

export interface WalletConnection {
  userId: string;
  address: string;
  chainId: number;
  isConnected: boolean;
  balance?: number;
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// Engagement Activities
export interface EngagementActivity {
  id: string;
  agentId: string;
  platform: SocialPlatform;
  type: 'comment' | 'like' | 'share' | 'follow';
  targetUser: string;
  content?: string;
  timestamp: Date;
  status: 'pending' | 'completed' | 'failed';
}

// Subscription Plans
export interface SubscriptionPlan {
  tier: SubscriptionTier;
  name: string;
  price: number;
  features: string[];
  limits: {
    platforms: number;
    postsPerMonth: number;
    agentEngagements: number;
    analyticsHistory: number; // days
    advancedFeatures: boolean;
  };
}

