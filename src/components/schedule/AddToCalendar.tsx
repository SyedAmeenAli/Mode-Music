'use client';

import { ScheduleEntry } from '../../types/broadcast';
import { cn } from '../navigation/CustomCursor';

interface AddToCalendarProps {
  entry: ScheduleEntry;
  className?: string;
  variant?: 'minimal' | 'full';
}

export default function AddToCalendar({ entry, className, variant = 'minimal' }: AddToCalendarProps) {
  const generateICS = () => {
    const start = new Date(entry.startAt);
    
    // For ICS we need YYYYMMDDTHHMMSSZ in UTC
    const formatICSDate = (date: Date) => {
      return date.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
    };

    const dtStart = formatICSDate(start);
    
    let dtEnd;
    if (entry.endAt) {
      dtEnd = formatICSDate(new Date(entry.endAt));
    } else {
      // Default to 2 hours if no end time
      const end = new Date(start.getTime() + 2 * 60 * 60 * 1000);
      dtEnd = formatICSDate(end);
    }

    const title = `MODE: ${entry.title}`;
    const description = `Tune in to the underground.\\n\\nWatch live at: https://mode.in/live\\n\\nSelectors: ${entry.artistIds.join(', ')}\\nCity: ${entry.cityId}`;
    
    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//MODE//Live Transmission//EN',
      'CALSCALE:GREGORIAN',
      'METHOD:PUBLISH',
      'BEGIN:VEVENT',
      `UID:${entry.id}@mode.in`,
      `DTSTAMP:${formatICSDate(new Date())}`,
      `DTSTART:${dtStart}`,
      `DTEND:${dtEnd}`,
      `SUMMARY:${title}`,
      `DESCRIPTION:${description}`,
      `LOCATION:mode.in/live`,
      'STATUS:CONFIRMED',
      'SEQUENCE:0',
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\\r\\n');

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `${entry.id}.ics`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <button
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        generateICS();
      }}
      className={cn(
        "group relative flex items-center justify-center font-mono text-[10px] tracking-widest uppercase transition-colors overflow-hidden",
        variant === 'full' ? "px-6 py-3 border border-white/20 hover:border-brand-purple" : "text-brand-muted hover:text-white",
        className
      )}
      data-cursor="CLICK"
    >
      <span className="relative z-10">ADD TO CALENDAR</span>
      
      {variant === 'full' && (
        <span className="absolute inset-0 bg-brand-purple translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out z-0" />
      )}
      {variant === 'full' && (
        <span className="absolute inset-0 z-10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-white">
          DOWNLOAD .ICS
        </span>
      )}
    </button>
  );
}
