/**
 * Settings Screen - App configuration and preferences
 * Dark mode, language, backup, privacy settings
 */
import React, { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { 
  Moon, Sun, Globe, Download, Upload, 
  Shield, FileText, Crown, ChevronRight, 
  Smartphone, Database
} from 'lucide-react';
import { Card } from '../ui/Card';
import { useStore } from '../../store';

interface SettingsScreenProps {
  onNavigateToPremium: () => void;
}

export const SettingsScreen: React.FC<SettingsScreenProps> = ({ onNavigateToPremium }) => {
  const { t, i18n } = useTranslation();
  const settings = useStore((state) => state.settings);
  const subscription = useStore((state) => state.subscription);
  const toggleDarkMode = useStore((state) => state.toggleDarkMode);
  const updateSettings = useStore((state) => state.updateSettings);
  const exportData = useStore((state) => state.exportData);
  const importData = useStore((state) => state.importData);
  const isFeatureLocked = useStore((state) => state.isFeatureLocked);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const languages = [
    { code: 'en-US', name: 'English (US)' },
    { code: 'pt-BR', name: 'Português (Brasil)' },
    { code: 'es', name: 'Español' },
    { code: 'fr', name: 'Français' },
    { code: 'de', name: 'Deutsch' },
    { code: 'it', name: 'Italiano' },
    { code: 'pt-PT', name: 'Português (Portugal)' },
    { code: 'hi', name: 'हिंदी' },
    { code: 'zh-CN', name: '中文 (简体)' },
  ];

  const handleLanguageChange = (langCode: string) => {
    i18n.changeLanguage(langCode);
    updateSettings({ language: langCode });
  };

  const handleExport = () => {
    if (isFeatureLocked('backup')) {
      onNavigateToPremium();
      return;
    }

    const data = exportData();
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `bloommom-backup-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleImport = () => {
    if (isFeatureLocked('backup')) {
      onNavigateToPremium();
      return;
    }
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const content = event.target?.result as string;
        const success = importData(content);
        if (success) {
          alert('Data imported successfully!');
        } else {
          alert('Failed to import data. Please check the file format.');
        }
      };
      reader.readAsText(file);
    }
  };

  const openExternalLink = (url: string) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const SettingItem = ({
    icon,
    title,
    subtitle,
    action,
    locked = false,
    onClick
  }: {
    icon: React.ReactNode;
    title: string;
    subtitle?: string;
    action?: React.ReactNode;
    locked?: boolean;
    onClick?: () => void;
  }) => (
    <button
      onClick={onClick}
      disabled={!onClick}
      className="w-full flex items-center justify-between p-4 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors rounded-xl"
    >
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-pink-100 dark:bg-pink-900/30 rounded-full flex items-center justify-center">
          {icon}
        </div>
        <div className="text-left">
          <p className="font-medium text-gray-900 dark:text-white">{title}</p>
          {subtitle && (
            <p className="text-sm text-gray-500 dark:text-gray-400">{subtitle}</p>
          )}
        </div>
      </div>
      <div className="flex items-center gap-2">
        {locked && (
          <span className="px-2 py-1 text-xs bg-gray-100 dark:bg-gray-800 rounded-full text-gray-500">
            Premium
          </span>
        )}
        {action}
        {onClick && <ChevronRight className="w-5 h-5 text-gray-400" />}
      </div>
    </button>
  );

  return (
    <div className="space-y-4 pb-24">
      {/* Header */}
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
        {t('settings.title')}
      </h1>

      {/* Premium Status Card */}
      <Card 
        className={`${
          subscription.isPremium 
            ? 'bg-gradient-to-r from-amber-400 to-orange-400' 
            : 'bg-gradient-to-r from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-700'
        }`}
        onClick={onNavigateToPremium}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
              <Crown className={`w-6 h-6 ${subscription.isPremium ? 'text-white' : 'text-gray-500'}`} />
            </div>
            <div>
              <p className={`font-bold ${subscription.isPremium ? 'text-white' : 'text-gray-900 dark:text-white'}`}>
                {subscription.isPremium ? 'Premium Active' : t('settings.premium')}
              </p>
              <p className={`text-sm ${subscription.isPremium ? 'text-white/80' : 'text-gray-500 dark:text-gray-400'}`}>
                {subscription.isPremium ? 'All features unlocked' : 'Unlock all features'}
              </p>
            </div>
          </div>
          <ChevronRight className={`w-6 h-6 ${subscription.isPremium ? 'text-white' : 'text-gray-400'}`} />
        </div>
      </Card>

      {/* Appearance */}
      <Card padding="none">
        <div className="px-4 py-3 border-b border-gray-100 dark:border-gray-700">
          <p className="text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">
            {t('settings.appearance')}
          </p>
        </div>
        <SettingItem
          icon={settings.darkMode ? <Moon className="w-5 h-5 text-purple-500" /> : <Sun className="w-5 h-5 text-amber-500" />}
          title={t('settings.darkMode')}
          subtitle={settings.darkMode ? 'On' : 'Off'}
          action={
            <button
              onClick={(e) => {
                e.stopPropagation();
                toggleDarkMode();
              }}
              className={`w-12 h-6 rounded-full transition-colors ${
                settings.darkMode ? 'bg-purple-500' : 'bg-gray-300'
              }`}
            >
              <div className={`w-5 h-5 bg-white rounded-full shadow transform transition-transform ${
                settings.darkMode ? 'translate-x-6' : 'translate-x-0.5'
              }`} />
            </button>
          }
        />
      </Card>

      {/* Language */}
      <Card padding="none">
        <div className="px-4 py-3 border-b border-gray-100 dark:border-gray-700">
          <p className="text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">
            {t('settings.language')}
          </p>
        </div>
        <div className="p-4">
          <div className="flex items-center gap-2 mb-3">
            <Globe className="w-5 h-5 text-pink-500" />
            <span className="font-medium text-gray-900 dark:text-white">{t('settings.language')}</span>
          </div>
          <select
            value={i18n.language}
            onChange={(e) => handleLanguageChange(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-pink-500"
          >
            {languages.map((lang) => (
              <option key={lang.code} value={lang.code}>
                {lang.name}
              </option>
            ))}
          </select>
        </div>
      </Card>

      {/* Data & Backup */}
      <Card padding="none">
        <div className="px-4 py-3 border-b border-gray-100 dark:border-gray-700">
          <p className="text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">
            Data & Backup
          </p>
        </div>
        <SettingItem
          icon={<Download className="w-5 h-5 text-blue-500" />}
          title={t('settings.backup')}
          subtitle="Export your data as JSON"
          locked={isFeatureLocked('backup')}
          onClick={handleExport}
        />
        <SettingItem
          icon={<Upload className="w-5 h-5 text-green-500" />}
          title={t('settings.restore')}
          subtitle="Import backup file"
          locked={isFeatureLocked('backup')}
          onClick={handleImport}
        />
        <input
          ref={fileInputRef}
          type="file"
          accept=".json"
          onChange={handleFileChange}
          className="hidden"
        />
      </Card>

      {/* Legal */}
      <Card padding="none">
        <div className="px-4 py-3 border-b border-gray-100 dark:border-gray-700">
          <p className="text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">
            Legal
          </p>
        </div>
        <SettingItem
          icon={<Shield className="w-5 h-5 text-pink-500" />}
          title={t('settings.privacy')}
          onClick={() => openExternalLink('https://example.com/privacy')}
        />
        <SettingItem
          icon={<FileText className="w-5 h-5 text-pink-500" />}
          title={t('settings.terms')}
          onClick={() => openExternalLink('https://example.com/terms')}
        />
      </Card>

      {/* About */}
      <Card padding="none">
        <div className="px-4 py-3 border-b border-gray-100 dark:border-gray-700">
          <p className="text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wide">
            About
          </p>
        </div>
        <SettingItem
          icon={<Smartphone className="w-5 h-5 text-pink-500" />}
          title={t('settings.version')}
          subtitle="1.0.0"
        />
        <SettingItem
          icon={<Database className="w-5 h-5 text-pink-500" />}
          title="Storage"
          subtitle="Data stored locally"
        />
      </Card>
    </div>
  );
};

export default SettingsScreen;
