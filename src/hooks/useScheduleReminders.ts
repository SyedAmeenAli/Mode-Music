'use client';

import { useState, useEffect } from 'react';

const REMINDERS_KEY = 'mode_schedule_reminders';

export function useScheduleReminders() {
  const [reminders, setReminders] = useState<string[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(REMINDERS_KEY);
      if (stored) {
        setReminders(JSON.parse(stored));
      }
    } catch (e) {
      console.error('Failed to load reminders', e);
    }
    setIsLoaded(true);
  }, []);

  const toggleReminder = (scheduleId: string) => {
    setReminders(prev => {
      let next;
      if (prev.includes(scheduleId)) {
        next = prev.filter(id => id !== scheduleId);
      } else {
        next = [...prev, scheduleId];
      }
      try {
        localStorage.setItem(REMINDERS_KEY, JSON.stringify(next));
      } catch (e) {
        console.error('Failed to save reminder', e);
      }
      return next;
    });
  };

  const hasReminder = (scheduleId: string) => reminders.includes(scheduleId);

  return { reminders, toggleReminder, hasReminder, isLoaded };
}
