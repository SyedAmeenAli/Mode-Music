'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import SignalField from '../motion/SignalField';

export default function ArchiveIntro({ onComplete }: { onComplete: () => void }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const loseRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const ofTimeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!loseRef.current || !trackRef.current || !ofTimeRef.current || !containerRef.current) return;

    const tl = gsap.timeline({
      onComplete: () => {
        // Compress intro upwards
        gsap.to(containerRef.current, {
          height: 0,
          opacity: 0,
          duration: 1,
          ease: 'power3.inOut',
          onComplete
        });
      }
    });

    tl.fromTo(loseRef.current, { x: '-20vw', opacity: 0 }, { x: 0, opacity: 1, duration: 1, ease: 'power3.out' }, 0.2);
    tl.fromTo(trackRef.current, { x: '20vw', opacity: 0 }, { x: 0, opacity: 1, duration: 1, ease: 'power3.out' }, 0.4);
    
    tl.fromTo(ofTimeRef.current, 
      { clipPath: 'inset(100% 0 0 0)' },
      { clipPath: 'inset(0% 0 0 0)', duration: 1, ease: 'power3.inOut' }, 
      1.0
    );

    // Hold for a moment to let the user read it
    tl.to({}, { duration: 0.8 });

    return () => {
      tl.kill();
    };
  }, [onComplete]);

  return (
    <SignalField
      as="div"
      strength={0.6}
      className="fixed inset-0 z-50 bg-[#050505] flex flex-col items-center justify-center overflow-hidden"
    >
      <div ref={containerRef} className="relative w-full h-full flex flex-col items-center justify-center">
        {/* Ghost typography — oversized, near-invisible depth layer */}
        <div className="ghost-type font-display font-bold text-[clamp(8rem,28vw,40rem)] tracking-tighter uppercase leading-none">
          TIME
        </div>

        <div className="absolute top-12 left-1/2 -translate-x-1/2 font-mono text-[10px] tracking-widest text-brand-muted uppercase">
          ARCHIVE / INDIA
        </div>

        <div className="relative z-10 flex flex-col items-center justify-center font-display font-bold text-[clamp(4rem,15vw,20rem)] tracking-tighter uppercase leading-[0.8] text-foreground">
          <div ref={loseRef}>LOSE</div>
          <div ref={trackRef}>TRACK</div>
          <div ref={ofTimeRef} className="text-brand-purple">OF TIME.</div>
        </div>

        <div className="absolute bottom-12 font-mono text-[10px] md:text-xs tracking-widest text-brand-muted uppercase text-center max-w-sm px-6">
          RECORDED TRANSMISSIONS FROM ACROSS INDIA.
        </div>
      </div>
    </SignalField>
  );
}
