/**
 * Bottom Navigation Bar - Mobile-style tab navigation
 */
import React from 'react';
import { useTranslation } from 'react-i18next';
import { Home, Activity, Scale, Bell, Settings } from 'lucide-react';
import { cn } from '../../utils/cn';

export type TabType = 'home' | 'week' | 'symptoms' | 'weight' | 'reminders' | 'settings';

interface BottomNavProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ activeTab, onTabChange }) => {
  const { t } = useTranslation();

  const tabs = [
    { id: 'home' as TabType, icon: Home, label: t('nav.home') },
    { id: 'symptoms' as TabType, icon: Activity, label: t('nav.symptoms') },
    { id: 'weight' as TabType, icon: Scale, label: t('nav.weight') },
    { id: 'reminders' as TabType, icon: Bell, label: t('nav.reminders') },
    { id: 'settings' as TabType, icon: Settings, label: t('nav.settings') },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 safe-area-bottom z-50">
      <div className="max-w-lg mx-auto flex items-center justify-around px-2 py-2">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={cn(
                'flex flex-col items-center justify-center py-2 px-3 rounded-xl transition-all duration-200 min-w-[60px]',
                isActive 
                  ? 'text-pink-500' 
                  : 'text-gray-400 hover:text-gray-600 dark:hover:text-gray-300'
              )}
            >
              <div className={cn(
                'p-2 rounded-xl transition-all duration-200',
                isActive && 'bg-pink-100 dark:bg-pink-900/30'
              )}>
                <Icon className="w-5 h-5" strokeWidth={isActive ? 2.5 : 2} />
              </div>
              <span className={cn(
                'text-xs mt-1 transition-all',
                isActive ? 'font-medium' : 'font-normal'
              )}>
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomNav;
