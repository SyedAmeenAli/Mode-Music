'use client';

import { useState, useRef } from 'react';
import { cn } from '../navigation/CustomCursor';

interface StickerProps {
  text: string;
  variant?: 'THERMAL' | 'STAMP' | 'TORN' | 'CIRCULAR' | 'WRISTBAND';
  className?: string;
  rotation?: number;
}

export default function Sticker({ text, variant = 'THERMAL', className, rotation = 0 }: StickerProps) {
  const [isHovered, setIsHovered] = useState(false);
  const stickerRef = useRef<HTMLDivElement>(null);

  const variantStyles = {
    THERMAL: "bg-[#F4F3EF] text-[#050505] font-mono font-bold tracking-widest px-4 py-2 border border-[#050505]/20 shadow-sm",
    STAMP: "bg-transparent text-brand-purple font-display font-bold uppercase text-2xl border-4 border-brand-purple px-3 py-1 mix-blend-screen opacity-80",
    TORN: "bg-brand-muted text-[#050505] font-sans font-black italic uppercase px-6 py-3 clip-path-torn",
    CIRCULAR: "bg-[#050505] text-[#F4F3EF] font-mono text-[10px] tracking-widest w-20 h-20 rounded-full flex items-center justify-center text-center leading-tight border border-brand-border",
    WRISTBAND: "bg-brand-purple text-[#050505] font-mono font-bold uppercase tracking-widest px-12 py-1 shadow-md"
  };

  return (
    <div 
      className={cn("absolute z-40 origin-center transition-all duration-500 ease-[cubic-bezier(0.19,1,0.22,1)]", className)}
      style={{ 
        transform: `rotate(${rotation}deg)`,
        perspective: '800px'
      }}
      data-cursor="PEEL"
    >
      <div 
        ref={stickerRef}
        className={cn(
          "transition-all duration-300 ease-out cursor-grab active:cursor-grabbing",
          variantStyles[variant],
          isHovered ? "shadow-xl" : ""
        )}
        style={{
          transform: isHovered 
            ? 'rotateX(15deg) rotateY(-10deg) translateZ(20px) scale(1.05)' 
            : 'rotateX(0deg) rotateY(0deg) translateZ(0px) scale(1)'
        }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Subtle xerox/noise texture overlay */}
        <div className="absolute inset-0 bg-grain mix-blend-overlay opacity-30 pointer-events-none" />
        <span className="relative z-10">{text}</span>
      </div>
    </div>
  );
}
