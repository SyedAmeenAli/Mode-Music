'use client';

import { useState, useRef, useEffect, Suspense } from 'react';
import { Artist } from '../../types/broadcast';
import ArtistRow from './ArtistRow';
import ArtistPortrait from './ArtistPortrait';
import { cn } from '../navigation/CustomCursor';
import gsap from 'gsap';

interface ArtistIndexProps {
  artists: Artist[];
}

export default function ArtistIndex({ artists }: ArtistIndexProps) {
  const [activeArtist, setActiveArtist] = useState<Artist | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const signalRef = useRef<HTMLDivElement>(null);

  // Floating portrait logic (Desktop only)
  useEffect(() => {
    if (!portraitRef.current || !containerRef.current) return;

    // Use gsap.quickTo for high performance pointer tracking
    const xTo = gsap.quickTo(portraitRef.current, "x", { duration: 0.8, ease: "power3" });
    const yTo = gsap.quickTo(portraitRef.current, "y", { duration: 0.8, ease: "power3" });

    const handleMouseMove = (e: MouseEvent) => {
      // Center the frame on the cursor (subtract half of 400x500 dimensions)
      xTo(e.clientX - 200);
      yTo(e.clientY - 250);

      // Background signal field tracks the same pointer position — cheap
      // CSS var write, no extra listener, no React state.
      if (signalRef.current) {
        signalRef.current.style.setProperty('--signal-x', `${(e.clientX / window.innerWidth) * 100}%`);
        signalRef.current.style.setProperty('--signal-y', `${(e.clientY / window.innerHeight) * 100}%`);
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  // Environment reacts when a selector is entered — background signal wakes
  useEffect(() => {
    signalRef.current?.classList.toggle('is-active', !!activeArtist);
  }, [activeArtist]);

  return (
    <section className="relative w-full min-h-screen bg-[#050505] text-foreground pb-32">

      {/* Background signal field — wakes when a selector is entered */}
      <div ref={signalRef} className="signal-field absolute inset-0 pointer-events-none z-0" style={{ '--signal-strength': 0.5 } as React.CSSProperties} />

      {/* Intro Header */}
      <div className="px-6 md:px-12 pt-32 pb-16">
        <span className="font-mono text-[10px] tracking-widest text-brand-muted uppercase block mb-8">
          SELECTORS / INDIA
        </span>
        <h1 className="font-display font-bold text-[clamp(4rem,12vw,14rem)] leading-[0.8] tracking-tighter uppercase">
          WHO'S <br/>
          ON THE <br/>
          DECKS?
        </h1>
      </div>

      {/* Index Container */}
      <div 
        ref={containerRef}
        className="px-6 md:px-12 relative z-10 max-w-screen-2xl mx-auto"
      >
        <div className="flex flex-col">
          {artists.map((artist, index) => (
            <div 
              key={artist.id}
              className={cn(
                "transition-opacity duration-500",
                activeArtist && activeArtist.id !== artist.id ? "opacity-30" : "opacity-100"
              )}
            >
              <ArtistRow 
                artist={artist} 
                index={index}
                isActive={activeArtist?.id === artist.id}
                onHover={setActiveArtist}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Floating Portrait Frame (Desktop Only) */}
      <div 
        ref={portraitRef}
        className={cn(
          "fixed top-0 left-0 w-[400px] h-[500px] pointer-events-none z-0 hidden md:block transition-opacity duration-500",
          activeArtist ? "opacity-100" : "opacity-0"
        )}
      >
        {activeArtist && (
          <ArtistPortrait artist={activeArtist} className="w-full h-full shadow-2xl border border-brand-purple/40" />
        )}
      </div>

    </section>
  );
}
