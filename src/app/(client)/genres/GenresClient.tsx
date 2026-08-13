'use client';

import { useState } from 'react';
import GenreEnvironment from '@/components/genres/GenreEnvironment';
import Link from 'next/link';
import { cn } from '@/components/navigation/CustomCursor';
import { Genre, BroadcastSet } from '@/types/broadcast';

interface Props {
  genres: Genre[];
  sets: BroadcastSet[];
}

export default function GenresClient({ genres, sets }: Props) {
  const [activeGenre, setActiveGenre] = useState<string | null>(null);

  const activeGenreData = genres.find(g => g.id === activeGenre);

  return (
    <main className="relative min-h-screen bg-[#050505] overflow-hidden">
      
      {/* Background Environment */}
      <GenreEnvironment 
        visualMode={activeGenreData?.visualMode} 
        isActive={true} 
      />

      <div className="relative z-10 w-full min-h-screen flex flex-col pt-32 pb-32">
        <div className="px-6 md:px-12 mb-16">
          <span className="font-mono text-[10px] tracking-widest text-brand-muted uppercase block mb-8">
            FREQUENCIES
          </span>
          <h1 className="font-display font-bold text-[clamp(4rem,10vw,12rem)] leading-[0.8] tracking-tighter uppercase max-w-[20ch]">
            PICK <br/>
            YOUR <br/>
            POISON.
          </h1>
        </div>

        <div className="flex flex-col mt-12">
          {genres.map(genre => {
            const isHovered = activeGenre === genre.id;
            const setDocs = sets.filter(s => s.genreIds.includes(genre.id) && s.status === 'published');

            return (
              <Link 
                key={genre.id}
                href={`/genres/${genre.slug}`}
                className={cn(
                  "group relative w-full border-b border-white/5 py-4 md:py-6 px-6 md:px-12 transition-colors duration-500 flex items-center justify-between",
                  activeGenre && !isHovered ? "opacity-30" : "opacity-100",
                  isHovered ? "bg-white/5" : "hover:bg-white/5"
                )}
                onMouseEnter={() => setActiveGenre(genre.id)}
                onMouseLeave={() => setActiveGenre(null)}
                data-cursor="ENTER"
              >
                <h2 className={cn(
                  "font-display font-bold text-[clamp(3rem,8vw,10rem)] leading-[0.8] tracking-tighter uppercase transition-transform duration-700 ease-out origin-left whitespace-nowrap overflow-hidden text-ellipsis",
                  isHovered ? "scale-y-[1.15] scale-x-105 text-white" : "scale-100 text-foreground"
                )}>
                  {genre.name}
                </h2>

                <div className={cn(
                  "absolute right-6 md:right-12 top-1/2 -translate-y-1/2 flex flex-col items-end gap-2 transition-all duration-500 pointer-events-none",
                  isHovered ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
                )}>
                  <span className="font-mono text-xs tracking-widest text-brand-purple uppercase bg-black px-3 py-1">
                    {setDocs.length.toString().padStart(2, '0')} SETS
                  </span>
                  <span className="font-mono text-[10px] tracking-widest text-foreground uppercase mix-blend-difference hidden md:block">
                    ENTER FREQUENCY ↗
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </main>
  );
}
