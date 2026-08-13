'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function FeaturedTransmission() {
  const containerRef = useRef<HTMLDivElement>(null);
  const bgMediaRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const title1Ref = useRef<HTMLDivElement>(null);
  const title2Ref = useRef<HTMLDivElement>(null);
  const title3Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current || !mediaRef.current) return;
    
    let ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: '+=300%',
          scrub: 1.2,
          pin: true,
        }
      });

      // Initial states
      gsap.set(bgMediaRef.current, { scale: 1.2, opacity: 0.3, filter: 'blur(20px)' });
      gsap.set(mediaRef.current, { scale: 0.2, filter: 'blur(5px)' });
      
      gsap.set(title1Ref.current, { x: '-50vw', opacity: 0 });
      gsap.set(title2Ref.current, { x: '50vw', opacity: 0 });
      gsap.set(title3Ref.current, { scale: 0.8, opacity: 0, y: 100 });

      // Sequence 1: Media grows
      tl.to(mediaRef.current, { scale: 0.85, filter: 'blur(0px)', duration: 2, ease: 'power2.inOut' }, 0);
      tl.to(bgMediaRef.current, { scale: 1, opacity: 0.1, duration: 2, ease: 'power2.inOut' }, 0);

      // Sequence 2: Titles reveal sequentially
      tl.to(title1Ref.current, { x: 0, opacity: 1, duration: 1, ease: 'power3.out' }, 1);
      tl.to(title1Ref.current, { x: '30vw', opacity: 0, duration: 1, ease: 'power3.in' }, 2.5);

      tl.to(title2Ref.current, { x: 0, opacity: 1, duration: 1, ease: 'power3.out' }, 3);
      tl.to(title2Ref.current, { x: '-30vw', opacity: 0, duration: 1, ease: 'power3.in' }, 4.5);

      tl.to(title3Ref.current, { scale: 1, opacity: 1, y: 0, duration: 1, ease: 'power3.out' }, 5);
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative w-full h-screen bg-[#050505] overflow-hidden flex items-center justify-center">
      
      {/* Background blurred media (Parallax 0.7) */}
      <div 
        ref={bgMediaRef}
        className="absolute inset-0 bg-cover bg-center opacity-30 filter grayscale pointer-events-none"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1598387993281-cecf8b71a8f8?q=80&w=2076&auto=format&fit=crop')" }}
      />

      {/* Main Media (Parallax 1.0) */}
      <div 
        ref={mediaRef}
        className="relative w-full h-[85vh] z-20 overflow-hidden group cursor-pointer border border-white/10"
        data-cursor="PLAY"
      >
        <div className="absolute inset-0 bg-black/40 z-10 transition-opacity duration-300 group-hover:opacity-0 mix-blend-multiply" />
        <div className="absolute inset-0 scanlines opacity-30 z-20 mix-blend-overlay pointer-events-none" />
        <div 
          className="absolute inset-0 bg-cover bg-center filter grayscale transition-transform duration-[2s] group-hover:scale-105"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1598387993281-cecf8b71a8f8?q=80&w=2076&auto=format&fit=crop')" }}
        />
        
        {/* Fixed Meta inside frame */}
        <div className="absolute bottom-6 left-6 z-30 font-mono text-[10px] tracking-widest text-brand-purple">
          LIVE FROM GOA / 04:00 AM
        </div>
      </div>

      {/* Sequential Typography (Parallax 1.15) */}
      <div className="absolute inset-0 flex items-center justify-center z-30 pointer-events-none mix-blend-difference text-foreground">
        <div ref={title1Ref} className="absolute font-display font-bold text-[clamp(4rem,12vw,14rem)] tracking-tighter uppercase leading-none">
          NO STAGE.
        </div>
        <div ref={title2Ref} className="absolute font-display font-bold text-[clamp(4rem,12vw,14rem)] tracking-tighter uppercase leading-none">
          NO INSTRUMENTS.
        </div>
        <div ref={title3Ref} className="absolute font-display font-bold text-[clamp(4rem,12vw,14rem)] tracking-tighter uppercase leading-none text-brand-purple">
          JUST THE MIX.
        </div>
      </div>

    </section>
  );
}
