'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import PortalO from '../brand/PortalO';
import { cn } from '../navigation/CustomCursor';

export default function Preloader() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [signalFound, setSignalFound] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const portalRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Lock scroll
    document.body.style.overflow = 'hidden';
    if (document.documentElement.classList.contains('lenis')) {
      document.documentElement.classList.add('lenis-stopped');
    }

    const tl = gsap.timeline();

    // Pulse like a subwoofer
    tl.to(portalRef.current, {
      scale: 1.1,
      duration: 0.1,
      yoyo: true,
      repeat: 5,
      ease: 'power4.inOut'
    });

    // Found signal
    tl.add(() => setSignalFound(true), "+=0.2");
    
    // Scale O massive to transition out
    tl.to(portalRef.current, {
      scale: 30,
      duration: 1.2,
      ease: 'power4.inOut'
    }, "+=0.5");

    tl.to(containerRef.current, {
      opacity: 0,
      duration: 0.5,
      onComplete: () => {
        setIsLoaded(true);
        document.body.style.overflow = '';
        if (document.documentElement.classList.contains('lenis')) {
          document.documentElement.classList.remove('lenis-stopped');
        }
      }
    }, "-=0.3");

  }, []);

  if (isLoaded) return null;

  return (
    <div ref={containerRef} className="fixed inset-0 z-[200] bg-[#050505] flex flex-col items-center justify-center pointer-events-none">
      <div ref={portalRef} className="relative mix-blend-screen text-brand-purple mb-8">
        <PortalO size="lg" className="border-4" />
      </div>
      
      <div ref={textRef} className="font-mono text-xs tracking-[0.3em] uppercase text-brand-purple h-4 overflow-hidden">
        <div className={cn(
          "transition-transform duration-300",
          signalFound ? "-translate-y-full" : "translate-y-0"
        )}>
          FINDING SIGNAL...
        </div>
        <div className={cn(
          "transition-transform duration-300",
          signalFound ? "-translate-y-full" : "translate-y-0"
        )}>
          SIGNAL FOUND
        </div>
      </div>
    </div>
  );
}
