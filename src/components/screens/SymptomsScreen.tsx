/**
 * Symptoms Screen - Track and log pregnancy symptoms
 * Premium feature after trial
 */
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Plus, Activity, Trash2, Lock } from 'lucide-react';
import { format } from 'date-fns';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { Input } from '../ui/Input';
import { useStore } from '../../store';
import { SymptomType } from '../../types';
import { symptomTypes } from '../../data/weekData';

export const SymptomsScreen: React.FC = () => {
  const { t } = useTranslation();
  const symptoms = useStore((state) => state.symptoms);
  const addSymptom = useStore((state) => state.addSymptom);
  const deleteSymptom = useStore((state) => state.deleteSymptom);
  const isFeatureLocked = useStore((state) => state.isFeatureLocked);

  const [showForm, setShowForm] = useState(false);
  const [selectedDate, setSelectedDate] = useState(format(new Date(), 'yyyy-MM-dd'));
  const [selectedSymptom, setSelectedSymptom] = useState<SymptomType>('nausea');
  const [intensity, setIntensity] = useState<'mild' | 'moderate' | 'severe'>('mild');
  const [notes, setNotes] = useState('');

  const locked = isFeatureLocked('symptoms');

  const handleSubmit = () => {
    addSymptom({
      date: selectedDate,
      symptom: selectedSymptom,
      intensity,
      notes: notes || undefined
    });
    setShowForm(false);
    setNotes('');
  };

  const intensityColors = {
    mild: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
    moderate: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
    severe: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
  };

  const sortedSymptoms = [...symptoms].sort((a, b) => 
    new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  if (locked) {
    return (
      <div className="flex flex-col items-center justify-center h-64 text-center px-4">
        <div className="w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mb-4">
          <Lock className="w-8 h-8 text-gray-400" />
        </div>
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
          {t('common.locked')}
        </h2>
        <p className="text-gray-500 dark:text-gray-400 mb-4">
          {t('common.trialExpired')}
        </p>
        <Button>
          {t('common.upgrade')}
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-4 pb-24">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          {t('symptoms.title')}
        </h1>
        <Button
          size="sm"
          leftIcon={<Plus className="w-4 h-4" />}
          onClick={() => setShowForm(true)}
        >
          {t('symptoms.add')}
        </Button>
      </div>

      {/* Add Symptom Form */}
      {showForm && (
        <Card className="border-2 border-pink-200 dark:border-pink-800">
          <div className="space-y-4">
            <Input
              type="date"
              label={t('symptoms.selectDate')}
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              max={format(new Date(), 'yyyy-MM-dd')}
            />

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                {t('symptoms.selectSymptom')}
              </label>
              <select
                value={selectedSymptom}
                onChange={(e) => setSelectedSymptom(e.target.value as SymptomType)}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-pink-500"
              >
                {symptomTypes.map((symptom) => (
                  <option key={symptom} value={symptom}>
                    {t(`symptomNames.${symptom}`)}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                {t('symptoms.intensity')}
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(['mild', 'moderate', 'severe'] as const).map((level) => (
                  <button
                    key={level}
                    onClick={() => setIntensity(level)}
                    className={`py-2 px-3 rounded-xl text-sm font-medium transition-all ${
                      intensity === level
                        ? intensityColors[level]
                        : 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400'
                    }`}
                  >
                    {t(`symptoms.${level}`)}
                  </button>
                ))}
              </div>
            </div>

            <Input
              label={t('symptoms.notes')}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Optional notes..."
            />

            <div className="flex gap-2">
              <Button fullWidth onClick={handleSubmit}>
                {t('common.save')}
              </Button>
              <Button fullWidth variant="ghost" onClick={() => setShowForm(false)}>
                {t('common.cancel')}
              </Button>
            </div>
          </div>
        </Card>
      )}

      {/* Symptoms List */}
      {sortedSymptoms.length === 0 ? (
        <Card className="text-center py-8">
          <Activity className="w-12 h-12 text-gray-300 dark:text-gray-600 mx-auto mb-3" />
          <p className="text-gray-500 dark:text-gray-400">{t('symptoms.noSymptoms')}</p>
        </Card>
      ) : (
        <div className="space-y-3">
          {sortedSymptoms.map((entry) => (
            <Card key={entry.id} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-pink-100 dark:bg-pink-900/30 rounded-full flex items-center justify-center">
                  <Activity className="w-5 h-5 text-pink-500" />
                </div>
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">
                    {t(`symptomNames.${entry.symptom}`)}
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {format(new Date(entry.date), 'MMM d, yyyy')}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className={`px-2 py-1 rounded-lg text-xs font-medium ${intensityColors[entry.intensity]}`}>
                  {t(`symptoms.${entry.intensity}`)}
                </span>
                <button
                  onClick={() => deleteSymptom(entry.id)}
                  className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default SymptomsScreen;
