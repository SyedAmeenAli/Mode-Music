'use client';

import { useBroadcast } from '../../context/BroadcastContext';
import { cn } from '../navigation/CustomCursor';
import Tracklist from './Tracklist';
import Link from 'next/link';
import { City, Genre } from '../../types/broadcast';

interface Props {
  cities: City[];
  genres: Genre[];
}

export default function BroadcastInfoDrawer({ cities, genres }: Props) {
  const { broadcast, isDrawerOpen, setIsDrawerOpen } = useBroadcast();

  if (!broadcast) return null;

  return (
    <div 
      className={cn(
        "fixed top-0 right-0 h-[100dvh] w-full md:w-[35vw] bg-[#020202] border-l border-white/10 z-[60] transform transition-transform duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] overflow-y-auto no-scrollbar",
        isDrawerOpen ? "translate-x-0" : "translate-x-full"
      )}
    >
      <div className="absolute inset-0 bg-grain opacity-20 pointer-events-none mix-blend-overlay" />
      
      {/* Tiny purple scanning line on entrance */}
      <div className={cn(
        "absolute top-0 left-0 w-[2px] bg-brand-purple h-full transition-transform duration-[1.5s] ease-in-out",
        isDrawerOpen ? "translate-y-full" : "-translate-y-full"
      )} />

      <div className="relative z-10 p-6 md:p-12 min-h-full flex flex-col">
        
        {/* Header */}
        <div className="flex items-center justify-between mb-16">
          <span className="font-mono text-[10px] tracking-widest uppercase text-brand-muted">
            BROADCAST INFO
          </span>
          <button 
            onClick={() => setIsDrawerOpen(false)}
            className="font-mono text-xl text-foreground hover:text-brand-purple transition-colors"
            data-cursor="VIEW"
          >
            ×
          </button>
        </div>

        {/* Title & Metadata */}
        <div className="mb-12">
          <h2 className="font-display font-bold text-[clamp(2.5rem,5vw,5rem)] tracking-tighter uppercase leading-[0.8] mb-6">
            {broadcast.title}
          </h2>
          
          <div className="flex flex-col gap-2 font-mono text-xs tracking-widest text-brand-muted uppercase">
            {broadcast.artist && (
              <Link href={`/artists/${broadcast.artist.slug}`} className="text-foreground hover:text-brand-purple transition-colors w-fit">
                {broadcast.artist.name} ↗
              </Link>
            )}
            
            {(() => {
              const city = cities.find(c => c.id === broadcast.city);
              if (!city) return <p>{broadcast.city} / INDIA</p>;
              return (
                <Link href={`/cities/${city.slug}`} className="hover:text-brand-purple transition-colors w-fit">
                  {city.name} ↗
                </Link>
              );
            })()}
            
            <p>{broadcast.date}</p>
            
            <div className="flex flex-wrap gap-2 mt-2">
              {broadcast.genres.map(genreId => {
                const genre = genres.find(g => g.id === genreId);
                if (!genre) return <span key={genreId} className="border border-white/10 px-2 py-1">{genreId}</span>;
                return (
                  <Link 
                    key={genre.id} 
                    href={`/genres/${genre.slug}`}
                    className="border border-white/10 px-2 py-1 hover:border-brand-purple hover:text-brand-purple transition-colors"
                  >
                    {genre.name} ↗
                  </Link>
                );
              })}
            </div>
          </div>
        </div>

        {/* Description */}
        {broadcast.description && (
          <p className="font-sans text-sm md:text-base text-[#F4F3EF]/80 leading-relaxed max-w-md">
            {broadcast.description}
          </p>
        )}

        {/* Tracklist */}
        <div className="flex-1">
          <Tracklist tracks={broadcast.tracklist} />
        </div>

        {/* Next Scheduled Broadcast Teaser */}
        {broadcast.nextBroadcast && (
          <div className="mt-16 pt-8 border-t border-brand-border">
            <span className="font-mono text-[10px] tracking-widest text-brand-muted uppercase mb-4 block">
              NEXT TRANSMISSION
            </span>
            <Link href="/schedule" className="group cursor-pointer block" data-cursor="VIEW">
              <span className="font-sans font-bold text-lg uppercase group-hover:text-brand-purple transition-colors">
                {broadcast.nextBroadcast.title} ↗
              </span>
              <span className="block mt-2 font-mono text-xs text-brand-muted uppercase">
                {broadcast.nextBroadcast.startTime}
              </span>
            </Link>
          </div>
        )}

      </div>
    </div>
  );
}
