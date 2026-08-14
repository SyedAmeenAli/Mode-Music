'use client';

import Link from 'next/link';
import { BroadcastSet } from '../../types/broadcast';
import { cn } from '../navigation/CustomCursor';
import SaveSetButton from '../user/SaveSetButton';
import SignalField from '../motion/SignalField';

interface SetCardProps {
  set: BroadcastSet;
  variant?: 'portrait' | 'landscapeLarge' | 'square' | 'landscapeSmall' | 'wide';
  hoverType?: 'shift' | 'slice' | 'trail' | 'mask';
  depthParallax?: number; // For the depth field effect
}

export default function SetCard({ 
  set, 
  variant = 'portrait', 
  hoverType = 'shift',
  depthParallax = 0
}: SetCardProps) {
  
  // Aspect ratios based on variant
  const aspectClass = {
    portrait: 'aspect-[3/4]',
    landscapeLarge: 'aspect-[16/9]',
    square: 'aspect-square',
    landscapeSmall: 'aspect-[4/3]',
    wide: 'aspect-[21/9]'
  }[variant];

  // Hover Effect Implementations
  const getHoverClasses = () => {
    switch (hoverType) {
      case 'shift':
        return "group-hover:-translate-x-2 group-hover:-translate-y-2 group-hover:shadow-[8px_8px_0px_0px_#591398]";
      case 'slice':
        return "group-hover:opacity-80 transition-opacity"; // True slice needs SVG or multi-divs, keeping it simpler here for performance
      case 'trail':
        return "group-hover:-translate-x-2 group-hover:-translate-y-2";
      case 'mask':
        return "group-hover:scale-105 transition-transform duration-700";
      default:
        return "group-hover:scale-105";
    }
  };

  const formatDuration = (seconds?: number) => {
    if (!seconds) return '—';
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    if (h > 0) return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  return (
    <Link 
      href={`/sets/${set.slug}`}
      className="group block relative w-full h-full cursor-pointer"
      data-cursor="PLAY"
      style={{
        transform: depthParallax !== 0 ? `translateY(${depthParallax}px)` : 'none',
        transition: 'transform 0.1s ease-out'
      }}
    >
      <SignalField as="div" strength={0.7} className={cn("relative w-full overflow-hidden bg-[#050505]", aspectClass)}>
        
        {/* Hover Type: Trail Duplicates */}
        {hoverType === 'trail' && (
          <>
            <div 
              className="absolute inset-0 bg-cover bg-center filter grayscale opacity-0 group-hover:opacity-40 transition-all duration-300 translate-x-2 translate-y-2 mix-blend-screen"
              style={{ backgroundImage: `url(${set.poster})` }}
            />
            <div 
              className="absolute inset-0 bg-cover bg-center filter grayscale opacity-0 group-hover:opacity-20 transition-all duration-500 translate-x-4 translate-y-4 mix-blend-screen"
              style={{ backgroundImage: `url(${set.poster})` }}
            />
          </>
        )}

        {/* Main Media */}
        <div 
          className={cn(
            "absolute inset-0 bg-cover bg-center filter grayscale group-hover:grayscale-0 transition-all duration-500 ease-out z-10",
            getHoverClasses()
          )}
          style={{ backgroundImage: `url(${set.poster})` }}
        >
          {/* Default Metadata Overlays */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/80 mix-blend-multiply opacity-80 group-hover:opacity-40 transition-opacity" />
          
          <div className="absolute top-4 left-4 font-mono text-[10px] tracking-widest text-[#F4F3EF] uppercase bg-black/40 px-2 py-1 backdrop-blur-sm border border-white/10">
            {set.id.replace('set-', 'SET ')}
          </div>

          <div className="absolute bottom-4 left-4 font-mono text-[10px] tracking-widest text-[#F4F3EF] uppercase">
            {set.cityId}
          </div>

          <div className="absolute bottom-4 right-4 font-mono text-[10px] tracking-widest text-brand-purple uppercase bg-black/40 px-2 py-1 backdrop-blur-sm border border-brand-purple/30">
            {formatDuration(set.duration)}
          </div>
        </div>

        {/* Hover Type: Reveal Mask Details */}
        {hoverType === 'mask' && (
          <div className="absolute inset-0 bg-brand-purple z-20 scale-y-0 origin-bottom group-hover:scale-y-100 transition-transform duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] mix-blend-multiply pointer-events-none" />
        )}

        {/* Signal edge — purple spectral contamination on hover, cursor-reactive */}
        <div className="absolute inset-0 z-20 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 border border-brand-purple/0 group-hover:border-brand-purple/40" />
      </SignalField>

      {/* External Title & Metadata */}
      <div className="mt-4 flex flex-col gap-1">
        <h3 className="font-sans font-bold text-lg md:text-xl uppercase tracking-tighter text-foreground group-hover:text-brand-purple transition-colors">
          {set.title}
        </h3>
        <div className="flex items-center justify-between">
          <div className="font-mono text-[10px] tracking-widest text-brand-muted uppercase truncate mr-4">
            {set.artistIds.join(', ')} <span className="opacity-50">/</span> {set.genreIds.join(', ')}
          </div>
          <div className="relative z-20">
            <SaveSetButton setId={set.id} />
          </div>
        </div>
      </div>
    </Link>
  );
}
