import { ScheduleEntry } from '../../types/broadcast';
import { getCity } from '../../services/content';
import { formatScheduleTimeWithZone, getScheduleStatus } from '../../lib/schedule';
import { cn } from '../navigation/CustomCursor';

interface ProgrammeTickerProps {
  entries: ScheduleEntry[];
  className?: string;
}

export default async function ProgrammeTicker({ entries, className }: ProgrammeTickerProps) {
  if (entries.length === 0) return null;

  // We duplicate entries to create a seamless loop
  const displayEntries = [...entries, ...entries, ...entries].slice(0, 15);

  return (
    <div className={cn("w-full overflow-hidden border-b border-white/10 bg-[#050505] flex items-center h-8", className)}>
      <div className="flex whitespace-nowrap animate-marquee">
        {await Promise.all(displayEntries.map(async (entry, idx) => {
          const city = await getCity(entry.cityId);
          const status = getScheduleStatus(entry);
          
          let prefix = '';
          if (status === 'live') prefix = '● LIVE';
          else if (status === 'scheduled') prefix = 'NEXT';
          else prefix = 'ARCHIVE';

          return (
            <div key={`${entry.id}-${idx}`} className="flex items-center">
              <span className={cn(
                "font-mono text-[10px] tracking-[0.2em] uppercase px-4",
                status === 'live' ? "text-brand-purple" : "text-brand-muted"
              )}>
                {prefix} / {city?.name || entry.cityId} / {formatScheduleTimeWithZone(entry.startAt)}
              </span>
              <span className="text-brand-muted/30 px-2">+</span>
            </div>
          );
        }))}
      </div>
      {/* We need a CSS keyframe for animate-marquee. We can add it in global CSS or inline style later.
          Tailwind doesn't have animate-marquee by default unless added in config, but we have a scrolling ticker in global CSS or we can do a simple inline animation.
      */}
      <style dangerouslySetInnerHTML={{ __html: `
        .animate-marquee {
          animation: marquee 40s linear infinite;
        }
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-33.33%); }
        }
      `}} />
    </div>
  );
}
