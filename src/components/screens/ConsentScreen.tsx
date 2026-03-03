/**
 * GDPR/LGPD Consent Screen
 * Requires user consent for local storage and personalized ads
 */
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Database, Megaphone, CheckCircle } from 'lucide-react';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { useStore } from '../../store';

interface ConsentScreenProps {
  onComplete: () => void;
}

export const ConsentScreen: React.FC<ConsentScreenProps> = ({ onComplete }) => {
  const { t } = useTranslation();
  const setConsents = useStore((state) => state.setConsents);
  
  const [localStorageConsent, setLocalStorageConsent] = useState(false);
  const [adsConsent, setAdsConsent] = useState(false);
  const [showError, setShowError] = useState(false);

  const handleContinue = () => {
    if (localStorageConsent && adsConsent) {
      setConsents(localStorageConsent, adsConsent);
      onComplete();
    } else {
      setShowError(true);
    }
  };

  const ConsentCheckbox = ({
    checked,
    onChange,
    icon,
    label
  }: {
    checked: boolean;
    onChange: () => void;
    icon: React.ReactNode;
    label: string;
  }) => (
    <button
      onClick={onChange}
      className={`w-full flex items-start gap-4 p-4 rounded-xl border-2 transition-all ${
        checked 
          ? 'border-pink-500 bg-pink-50 dark:bg-pink-900/20' 
          : 'border-gray-200 dark:border-gray-700 hover:border-gray-300'
      }`}
    >
      <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
        checked 
          ? 'border-pink-500 bg-pink-500' 
          : 'border-gray-300 dark:border-gray-600'
      }`}>
        {checked && <CheckCircle className="w-4 h-4 text-white" />}
      </div>
      <div className="flex-1 flex items-start gap-3 text-left">
        <div className="w-8 h-8 rounded-lg bg-pink-100 dark:bg-pink-900/30 flex items-center justify-center flex-shrink-0">
          {icon}
        </div>
        <span className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed">
          {label}
        </span>
      </div>
    </button>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-rose-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex items-center justify-center p-4">
      <Card className="max-w-lg w-full">
        {/* Header */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-pink-500 to-rose-500 rounded-full mb-4">
            <Database className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            {t('consent.title')}
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mt-2 text-sm">
            We need your consent to provide the best experience
          </p>
        </div>

        {/* Consent Options */}
        <div className="space-y-4 mb-6">
          <ConsentCheckbox
            checked={localStorageConsent}
            onChange={() => {
              setLocalStorageConsent(!localStorageConsent);
              setShowError(false);
            }}
            icon={<Database className="w-4 h-4 text-pink-500" />}
            label={t('consent.localStorage')}
          />
          
          <ConsentCheckbox
            checked={adsConsent}
            onChange={() => {
              setAdsConsent(!adsConsent);
              setShowError(false);
            }}
            icon={<Megaphone className="w-4 h-4 text-pink-500" />}
            label={t('consent.ads')}
          />
        </div>

        {/* Error Message */}
        {showError && (
          <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl p-3 mb-4">
            <p className="text-red-600 dark:text-red-400 text-sm text-center">
              {t('consent.required')}
            </p>
          </div>
        )}

        {/* Continue Button */}
        <Button
          fullWidth
          size="lg"
          onClick={handleContinue}
          disabled={!localStorageConsent || !adsConsent}
        >
          {t('consent.continue')}
        </Button>

        {/* Privacy Note */}
        <p className="text-center text-xs text-gray-400 dark:text-gray-500 mt-4">
          Your data is stored locally on your device and is never shared with third parties.
        </p>
      </Card>
    </div>
  );
};

export default ConsentScreen;
