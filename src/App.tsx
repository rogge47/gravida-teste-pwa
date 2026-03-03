/**
 * BloomMom - Pregnancy Tracking App
 * Main Application Component
 * 
 * Features:
 * - Week-by-week pregnancy tracking
 * - Baby development info with fruit comparisons
 * - Symptom tracking
 * - Weight tracking with charts
 * - Reminders with notifications
 * - Multi-language support (9 languages)
 * - Dark/Light mode
 * - 7-day free trial with premium upgrade
 */
import { useState, useEffect } from 'react';
import { useStore } from './store';
import './i18n';

// Screens
import { DisclaimerScreen } from './components/screens/DisclaimerScreen';
import { ConsentScreen } from './components/screens/ConsentScreen';
import { OnboardingScreen } from './components/screens/OnboardingScreen';
import { HomeScreen } from './components/screens/HomeScreen';
import { SymptomsScreen } from './components/screens/SymptomsScreen';
import { WeightScreen } from './components/screens/WeightScreen';
import { RemindersScreen } from './components/screens/RemindersScreen';
import { SettingsScreen } from './components/screens/SettingsScreen';
import { PremiumScreen } from './components/screens/PremiumScreen';

// Layout
import { BottomNav, TabType } from './components/layout/BottomNav';
import { AdBanner } from './components/layout/AdBanner';

// App flow states
type AppFlow = 'disclaimer' | 'consent' | 'onboarding' | 'main' | 'premium';

function App() {
  const consent = useStore((state) => state.consent);
  const profile = useStore((state) => state.profile);
  const settings = useStore((state) => state.settings);

  // Determine initial flow state
  const getInitialFlow = (): AppFlow => {
    if (!consent.disclaimerAccepted) return 'disclaimer';
    if (!consent.localStorageConsent || !consent.adsConsent) return 'consent';
    if (!profile) return 'onboarding';
    return 'main';
  };

  const [appFlow, setAppFlow] = useState<AppFlow>(getInitialFlow);
  const [activeTab, setActiveTab] = useState<TabType>('home');

  // Apply dark mode class to document
  useEffect(() => {
    if (settings.darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [settings.darkMode]);

  // Handle disclaimer exit (close app simulation)
  const handleDisclaimerExit = () => {
    // In a real app, this would close the application
    alert('You must accept the disclaimer to use BloomMom. The app will now close.');
    window.close();
    // Fallback: redirect to blank page
    window.location.href = 'about:blank';
  };

  // Render current flow screen
  const renderScreen = () => {
    switch (appFlow) {
      case 'disclaimer':
        return (
          <DisclaimerScreen
            onAccept={() => setAppFlow('consent')}
            onExit={handleDisclaimerExit}
          />
        );

      case 'consent':
        return (
          <ConsentScreen
            onComplete={() => setAppFlow(profile ? 'main' : 'onboarding')}
          />
        );

      case 'onboarding':
        return (
          <OnboardingScreen
            onComplete={() => setAppFlow('main')}
          />
        );

      case 'premium':
        return (
          <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
            <div className="max-w-lg mx-auto px-4 pt-6">
              <PremiumScreen onBack={() => setAppFlow('main')} />
            </div>
          </div>
        );

      case 'main':
      default:
        return (
          <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
            <div className="max-w-lg mx-auto px-4 pt-6">
              {activeTab === 'home' && <HomeScreen />}
              {activeTab === 'symptoms' && <SymptomsScreen />}
              {activeTab === 'weight' && <WeightScreen />}
              {activeTab === 'reminders' && <RemindersScreen />}
              {activeTab === 'settings' && (
                <SettingsScreen onNavigateToPremium={() => setAppFlow('premium')} />
              )}
            </div>
            <AdBanner />
            <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
          </div>
        );
    }
  };

  return (
    <div className="font-sans antialiased">
      {renderScreen()}
    </div>
  );
}

export default App;
