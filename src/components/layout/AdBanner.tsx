/**
 * Ad Banner Component - Simulated AdMob banner
 * In production, replace with actual AdMob integration
 */
import React from 'react';
import { useStore } from '../../store';

export const AdBanner: React.FC = () => {
  const subscription = useStore((state) => state.subscription);

  // Don't show ads for premium users
  if (subscription.isPremium) {
    return null;
  }

  return (
    <div className="fixed bottom-20 left-0 right-0 z-40">
      <div className="max-w-lg mx-auto px-4">
        <div className="bg-gradient-to-r from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-700 rounded-lg p-3 flex items-center justify-center border border-gray-200 dark:border-gray-600">
          <div className="text-center">
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Advertisement</p>
            <div className="bg-white dark:bg-gray-900 rounded px-4 py-2">
              <p className="text-sm text-gray-600 dark:text-gray-300 font-medium">
                🍼 AdMob Banner Placeholder
              </p>
              <p className="text-xs text-gray-400">
                320x50 Banner Ad
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdBanner;
