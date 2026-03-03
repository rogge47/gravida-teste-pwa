/**
 * Premium Screen - In-app purchase for premium features
 * Shows benefits and purchase options
 */
import React from 'react';
import { useTranslation } from 'react-i18next';
import { 
  Crown, Check, Activity, Scale, Bell, 
  Cloud, Ban, History, Sparkles, ArrowLeft
} from 'lucide-react';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { useStore } from '../../store';

interface PremiumScreenProps {
  onBack: () => void;
}

export const PremiumScreen: React.FC<PremiumScreenProps> = ({ onBack }) => {
  const { t } = useTranslation();
  const subscription = useStore((state) => state.subscription);
  const upgradeToPremium = useStore((state) => state.upgradeToPremium);

  const handlePurchase = () => {
    // In a real app, this would trigger the payment flow
    // For demo purposes, we'll just upgrade directly
    if (confirm('This is a demo. Click OK to simulate a premium purchase.')) {
      upgradeToPremium();
    }
  };

  const handleRestore = () => {
    alert('In a real app, this would restore previous purchases from the app store.');
  };

  const benefits = [
    { icon: <Activity className="w-5 h-5" />, text: t('premium.symptomTracking') },
    { icon: <Scale className="w-5 h-5" />, text: t('premium.weightTracking') },
    { icon: <Bell className="w-5 h-5" />, text: t('premium.reminders') },
    { icon: <Cloud className="w-5 h-5" />, text: t('premium.backup') },
    { icon: <Ban className="w-5 h-5" />, text: t('premium.noAds') },
    { icon: <History className="w-5 h-5" />, text: t('premium.history') },
  ];

  if (subscription.isPremium) {
    return (
      <div className="space-y-4 pb-24">
        {/* Back Button */}
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>{t('common.back')}</span>
        </button>

        {/* Premium Active Card */}
        <Card className="bg-gradient-to-br from-amber-400 via-orange-400 to-amber-500 text-white border-0 text-center" padding="lg">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 rounded-full mb-4">
            <Crown className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-2xl font-bold mb-2">Premium Active! 🎉</h1>
          <p className="text-white/80">
            Thank you for supporting BloomMom. You have access to all features.
          </p>
        </Card>

        {/* All Benefits Unlocked */}
        <Card>
          <h2 className="font-semibold text-gray-900 dark:text-white mb-4">Your Benefits</h2>
          <div className="space-y-3">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-center gap-3">
                <div className="w-8 h-8 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center">
                  <Check className="w-4 h-4 text-green-500" />
                </div>
                <span className="text-gray-700 dark:text-gray-300">{benefit.text}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-4 pb-24">
      {/* Back Button */}
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
      >
        <ArrowLeft className="w-5 h-5" />
        <span>{t('common.back')}</span>
      </button>

      {/* Header Card */}
      <Card className="bg-gradient-to-br from-pink-500 via-rose-500 to-purple-500 text-white border-0 text-center" padding="lg">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 rounded-full mb-4">
          <Crown className="w-10 h-10 text-white" />
        </div>
        <h1 className="text-2xl font-bold mb-2">{t('premium.title')}</h1>
        <p className="text-white/80">
          Unlock all features and remove ads forever
        </p>
        <div className="flex items-center justify-center gap-1 mt-4">
          <Sparkles className="w-5 h-5 text-yellow-300" />
          <Sparkles className="w-4 h-4 text-yellow-300" />
          <Sparkles className="w-5 h-5 text-yellow-300" />
        </div>
      </Card>

      {/* Benefits Card */}
      <Card>
        <h2 className="font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
          <Crown className="w-5 h-5 text-amber-500" />
          {t('premium.benefits')}
        </h2>
        <div className="space-y-3">
          {benefits.map((benefit, index) => (
            <div key={index} className="flex items-center gap-3">
              <div className="w-8 h-8 bg-pink-100 dark:bg-pink-900/30 rounded-full flex items-center justify-center text-pink-500">
                {benefit.icon}
              </div>
              <span className="text-gray-700 dark:text-gray-300">{benefit.text}</span>
            </div>
          ))}
        </div>
      </Card>

      {/* Price Card */}
      <Card className="bg-gradient-to-r from-pink-50 to-rose-50 dark:from-pink-900/20 dark:to-rose-900/20 border-2 border-pink-200 dark:border-pink-800">
        <div className="text-center">
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">{t('premium.price')}</p>
          <div className="flex items-center justify-center gap-1">
            <span className="text-4xl font-bold text-gray-900 dark:text-white">$4.99</span>
            <span className="text-gray-500 dark:text-gray-400">USD</span>
          </div>
          <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">
            One-time payment • No subscription
          </p>
        </div>
      </Card>

      {/* Action Buttons */}
      <div className="space-y-3">
        <Button fullWidth size="lg" onClick={handlePurchase}>
          <Crown className="w-5 h-5 mr-2" />
          {t('premium.buy')}
        </Button>
        <Button fullWidth variant="ghost" onClick={handleRestore}>
          {t('premium.restore')}
        </Button>
      </div>

      {/* Trust Badges */}
      <div className="flex items-center justify-center gap-4 text-xs text-gray-400 dark:text-gray-500">
        <span>🔒 Secure Payment</span>
        <span>•</span>
        <span>💳 Google Play / App Store</span>
      </div>
    </div>
  );
};

export default PremiumScreen;
