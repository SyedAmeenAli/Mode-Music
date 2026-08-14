'use client';

import { useState } from 'react';
import { cn } from '../navigation/CustomCursor';
import PortalO from '../brand/PortalO';
import SignalField from '../motion/SignalField';

interface TransmissionCardProps {
  id: string;
  title: string;
  artist: string;
  date: string;
  imageUrl: string;
  variant: 'slice' | 'bend' | 'poster';
  className?: string;
  aspectRatio?: string;
}

export default function TransmissionCard({
  id,
  title,
  artist,
  date,
  imageUrl,
  variant,
  className,
  aspectRatio = 'aspect-[4/5]'
}: TransmissionCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <SignalField
      as="div"
      strength={0.6}
      className={cn("relative overflow-hidden cursor-pointer group bg-transparent", className, aspectRatio)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      data-cursor="PLAY"
    >
      {/* Base Image */}
      <div 
        className={cn(
          "absolute inset-0 bg-cover bg-center transition-transform duration-[1.2s] ease-[cubic-bezier(0.19,1,0.22,1)] filter grayscale-[0.2]",
          isHovered ? "scale-105" : "scale-100"
        )}
        style={{ backgroundImage: `url(${imageUrl})` }}
      />
      
      {/* Variant A: Sliced Reveal */}
      {variant === 'slice' && (
        <>
          <div className="absolute inset-0 flex opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
            {[...Array(5)].map((_, i) => (
              <div 
                key={i} 
                className="flex-1 h-full bg-cover bg-center transition-transform duration-[800ms] ease-[cubic-bezier(0.19,1,0.22,1)]"
                style={{ 
                  backgroundImage: `url(${imageUrl})`, 
                  backgroundPosition: `${(i / 4) * 100}% 50%`,
                  transform: isHovered ? `translateY(${i % 2 === 0 ? '-12px' : '12px'})` : 'translateY(0)',
                  filter: 'contrast(1.2)'
                }}
              />
            ))}
          </div>
          <div className={cn(
            "absolute inset-0 bg-black/50 flex flex-col justify-between p-6 transition-opacity duration-700 pointer-events-none",
            isHovered ? "opacity-100" : "opacity-0"
          )}>
            <div className="w-full h-[1px] bg-brand-purple absolute top-1/2 left-0 -translate-y-1/2 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-1000 ease-[cubic-bezier(0.19,1,0.22,1)]" />
            <span className="font-mono text-[10px] tracking-widest uppercase text-brand-muted">{date}</span>
            <div>
              <h3 className="font-display font-bold text-3xl md:text-5xl uppercase tracking-tighter text-foreground">{title}</h3>
              <p className="font-mono text-xs text-brand-purple mt-2 tracking-widest">{artist}</p>
            </div>
          </div>
        </>
      )}

      {/* Variant B: Displacement (Approximation) */}
      {variant === 'bend' && (
        <>
          <div className={cn(
            "absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition-opacity duration-700",
            isHovered ? "opacity-100" : "opacity-0"
          )} />
          <div className={cn(
            "absolute inset-0 flex flex-col justify-end p-6 transition-all duration-700 ease-[cubic-bezier(0.19,1,0.22,1)]",
            isHovered ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          )}>
            <h3 className="font-sans font-black text-2xl md:text-4xl uppercase tracking-tighter leading-none mb-2">{title}</h3>
            <span className="font-mono text-[10px] tracking-widest text-brand-purple">{artist}</span>
          </div>
        </>
      )}

      {/* Variant C: Poster Reveal */}
      {variant === 'poster' && (
        <>
          <div className={cn(
            "absolute inset-0 bg-[#050505]/60 transition-opacity duration-500",
            isHovered ? "opacity-100" : "opacity-0"
          )} />
          <div className={cn(
            "absolute inset-0 flex flex-col p-6 transition-all duration-700 ease-[cubic-bezier(0.19,1,0.22,1)]",
            isHovered ? "opacity-100" : "opacity-0"
          )}>
            <h3 className={cn(
              "font-display font-bold text-[clamp(2rem,6vw,5rem)] uppercase tracking-tighter leading-[0.8] text-brand-purple mix-blend-screen transition-transform duration-700 ease-out",
              isHovered ? "translate-x-0" : "-translate-x-12"
            )}>
              {artist}
            </h3>
            
            <div className={cn(
              "absolute bottom-6 right-6 font-mono text-[10px] font-bold tracking-widest flex items-center gap-2 bg-foreground text-background px-3 py-1 transition-all duration-500 delay-100",
              isHovered ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            )}>
              PLAY <span className="text-brand-purple">↗</span>
            </div>
          </div>
        </>
      )}

      {/* Fallback metadata if not hovered (subtle edge aligned) */}
      <div className={cn(
        "absolute bottom-4 left-4 flex flex-col font-mono text-[10px] tracking-widest transition-opacity duration-500",
        isHovered ? "opacity-0" : "opacity-100 text-background mix-blend-difference"
      )}>
        <span>{id}</span>
        <span className="opacity-50">{artist}</span>
      </div>

      {/* Signal border — purple light enters on hover */}
      <div className={cn(
        "absolute inset-0 z-30 pointer-events-none border transition-colors duration-500",
        isHovered ? "border-brand-purple/50" : "border-transparent"
      )} />
    </SignalField>
  );
}
