/**
 * TypeScript type definitions for BloomMom app
 */

// User profile with pregnancy data
export interface UserProfile {
  id: string;
  name?: string;
  lmpDate: string; // Last Menstrual Period date (ISO string)
  dueDate: string; // Estimated due date (ISO string)
  createdAt: string;
}

// Symptom entry
export interface SymptomEntry {
  id: string;
  date: string;
  symptom: SymptomType;
  intensity: 'mild' | 'moderate' | 'severe';
  notes?: string;
  createdAt: string;
}

// Available symptom types
export type SymptomType =
  | 'nausea'
  | 'fatigue'
  | 'headache'
  | 'backPain'
  | 'cramping'
  | 'bloating'
  | 'moodSwings'
  | 'insomnia'
  | 'heartburn'
  | 'swelling'
  | 'constipation'
  | 'dizziness'
  | 'breastTenderness'
  | 'frequentUrination'
  | 'foodCravings'
  | 'foodAversions';

// Weight entry
export interface WeightEntry {
  id: string;
  date: string;
  weight: number;
  unit: 'kg' | 'lbs';
  createdAt: string;
}

// Reminder
export interface Reminder {
  id: string;
  message: string;
  time: string; // HH:mm format
  repeat: 'once' | 'daily' | 'weekly';
  enabled: boolean;
  createdAt: string;
}

// App consent state
export interface ConsentState {
  disclaimerAccepted: boolean;
  localStorageConsent: boolean;
  adsConsent: boolean;
  consentDate?: string;
}

// Subscription/Premium state
export interface SubscriptionState {
  isPremium: boolean;
  trialStartDate?: string;
  trialEndDate?: string;
  purchaseDate?: string;
}

// App settings
export interface AppSettings {
  darkMode: boolean;
  language: string;
  weightUnit: 'kg' | 'lbs';
  notificationsEnabled: boolean;
}

// Week development data
export interface WeekData {
  week: number;
  fruit: string;
  fruitEmoji: string;
  sizeLength: string; // in cm
  sizeWeight: string; // in grams
  development: {
    'en-US': string;
    'pt-BR': string;
    'es': string;
    [key: string]: string;
  };
}

// Complete app state
export interface AppState {
  // Consent
  consent: ConsentState;
  
  // User profile
  profile: UserProfile | null;
  
  // Subscription
  subscription: SubscriptionState;
  
  // Settings
  settings: AppSettings;
  
  // Data
  symptoms: SymptomEntry[];
  weightEntries: WeightEntry[];
  reminders: Reminder[];
}
