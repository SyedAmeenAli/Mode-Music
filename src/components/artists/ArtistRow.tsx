'use client';

import { Artist } from '../../types/broadcast';
import Link from 'next/link';
import { cn } from '../navigation/CustomCursor';
import ArtistPortrait from './ArtistPortrait';

interface ArtistRowProps {
  artist: Artist;
  index: number;
  isActive: boolean;
  onHover: (artist: Artist | null) => void;
}

export default function ArtistRow({ artist, index, isActive, onHover }: ArtistRowProps) {
  return (
    <Link 
      href={`/artists/${artist.slug}`}
      className="frequency-line group relative flex flex-col md:flex-row md:items-end justify-between py-6 md:py-8 border-b border-white/10 w-full"
      onMouseEnter={() => onHover(artist)}
      onMouseLeave={() => onHover(null)}
      data-cursor="ENTER"
    >
      {/* Number & Name */}
      <div className="flex items-start md:items-baseline gap-4 md:gap-12 flex-1">
        <span className="font-mono text-xs md:text-sm text-brand-muted mt-2 md:mt-0 opacity-50">
          {String(index + 1).padStart(2, '0')}
        </span>
        <h2 className={cn(
          "font-display font-bold text-[clamp(2.5rem,6vw,6rem)] leading-[0.8] tracking-tighter uppercase transition-colors duration-500",
          isActive ? "text-brand-purple" : "text-foreground group-hover:text-white"
        )}>
          {artist.name}
        </h2>
      </div>

      {/* Meta (Desktop: Right aligned, Mobile: Flow below) */}
      <div className="flex flex-col md:items-end gap-1 md:gap-2 mt-4 md:mt-0 font-mono text-[10px] md:text-xs tracking-widest text-brand-muted uppercase">
        <div className="flex gap-4">
          <span>{artist.cityId?.replace('-', ' ')}</span>
          <span className="hidden md:inline opacity-30">/</span>
          <span className="hidden md:inline">{artist.genreIds.slice(0, 2).join(' / ')}</span>
        </div>
        
        {artist.type && (
          <span className={cn(
            "border border-white/10 px-2 py-0.5 rounded-sm inline-block w-fit transition-colors duration-300",
            isActive && "border-brand-purple/50 text-brand-purple"
          )}>
            {artist.type}
          </span>
        )}
      </div>

      {/* Mobile Inline Thumbnail (Only shows on mobile, hidden on desktop) */}
      <div className="md:hidden mt-6 h-48 w-full">
        <ArtistPortrait artist={artist} isHovered={false} />
      </div>
    </Link>
  );
}
