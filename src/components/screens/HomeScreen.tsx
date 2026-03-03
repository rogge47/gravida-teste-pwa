/**
 * Home Screen - Main dashboard showing current week info
 * Displays baby development, size comparison, and quick stats
 */
import React, { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { Baby, Calendar, Heart, Ruler, Scale } from 'lucide-react';
import { differenceInDays, format } from 'date-fns';
import { Card } from '../ui/Card';
import { useStore } from '../../store';
import { getWeekData } from '../../data/weekData';

export const HomeScreen: React.FC = () => {
  const { t, i18n } = useTranslation();
  const profile = useStore((state) => state.profile);

  // Calculate current pregnancy details
  const pregnancyDetails = useMemo(() => {
    if (!profile) return null;

    const lmp = new Date(profile.lmpDate);
    const dueDate = new Date(profile.dueDate);
    const today = new Date();
    
    const totalDays = differenceInDays(today, lmp);
    const weeks = Math.floor(totalDays / 7);
    const days = totalDays % 7;
    const daysUntilDue = differenceInDays(dueDate, today);
    const progress = Math.min((totalDays / 280) * 100, 100);

    return {
      weeks: Math.min(Math.max(weeks, 4), 40),
      days,
      daysUntilDue: Math.max(daysUntilDue, 0),
      dueDate,
      progress,
      trimester: weeks < 13 ? 1 : weeks < 27 ? 2 : 3
    };
  }, [profile]);

  // Get week-specific data
  const weekInfo = useMemo(() => {
    if (!pregnancyDetails) return null;
    return getWeekData(pregnancyDetails.weeks);
  }, [pregnancyDetails]);

  if (!pregnancyDetails || !weekInfo) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-gray-500">Loading...</p>
      </div>
    );
  }

  const currentLang = i18n.language;
  const development = weekInfo.development[currentLang] || weekInfo.development['en-US'];

  return (
    <div className="space-y-4 pb-24">
      {/* Week Header Card */}
      <Card className="bg-gradient-to-br from-pink-500 via-rose-500 to-pink-600 text-white border-0" padding="lg">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-pink-100 text-sm">{t('home.welcome')} 👋</p>
            <h1 className="text-3xl font-bold">
              {t('common.week')} {pregnancyDetails.weeks}
            </h1>
            <p className="text-pink-100">
              + {pregnancyDetails.days} {t('common.days')}
            </p>
          </div>
          <div className="text-6xl">
            {weekInfo.fruitEmoji}
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-2">
          <div className="flex justify-between text-xs text-pink-100 mb-1">
            <span>{t('home.weekOf', { week: pregnancyDetails.weeks })}</span>
            <span>{Math.round(pregnancyDetails.progress)}%</span>
          </div>
          <div className="h-2 bg-pink-400/50 rounded-full overflow-hidden">
            <div 
              className="h-full bg-white rounded-full transition-all duration-500"
              style={{ width: `${pregnancyDetails.progress}%` }}
            />
          </div>
        </div>
      </Card>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 gap-3">
        <Card className="bg-purple-50 dark:bg-purple-900/20 border-purple-100 dark:border-purple-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900/50 rounded-full flex items-center justify-center">
              <Calendar className="w-5 h-5 text-purple-600 dark:text-purple-400" />
            </div>
            <div>
              <p className="text-xs text-gray-500 dark:text-gray-400">{t('home.daysUntilDue')}</p>
              <p className="text-lg font-bold text-gray-900 dark:text-white">{pregnancyDetails.daysUntilDue}</p>
            </div>
          </div>
        </Card>

        <Card className="bg-blue-50 dark:bg-blue-900/20 border-blue-100 dark:border-blue-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/50 rounded-full flex items-center justify-center">
              <Heart className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <p className="text-xs text-gray-500 dark:text-gray-400">Due Date</p>
              <p className="text-sm font-bold text-gray-900 dark:text-white">
                {format(pregnancyDetails.dueDate, 'MMM d')}
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* Baby Size Card */}
      <Card>
        <div className="flex items-center gap-2 mb-4">
          <Baby className="w-5 h-5 text-pink-500" />
          <h2 className="font-semibold text-gray-900 dark:text-white">{t('home.babySize')}</h2>
        </div>

        <div className="flex items-center justify-around py-4">
          <div className="text-center">
            <div className="text-5xl mb-2">{weekInfo.fruitEmoji}</div>
            <p className="text-sm text-gray-500 dark:text-gray-400">{t('home.compareToFruit')}</p>
            <p className="font-medium text-gray-900 dark:text-white capitalize">
              {t(`fruits.${weekInfo.fruit}`)}
            </p>
          </div>

          <div className="h-16 w-px bg-gray-200 dark:bg-gray-700" />

          <div className="text-center space-y-2">
            <div className="flex items-center gap-2">
              <Ruler className="w-4 h-4 text-pink-500" />
              <span className="text-gray-900 dark:text-white font-medium">{weekInfo.sizeLength} cm</span>
            </div>
            <div className="flex items-center gap-2">
              <Scale className="w-4 h-4 text-pink-500" />
              <span className="text-gray-900 dark:text-white font-medium">{weekInfo.sizeWeight} g</span>
            </div>
          </div>
        </div>
      </Card>

      {/* Development Card */}
      <Card>
        <div className="flex items-center gap-2 mb-3">
          <span className="text-xl">🧒</span>
          <h2 className="font-semibold text-gray-900 dark:text-white">{t('home.development')}</h2>
        </div>
        <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
          {development}
        </p>
      </Card>

      {/* Trimester Badge */}
      <div className="flex justify-center">
        <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium bg-gradient-to-r from-pink-100 to-rose-100 dark:from-pink-900/30 dark:to-rose-900/30 text-pink-700 dark:text-pink-300">
          {pregnancyDetails.trimester === 1 && '🌱 1st Trimester'}
          {pregnancyDetails.trimester === 2 && '🌿 2nd Trimester'}
          {pregnancyDetails.trimester === 3 && '🌸 3rd Trimester'}
        </span>
      </div>
    </div>
  );
};

export default HomeScreen;
