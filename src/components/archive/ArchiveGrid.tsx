'use client';

import { BroadcastSet } from '../../types/broadcast';
import SetCard from './SetCard';
import { useEffect, useRef, useState } from 'react';

interface ArchiveGridProps {
  sets: BroadcastSet[];
}

export default function ArchiveGrid({ sets }: ArchiveGridProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollY, setScrollY] = useState(0);

  // Simple Depth Field Parallax state without GSAP scroll triggers for performance
  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (sets.length === 0) {
    return (
      <div className="w-full min-h-[50vh] flex flex-col items-center justify-center py-32 px-6">
        <h2 className="font-display font-bold text-[clamp(2.5rem,6vw,6rem)] tracking-tighter uppercase text-brand-purple mb-6 text-center leading-none">
          NOTHING ON THIS<br />FREQUENCY.
        </h2>
        <span className="font-mono text-[10px] tracking-widest text-brand-muted uppercase">
          TRY ADJUSTING FILTERS OR SEARCH
        </span>
      </div>
    );
  }

  // Deterministic layout assignment logic
  const getLayoutProps = (index: number) => {
    const patternIndex = index % 7;
    
    // Depth field logic: some items move up/down relative to scroll
    const isDepthForeground = patternIndex === 1 || patternIndex === 5;
    const isDepthBackground = patternIndex === 3;
    
    let depthParallax = 0;
    if (isDepthForeground) depthParallax = -(scrollY * 0.05);
    if (isDepthBackground) depthParallax = (scrollY * 0.03);

    switch(patternIndex) {
      case 0:
        return { variant: 'landscapeLarge' as const, hoverType: 'shift' as const, className: 'col-span-12 md:col-span-8', depthParallax: 0 };
      case 1:
        return { variant: 'portrait' as const, hoverType: 'trail' as const, className: 'col-span-12 md:col-span-4 mt-0 md:mt-24', depthParallax };
      case 2:
        return { variant: 'square' as const, hoverType: 'mask' as const, className: 'col-span-12 md:col-span-6', depthParallax: 0 };
      case 3:
        return { variant: 'landscapeSmall' as const, hoverType: 'shift' as const, className: 'col-span-12 md:col-span-6 mt-0 md:mt-12', depthParallax };
      case 4:
        return { variant: 'wide' as const, hoverType: 'trail' as const, className: 'col-span-12', depthParallax: 0 };
      case 5:
        return { variant: 'portrait' as const, hoverType: 'mask' as const, className: 'col-span-12 md:col-span-4', depthParallax };
      case 6:
        return { variant: 'landscapeLarge' as const, hoverType: 'shift' as const, className: 'col-span-12 md:col-span-8 mt-0 md:mt-32', depthParallax: 0 };
      default:
        return { variant: 'portrait' as const, hoverType: 'shift' as const, className: 'col-span-12 md:col-span-4', depthParallax: 0 };
    }
  };

  return (
    <div ref={containerRef} className="relative w-full max-w-[1600px] mx-auto px-6 md:px-12 py-12 md:py-24">
      
      {/* Background Depth Marker */}
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-display font-bold text-[40vw] text-white/[0.01] pointer-events-none z-0 tracking-tighter"
           style={{ transform: `translate(-50%, calc(-50% + ${scrollY * 0.1}px))` }}>
        {String(sets.length).padStart(2, '0')}
      </div>

      <div className="relative z-10 grid grid-cols-12 gap-6 md:gap-x-12 md:gap-y-24 items-start">
        {sets.map((set, index) => {
          const { variant, hoverType, className, depthParallax } = getLayoutProps(index);
          
          return (
            <div key={set.id} className={className}>
              <SetCard 
                set={set} 
                variant={variant} 
                hoverType={hoverType} 
                depthParallax={depthParallax}
              />
            </div>
          );
        })}
      </div>

      {/* Editorial Insert Example */}
      {sets.length > 5 && (
        <div className="w-full py-32 flex justify-center items-center pointer-events-none">
          <h2 className="font-display font-bold text-[clamp(3rem,8vw,8rem)] tracking-tighter uppercase leading-[0.8] text-center mix-blend-difference text-brand-purple">
            NO<br />ALGORITHM.
          </h2>
        </div>
      )}
      
    </div>
  );
}
