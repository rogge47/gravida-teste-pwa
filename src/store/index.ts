/**
 * Zustand store for BloomMom app state management
 * Handles persistence with localStorage
 */
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { 
  AppState, 
  UserProfile, 
  SymptomEntry, 
  WeightEntry, 
  Reminder,
  AppSettings
} from '../types';

// Trial duration in days
const TRIAL_DAYS = 7;

interface AppStore extends AppState {
  // Consent actions
  acceptDisclaimer: () => void;
  setConsents: (localStorage: boolean, ads: boolean) => void;
  
  // Profile actions
  setProfile: (profile: UserProfile) => void;
  updateProfile: (updates: Partial<UserProfile>) => void;
  
  // Subscription actions
  startTrial: () => void;
  upgradeToPremium: () => void;
  isTrialActive: () => boolean;
  isFeatureLocked: (feature: string) => boolean;
  getTrialDaysRemaining: () => number;
  
  // Settings actions
  updateSettings: (settings: Partial<AppSettings>) => void;
  toggleDarkMode: () => void;
  
  // Symptom actions
  addSymptom: (symptom: Omit<SymptomEntry, 'id' | 'createdAt'>) => void;
  updateSymptom: (id: string, updates: Partial<SymptomEntry>) => void;
  deleteSymptom: (id: string) => void;
  
  // Weight actions
  addWeightEntry: (entry: Omit<WeightEntry, 'id' | 'createdAt'>) => void;
  updateWeightEntry: (id: string, updates: Partial<WeightEntry>) => void;
  deleteWeightEntry: (id: string) => void;
  
  // Reminder actions
  addReminder: (reminder: Omit<Reminder, 'id' | 'createdAt'>) => void;
  updateReminder: (id: string, updates: Partial<Reminder>) => void;
  deleteReminder: (id: string) => void;
  toggleReminder: (id: string) => void;
  
  // Backup actions
  exportData: () => string;
  importData: (data: string) => boolean;
  resetAllData: () => void;
}

// Generate unique ID
const generateId = () => Math.random().toString(36).substring(2, 15);

// Initial state
const initialState: AppState = {
  consent: {
    disclaimerAccepted: false,
    localStorageConsent: false,
    adsConsent: false,
  },
  profile: null,
  subscription: {
    isPremium: false,
  },
  settings: {
    darkMode: false,
    language: 'en-US',
    weightUnit: 'kg',
    notificationsEnabled: true,
  },
  symptoms: [],
  weightEntries: [],
  reminders: [],
};

