import { Event } from '../../types/events';
import { cn } from '../../lib/utils';
import { getCity } from '../../services/content';
import SignalField from '../motion/SignalField';

interface EventPosterProps {
  event: Event;
  className?: string;
}

export default async function EventPoster({ event, className }: EventPosterProps) {
  // If there's a real poster image, use it
  if (event.poster) {
    return (
      <SignalField as="div" strength={0.6} className={cn("relative w-full aspect-[3/4] bg-[#111] overflow-hidden", className)}>
        <div
          className="absolute inset-0 bg-cover bg-center grayscale mix-blend-luminosity"
          style={{ backgroundImage: `url(${event.poster})` }}
        />
        <div className="absolute inset-0 bg-brand-purple/20 mix-blend-overlay" />
        <div className="absolute inset-0 bg-grain opacity-50 mix-blend-overlay pointer-events-none" />
      </SignalField>
    );
  }

  // Otherwise, procedural typographic poster
  const city = event.cityId ? await getCity(event.cityId) : null;
  const date = new Date(event.startAt);
  const day = date.getDate().toString().padStart(2, '0');
  const month = date.toLocaleString('en-US', { month: 'short' }).toUpperCase();
  
  // Deterministic seed based on event ID length or character codes to slightly vary layouts
  const seed = event.id.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const isDark = seed % 2 === 0;

  return (
    <SignalField
      as="div"
      strength={0.5}
      className={cn(
        "relative w-full aspect-[3/4] p-4 md:p-6 flex flex-col justify-between overflow-hidden border",
        isDark ? "bg-[#111] text-white border-white/10" : "bg-[#E5E4DF] text-[#050505] border-black/10",
        className
      )}
    >
      {/* Background elements */}
      <div className="absolute top-[-10%] right-[-10%] opacity-10 font-display font-bold text-[15vw] leading-none tracking-tighter mix-blend-overlay break-words w-[150%]">
        {event.title}
      </div>
      <div className="absolute bottom-1/4 left-0 w-full h-px bg-current opacity-20 transform -rotate-12" />
      <div className="absolute top-1/4 right-0 w-full h-px bg-current opacity-20 transform rotate-45" />

      {/* Top Bar */}
      <div className="relative z-10 flex justify-between items-start">
        <div className="flex flex-col">
          <span className="font-display font-bold text-5xl md:text-7xl leading-none tracking-tighter">
            {day}
          </span>
          <span className="font-display font-bold text-3xl md:text-5xl leading-none tracking-tighter">
            {month}
          </span>
        </div>
        <div className="text-right">
          <span className="font-mono text-[10px] tracking-widest uppercase block opacity-60">
            {event.id.replace('evt-', 'SEQ ')}
          </span>
          <span className={cn(
            "font-mono text-[10px] tracking-widest uppercase px-2 py-1 mt-2 inline-block font-bold",
            isDark ? "bg-white text-black" : "bg-black text-white"
          )}>
            {event.status}
          </span>
        </div>
      </div>

      {/* Middle/Title */}
      <div className="relative z-10 my-auto">
        <h3 className="font-display font-bold text-4xl md:text-5xl uppercase tracking-tighter leading-[0.9] break-words mix-blend-difference">
          {event.title}
        </h3>
        {city && (
          <div className="font-mono text-xs tracking-widest uppercase mt-4 flex items-center gap-2 opacity-80">
            <div className="w-1.5 h-1.5 bg-brand-purple" />
            {city.name}
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="relative z-10 flex justify-between items-end border-t border-current pt-4 border-opacity-20">
        <div className="flex flex-col gap-1 w-2/3">
          {event.artistIds.slice(0, 3).map((artistId, i) => (
            <span key={i} className="font-mono text-[10px] tracking-widest uppercase opacity-80 truncate">
              {artistId.replace('artist-', 'ARTIST ')}
            </span>
          ))}
          {event.artistIds.length > 3 && (
            <span className="font-mono text-[10px] tracking-widest uppercase opacity-50">
              + MORE
            </span>
          )}
        </div>
        
        {/* Fake Barcode/Registration mark */}
        <div className="w-16 h-8 flex items-end justify-between opacity-30 mix-blend-overlay">
          {[...Array(12)].map((_, i) => (
            <div key={i} className="bg-current" style={{ 
              width: `${(seed % (i + 1)) + 1}px`, 
              height: `${100 - (i * 5)}%` 
            }} />
          ))}
        </div>
      </div>

      <div className="absolute inset-0 bg-grain opacity-40 mix-blend-overlay pointer-events-none" />
    </SignalField>
  );
}
