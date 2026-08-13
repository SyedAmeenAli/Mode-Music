'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function ScrollProgress() {
  const progressRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Only show on desktop
    if (window.innerWidth < 768) return;
    setIsVisible(true);

    if (!progressRef.current) return;

    let ctx = gsap.context(() => {
      gsap.to(progressRef.current, {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: {
          start: 'top top',
          end: 'max',
          scrub: true
        }
      });
    });

    return () => ctx.revert();
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed top-0 right-0 w-1 h-screen bg-brand-border/30 z-50 pointer-events-none">
      <div 
        ref={progressRef}
        className="w-full h-full bg-brand-purple origin-top scale-y-0"
      />
    </div>
  );
}
