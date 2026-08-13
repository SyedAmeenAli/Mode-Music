'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

interface MotionTrailProps {
  containerRef: React.RefObject<HTMLElement | null>;
  images: string[];
}

export default function MotionTrail({ containerRef, images }: MotionTrailProps) {
  const [isMobile, setIsMobile] = useState(false);
  const trailsRef = useRef<HTMLDivElement[]>([]);
  const currentIndexRef = useRef(0);
  const lastTimeRef = useRef(0);

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse), (prefers-reduced-motion: reduce)').matches) {
      setIsMobile(true);
      return;
    }

    const container = containerRef.current;
    if (!container) return;

    // Create 5 persistent DOM nodes for trails instead of spawning them dynamically (better performance)
    const handleMouseMove = (e: MouseEvent) => {
      const now = Date.now();
      // Throttle spawn rate
      if (now - lastTimeRef.current < 80) return;
      lastTimeRef.current = now;

      const trail = trailsRef.current[currentIndexRef.current];
      if (!trail) return;

      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      // Reset and position
      gsap.killTweensOf(trail);
      gsap.set(trail, {
        x: x - 50,
        y: y - 50,
        scale: 0.5,
        opacity: 0.6,
        rotation: (Math.random() - 0.5) * 20,
        backgroundImage: `url(${images[Math.floor(Math.random() * images.length)]})`
      });

      // Animate out
      gsap.to(trail, {
        opacity: 0,
        scale: 0.8,
        y: y - 20,
        duration: 0.6,
        ease: 'power2.out'
      });

      currentIndexRef.current = (currentIndexRef.current + 1) % 5;
    };

    container.addEventListener('mousemove', handleMouseMove);
    return () => container.removeEventListener('mousemove', handleMouseMove);
  }, [containerRef, images]);

  if (isMobile) return null;

  return (
    <div className="absolute inset-0 pointer-events-none z-50 overflow-hidden">
      {[...Array(5)].map((_, i) => (
        <div
          key={i}
          ref={el => { if (el) trailsRef.current[i] = el; }}
          className="absolute w-[100px] h-[100px] bg-cover bg-center opacity-0 filter grayscale contrast-125"
          style={{ willChange: 'transform, opacity' }}
        />
      ))}
    </div>
  );
}
