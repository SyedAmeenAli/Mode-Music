'use client';

import { useState } from 'react';
import Link from 'next/link';
import { cn } from '../navigation/CustomCursor';
import { ScheduleEntry, Artist, City } from '../../types/broadcast';

function formatScheduleTime(isoString: string) {
  try {
    const d = new Date(isoString);
    return d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'Asia/Kolkata' });
  } catch (e) {
    return isoString;
  }
}

interface Props {
  schedule: ScheduleEntry[];
  artists: Artist[];
  cities: City[];
}

export default function SchedulePreviewClient({ schedule, artists, cities }: Props) {
  const [hoveredRow, setHoveredRow] = useState<string | null>(null);

  return (
    <section className="w-full bg-[#020202] text-[#F4F3EF] py-24 md:py-32 flex flex-col justify-center border-t border-brand-border">
      <div className="max-w-[1400px] mx-auto w-full px-6 md:px-12 flex justify-between items-end mb-16 md:mb-24">
        <h2 className="font-display font-bold text-[clamp(2rem,6vw,6rem)] tracking-tighter uppercase leading-[0.8]">
          UPCOMING<br />SIGNAL.
        </h2>
        <span className="font-mono text-[10px] tracking-widest text-brand-muted uppercase hidden md:block">
          ALL TIMES IST
        </span>
      </div>

      <div className="w-full max-w-[1400px] mx-auto flex flex-col border-t border-brand-border">
        {schedule.map((item) => {
          const city = cities.find(c => c.id === item.cityId);
          const artist = artists.find(a => a.id === item.artistIds[0]);
          return (
            <Link 
              href="/schedule"
              key={item.id}
              className="group relative flex items-center justify-between py-6 md:py-8 border-b border-brand-border cursor-pointer overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.19,1,0.22,1)]"
              style={{ height: hoveredRow === item.id ? '200px' : '100px' }}
              onMouseEnter={() => setHoveredRow(item.id)}
              onMouseLeave={() => setHoveredRow(null)}
              data-cursor="VIEW PROGRAMME"
            >
              {/* Background Purple Line extending from left */}
              <div className={cn(
                "absolute top-0 left-0 h-[1px] bg-brand-purple transition-all duration-[800ms] ease-[cubic-bezier(0.19,1,0.22,1)] z-0",
                hoveredRow === item.id ? "w-full" : "w-0"
              )} />

              {/* Time (Huge) */}
              <div className={cn(
                "relative z-10 flex items-center font-display font-bold text-[clamp(3rem,8vw,8rem)] tracking-tighter uppercase transition-transform duration-700 ease-[cubic-bezier(0.19,1,0.22,1)]",
                hoveredRow === item.id ? "translate-x-4 md:translate-x-12 text-brand-purple" : "text-brand-muted"
              )}>
                {formatScheduleTime(item.startAt)}
              </div>

              {/* Middle Data */}
              <div className="relative z-10 flex-1 flex flex-col md:flex-row justify-between items-end md:items-center px-4 md:px-12">
                <span className={cn(
                  "font-sans font-bold text-lg md:text-3xl uppercase tracking-tighter transition-transform duration-500 ease-out",
                  hoveredRow === item.id ? "translate-x-4" : "translate-x-0"
                )}>
                  {item.title}
                </span>
                
                <span className="font-mono text-[10px] tracking-widest uppercase opacity-50 mt-2 md:mt-0 text-right">
                  {artist?.name || item.artistIds[0]} <br/> {city?.name || item.cityId}
                </span>
              </div>

              {/* Right Side: Arrow & Image Preview */}
              <div className="relative z-10 hidden md:flex items-center gap-8 px-6">
                <span className={cn(
                  "font-mono text-xl text-brand-purple transition-all duration-500",
                  hoveredRow === item.id ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"
                )}>
                  →
                </span>

                {/* Clip Path Image Reveal */}
                <div 
                  className={cn(
                    "w-[240px] h-[140px] bg-cover bg-center transition-all duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] origin-right",
                    hoveredRow === item.id 
                      ? "opacity-100 scale-100 filter-none" 
                      : "opacity-0 scale-95 grayscale"
                  )}
                  style={{ 
                    backgroundImage: `url(${item.poster || artist?.portrait})`,
                    clipPath: hoveredRow === item.id ? 'inset(0% 0% 0% 0%)' : 'inset(0% 100% 0% 0%)'
                  }}
                />
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
