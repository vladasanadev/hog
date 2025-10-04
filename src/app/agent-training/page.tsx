'use client';

import { useState } from 'react';
import Header from '@/components/layout/Header';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import AgentCard from '@/components/agent/AgentCard';
import { AGENT_PERSONALITIES, ENGAGEMENT_STYLES } from '@/config/constants';
import { HogAgent } from '@/types';

export default function AgentTraining() {
  const [activeTab, setActiveTab] = useState<'overview' | 'train' | 'settings'>('overview');

  // Mock agent data
  const mockAgent: HogAgent = {
    id: '1',
    userId: 'user-1',
    name: 'Hog Assistant',
    personality: {
      tone: 'professional',
      interests: ['Web3', 'AI', 'Social Media'],
      writingStyle: 'Clear and engaging',
      engagementStyle: 'active',
      customPrompts: [],
    },
    trainingData: [],
    isActive: true,
    createdAt: new Date(),
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">AI Agent Training</h1>
          <p className="text-gray-600 mt-2">
            Customize and train your Hog agent to match your personal style and engagement preferences
          </p>
        </div>

        {/* Tabs */}
        <div className="border-b border-gray-200 mb-8">
          <nav className="flex space-x-8">
            {[
              { id: 'overview', label: 'Overview' },
              { id: 'train', label: 'Training' },
              { id: 'settings', label: 'Settings' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <AgentCard agent={mockAgent} />
              
              <Card title="Performance Metrics" icon="📈">
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-gray-600">Engagement Success Rate</span>
                      <span className="font-medium">87%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-green-500 h-2 rounded-full" style={{ width: '87%' }} />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-gray-600">Response Accuracy</span>
                      <span className="font-medium">92%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-blue-500 h-2 rounded-full" style={{ width: '92%' }} />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-gray-600">Training Completeness</span>
                      <span className="font-medium">65%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-yellow-500 h-2 rounded-full" style={{ width: '65%' }} />
                    </div>
                  </div>
                </div>
              </Card>
            </div>

            <Card title="Recent Engagements" icon="💬">
              <div className="space-y-3">
                {[
                  { user: '@techfounder', action: 'Commented', time: '2 hours ago', success: true },
                  { user: '@creatorpro', action: 'Liked post', time: '3 hours ago', success: true },
                  { user: '@webdev', action: 'Commented', time: '5 hours ago', success: true },
                  { user: '@startup_life', action: 'Followed', time: '1 day ago', success: true },
                ].map((engagement, idx) => (
                  <div key={idx} className="flex items-center justify-between py-3 border-b last:border-b-0">
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        {engagement.action} on {engagement.user}'s post
                      </p>
                      <p className="text-xs text-gray-500">{engagement.time}</p>
                    </div>
                    <span className="text-green-600 text-sm">✓ Success</span>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}

        {/* Training Tab */}
        {activeTab === 'train' && (
          <div className="space-y-6">
            <Card title="Training Data" icon="📚">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Add sample posts or comments
                  </label>
                  <textarea
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    rows={4}
                    placeholder="Paste examples of your writing style, typical comments, or responses..."
                  />
                </div>
                <Button>Add Training Data</Button>
              </div>
            </Card>

            <Card title="Style Guide" icon="✍️">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Custom Instructions
                  </label>
                  <textarea
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    rows={4}
                    placeholder="E.g., Always use emojis, keep responses under 280 characters, focus on Web3 topics..."
                  />
                </div>
                <Button>Save Instructions</Button>
              </div>
            </Card>

            <Card title="Training History" icon="📊">
              <div className="space-y-3">
                {[
                  { date: '2024-01-15', samples: 45, status: 'Completed' },
                  { date: '2024-01-10', samples: 32, status: 'Completed' },
                  { date: '2024-01-05', samples: 28, status: 'Completed' },
                ].map((session, idx) => (
                  <div key={idx} className="flex items-center justify-between py-3 border-b last:border-b-0">
                    <div>
                      <p className="text-sm font-medium text-gray-900">{session.date}</p>
                      <p className="text-xs text-gray-500">{session.samples} samples</p>
                    </div>
                    <span className="text-green-600 text-sm">{session.status}</span>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}

        {/* Settings Tab */}
        {activeTab === 'settings' && (
          <div className="space-y-6">
            <Card title="Personality Settings" icon="🎭">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Agent Name
                  </label>
                  <input
                    type="text"
                    defaultValue="Hog Assistant"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Tone
                  </label>
                  <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    {AGENT_PERSONALITIES.map((personality) => (
                      <option key={personality.value} value={personality.value}>
                        {personality.label} - {personality.description}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Engagement Style
                  </label>
                  <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    {ENGAGEMENT_STYLES.map((style) => (
                      <option key={style.value} value={style.value}>
                        {style.label} - {style.description}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Interests (comma separated)
                  </label>
                  <input
                    type="text"
                    defaultValue="Web3, AI, Social Media"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <Button>Save Settings</Button>
              </div>
            </Card>

            <Card title="Automation Settings" icon="⚙️">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-900">Auto-engage with followers</p>
                    <p className="text-xs text-gray-500">Automatically comment on followed accounts</p>
                  </div>
                  <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-blue-600">
                    <span className="translate-x-6 inline-block h-4 w-4 transform rounded-full bg-white transition" />
                  </button>
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-900">Daily engagement limit</p>
                    <p className="text-xs text-gray-500">Maximum engagements per day</p>
                  </div>
                  <input
                    type="number"
                    defaultValue="50"
                    className="w-20 px-3 py-1 border border-gray-300 rounded-lg text-sm"
                  />
                </div>
              </div>
            </Card>
          </div>
        )}
      </main>
    </div>
  );
}

