import Header from '@/components/layout/Header';
import Card, { StatCard } from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Link from 'next/link';

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Welcome back!</h1>
          <p className="text-gray-600 mt-2">Here's what's happening with your social media today</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="Total Followers"
            value="12,453"
            change="+8.2% from last week"
            trend="up"
            icon="👥"
          />
          <StatCard
            title="Engagement Rate"
            value="4.8%"
            change="+1.2% from last week"
            trend="up"
            icon="💬"
          />
          <StatCard
            title="Posts This Week"
            value="18"
            change="3 scheduled"
            trend="neutral"
            icon="📝"
          />
          <StatCard
            title="AI Engagements"
            value="142"
            change="28 remaining"
            trend="neutral"
            icon="🤖"
          />
        </div>

        {/* Connected Accounts */}
        <Card title="Connected Accounts" className="mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <span className="text-2xl">𝕏</span>
                <div>
                  <p className="font-medium text-gray-900">X (Twitter)</p>
                  <p className="text-sm text-gray-500">@yourhandle</p>
                </div>
              </div>
              <span className="h-3 w-3 rounded-full bg-green-500" />
            </div>
            
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <span className="text-2xl">♪</span>
                <div>
                  <p className="font-medium text-gray-900">TikTok</p>
                  <p className="text-sm text-gray-500">Not connected</p>
                </div>
              </div>
              <Button size="sm" variant="outline">Connect</Button>
            </div>
            
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <span className="text-2xl">📷</span>
                <div>
                  <p className="font-medium text-gray-900">Instagram</p>
                  <p className="text-sm text-gray-500">Not connected</p>
                </div>
              </div>
              <Button size="sm" variant="outline">Connect</Button>
            </div>
          </div>
        </Card>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <Card title="Quick Actions" icon="⚡">
            <div className="space-y-3">
              <Link href="/content-upload">
                <Button className="w-full" variant="primary">
                  Upload New Content
                </Button>
              </Link>
              <Link href="/agent-training">
                <Button className="w-full" variant="outline">
                  Train AI Agent
                </Button>
              </Link>
              <Link href="/analytics">
                <Button className="w-full" variant="outline">
                  View Analytics
                </Button>
              </Link>
            </div>
          </Card>

          <Card title="AI Agent Status" icon="🐷">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Agent Name</span>
                <span className="font-medium">Hog Assistant</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Status</span>
                <div className="flex items-center space-x-2">
                  <span className="h-3 w-3 rounded-full bg-green-500" />
                  <span className="text-sm font-medium text-green-700">Active</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Training Level</span>
                <span className="font-medium">Advanced</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Engagements Today</span>
                <span className="font-medium">24</span>
              </div>
            </div>
          </Card>
        </div>

        {/* Recent Activity */}
        <Card title="Recent Activity" icon="📊">
          <div className="space-y-4">
            {[
              { action: 'AI Agent commented on 3 posts', time: '2 hours ago', platform: '𝕏' },
              { action: 'New post scheduled for tomorrow', time: '4 hours ago', platform: '📷' },
              { action: 'Analytics report generated', time: '1 day ago', platform: '📊' },
              { action: 'AI Agent trained with new data', time: '2 days ago', platform: '🤖' },
            ].map((activity, idx) => (
              <div key={idx} className="flex items-center justify-between py-3 border-b last:border-b-0">
                <div className="flex items-center space-x-3">
                  <span className="text-xl">{activity.platform}</span>
                  <div>
                    <p className="text-sm font-medium text-gray-900">{activity.action}</p>
                    <p className="text-xs text-gray-500">{activity.time}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </main>
    </div>
  );
}

