'use client';

import { useState } from 'react';
import Header from '@/components/layout/Header';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import { SUBSCRIPTION_PLANS } from '@/config/constants';

export default function Settings() {
  const [activeTab, setActiveTab] = useState<'account' | 'subscription' | 'integrations' | 'blockchain'>('account');

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Settings</h1>
          <p className="text-gray-600 mt-2">Manage your account and preferences</p>
        </div>

        {/* Tabs */}
        <div className="border-b border-gray-200 mb-8">
          <nav className="flex space-x-8">
            {[
              { id: 'account', label: 'Account' },
              { id: 'subscription', label: 'Subscription' },
              { id: 'integrations', label: 'Integrations' },
              { id: 'blockchain', label: 'Blockchain' },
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

        {/* Account Tab */}
        {activeTab === 'account' && (
          <div className="space-y-6">
            <Card title="Profile Information" icon="👤">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                  <input
                    type="text"
                    defaultValue="John Doe"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                  <input
                    type="email"
                    defaultValue="john@example.com"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <Button>Save Changes</Button>
              </div>
            </Card>

            <Card title="Security" icon="🔒">
              <div className="space-y-4">
                <Button variant="outline">Change Password</Button>
                <Button variant="outline">Enable Two-Factor Authentication</Button>
              </div>
            </Card>
          </div>
        )}

        {/* Subscription Tab */}
        {activeTab === 'subscription' && (
          <div className="space-y-6">
            <Card title="Current Plan" icon="💳">
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-4">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900">Free Plan</h3>
                    <p className="text-gray-600 mt-1">Current plan</p>
                  </div>
                  <span className="text-3xl font-bold text-blue-600">$0</span>
                </div>
                <ul className="space-y-2 mb-4">
                  {SUBSCRIPTION_PLANS.free.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm text-gray-700">
                      <span className="text-green-500 mr-2">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </Card>

            <Card title="Upgrade Plan" icon="⬆️">
              <div className="grid md:grid-cols-3 gap-6">
                {Object.entries(SUBSCRIPTION_PLANS)
                  .filter(([key]) => key !== 'free')
                  .map(([key, plan]) => (
                    <div
                      key={key}
                      className="border-2 border-gray-200 rounded-lg p-6 hover:border-blue-500 transition-colors"
                    >
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                      <div className="mb-4">
                        <span className="text-3xl font-bold text-gray-900">${plan.price}</span>
                        <span className="text-gray-600">/month</span>
                      </div>
                      <ul className="space-y-2 mb-6">
                        {plan.features.slice(0, 4).map((feature, idx) => (
                          <li key={idx} className="flex items-start text-sm text-gray-700">
                            <span className="text-green-500 mr-2 mt-0.5">✓</span>
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                      <Button className="w-full">
                        {plan.tier === 'enterprise' ? 'Contact Sales' : 'Upgrade'}
                      </Button>
                    </div>
                  ))}
              </div>
            </Card>
          </div>
        )}

        {/* Integrations Tab */}
        {activeTab === 'integrations' && (
          <div className="space-y-6">
            <Card title="Connected Accounts" icon="🔗">
              <div className="space-y-4">
                {[
                  { platform: 'X (Twitter)', icon: '𝕏', connected: true, username: '@yourhandle' },
                  { platform: 'TikTok', icon: '♪', connected: false, username: null },
                  { platform: 'Instagram', icon: '📷', connected: false, username: null },
                ].map((account, idx) => (
                  <div key={idx} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-4">
                      <span className="text-3xl">{account.icon}</span>
                      <div>
                        <p className="font-medium text-gray-900">{account.platform}</p>
                        <p className="text-sm text-gray-500">
                          {account.connected ? account.username : 'Not connected'}
                        </p>
                      </div>
                    </div>
                    {account.connected ? (
                      <Button size="sm" variant="danger">Disconnect</Button>
                    ) : (
                      <Button size="sm">Connect</Button>
                    )}
                  </div>
                ))}
              </div>
            </Card>

            <Card title="API Access" icon="🔑">
              <div className="space-y-4">
                <p className="text-sm text-gray-600">
                  Generate API keys to integrate Hogle with your own applications
                </p>
                <Button variant="outline">Generate API Key</Button>
              </div>
            </Card>
          </div>
        )}

        {/* Blockchain Tab */}
        {activeTab === 'blockchain' && (
          <div className="space-y-6">
            <Card title="Wallet Connection" icon="🔵">
              <div className="space-y-4">
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <p className="text-sm text-yellow-800">
                    🚧 <strong>Coming Soon:</strong> Base blockchain integration is under development
                  </p>
                </div>
                <Button disabled>Connect Wallet</Button>
              </div>
            </Card>

            <Card title="Token Staking" icon="💎">
              <div className="space-y-4">
                <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
                  <h4 className="font-semibold text-gray-900 mb-2">Unlock Premium Features</h4>
                  <p className="text-sm text-gray-600 mb-4">
                    Stake HOGLE tokens to unlock advanced features and earn rewards
                  </p>
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                      <p className="text-sm text-gray-500">Your Balance</p>
                      <p className="text-xl font-bold text-gray-900">0 HOGLE</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">Staked</p>
                      <p className="text-xl font-bold text-gray-900">0 HOGLE</p>
                    </div>
                  </div>
                  <Button disabled>Stake Tokens</Button>
                </div>
              </div>
            </Card>

            <Card title="Unlockable Features" icon="🎁">
              <div className="space-y-3">
                {[
                  { feature: 'Advanced AI Training', tokens: '100 HOGLE', locked: true },
                  { feature: 'Priority Support', tokens: '250 HOGLE', locked: true },
                  { feature: 'Custom Integrations', tokens: '500 HOGLE', locked: true },
                  { feature: 'White-label Options', tokens: '1000 HOGLE', locked: true },
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium text-gray-900">{item.feature}</p>
                      <p className="text-sm text-gray-500">Stake {item.tokens} to unlock</p>
                    </div>
                    <span className="text-gray-400">🔒</span>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}
      </main>
    </div>
  );
}

