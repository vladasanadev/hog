import { createClient } from './supabase/server';
import type { User } from '@/types';

/**
 * Get user profile from database
 */
export async function getUserProfile(userId: string) {
  const supabase = await createClient();
  
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .single();
  
  if (error) throw error;
  return data as User;
}

/**
 * Update user profile
 */
export async function updateUserProfile(userId: string, updates: Partial<User>) {
  const supabase = await createClient();
  
  const { data, error } = await supabase
    .from('profiles')
    .update(updates)
    .eq('id', userId)
    .select()
    .single();
  
  if (error) throw error;
  return data;
}

/**
 * Get user's social media accounts
 */
export async function getSocialMediaAccounts(userId: string) {
  const supabase = await createClient();
  
  const { data, error } = await supabase
    .from('social_media_accounts')
    .select('*')
    .eq('user_id', userId);
  
  if (error) throw error;
  return data;
}

/**
 * Connect social media account
 */
export async function connectSocialAccount(
  userId: string,
  platform: string,
  username: string,
  accessToken: string,
  refreshToken?: string
) {
  const supabase = await createClient();
  
  const { data, error } = await supabase
    .from('social_media_accounts')
    .upsert({
      user_id: userId,
      platform,
      username,
      access_token: accessToken,
      refresh_token: refreshToken,
      is_connected: true,
      connected_at: new Date().toISOString(),
    })
    .select()
    .single();
  
  if (error) throw error;
  return data;
}

/**
 * Get user's Hog agent
 */
export async function getHogAgent(userId: string) {
  const supabase = await createClient();
  
  const { data, error } = await supabase
    .from('hog_agents')
    .select('*')
    .eq('user_id', userId)
    .single();
  
  if (error) throw error;
  return data;
}

/**
 * Update Hog agent
 */
export async function updateHogAgent(userId: string, updates: any) {
  const supabase = await createClient();
  
  const { data, error } = await supabase
    .from('hog_agents')
    .update(updates)
    .eq('user_id', userId)
    .select()
    .single();
  
  if (error) throw error;
  return data;
}

/**
 * Get user's content posts
 */
export async function getContentPosts(userId: string, limit = 20) {
  const supabase = await createClient();
  
  const { data, error } = await supabase
    .from('content_posts')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
    .limit(limit);
  
  if (error) throw error;
  return data;
}

/**
 * Create content post
 */
export async function createContentPost(userId: string, post: any) {
  const supabase = await createClient();
  
  const { data, error } = await supabase
    .from('content_posts')
    .insert({
      user_id: userId,
      ...post,
    })
    .select()
    .single();
  
  if (error) throw error;
  return data;
}

/**
 * Get engagement activities for an agent
 */
export async function getEngagementActivities(agentId: string, limit = 50) {
  const supabase = await createClient();
  
  const { data, error } = await supabase
    .from('engagement_activities')
    .select('*')
    .eq('agent_id', agentId)
    .order('timestamp', { ascending: false })
    .limit(limit);
  
  if (error) throw error;
  return data;
}

