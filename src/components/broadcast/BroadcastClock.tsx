'use client';

import { useEffect, useState } from 'react';
import { cn } from '../navigation/CustomCursor';

interface BroadcastClockProps {
  className?: string;
  showDate?: boolean;
}

export default function BroadcastClock({ className, showDate = false }: BroadcastClockProps) {
  const [timeStr, setTimeStr] = useState<string>('');
  const [dateStr, setDateStr] = useState<string>('');

  useEffect(() => {
    const updateClock = () => {
      // Use IST (UTC+5:30)
      const now = new Date();
      const istTime = new Date(now.getTime() + (330 + now.getTimezoneOffset()) * 60000);
      
      const hours = String(istTime.getHours()).padStart(2, '0');
      const minutes = String(istTime.getMinutes()).padStart(2, '0');
      const seconds = String(istTime.getSeconds()).padStart(2, '0');
      
      setTimeStr(`${hours}:${minutes}:${seconds} IST`);
      
      if (showDate) {
        const days = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
        const day = days[istTime.getDay()];
        const date = String(istTime.getDate()).padStart(2, '0');
        const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
        const month = months[istTime.getMonth()];
        setDateStr(`${day} ${date} ${month}`);
      }
    };

    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => clearInterval(interval);
  }, [showDate]);

  // Prevent hydration mismatch by returning empty structure initially
  if (!timeStr) return <div className={cn("opacity-0", className)}>.</div>;

  return (
    <div className={cn("flex items-center gap-4", className)}>
      {showDate && <span>{dateStr}</span>}
      {showDate && <span>/</span>}
      <span>{timeStr}</span>
    </div>
  );
}
