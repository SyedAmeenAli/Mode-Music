'use client';

import { useScheduleReminders } from '../../hooks/useScheduleReminders';
import { cn } from '../navigation/CustomCursor';

interface ReminderButtonProps {
  scheduleId: string;
  className?: string;
  variant?: 'minimal' | 'full';
}

export default function ReminderButton({ scheduleId, className, variant = 'minimal' }: ReminderButtonProps) {
  const { hasReminder, toggleReminder, isLoaded } = useScheduleReminders();

  if (!isLoaded) return null;

  const isSet = hasReminder(scheduleId);

  return (
    <button
      onClick={(e) => {
        e.preventDefault(); // In case it's inside a Link
        e.stopPropagation();
        toggleReminder(scheduleId);
      }}
      className={cn(
        "group relative flex items-center justify-center font-mono text-[10px] tracking-widest uppercase transition-colors overflow-hidden",
        variant === 'full' ? "px-6 py-3 border border-white/20 hover:border-brand-purple" : "text-brand-muted hover:text-white",
        isSet && variant === 'full' ? "bg-white text-black border-white hover:bg-white/90" : "",
        isSet && variant === 'minimal' ? "text-brand-purple" : "",
        className
      )}
      data-cursor="CLICK"
    >
      <span className="relative z-10">
        {isSet ? 'REMINDER SET' : 'REMIND ME'}
      </span>
      
      {/* Glitch hover effect on full variant */}
      {variant === 'full' && !isSet && (
        <span className="absolute inset-0 bg-brand-purple translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out z-0" />
      )}
      {variant === 'full' && !isSet && (
        <span className="absolute inset-0 z-10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-white">
          REMIND ME
        </span>
      )}
    </button>
  );
}
