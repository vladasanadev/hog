'use client';

import { useState } from 'react';
import Header from '@/components/layout/Header';
import Card, { StatCard } from '@/components/ui/Card';
import Button from '@/components/ui/Button';

export default function Analytics() {
  const [timeRange, setTimeRange] = useState<'7d' | '30d' | '90d'>('30d');
  const [selectedPlatform, setSelectedPlatform] = useState<'all' | 'x' | 'tiktok' | 'instagram'>('all');

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8 flex flex-col md:flex-row justify-between items-start md:items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Analytics</h1>
            <p className="text-gray-600 mt-2">Track your performance and get actionable insights</p>
          </div>
          
          <div className="flex space-x-3 mt-4 md:mt-0">
            <select
              value={selectedPlatform}
              onChange={(e) => setSelectedPlatform(e.target.value as any)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Platforms</option>
              <option value="x">X (Twitter)</option>
              <option value="tiktok">TikTok</option>
              <option value="instagram">Instagram</option>
            </select>
            
            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value as any)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            >
              <option value="7d">Last 7 days</option>
              <option value="30d">Last 30 days</option>
              <option value="90d">Last 90 days</option>
            </select>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="Total Reach"
            value="234K"
            change="+15.3% vs last period"
            trend="up"
            icon="👁️"
          />
          <StatCard
            title="Engagement Rate"
            value="5.2%"
            change="+0.8% vs last period"
            trend="up"
            icon="💬"
          />
          <StatCard
            title="New Followers"
            value="1,284"
            change="+23.1% vs last period"
            trend="up"
            icon="👥"
          />
          <StatCard
            title="Content Posts"
            value="42"
            change="-2 vs last period"
            trend="down"
            icon="📝"
          />
        </div>

        {/* Growth Chart */}
        <Card title="Growth Overview" icon="📈" className="mb-8">
          <div className="h-64 flex items-end justify-between space-x-2">
            {[40, 55, 48, 65, 72, 68, 85, 90, 88, 95, 100, 98].map((height, idx) => (
              <div key={idx} className="flex-1 flex flex-col items-center">
                <div
                  className="w-full bg-blue-500 rounded-t hover:bg-blue-600 transition-colors cursor-pointer"
                  style={{ height: `${height}%` }}
                />
                <span className="text-xs text-gray-500 mt-2">{idx + 1}</span>
              </div>
            ))}
          </div>
        </Card>

        {/* Platform Performance */}
        <Card title="Platform Performance" icon="📊" className="mb-8">
          <div className="space-y-6">
            {[
              { platform: 'X (Twitter)', icon: '𝕏', followers: '8.2K', engagement: '6.1%', posts: 18, color: 'blue' },
              { platform: 'Instagram', icon: '📷', followers: '3.1K', engagement: '4.8%', posts: 12, color: 'pink' },
              { platform: 'TikTok', icon: '♪', followers: '1.2K', engagement: '8.2%', posts: 12, color: 'purple' },
            ].map((platform, idx) => (
              <div key={idx} className="border-b last:border-b-0 pb-6 last:pb-0">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">{platform.icon}</span>
                    <h4 className="font-semibold text-gray-900">{platform.platform}</h4>
                  </div>
                  <Button size="sm" variant="outline">View Details</Button>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <p className="text-sm text-gray-500">Followers</p>
                    <p className="text-lg font-bold text-gray-900">{platform.followers}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Engagement</p>
                    <p className="text-lg font-bold text-gray-900">{platform.engagement}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Posts</p>
                    <p className="text-lg font-bold text-gray-900">{platform.posts}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* AI Insights */}
        <Card title="AI-Powered Insights" icon="🤖" className="mb-8">
          <div className="space-y-4">
            {[
              {
                type: 'growth',
                priority: 'high',
                title: 'Optimal Posting Time Identified',
                description: 'Your audience is most active on weekdays between 2-4 PM. Consider scheduling more posts during this window.',
                action: 'Adjust Schedule',
              },
              {
                type: 'engagement',
                priority: 'medium',
                title: 'Video Content Performing Well',
                description: 'Video posts get 3x more engagement than image posts. Increase video content frequency.',
                action: 'View Top Videos',
              },
              {
                type: 'audience',
                priority: 'medium',
                title: 'New Audience Segment Detected',
                description: 'You\'re gaining followers from the Web3 developer community. Tailor content to this audience.',
                action: 'Explore Segment',
              },
            ].map((insight, idx) => (
              <div
                key={idx}
                className={`p-4 rounded-lg border-l-4 ${
                  insight.priority === 'high'
                    ? 'border-red-500 bg-red-50'
                    : 'border-yellow-500 bg-yellow-50'
                }`}
              >
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-semibold text-gray-900">{insight.title}</h4>
                  <span
                    className={`text-xs px-2 py-1 rounded-full ${
                      insight.priority === 'high'
                        ? 'bg-red-100 text-red-700'
                        : 'bg-yellow-100 text-yellow-700'
                    }`}
                  >
                    {insight.priority}
                  </span>
                </div>
                <p className="text-sm text-gray-700 mb-3">{insight.description}</p>
                <Button size="sm" variant="outline">
                  {insight.action}
                </Button>
              </div>
            ))}
          </div>
        </Card>

        {/* Top Content */}
        <Card title="Top Performing Content" icon="🔥">
          <div className="space-y-4">
            {[
              { title: 'How to build on Base blockchain', views: '12.3K', engagement: '892', platform: '𝕏' },
              { title: 'AI Agent Demo Video', views: '8.7K', engagement: '654', platform: '♪' },
              { title: 'Behind the scenes', views: '6.2K', engagement: '432', platform: '📷' },
            ].map((content, idx) => (
              <div key={idx} className="flex items-center justify-between py-3 border-b last:border-b-0">
                <div className="flex items-center space-x-4">
                  <span className="text-2xl">{content.platform}</span>
                  <div>
                    <p className="text-sm font-medium text-gray-900">{content.title}</p>
                    <p className="text-xs text-gray-500">
                      {content.views} views • {content.engagement} engagements
                    </p>
                  </div>
                </div>
                <Button size="sm" variant="outline">View</Button>
              </div>
            ))}
          </div>
        </Card>
      </main>
    </div>
  );
}

