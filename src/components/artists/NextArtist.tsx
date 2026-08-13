'use client';

import { Artist } from '../../types/broadcast';
import Link from 'next/link';
import PortalO from '../brand/PortalO';
import ArtistPortrait from './ArtistPortrait';

export default function NextArtist({ nextArtist }: { nextArtist: Artist }) {
  if (!nextArtist) return null;

  return (
    <div className="w-full relative h-[60vh] md:h-[80vh] border-t border-brand-border overflow-hidden bg-[#050505] flex flex-col justify-end">
      {/* Background Portrait Partially Visible */}
      <div className="absolute inset-0 opacity-30 transition-opacity duration-1000">
        <ArtistPortrait artist={nextArtist} isHovered={false} />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent mix-blend-multiply" />

      {/* Main Content Area */}
      <div className="relative z-10 w-full h-full flex flex-col items-center justify-center p-6 md:p-12 pointer-events-none">
        
        <span className="font-mono text-xs md:text-sm tracking-widest text-brand-muted uppercase mb-4 md:mb-8 text-center">
          NEXT SELECTOR
        </span>
        
        <h2 className="font-display font-bold text-[clamp(2.5rem,8vw,10rem)] leading-[0.8] tracking-tighter uppercase text-center max-w-[15ch]">
          {nextArtist.name}
        </h2>

        {/* Portal CTA */}
        <div className="absolute bottom-12 md:bottom-24 pointer-events-auto">
          <Link href={`/artists/${nextArtist.slug}`} data-cursor="ENTER">
            <PortalO size="hero" showText={true} text="ENTER" />
          </Link>
        </div>

      </div>
    </div>
  );
}
