'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { cn } from '../navigation/CustomCursor';
import { City, Genre } from '../../types/broadcast';

interface Props {
  cities: City[];
  genres: Genre[];
}

export default function ScheduleFilters({ cities, genres }: Props) {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const activeCity = searchParams.get('city');
  const activeGenre = searchParams.get('genre');
  const activeArtist = searchParams.get('artist');

  const handleFilter = (type: string, value: string | null) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value) {
      params.set(type, value);
    } else {
      params.delete(type);
    }
    router.push(`/schedule?${params.toString()}`, { scroll: false });
  };

  const hasActiveFilters = activeCity || activeGenre || activeArtist;

  return (
    <div className="border-t border-b border-white/10 py-6 my-12 hidden md:block">
      <div className="flex items-center gap-12 font-mono text-[10px] tracking-widest uppercase">
        
        {/* City Filter */}
        <div className="flex items-center gap-4">
          <span className="text-brand-muted">CITY:</span>
          <button 
            onClick={() => handleFilter('city', null)}
            className={cn("hover:text-brand-purple transition-colors", !activeCity ? "text-white" : "text-brand-muted")}
          >
            ALL
          </button>
          {cities.map(c => (
            <button 
              key={c.id}
              onClick={() => handleFilter('city', c.slug)}
              className={cn("hover:text-brand-purple transition-colors", activeCity === c.slug ? "text-brand-purple" : "text-brand-muted")}
            >
              {c.name}
            </button>
          ))}
        </div>

        {/* Separator */}
        <div className="w-px h-4 bg-white/20" />

        {/* Genre Filter */}
        <div className="flex items-center gap-4">
          <span className="text-brand-muted">GENRE:</span>
          <button 
            onClick={() => handleFilter('genre', null)}
            className={cn("hover:text-brand-purple transition-colors", !activeGenre ? "text-white" : "text-brand-muted")}
          >
            ALL
          </button>
          {genres.slice(0, 5).map(g => (
            <button 
              key={g.id}
              onClick={() => handleFilter('genre', g.slug)}
              className={cn("hover:text-brand-purple transition-colors", activeGenre === g.slug ? "text-brand-purple" : "text-brand-muted")}
            >
              {g.name}
            </button>
          ))}
        </div>
        
        {hasActiveFilters && (
          <button 
            onClick={() => router.push('/schedule', { scroll: false })}
            className="ml-auto text-brand-muted hover:text-white transition-colors"
          >
            CLEAR FILTERS ×
          </button>
        )}
      </div>
    </div>
  );
}
