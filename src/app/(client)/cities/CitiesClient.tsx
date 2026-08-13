'use client';

import { useState } from 'react';
import Link from 'next/link';
import { cn } from '@/components/navigation/CustomCursor';
import CityMediaShutter from '@/components/cities/CityMediaShutter';
import { City, BroadcastSet } from '@/types/broadcast';

interface Props {
  cities: City[];
  sets: BroadcastSet[];
}

export default function CitiesClient({ cities, sets }: Props) {
  // On desktop, we can default to the first city being active if hovered over nothing, or just keep null
  const [activeCityId, setActiveCityId] = useState<string | null>(cities[0]?.id || null);

  return (
    <main className="relative min-h-screen bg-[#050505] overflow-hidden flex flex-col md:flex-row">
      
      {/* Desktop Split: Left (Typography), Right (Shutter Media) */}
      
      {/* Left Column - Index */}
      <div className="relative z-20 w-full md:w-1/2 min-h-[60vh] md:min-h-screen flex flex-col pt-32 pb-32 px-6 md:px-12 bg-[#050505]">
        
        <div className="mb-16">
          <span className="font-mono text-[10px] tracking-widest text-brand-muted uppercase block mb-8">
            LOCAL FREQUENCIES
          </span>
          <h1 className="font-display font-bold text-[clamp(4rem,10vw,12rem)] leading-[0.8] tracking-tighter uppercase">
            ACROSS <br/>
            INDIA.
          </h1>
        </div>

        <div className="flex flex-col mt-auto w-full max-w-xl">
          {cities.map((city, index) => {
            const isHovered = activeCityId === city.id;
            const setDocs = sets.filter(s => s.cityId === city.id && s.status === 'published');

            return (
              <Link 
                key={city.id}
                href={`/cities/${city.slug}`}
                className={cn(
                  "group relative w-full border-b border-white/10 py-6 md:py-8 transition-opacity duration-500 flex items-center justify-between",
                  activeCityId && !isHovered ? "opacity-30" : "opacity-100"
                )}
                onMouseEnter={() => setActiveCityId(city.id)}
                data-cursor="ENTER CITY"
              >
                <div className="flex items-center gap-6 md:gap-8">
                  <span className="font-mono text-xs text-brand-muted opacity-50">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h2 className="font-display font-bold text-[clamp(2.5rem,5vw,6rem)] leading-[0.8] tracking-tighter uppercase text-foreground group-hover:text-brand-purple transition-colors duration-300">
                    {city.name}
                  </h2>
                </div>

                <div className="flex flex-col items-end gap-1 font-mono text-[10px] tracking-widest text-brand-muted uppercase">
                  <span>{city.latitude?.toFixed(4)}° N</span>
                  <span>{city.longitude?.toFixed(4)}° E</span>
                  <span className={cn(
                    "mt-2 text-brand-purple transition-opacity duration-300",
                    isHovered ? "opacity-100" : "opacity-0"
                  )}>
                    {setDocs.length} TRANSMISSIONS
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Right Column - Media Shutter (Desktop) / Mobile Background */}
      <div className="relative w-full md:w-1/2 h-[40vh] md:h-screen md:sticky md:top-0 border-l border-white/10 overflow-hidden order-first md:order-last">
        {/* Only show shutter right pane if we have an active city */}
        <CityMediaShutter cities={cities} activeCityId={activeCityId} />
        
        {/* Coordinate HUD overlay */}
        {activeCityId && (
          <div className="absolute top-6 right-6 md:top-12 md:right-12 z-20 font-mono text-[10px] tracking-widest text-white mix-blend-difference hidden md:block">
            {cities.find(c => c.id === activeCityId)?.code} / LIVE
          </div>
        )}
      </div>

    </main>
  );
}
