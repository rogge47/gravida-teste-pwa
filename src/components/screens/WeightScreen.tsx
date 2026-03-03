/**
 * Weight Screen - Track weight with chart visualization
 * Uses Recharts for the weight progression chart
 */
import React, { useState, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { Plus, Scale, Trash2, Lock, TrendingUp } from 'lucide-react';
import { format } from 'date-fns';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { Input } from '../ui/Input';
import { useStore } from '../../store';

export const WeightScreen: React.FC = () => {
  const { t } = useTranslation();
  const weightEntries = useStore((state) => state.weightEntries);
  const addWeightEntry = useStore((state) => state.addWeightEntry);
  const deleteWeightEntry = useStore((state) => state.deleteWeightEntry);
  const settings = useStore((state) => state.settings);
  const isFeatureLocked = useStore((state) => state.isFeatureLocked);

  const [showForm, setShowForm] = useState(false);
  const [selectedDate, setSelectedDate] = useState(format(new Date(), 'yyyy-MM-dd'));
  const [weight, setWeight] = useState('');

  const locked = isFeatureLocked('weight');

  const handleSubmit = () => {
    const weightValue = parseFloat(weight);
    if (!isNaN(weightValue) && weightValue > 0) {
      addWeightEntry({
        date: selectedDate,
        weight: weightValue,
        unit: settings.weightUnit
      });
      setShowForm(false);
      setWeight('');
    }
  };

  // Calculate weight stats
  const stats = useMemo(() => {
    if (weightEntries.length === 0) return null;
    
    const sorted = [...weightEntries].sort((a, b) => 
      new Date(a.date).getTime() - new Date(b.date).getTime()
    );
    
    const initial = sorted[0].weight;
    const current = sorted[sorted.length - 1].weight;
    const gain = current - initial;

    return { initial, current, gain };
  }, [weightEntries]);

  // Prepare chart data
  const chartData = useMemo(() => {
    return [...weightEntries]
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
      .map((entry) => ({
        date: format(new Date(entry.date), 'MM/dd'),
        weight: entry.weight
      }));
  }, [weightEntries]);

  const sortedEntries = [...weightEntries].sort((a, b) => 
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
          {t('weight.title')}
        </h1>
        <Button
          size="sm"
          leftIcon={<Plus className="w-4 h-4" />}
          onClick={() => setShowForm(true)}
        >
          {t('weight.addEntry')}
        </Button>
      </div>

      {/* Stats Cards */}
      {stats && (
        <div className="grid grid-cols-3 gap-3">
          <Card padding="sm" className="text-center">
            <p className="text-xs text-gray-500 dark:text-gray-400">{t('weight.initial')}</p>
            <p className="text-lg font-bold text-gray-900 dark:text-white">
              {stats.initial} {t(`weight.${settings.weightUnit}`)}
            </p>
          </Card>
          <Card padding="sm" className="text-center">
            <p className="text-xs text-gray-500 dark:text-gray-400">{t('weight.current')}</p>
            <p className="text-lg font-bold text-gray-900 dark:text-white">
              {stats.current} {t(`weight.${settings.weightUnit}`)}
            </p>
          </Card>
          <Card padding="sm" className="text-center bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20">
            <p className="text-xs text-gray-500 dark:text-gray-400">{t('weight.gain')}</p>
            <p className={`text-lg font-bold ${stats.gain >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              {stats.gain >= 0 ? '+' : ''}{stats.gain.toFixed(1)} {t(`weight.${settings.weightUnit}`)}
            </p>
          </Card>
        </div>
      )}

      {/* Add Weight Form */}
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

            <Input
              type="number"
              step="0.1"
              label={`${t('weight.current')} (${t(`weight.${settings.weightUnit}`)})`}
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              placeholder="65.5"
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

      {/* Weight Chart */}
      {chartData.length > 1 && (
        <Card>
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-5 h-5 text-pink-500" />
            <h2 className="font-semibold text-gray-900 dark:text-white">{t('weight.chart')}</h2>
          </div>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis 
                  dataKey="date" 
                  tick={{ fontSize: 12 }}
                  stroke="#9ca3af"
                />
                <YAxis 
                  tick={{ fontSize: 12 }}
                  stroke="#9ca3af"
                  domain={['dataMin - 2', 'dataMax + 2']}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#fff', 
                    border: 'none', 
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                  }}
                />
                <Line 
                  type="monotone" 
                  dataKey="weight" 
                  stroke="#ec4899" 
                  strokeWidth={3}
                  dot={{ fill: '#ec4899', strokeWidth: 2, r: 4 }}
                  activeDot={{ r: 6, fill: '#ec4899' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>
      )}

      {/* Weight History */}
      {sortedEntries.length === 0 ? (
        <Card className="text-center py-8">
          <Scale className="w-12 h-12 text-gray-300 dark:text-gray-600 mx-auto mb-3" />
          <p className="text-gray-500 dark:text-gray-400">No weight entries yet</p>
        </Card>
      ) : (
        <div className="space-y-3">
          <h2 className="font-semibold text-gray-900 dark:text-white">{t('weight.history')}</h2>
          {sortedEntries.map((entry) => (
            <Card key={entry.id} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center">
                  <Scale className="w-5 h-5 text-blue-500" />
                </div>
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">
                    {entry.weight} {t(`weight.${entry.unit}`)}
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {format(new Date(entry.date), 'MMM d, yyyy')}
                  </p>
                </div>
              </div>
              <button
                onClick={() => deleteWeightEntry(entry.id)}
                className="p-2 text-gray-400 hover:text-red-500 transition-colors"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default WeightScreen;
