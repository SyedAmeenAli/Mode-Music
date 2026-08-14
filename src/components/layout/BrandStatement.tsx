'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SignalField from '../motion/SignalField';

gsap.registerPlugin(ScrollTrigger);

export default function BrandStatement() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textContainerRef = useRef<HTMLDivElement>(null);
  const line1Ref = useRef<HTMLHeadingElement>(null);
  const line2Ref = useRef<HTMLHeadingElement>(null);
  const line3Ref = useRef<HTMLHeadingElement>(null);
  const portalRef = useRef<HTMLDivElement>(null);
  const signalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current || !portalRef.current || !textContainerRef.current) return;
    let ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: '+=200%',
          scrub: 1,
          pin: true,
        }
      });

      gsap.set(line1Ref.current, { x: '-20vw', opacity: 0 });
      gsap.set(line2Ref.current, { x: '20vw', opacity: 0 });
      gsap.set(line3Ref.current, { scale: 0.8, opacity: 0, y: 100 });
      
      // We'll use a clip-path circle on the text container to simulate passing through the O
      gsap.set(textContainerRef.current, { clipPath: 'circle(100% at 50% 50%)' });
      gsap.set(portalRef.current, { scale: 1, opacity: 0.2 });

      // Step 1: Text comes in
      tl.to(line1Ref.current, { x: 0, opacity: 1, duration: 1, ease: 'power2.out' }, 0)
        .to(line2Ref.current, { x: 0, opacity: 1, duration: 1, ease: 'power2.out' }, 0)
        .to(line3Ref.current, { scale: 1, opacity: 1, y: 0, duration: 1, ease: 'power2.out' }, 0.2);

      // Step 2: Scroll through the O — purple signal builds as MIX. detonates
      if (signalRef.current) {
        signalRef.current.classList.add('is-active');
        gsap.set(signalRef.current, { '--signal-strength': 0, '--signal-x': '50%', '--signal-y': '55%' });
        tl.to(signalRef.current, { '--signal-strength': 1, duration: 1.5, ease: 'power3.in' }, 1.5);
      }

      tl.to(portalRef.current, {
        scale: 50,
        opacity: 1,
        duration: 2,
        ease: 'power3.in'
      }, 1.5);

      // As O scales up, clip path shrinks to reveal the background (simulate flying through the hole)
      tl.to(textContainerRef.current, {
        clipPath: 'circle(0% at 50% 50%)',
        duration: 1.5,
        ease: 'power3.in'
      }, 1.8);
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative w-full h-screen bg-[#050505] overflow-hidden flex items-center justify-center">

      {/* Scroll-driven signal field — purple energy builds as the O detonates through MIX. */}
      <div ref={signalRef} className="signal-field absolute inset-0 pointer-events-none z-10" />

      {/* Background massive O */}
      <div 
        ref={portalRef}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-0 w-32 h-32 rounded-full border-[2px] border-brand-purple mix-blend-screen"
      />

      {/* Floating Annotations */}
      <div className="absolute inset-0 pointer-events-none z-10 hidden md:block">
        <span className="absolute top-[20%] left-[10%] font-mono text-[10px] text-brand-muted tracking-widest" data-speed="0.8">NO ALGORITHM</span>
        <span className="absolute bottom-[30%] right-[15%] font-mono text-[10px] text-brand-muted tracking-widest" data-speed="1.2">SIGNAL 19.0760 N</span>
        <span className="absolute top-[70%] left-[20%] font-mono text-[10px] text-brand-muted tracking-widest" data-speed="0.6">NO REQUESTS</span>
      </div>

      <div ref={textContainerRef} className="relative z-20 w-full h-full flex flex-col items-center justify-center text-center bg-[#050505]">
        <h2 
          ref={line1Ref}
          className="font-display font-bold text-[clamp(4rem,14vw,18rem)] tracking-tighter uppercase text-foreground leading-[0.8]"
        >
          INDIA,
        </h2>
        <h2 
          ref={line2Ref}
          className="font-display font-bold text-[clamp(4rem,14vw,18rem)] tracking-tighter uppercase text-foreground leading-[0.8]"
        >
          IN THE
        </h2>
        <h2 
          ref={line3Ref}
          className="font-display font-bold text-[clamp(4rem,14vw,18rem)] tracking-tighter uppercase text-brand-purple leading-[0.8]"
        >
          MIX.
        </h2>
      </div>
    </section>
  );
}
