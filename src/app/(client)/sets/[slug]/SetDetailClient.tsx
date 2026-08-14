'use client';

import { useBroadcast } from '@/context/BroadcastContext';
import { useEffect, useRef } from 'react';
import BroadcastPlayer from '@/components/broadcast/BroadcastPlayer';
import BroadcastControls from '@/components/broadcast/BroadcastControls';
import SetMetadata from '@/components/archive/SetMetadata';
import RelatedSets from '@/components/archive/RelatedSets';
import NextSet from '@/components/archive/NextSet';
import Tracklist from '@/components/broadcast/Tracklist';
import { cn } from '@/components/navigation/CustomCursor';
import { useIdleControls } from '@/hooks/useIdleControls';
import { BroadcastSet, Artist, City, Genre } from '@/types/broadcast';

interface Props {
  set: BroadcastSet;
  nextSet: BroadcastSet | null;
  allSets: BroadcastSet[];
  artists: Artist[];
  cities: City[];
  genres: Genre[];
}

export default function SetDetailClient({ set, nextSet, allSets, artists, cities, genres }: Props) {
  const { 
    setMode, 
    setActiveMedia, 
    isDrawerOpen, 
    setIsDrawerOpen,
    isPlaying
  } = useBroadcast();
  
  const containerRef = useRef<HTMLDivElement>(null);
  const isIdle = useIdleControls(3000);

  useEffect(() => {
    // Reset state on mount
    setMode('archive');
    setActiveMedia('archive');
    setIsDrawerOpen(false);
    
    return () => {
      // Don't auto-reset activeMedia on unmount, let the persistent player or live room reclaim it
      setMode('live');
      setIsDrawerOpen(false);
    };
  }, [setMode, setActiveMedia, setIsDrawerOpen]);

  return (
    <div className="w-full min-h-screen bg-[#050505] text-foreground">
      
      {/* Cinematic Player Header */}
      <div 
        ref={containerRef}
        className={cn(
          "relative w-full h-[60svh] md:h-[85svh] bg-black overflow-hidden transition-all duration-700",
          isDrawerOpen ? "md:w-[65vw]" : "w-full"
        )}
      >
        <div className="absolute inset-0 z-0">
          <BroadcastPlayer videoId={set.youtubeVideoId || 'jNQXAC9IVRw'} poster={set.poster} />
        </div>

        {/* Title Overlay that fades out when playing and idle */}
        <div 
          className={cn(
            "absolute inset-0 pointer-events-none flex flex-col justify-center p-6 md:p-12 z-20 transition-opacity duration-1000",
            (isPlaying && isIdle) ? "opacity-0" : "opacity-100"
          )}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40" />
          
          <div className="relative z-10 max-w-4xl mt-auto pb-12 md:pb-24">
            <h1 className="font-display font-bold text-[clamp(3rem,8vw,8rem)] leading-[0.85] tracking-tighter uppercase">
              {set.title}
            </h1>
            <div className="font-mono text-xs md:text-sm tracking-widest text-brand-muted mt-4">
              {set.artistIds.join(', ')} <span className="opacity-50 px-2">—</span> {set.cityId}
            </div>
          </div>
        </div>

        {/* Custom Player Controls (fade when idle) */}
        <div 
          className={cn(
            "absolute inset-0 z-30 pointer-events-none transition-opacity duration-500",
            (isPlaying && isIdle) ? "opacity-0" : "opacity-100"
          )}
        >
          <BroadcastControls />
        </div>
      </div>

      {/* Info Drawer - Fixed side panel for desktop, flows below on mobile */}
      <div 
        className={cn(
          "fixed top-0 right-0 h-[100svh] w-full md:w-[35vw] bg-[#020202] border-l border-brand-border z-40 transition-transform duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] overflow-y-auto hidden md:block",
          isDrawerOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        <div className="p-12 pt-24">
          <button 
            className="absolute top-8 right-8 font-mono text-xs tracking-widest text-brand-muted hover:text-white uppercase"
            onClick={() => setIsDrawerOpen(false)}
            data-cursor="VIEW"
          >
            CLOSE ×
          </button>
          
          <h2 className="font-sans font-bold text-2xl uppercase mb-12">
            TRACKLIST
          </h2>
          <Tracklist tracks={set.tracklist} />
        </div>
      </div>

      {/* Mobile Tracklist Fallback (Shown below player if drawer isn't supported) */}
      <div className="md:hidden px-6 py-12 border-b border-white/5 bg-[#020202]">
        <h2 className="font-sans font-bold text-xl uppercase mb-8 text-brand-purple">
          TRACKLIST
        </h2>
        <Tracklist tracks={set.tracklist} />
      </div>

      {/* Detailed Metadata Section */}
      <div className="w-full max-w-[1600px] mx-auto px-6 md:px-12 py-12 md:py-24">
        <SetMetadata set={set} artists={artists} cities={cities} genres={genres} />
        
        {/* Pass allSets to RelatedSets if needed, or pass currentSet and allSets */}
        <RelatedSets currentSet={set} allSets={allSets} />
      </div>

      {/* Next Transmission Rabbit Hole */}
      <NextSet nextSet={nextSet} />

    </div>
  );
}
