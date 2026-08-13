'use client';

import { cn } from '../navigation/CustomCursor';

interface PortalOProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'hero';
  showText?: boolean;
  text?: string;
}

export default function PortalO({ className, size = 'md', showText = false, text = 'WATCH' }: PortalOProps) {
  const sizeClasses = {
    sm: 'w-4 h-4 border-2',
    md: 'w-8 h-8 border-[3px]',
    lg: 'w-16 h-16 border-4',
    hero: 'w-32 h-32 md:w-[200px] md:h-[200px] border-4 md:border-4' // Substantial desktop size
  };

  return (
    <div className={cn("relative flex items-center justify-center rounded-full group cursor-pointer", sizeClasses[size], className)}>
      {/* Base border */}
      <div className="absolute inset-0 rounded-full border-current transition-transform duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:scale-110" />
      
      {/* Outer ring on hover */}
      <div className="absolute inset-[-8px] rounded-full border border-brand-purple opacity-0 scale-90 transition-all duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:opacity-100 group-hover:scale-100" />
      
      {/* Purple signal bloom */}
      <div className="absolute inset-0 rounded-full bg-brand-purple opacity-0 transition-opacity duration-500 group-hover:opacity-30 blur-xl" />

      {/* Orbiting text (for hero size typically) */}
      {showText && (
        <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-sans font-bold tracking-widest text-sm md:text-lg transition-transform duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:rotate-[15deg] group-hover:scale-105 pointer-events-none">
          {text}
        </span>
      )}
    </div>
  );
}
