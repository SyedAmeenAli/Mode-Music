'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import PortalO from '../brand/PortalO';
import BroadcastClock from '../broadcast/BroadcastClock';
import Link from 'next/link';

gsap.registerPlugin(ScrollTrigger);

export default function Footer() {
  const containerRef = useRef<HTMLDivElement>(null);
  const portalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current || !portalRef.current) return;
    
    let ctx = gsap.context(() => {
      // Slow, absorbing scale on scroll
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top bottom',
          end: 'bottom bottom',
          scrub: 1.5,
        }
      });

      tl.fromTo(portalRef.current, 
        { scale: 0.2, opacity: 0 },
        { scale: 20, opacity: 0.15, ease: 'power2.inOut' }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer ref={containerRef} className="relative w-full h-screen bg-background text-foreground overflow-hidden flex flex-col justify-between pt-12 px-6 md:px-12 pb-12">
      
      {/* Background Portal Transition */}
      <div 
        ref={portalRef}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-0 mix-blend-screen"
      >
        <PortalO size="hero" className="text-brand-purple border-[2px]" />
      </div>

      <div className="relative z-10 flex w-full justify-between items-start font-mono text-[10px] tracking-widest text-brand-muted uppercase">
        <div className="flex gap-4">
          <span>BROADCAST STATUS:</span>
          <span className="text-brand-purple">LIVE</span>
        </div>
        <BroadcastClock />
      </div>

      <div className="relative z-10 flex-1 flex flex-col items-center justify-center pointer-events-none h-[70vh]">
        <h1 className="font-display font-bold text-[clamp(5rem,20vw,30rem)] tracking-tighter uppercase leading-[0.8] text-center mix-blend-difference text-foreground">
          INDIA<br />IN THE<br />MIX.
        </h1>
      </div>

      <div className="relative z-10 flex flex-col md:flex-row justify-between items-end gap-12 font-mono text-[10px] tracking-widest uppercase">
        
        <div className="flex flex-col gap-4">
          {['INSTAGRAM', 'YOUTUBE', 'SOUNDCLOUD'].map(link => (
            <a key={link} href="#" className="hover:text-brand-purple transition-colors" data-cursor="VIEW">
              {link} ↗
            </a>
          ))}
        </div>

        <div className="flex flex-col gap-4 md:items-end">
          {[
            { label: 'EVENTS', href: '/events' },
            { label: 'SUBMIT A MIX', href: '/submit' },
            { label: 'SHOP', href: '/shop' },
            { label: 'MEMBERSHIP', href: '/membership' },
            { label: 'PRESS', href: '/press' },
            { label: 'CONTACT', href: '#' },
          ].map(link => (
            <Link key={link.label} href={link.href} className="hover:text-brand-purple transition-colors" data-cursor="VIEW">
              {link.label}
            </Link>
          ))}
        </div>
      </div>

      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-10 flex justify-center font-mono text-[10px] tracking-widest text-brand-muted pointer-events-none">
        <span>INDIA / 2026</span>
      </div>
    </footer>
  );
}
