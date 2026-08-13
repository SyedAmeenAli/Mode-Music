'use client';

import { useEffect, useState } from 'react';
import { cn } from '../navigation/CustomCursor';

interface BroadcastCountdownProps {
  targetTimeStr: string; // E.g., "21:00 IST"
}

export default function BroadcastCountdown({ targetTimeStr }: BroadcastCountdownProps) {
  const [timeRemaining, setTimeRemaining] = useState('00 : 00 : 00');

  useEffect(() => {
    // For mock purposes, just countdown from 2 hours
    let totalSeconds = 2 * 3600 + 14 * 60 + 37; // 02:14:37

    const updateTimer = () => {
      if (totalSeconds <= 0) return;
      totalSeconds--;
      
      const h = Math.floor(totalSeconds / 3600);
      const m = Math.floor((totalSeconds % 3600) / 60);
      const s = totalSeconds % 60;
      
      setTimeRemaining(`${String(h).padStart(2, '0')} : ${String(m).padStart(2, '0')} : ${String(s).padStart(2, '0')}`);
    };

    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, [targetTimeStr]);

  return (
    <div className="font-mono text-3xl md:text-5xl tracking-[0.2em] text-[#F4F3EF]">
      {timeRemaining}
    </div>
  );
}
