'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { cn } from '../navigation/CustomCursor';
import SignalField from '../motion/SignalField';

gsap.registerPlugin(ScrollTrigger);

const genres = [
  { name: 'HOUSE', effect: 'pulse' },
  { name: 'TECHNO', effect: 'scan' },
  { name: 'PSYTRANCE', effect: 'warp' },
  { name: 'BREAKS', effect: 'slice' },
  { name: 'DISCO', effect: 'orbit' },
  { name: 'BASS', effect: 'heavy' },
  { name: 'DRUM & BASS', effect: 'vibrate' },
  { name: 'UK GARAGE', effect: 'bounce' },
  { name: 'AMBIENT', effect: 'blur' },
  { name: 'LEFTFIELD', effect: 'offset' },
  { name: 'EXPERIMENTAL', effect: 'glitch' },
  { name: 'TRANCE', effect: 'glow' },
  { name: 'ELECTRO', effect: 'zap' }
];

// Deterministic per-genre "set count" so server and client render the same
// value. Math.random() here was causing a hydration mismatch (server vs
// client output diverged), which forced React to discard and re-render the
// entire GenreUniverse subtree on every homepage load.
function stableSetCount(name: string) {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = (hash * 31 + name.charCodeAt(i)) | 0;
  }
  return (Math.abs(hash) % 90) + 10;
}

export default function GenreUniverse() {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [hoveredGenre, setHoveredGenre] = useState<string | null>(null);
  const indexRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!containerRef.current || !scrollRef.current) return;
    
    const mm = gsap.matchMedia(containerRef);

    mm.add("(min-width: 768px)", () => {
      const scrollWidth = scrollRef.current!.scrollWidth;
      const windowWidth = window.innerWidth;
      const totalWidth = scrollWidth - windowWidth;

      gsap.to(scrollRef.current, {
        x: -totalWidth,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          pin: true,
          scrub: 1,
          end: () => `+=${totalWidth}`,
          onUpdate: (self) => {
            // Update progress indicator without triggering React rerenders
            const idx = Math.floor(self.progress * (genres.length - 1));
            if (indexRef.current) {
              indexRef.current.innerText = String(idx + 1).padStart(2, '0');
            }
          }
        }
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <SignalField
      as="section"
      ref={containerRef as React.Ref<HTMLElement>}
      strength={hoveredGenre ? 0.9 : 0.3}
      className={cn(
        "relative w-full h-[100svh] bg-[#020202] flex flex-col justify-center overflow-hidden transition-all duration-[1.2s] ease-[cubic-bezier(0.19,1,0.22,1)]",
        hoveredGenre === 'TECHNO' ? 'scanlines opacity-90' : '',
        hoveredGenre === 'AMBIENT' ? 'filter blur-[2px]' : '',
        hoveredGenre === 'HOUSE' ? 'scale-[1.02]' : '',
        hoveredGenre === 'PSYTRANCE' ? 'hue-rotate-15' : ''
      )}
    >
      <div className="absolute top-12 md:top-24 left-6 md:left-12 z-20 mix-blend-difference pointer-events-none">
        <h2 className="font-display font-bold text-[clamp(2rem,6vw,8rem)] tracking-tighter uppercase text-foreground leading-[0.8] mb-4">
          PICK YOUR<br />POISON.
        </h2>
        <span className="font-mono text-[10px] tracking-widest uppercase text-brand-muted">
          SELECT A FREQUENCY
        </span>
      </div>

      <div className="absolute bottom-12 md:bottom-24 left-6 md:left-12 z-20 font-mono text-[10px] tracking-widest text-brand-purple hidden md:block">
        <span ref={indexRef}>01</span> / {String(genres.length).padStart(2, '0')}
      </div>

      {/* Horizontal Scroll Track */}
      <div 
        ref={scrollRef}
        className="flex items-center px-6 md:px-[20vw] h-full w-max overflow-x-auto md:overflow-visible no-scrollbar snap-x snap-mandatory"
      >
        {genres.map((genre, i) => (
          <div 
            key={i} 
            className="genre-item flex-shrink-0 relative group snap-center pr-16 md:pr-48"
            onMouseEnter={() => setHoveredGenre(genre.name)}
            onMouseLeave={() => setHoveredGenre(null)}
            data-cursor="EXPLORE"
          >
            <h3 className={cn(
              "font-display font-bold text-[clamp(5rem,15vw,25rem)] tracking-tighter uppercase leading-[0.8] transition-all duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] cursor-pointer select-none",
              hoveredGenre === genre.name ? 'opacity-100 scale-105 text-brand-purple mix-blend-screen' : 'opacity-10 stroke-text',
              genre.effect === 'vibrate' && hoveredGenre === genre.name ? 'animate-pulse' : '',
              genre.effect === 'orbit' && hoveredGenre === genre.name ? '-rotate-6' : '',
              genre.effect === 'offset' && hoveredGenre === genre.name ? 'translate-x-12' : ''
            )}
            style={hoveredGenre === genre.name && genre.effect !== 'pulse' ? {
               WebkitTextStroke: '0px',
               color: 'var(--color-brand-purple)',
            } : {
               WebkitTextStroke: '1px var(--color-foreground)',
               color: 'transparent'
            }}
            >
              {genre.name}
            </h3>
            
            {/* Meta */}
            <div className={cn(
              "absolute top-1/2 -translate-y-1/2 right-12 md:right-32 font-mono text-[10px] tracking-widest text-brand-purple uppercase transition-all duration-500",
              hoveredGenre === genre.name ? 'opacity-100 -translate-x-4' : 'opacity-0 translate-x-0'
            )}>
              {stableSetCount(genre.name)} SETS
            </div>
          </div>
        ))}
      </div>
    </SignalField>
  );
}
