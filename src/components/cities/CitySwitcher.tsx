'use client';

import { City } from '../../types/broadcast';
import Link from 'next/link';
import { cn } from '../navigation/CustomCursor';

export default function CitySwitcher({ currentCity, allCities }: { currentCity: City, allCities: City[] }) {
  const otherCities = allCities.filter(c => c.id !== currentCity.id);

  if (otherCities.length === 0) return null;

  return (
    <div className="py-24 border-t border-brand-border">
      <span className="font-mono text-[10px] tracking-widest text-brand-muted uppercase block mb-12">
        TUNE ELSEWHERE.
      </span>
      
      <div className="flex flex-col md:flex-row flex-wrap gap-x-12 gap-y-6">
        {otherCities.map(city => (
          <Link 
            key={city.id}
            href={`/cities/${city.slug}`}
            className="group relative block overflow-hidden"
            data-cursor="ENTER CITY"
          >
            <h4 className="font-display font-bold text-[clamp(2.5rem,5vw,6rem)] leading-[0.8] tracking-tighter uppercase text-brand-muted group-hover:text-white transition-colors duration-500 z-10 relative mix-blend-difference">
              {city.name}
            </h4>
            
            {/* Hover preview image */}
            {city.heroMedia && (
              <div 
                className="absolute inset-0 bg-cover bg-center opacity-0 group-hover:opacity-100 transition-all duration-700 scale-110 group-hover:scale-100 z-0 grayscale"
                style={{ backgroundImage: `url(${city.heroMedia})` }}
              />
            )}
          </Link>
        ))}
      </div>
    </div>
  );
}
