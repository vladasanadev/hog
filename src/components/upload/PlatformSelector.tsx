'use client';

import { useState } from 'react';
import { SocialPlatform } from '@/types';
import { SUPPORTED_PLATFORMS } from '@/config/constants';

interface PlatformSelectorProps {
  selected: SocialPlatform[];
  onChange: (platforms: SocialPlatform[]) => void;
}

export default function PlatformSelector({ selected, onChange }: PlatformSelectorProps) {
  const togglePlatform = (platform: SocialPlatform) => {
    if (selected.includes(platform)) {
      onChange(selected.filter((p) => p !== platform));
    } else {
      onChange([...selected, platform]);
    }
  };

  return (
    <div className="space-y-3">
      <label className="block text-sm font-medium text-gray-700">
        Select Platforms
      </label>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {Object.entries(SUPPORTED_PLATFORMS).map(([key, platform]) => {
          const isSelected = selected.includes(key as SocialPlatform);
          return (
            <button
              key={key}
              onClick={() => togglePlatform(key as SocialPlatform)}
              className={`p-4 rounded-lg border-2 transition-all ${
                isSelected
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="text-3xl mb-2">{platform.icon}</div>
              <div className="text-sm font-medium text-gray-900">
                {platform.name}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

