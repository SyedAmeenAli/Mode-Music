import { ScheduleEntry } from '../../types/broadcast';
import { getArtist } from '../../services/content';
import { getCity } from '../../services/content';
import { getGenre } from '../../services/content';
import { formatScheduleTime, getScheduleStatus, getDurationString, getStatusLabel } from '../../lib/schedule';
import Link from 'next/link';
import { cn } from '../../lib/utils';
import ReminderButton from './ReminderButton';
import AddToCalendar from './AddToCalendar';

interface ScheduleRowProps {
  entry: ScheduleEntry;
  isToday?: boolean;
}

export default async function ScheduleRow({ entry, isToday }: ScheduleRowProps) {
  const status = getScheduleStatus(entry);
  const statusLabel = getStatusLabel(entry);
  const duration = getDurationString(entry);

  const city = await getCity(entry.cityId);
  const primaryArtistId = entry.artistIds[0];
  const primaryArtist = primaryArtistId ? await getArtist(primaryArtistId) : null;
  const genres = (await Promise.all(entry.genreIds.map(id => getGenre(id)))).map(g => g?.name).filter(Boolean);

  const isLive = status === 'live';
  const isCancelled = status === 'cancelled';
  const isCompleted = status === 'completed';

  return (
    <div
      className={cn(
        "frequency-line group relative flex flex-col md:flex-row md:items-center py-6 md:py-8 border-b border-white/10 transition-colors duration-500 overflow-hidden",
        isLive ? "bg-brand-purple text-black md:px-6 -mx-6 md:-mx-6" : "hover:bg-white/5",
        isCompleted ? "opacity-40 hover:opacity-100" : ""
      )}
      data-cursor={isLive ? "ENTER LIVE" : "VIEW"}
    >
      {/* Live Scan Line (absolute) */}
      {isLive && (
        <div className="absolute top-0 left-0 w-full h-[1px] bg-white animate-pulse" />
      )}

      {/* Time (Large Graphic) */}
      <div className={cn(
        "w-full md:w-[20%] font-display font-bold text-5xl md:text-7xl tracking-tighter mb-4 md:mb-0 transition-transform duration-500 group-hover:translate-x-4",
        isCancelled && "line-through opacity-50"
      )}>
        {formatScheduleTime(entry.startAt)}
      </div>

      {/* Info Block */}
      <div className="w-full md:w-[45%] flex flex-col items-start justify-center pr-8 z-10 transition-transform duration-500 group-hover:translate-x-2">
        <h3 className={cn(
          "font-sans font-bold text-2xl md:text-3xl uppercase tracking-tight mb-2 transition-colors",
          isLive ? "text-black" : "text-foreground group-hover:text-brand-purple",
          isCancelled && "line-through opacity-50 text-brand-muted"
        )}>
          {entry.title}
        </h3>
        
        <div className={cn(
          "flex flex-col md:flex-row md:items-center gap-2 md:gap-4 font-mono text-[10px] tracking-widest uppercase mt-1",
          isLive ? "text-black/80" : "text-brand-muted"
        )}>
          {primaryArtist && (
            <Link href={`/artists/${primaryArtist.slug}`} className="hover:text-white transition-colors">
              {primaryArtist.name} ↗
            </Link>
          )}
          <span className="hidden md:inline opacity-30">/</span>
          {city && (
            <Link href={`/cities/${city.slug}`} className="hover:text-white transition-colors">
              {city.name}
            </Link>
          )}
          <span className="hidden md:inline opacity-30">/</span>
          <span>{genres.slice(0,2).join(' + ')}</span>
          
          {duration && (
            <>
              <span className="hidden md:inline opacity-30">/</span>
              <span>{duration}</span>
            </>
          )}
        </div>
      </div>

      {/* Status & Actions */}
      <div className="w-full md:w-[35%] flex flex-col md:flex-row md:items-center justify-end gap-4 mt-6 md:mt-0 z-10">
        <div className={cn(
          "font-mono text-[10px] tracking-[0.2em] uppercase font-bold",
          isLive ? "text-white bg-black px-3 py-1" : "text-brand-muted",
          isCancelled && "text-red-500"
        )}>
          {statusLabel}
        </div>

        {/* Dynamic CTAs based on status */}
        {!isCancelled && (
          <div className="flex gap-4 md:opacity-0 md:-translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500">
            {isLive && (
              <Link href="/live" className="font-mono text-xs tracking-widest uppercase border border-black/20 px-4 py-2 hover:bg-black hover:text-white transition-colors">
                ENTER LIVE ↗
              </Link>
            )}
            
            {status === 'scheduled' && (
              <>
                <ReminderButton scheduleId={entry.id} />
                <AddToCalendar entry={entry} />
              </>
            )}

            {isCompleted && (
              <Link href="/sets" className="font-mono text-xs tracking-widest uppercase text-brand-purple hover:text-white transition-colors">
                WATCH SET ↗
              </Link>
            )}
          </div>
        )}
      </div>

      {/* Hover Poster Reveal (Desktop only) */}
      {!isLive && primaryArtist?.portrait && (
        <div className="absolute right-0 top-0 w-1/4 h-full hidden md:block opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-[#050505] to-transparent z-10" />
          <div className="w-full h-full bg-cover bg-center grayscale opacity-30 mix-blend-screen" style={{ backgroundImage: `url(${primaryArtist.portrait})` }} />
        </div>
      )}
    </div>
  );
}
