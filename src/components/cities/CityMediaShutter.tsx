'use client';

import { City } from '../../types/broadcast';
import { cn } from '../navigation/CustomCursor';

interface CityMediaShutterProps {
  cities: City[];
  activeCityId: string | null;
}

export default function CityMediaShutter({ cities, activeCityId }: CityMediaShutterProps) {
  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden bg-[#050505] pointer-events-none">
      {cities.map((city) => {
        const isActive = city.id === activeCityId;
        
        return (
          <div 
            key={city.id}
            className={cn(
              "absolute inset-0 transition-all duration-1000 ease-[cubic-bezier(0.19,1,0.22,1)]",
              isActive ? "opacity-100 z-10" : "opacity-0 z-0",
              // The "shutter" effect using clip-path
              isActive ? "clip-path-full" : "clip-path-shutter-up"
            )}
            style={{
              clipPath: isActive ? 'polygon(0 0, 100% 0, 100% 100%, 0 100%)' : 'polygon(0 100%, 100% 100%, 100% 100%, 0 100%)'
            }}
          >
            {city.heroMedia ? (
              <div 
                className={cn(
                  "w-full h-full bg-cover bg-center transition-transform duration-1000 ease-out",
                  isActive ? "scale-100 grayscale-[0.2]" : "scale-110 grayscale"
                )}
                style={{ backgroundImage: `url(${city.heroMedia})` }}
              />
            ) : (
              <div className="w-full h-full bg-[#111] flex items-center justify-center">
                <span className="font-mono text-[10px] tracking-widest text-brand-purple">
                  SIGNAL PENDING
                </span>
              </div>
            )}
            
            {/* Grain overlay */}
            <div className="absolute inset-0 opacity-20 bg-grain mix-blend-overlay" />

            {/* Purple exposure edge — flashes as the shutter opens */}
            <div className={cn(
              "absolute inset-0 bg-brand-purple mix-blend-screen pointer-events-none transition-opacity duration-500",
              isActive ? "opacity-0 delay-500" : "opacity-40"
            )} />
          </div>
        );
      })}
    </div>
  );
}
