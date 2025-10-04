'use client';

import { useState } from 'react';
import Header from '@/components/layout/Header';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import PlatformSelector from '@/components/upload/PlatformSelector';
import { SocialPlatform } from '@/types';

export default function ContentUpload() {
  const [selectedPlatforms, setSelectedPlatforms] = useState<SocialPlatform[]>([]);
  const [caption, setCaption] = useState('');
  const [scheduledTime, setScheduledTime] = useState('');

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Upload Content</h1>
          <p className="text-gray-600 mt-2">
            Upload and schedule your content across multiple platforms
          </p>
        </div>

        <div className="space-y-6">
          {/* File Upload */}
          <Card title="Media" icon="📹">
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-12 text-center hover:border-blue-500 transition-colors cursor-pointer">
              <div className="text-5xl mb-4">☁️</div>
              <p className="text-gray-600 mb-2">
                <span className="text-blue-600 font-medium">Click to upload</span> or drag and drop
              </p>
              <p className="text-sm text-gray-500">
                Video files up to 500MB (MP4, MOV, AVI)
              </p>
            </div>
          </Card>

          {/* Platform Selection */}
          <Card>
            <PlatformSelector
              selected={selectedPlatforms}
              onChange={setSelectedPlatforms}
            />
          </Card>

          {/* Caption */}
          <Card title="Caption" icon="✍️">
            <textarea
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
              rows={4}
              placeholder="Write your caption here..."
            />
            <div className="flex justify-between items-center mt-2">
              <span className="text-sm text-gray-500">{caption.length} characters</span>
              <Button size="sm" variant="outline">
                ✨ AI Enhance
              </Button>
            </div>
          </Card>

          {/* Hashtags */}
          <Card title="Hashtags" icon="#️⃣">
            <div className="space-y-3">
              <input
                type="text"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Add hashtags (comma separated)"
              />
              <Button size="sm" variant="outline">
                🤖 Suggest Hashtags
              </Button>
            </div>
          </Card>

          {/* Scheduling */}
          <Card title="Schedule" icon="📅">
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <label className="flex items-center space-x-2">
                  <input type="radio" name="schedule" value="now" defaultChecked />
                  <span className="text-sm font-medium text-gray-700">Post now</span>
                </label>
                <label className="flex items-center space-x-2">
                  <input type="radio" name="schedule" value="later" />
                  <span className="text-sm font-medium text-gray-700">Schedule for later</span>
                </label>
              </div>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Date
                  </label>
                  <input
                    type="date"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Time
                  </label>
                  <input
                    type="time"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>
              
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="text-sm text-blue-800">
                  💡 <strong>AI Suggestion:</strong> Best time to post is tomorrow at 2:00 PM 
                  based on your audience engagement patterns
                </p>
              </div>
            </div>
          </Card>

          {/* Advanced Options */}
          <Card title="Advanced Options" icon="⚙️">
            <div className="space-y-3">
              <label className="flex items-center space-x-3">
                <input type="checkbox" className="rounded border-gray-300" />
                <span className="text-sm text-gray-700">Auto-optimize for each platform</span>
              </label>
              <label className="flex items-center space-x-3">
                <input type="checkbox" className="rounded border-gray-300" />
                <span className="text-sm text-gray-700">Add watermark</span>
              </label>
              <label className="flex items-center space-x-3">
                <input type="checkbox" className="rounded border-gray-300" />
                <span className="text-sm text-gray-700">Enable comments</span>
              </label>
            </div>
          </Card>

          {/* Action Buttons */}
          <div className="flex space-x-4">
            <Button size="lg" className="flex-1">
              {selectedPlatforms.length > 0 
                ? `Post to ${selectedPlatforms.length} platform${selectedPlatforms.length > 1 ? 's' : ''}`
                : 'Select platforms to post'
              }
            </Button>
            <Button size="lg" variant="outline">
              Save as Draft
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}

