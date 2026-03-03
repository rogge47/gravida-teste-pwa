/**
 * Onboarding Screen - Initial setup with LMP date
 * Calculates gestational week and due date
 */
import React, { useState, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { Calendar, Baby, Heart, Sparkles } from 'lucide-react';
import { format, addDays, differenceInDays } from 'date-fns';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { Input } from '../ui/Input';
import { useStore } from '../../store';

interface OnboardingScreenProps {
  onComplete: () => void;
}

export const OnboardingScreen: React.FC<OnboardingScreenProps> = ({ onComplete }) => {
  const { t } = useTranslation();
  const setProfile = useStore((state) => state.setProfile);
  
  const [lmpDate, setLmpDate] = useState('');
  const [showResults, setShowResults] = useState(false);

  // Calculate pregnancy details based on LMP
  const pregnancyDetails = useMemo(() => {
    if (!lmpDate) return null;

    const lmp = new Date(lmpDate);
    const today = new Date();
    
    // Due date is LMP + 280 days (40 weeks)
    const dueDate = addDays(lmp, 280);
    
    // Calculate current gestational week
    const totalDays = differenceInDays(today, lmp);
    const weeks = Math.floor(totalDays / 7);
    const days = totalDays % 7;
    
    // Days until due date
    const daysUntilDue = differenceInDays(dueDate, today);

    return {
      dueDate,
      weeks: Math.min(Math.max(weeks, 0), 42),
      days,
      daysUntilDue: Math.max(daysUntilDue, 0),
      trimester: weeks < 13 ? 1 : weeks < 27 ? 2 : 3
    };
  }, [lmpDate]);

  const handleCalculate = () => {
    if (lmpDate && pregnancyDetails) {
      setShowResults(true);
    }
  };

  const handleStart = () => {
    if (lmpDate && pregnancyDetails) {
      setProfile({
        id: Math.random().toString(36).substring(2, 15),
        lmpDate: lmpDate,
        dueDate: pregnancyDetails.dueDate.toISOString(),
        createdAt: new Date().toISOString(),
      });
      onComplete();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-rose-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex items-center justify-center p-4">
      <Card className="max-w-lg w-full">
        {/* Header */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-pink-400 to-rose-400 rounded-full mb-4 shadow-lg shadow-pink-500/30">
            <Baby className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            {t('onboarding.title')} 🌸
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mt-2">
            {t('onboarding.subtitle')}
          </p>
        </div>

        {!showResults ? (
          <>
            {/* LMP Input */}
            <div className="mb-6">
              <div className="flex items-center gap-2 mb-2">
                <Calendar className="w-5 h-5 text-pink-500" />
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  {t('onboarding.lmpLabel')}
                </label>
              </div>
              <Input
                type="date"
                value={lmpDate}
                onChange={(e) => setLmpDate(e.target.value)}
                max={format(new Date(), 'yyyy-MM-dd')}
                className="text-center text-lg"
              />
              <p className="text-xs text-gray-400 dark:text-gray-500 mt-2 text-center">
                {t('onboarding.lmpHelp')}
              </p>
            </div>

            <Button
              fullWidth
              size="lg"
              onClick={handleCalculate}
              disabled={!lmpDate}
            >
              {t('onboarding.calculate')}
            </Button>
          </>
        ) : (
          <>
            {/* Results */}
            <div className="space-y-4 mb-6">
              {/* Current Week */}
              <div className="bg-gradient-to-r from-pink-100 to-rose-100 dark:from-pink-900/30 dark:to-rose-900/30 rounded-xl p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-white dark:bg-gray-800 rounded-full flex items-center justify-center shadow">
                      <Heart className="w-6 h-6 text-pink-500" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{t('onboarding.currentWeek')}</p>
                      <p className="text-2xl font-bold text-gray-900 dark:text-white">
                        {pregnancyDetails?.weeks} {t('common.weeks')}, {pregnancyDetails?.days} {t('common.days')}
                      </p>
                    </div>
                  </div>
                  <Sparkles className="w-8 h-8 text-pink-400" />
                </div>
              </div>

              {/* Due Date */}
              <div className="bg-purple-50 dark:bg-purple-900/20 rounded-xl p-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-white dark:bg-gray-800 rounded-full flex items-center justify-center shadow">
                    <Calendar className="w-6 h-6 text-purple-500" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{t('onboarding.dueDate')}</p>
                    <p className="text-xl font-bold text-gray-900 dark:text-white">
                      {pregnancyDetails && format(pregnancyDetails.dueDate, 'MMMM d, yyyy')}
                    </p>
                    <p className="text-sm text-purple-600 dark:text-purple-400">
                      {pregnancyDetails?.daysUntilDue} {t('common.days')} to go! 🎉
                    </p>
                  </div>
                </div>
              </div>

              {/* Trimester Badge */}
              <div className="flex justify-center">
                <span className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium bg-gradient-to-r from-pink-500 to-rose-500 text-white">
                  {pregnancyDetails?.trimester === 1 && '1st Trimester 🌱'}
                  {pregnancyDetails?.trimester === 2 && '2nd Trimester 🌿'}
                  {pregnancyDetails?.trimester === 3 && '3rd Trimester 🌸'}
                </span>
              </div>
            </div>

            <div className="space-y-3">
              <Button
                fullWidth
                size="lg"
                onClick={handleStart}
              >
                {t('onboarding.start')} 🚀
              </Button>
              <Button
                fullWidth
                variant="ghost"
                onClick={() => setShowResults(false)}
              >
                {t('common.back')}
              </Button>
            </div>
          </>
        )}
      </Card>
    </div>
  );
};

export default OnboardingScreen;
