'use client';

import { BroadcastSet } from '../../types/broadcast';
import Link from 'next/link';
import { useState } from 'react';
import { cn } from '../navigation/CustomCursor';
import SignalField from '../motion/SignalField';

interface ArchiveIndexProps {
  sets: BroadcastSet[];
}

export default function ArchiveIndex({ sets }: ArchiveIndexProps) {
  const [hoveredSet, setHoveredSet] = useState<BroadcastSet | null>(null);

  if (sets.length === 0) {
    return (
      <div className="w-full min-h-[50vh] flex flex-col items-center justify-center py-32 px-6">
        <h2 className="font-display font-bold text-[clamp(2.5rem,6vw,6rem)] tracking-tighter uppercase text-brand-purple mb-6 text-center leading-none">
          NOTHING ON THIS<br />FREQUENCY.
        </h2>
      </div>
    );
  }

  const formatDuration = (seconds?: number) => {
    if (!seconds) return '—';
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  return (
    <div className="relative w-full max-w-[1600px] mx-auto px-6 md:px-12 py-12 md:py-24 flex flex-col md:flex-row">
      
      {/* Left: Typography Index */}
      <div className="w-full md:w-3/5 lg:w-2/3 flex flex-col">
        {/* Header Row */}
        <div className="hidden md:flex items-center py-4 border-b border-brand-border font-mono text-[10px] tracking-widest text-brand-muted uppercase mb-4">
          <div className="w-16">ID</div>
          <div className="flex-1">TITLE / ARTIST</div>
          <div className="w-32 hidden lg:block">CITY</div>
          <div className="w-48 hidden lg:block">GENRES</div>
          <div className="w-24 text-right">DATE</div>
          <div className="w-16 text-right">DUR</div>
        </div>

        {/* BroadcastSet Rows */}
        {sets.map(set => (
          <Link 
            key={set.id}
            href={`/sets/${set.slug}`}
            className="frequency-line group flex flex-col md:flex-row md:items-center py-6 border-b border-white/5 hover:border-brand-purple/50 transition-colors"
            onMouseEnter={() => setHoveredSet(set)}
            onMouseLeave={() => setHoveredSet(null)}
            data-cursor="OPEN"
          >
            {/* Mobile Layout */}
            <div className="md:hidden flex flex-col gap-2 w-full">
              <div className="flex justify-between items-center font-mono text-[10px] tracking-widest text-brand-muted uppercase">
                <span>{set.id.replace('set-', '')}</span>
                <span>{set.date}</span>
              </div>
              <h3 className="font-sans font-bold text-xl uppercase group-hover:text-brand-purple transition-colors">
                {set.title}
              </h3>
              <div className="font-mono text-[10px] tracking-widest text-brand-muted uppercase truncate">
                {set.artistIds.join(', ')} <span className="opacity-50">/</span> {set.cityId}
              </div>
            </div>

            {/* Desktop Layout */}
            <div className="hidden md:flex items-center w-full">
              <div className="w-16 font-mono text-[10px] tracking-widest text-brand-muted group-hover:text-foreground transition-colors">
                {set.id.replace('set-', '')}
              </div>
              
              <div className="flex-1 pr-4">
                <h3 className="font-sans font-bold text-lg uppercase group-hover:text-brand-purple transition-colors leading-tight">
                  {set.title}
                </h3>
                <span className="font-mono text-[10px] tracking-widest text-brand-muted uppercase mt-1 block group-hover:text-foreground transition-colors">
                  {set.artistIds.join(', ')}
                </span>
              </div>
              
              <div className="w-32 hidden lg:block font-mono text-[10px] tracking-widest text-brand-muted uppercase group-hover:text-foreground transition-colors">
                {set.cityId}
              </div>
              
              <div className="w-48 hidden lg:block font-mono text-[10px] tracking-widest text-brand-muted uppercase truncate pr-4 group-hover:text-foreground transition-colors">
                {set.genreIds.join(', ')}
              </div>
              
              <div className="w-24 text-right font-mono text-[10px] tracking-widest text-brand-muted group-hover:text-foreground transition-colors">
                {set.date}
              </div>
              
              <div className="w-16 text-right font-mono text-[10px] tracking-widest text-brand-purple">
                {formatDuration(set.duration)}
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Right: Hover Preview Pane (Desktop Only) */}
      <div className="hidden md:block md:w-2/5 lg:w-1/3 pl-12 lg:pl-24 sticky top-32 h-[600px]">
        {/* Preview Container — reactive signal field, intensity rises when a row is hovered */}
        <SignalField
          as="div"
          strength={hoveredSet ? 0.8 : 0.15}
          className={cn(
            "w-full h-full relative overflow-hidden bg-[#050505] border border-white/5",
            hoveredSet && "is-active"
          )}
        >
          {sets.map(set => (
            <div 
              key={set.id}
              className={cn(
                "absolute inset-0 bg-cover bg-center filter grayscale transition-all duration-500 ease-out",
                hoveredSet?.id === set.id 
                  ? "opacity-100 scale-100 clip-path-full" 
                  : "opacity-0 scale-95 clip-path-inset-bottom"
              )}
              style={{ 
                backgroundImage: `url(${set.poster})`,
                clipPath: hoveredSet?.id === set.id ? 'inset(0% 0% 0% 0%)' : 'inset(100% 0% 0% 0%)'
              }}
            >
              <div className="absolute inset-0 bg-black/40 mix-blend-multiply" />
            </div>
          ))}
          
          {/* Default state */}
          <div className={cn(
            "absolute inset-0 flex flex-col items-center justify-center transition-opacity duration-500",
            hoveredSet ? "opacity-0" : "opacity-100"
          )}>
            <div className="w-full h-full scanlines opacity-20" />
            <div className="absolute inset-0 bg-grain opacity-30" />
            <span className="relative z-10 font-mono text-[10px] tracking-widest text-brand-muted uppercase border border-white/10 px-4 py-2">
              HOVER TO PREVIEW
            </span>
          </div>
        </SignalField>
      </div>

    </div>
  );
}
