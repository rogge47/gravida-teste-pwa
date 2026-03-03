/**
 * Reminders Screen - Set and manage medication/appointment reminders
 * Uses local notifications (simulated in web version)
 */
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Plus, Bell, Trash2, Lock, Clock, ToggleLeft, ToggleRight } from 'lucide-react';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { Input } from '../ui/Input';
import { useStore } from '../../store';

export const RemindersScreen: React.FC = () => {
  const { t } = useTranslation();
  const reminders = useStore((state) => state.reminders);
  const addReminder = useStore((state) => state.addReminder);
  const deleteReminder = useStore((state) => state.deleteReminder);
  const toggleReminder = useStore((state) => state.toggleReminder);
  const isFeatureLocked = useStore((state) => state.isFeatureLocked);

  const [showForm, setShowForm] = useState(false);
  const [time, setTime] = useState('09:00');
  const [message, setMessage] = useState('');
  const [repeat, setRepeat] = useState<'once' | 'daily' | 'weekly'>('daily');

  const locked = isFeatureLocked('reminders');

  const handleSubmit = () => {
    if (message.trim()) {
      addReminder({
        time,
        message: message.trim(),
        repeat,
        enabled: true
      });
      setShowForm(false);
      setMessage('');
      setTime('09:00');
      setRepeat('daily');

      // Request notification permission (Web API)
      if ('Notification' in window && Notification.permission === 'default') {
        Notification.requestPermission();
      }
    }
  };

  const repeatLabels = {
    once: t('reminders.once'),
    daily: t('reminders.daily'),
    weekly: t('reminders.weekly')
  };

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
          {t('reminders.title')}
        </h1>
        <Button
          size="sm"
          leftIcon={<Plus className="w-4 h-4" />}
          onClick={() => setShowForm(true)}
        >
          {t('reminders.add')}
        </Button>
      </div>

      {/* Add Reminder Form */}
      {showForm && (
        <Card className="border-2 border-pink-200 dark:border-pink-800">
          <div className="space-y-4">
            <Input
              type="time"
              label={t('reminders.time')}
              value={time}
              onChange={(e) => setTime(e.target.value)}
            />

            <Input
              label={t('reminders.message')}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Take prenatal vitamins..."
            />

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                {t('reminders.repeat')}
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(['once', 'daily', 'weekly'] as const).map((r) => (
                  <button
                    key={r}
                    onClick={() => setRepeat(r)}
                    className={`py-2 px-3 rounded-xl text-sm font-medium transition-all ${
                      repeat === r
                        ? 'bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-400'
                        : 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400'
                    }`}
                  >
                    {repeatLabels[r]}
                  </button>
                ))}
              </div>
            </div>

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

      {/* Reminders List */}
      {reminders.length === 0 ? (
        <Card className="text-center py-8">
          <Bell className="w-12 h-12 text-gray-300 dark:text-gray-600 mx-auto mb-3" />
          <p className="text-gray-500 dark:text-gray-400">{t('reminders.noReminders')}</p>
        </Card>
      ) : (
        <div className="space-y-3">
          {reminders.map((reminder) => (
            <Card key={reminder.id} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  reminder.enabled 
                    ? 'bg-pink-100 dark:bg-pink-900/30' 
                    : 'bg-gray-100 dark:bg-gray-800'
                }`}>
                  <Bell className={`w-5 h-5 ${
                    reminder.enabled ? 'text-pink-500' : 'text-gray-400'
                  }`} />
                </div>
                <div>
                  <p className={`font-medium ${
                    reminder.enabled 
                      ? 'text-gray-900 dark:text-white' 
                      : 'text-gray-400 dark:text-gray-500'
                  }`}>
                    {reminder.message}
                  </p>
                  <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                    <Clock className="w-3 h-3" />
                    <span>{reminder.time}</span>
                    <span>•</span>
                    <span>{repeatLabels[reminder.repeat]}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => toggleReminder(reminder.id)}
                  className="p-2 text-gray-400 hover:text-pink-500 transition-colors"
                >
                  {reminder.enabled 
                    ? <ToggleRight className="w-6 h-6 text-pink-500" />
                    : <ToggleLeft className="w-6 h-6" />
                  }
                </button>
                <button
                  onClick={() => deleteReminder(reminder.id)}
                  className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Notification Permission Notice */}
      {'Notification' in window && Notification.permission === 'default' && (
        <Card className="bg-blue-50 dark:bg-blue-900/20 border-blue-100 dark:border-blue-800">
          <div className="flex items-center gap-3">
            <Bell className="w-5 h-5 text-blue-500" />
            <div>
              <p className="text-sm font-medium text-blue-700 dark:text-blue-300">
                Enable Notifications
              </p>
              <p className="text-xs text-blue-600 dark:text-blue-400">
                Allow notifications to receive reminders
              </p>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
};

export default RemindersScreen;