// Create store with persistence
export const useStore = create<AppStore>()(
  persist(
    (set, get) => ({
      ...initialState,
      
      // Consent actions
      acceptDisclaimer: () => set((state) => ({
        consent: { ...state.consent, disclaimerAccepted: true }
      })),
      
      setConsents: (localStorage: boolean, ads: boolean) => set((state) => ({
        consent: {
          ...state.consent,
          localStorageConsent: localStorage,
          adsConsent: ads,
          consentDate: new Date().toISOString(),
        }
      })),
      
      // Profile actions
      setProfile: (profile: UserProfile) => {
        set({ profile });
        // Start trial when profile is created
        get().startTrial();
      },
      
      updateProfile: (updates: Partial<UserProfile>) => set((state) => ({
        profile: state.profile ? { ...state.profile, ...updates } : null
      })),
      
      // Subscription actions
      startTrial: () => {
        const now = new Date();
        const trialEnd = new Date(now);
        trialEnd.setDate(trialEnd.getDate() + TRIAL_DAYS);
        
        set((state) => ({
          subscription: {
            ...state.subscription,
            trialStartDate: now.toISOString(),
            trialEndDate: trialEnd.toISOString(),
          }
        }));
      },
      
      upgradeToPremium: () => set((state) => ({
        subscription: {
          ...state.subscription,
          isPremium: true,
          purchaseDate: new Date().toISOString(),
        }
      })),
      
      isTrialActive: () => {
        const { subscription } = get();
        if (subscription.isPremium) return true;
        if (!subscription.trialEndDate) return false;
        
        return new Date() < new Date(subscription.trialEndDate);
      },
      
      getTrialDaysRemaining: () => {
        const { subscription } = get();
        if (subscription.isPremium) return Infinity;
        if (!subscription.trialEndDate) return 0;
        
        const now = new Date();
        const end = new Date(subscription.trialEndDate);
        const diffTime = end.getTime() - now.getTime();
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        
        return Math.max(0, diffDays);
      },
      
      isFeatureLocked: (feature: string) => {
        const { subscription } = get();
        const isTrialActive = get().isTrialActive();
        
        // Premium users have access to everything
        if (subscription.isPremium) return false;
        
        // During trial, all features are available
        if (isTrialActive) return false;
        
        // Free features (always available)
        const freeFeatures = ['currentWeek', 'dueDate', 'babySize'];
        if (freeFeatures.includes(feature)) return false;
        
        // All other features are locked
        return true;
      },
      
      // Settings actions
      updateSettings: (updates: Partial<AppSettings>) => set((state) => ({
        settings: { ...state.settings, ...updates }
      })),
      
      toggleDarkMode: () => set((state) => ({
        settings: { ...state.settings, darkMode: !state.settings.darkMode }
      })),
      
      // Symptom actions
      addSymptom: (symptom) => set((state) => ({
        symptoms: [
          ...state.symptoms,
          { ...symptom, id: generateId(), createdAt: new Date().toISOString() }
        ]
      })),
      
      updateSymptom: (id, updates) => set((state) => ({
        symptoms: state.symptoms.map((s) => 
          s.id === id ? { ...s, ...updates } : s
        )
      })),
      
      deleteSymptom: (id) => set((state) => ({
        symptoms: state.symptoms.filter((s) => s.id !== id)
      })),
      
      // Weight actions
      addWeightEntry: (entry) => set((state) => ({
        weightEntries: [
          ...state.weightEntries,
          { ...entry, id: generateId(), createdAt: new Date().toISOString() }
        ]
      })),
      
      updateWeightEntry: (id, updates) => set((state) => ({
        weightEntries: state.weightEntries.map((w) => 
          w.id === id ? { ...w, ...updates } : w
        )
      })),
      
      deleteWeightEntry: (id) => set((state) => ({
        weightEntries: state.weightEntries.filter((w) => w.id !== id)
      })),
      
      // Reminder actions
      addReminder: (reminder) => set((state) => ({
        reminders: [
          ...state.reminders,
          { ...reminder, id: generateId(), createdAt: new Date().toISOString() }
        ]
      })),
      
      updateReminder: (id, updates) => set((state) => ({
        reminders: state.reminders.map((r) => 
          r.id === id ? { ...r, ...updates } : r
        )
      })),
      
      deleteReminder: (id) => set((state) => ({
        reminders: state.reminders.filter((r) => r.id !== id)
      })),
      
      toggleReminder: (id) => set((state) => ({
        reminders: state.reminders.map((r) => 
          r.id === id ? { ...r, enabled: !r.enabled } : r
        )
      })),
      
      // Backup actions
      exportData: () => {
        const state = get();
        const exportObj = {
          profile: state.profile,
          symptoms: state.symptoms,
          weightEntries: state.weightEntries,
          reminders: state.reminders,
          settings: state.settings,
          exportDate: new Date().toISOString(),
          version: '1.0.0',
        };
        return JSON.stringify(exportObj, null, 2);
      },
      
      importData: (data: string) => {
        try {
          const parsed = JSON.parse(data);
          if (parsed.profile) {
            set({
              profile: parsed.profile,
              symptoms: parsed.symptoms || [],
              weightEntries: parsed.weightEntries || [],
              reminders: parsed.reminders || [],
              settings: { ...get().settings, ...parsed.settings },
            });
          }
          return true;
        } catch {
          return false;
        }
      },
      
      resetAllData: () => set(initialState),
    }),
    {
      name: 'bloommom-storage',
    }
  )
);

export default useStore;
