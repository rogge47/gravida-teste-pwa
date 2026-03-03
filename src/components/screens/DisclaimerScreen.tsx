/**
 * Medical Disclaimer Screen - Required before first use
 * Must be accepted to continue using the app
 */
import React from 'react';
import { useTranslation } from 'react-i18next';
import { Shield, AlertTriangle } from 'lucide-react';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { useStore } from '../../store';

interface DisclaimerScreenProps {
  onAccept: () => void;
  onExit: () => void;
}

export const DisclaimerScreen: React.FC<DisclaimerScreenProps> = ({ onAccept, onExit }) => {
  const { t } = useTranslation();
  const acceptDisclaimer = useStore((state) => state.acceptDisclaimer);

  const handleAccept = () => {
    acceptDisclaimer();
    onAccept();
  };

  const handleExit = () => {
    onExit();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-rose-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex items-center justify-center p-4">
      <Card className="max-w-lg w-full">
        {/* Icon and Title */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-amber-400 to-orange-400 rounded-full mb-4">
            <AlertTriangle className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            {t('disclaimer.title')}
          </h1>
        </div>

        {/* Disclaimer Text */}
        <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-xl p-4 mb-6">
          <div className="flex items-start gap-3">
            <Shield className="w-5 h-5 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-1" />
            <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed whitespace-pre-line">
              {t('disclaimer.text')}
            </p>
          </div>
        </div>

        {/* Important Notice */}
        <div className="bg-pink-50 dark:bg-pink-900/20 rounded-xl p-4 mb-6">
          <p className="text-pink-700 dark:text-pink-300 text-sm text-center font-medium">
            ⚕️ This app is for informational purposes only
          </p>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <Button
            fullWidth
            size="lg"
            onClick={handleAccept}
          >
            {t('disclaimer.accept')}
          </Button>
          <Button
            fullWidth
            size="lg"
            variant="ghost"
            onClick={handleExit}
          >
            {t('disclaimer.exit')}
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default DisclaimerScreen;
