'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { cn } from '../navigation/CustomCursor';

gsap.registerPlugin(ScrollTrigger);

// Seeded PRNG so layout is chaotic-looking but IDENTICAL between server and
// client render. This module runs once on the server (process lifetime, not
// per-request) and separately in the browser — using Math.random() here
// meant every request diverged from the client, causing a permanent
// hydration mismatch on this section.
function seededRandom(seed: number) {
  let s = seed;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

const archiveItems = Array.from({ length: 24 }).map((_, i) => {
  const rand = seededRandom(i * 7919 + 1);
  const sizeRoll = rand();
  return {
    id: `SET ${(i + 1).toString().padStart(3, '0')}`,
    img: `https://images.unsplash.com/photo-${[
      '1571266028243-3716f02d2d2e',
      '1514525253161-7a46d19cd819',
      '1621252179027-94459d278660',
      '1559336197-dd81e5b881b5',
      '1470229722913-7c092bce856b',
      '1598387993441-a364f854c3e1'
    ][i % 6]}?q=80&w=800&auto=format&fit=crop`,
    size: sizeRoll > 0.8 ? 'large' : sizeRoll > 0.5 ? 'medium' : 'small',
    x: rand() * 80 - 40, // -40% to 40%
    y: rand() * 80 - 40, // -40% to 40%
    rotation: (rand() - 0.5) * 6, // Slight rotation -3 to 3 deg
    depth: rand() * 2 // Parallax depth multiplier
  };
});

export default function ArchiveRabbitHole() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    
    // Create parallax effect based on scroll position for each item
    const items = containerRef.current.querySelectorAll('.archive-item');
    
    let ctx = gsap.context(() => {
      items.forEach((item) => {
        const depth = parseFloat(item.getAttribute('data-depth') || '1');
        
        gsap.fromTo(item,
          { y: 150 * depth },
          {
            y: -150 * depth,
            ease: 'none',
            scrollTrigger: {
              trigger: containerRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            }
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative w-full h-[150vh] md:h-[200vh] bg-[#020202] overflow-hidden flex items-center justify-center border-t border-brand-border">
      
      {/* Background massive title */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0 mix-blend-screen opacity-10">
        <h2 className="font-display font-bold text-[30vw] tracking-tighter uppercase leading-[0.8] text-brand-purple text-center">
          KEEP<br />DIGGING
        </h2>
      </div>

      <div className="absolute top-24 md:top-32 left-6 md:left-12 z-40 pointer-events-none mix-blend-difference">
        <h2 className="font-display font-bold text-4xl md:text-8xl tracking-tighter uppercase text-foreground leading-[0.8] mb-4">
          THE ARCHIVE<br />DOESN'T END HERE.
        </h2>
      </div>

      {/* Chaotic Field */}
      <div className="relative w-full max-w-[1200px] h-[80%] z-10 pointer-events-auto">
        {archiveItems.map((item) => {
          const sizeClass = {
            large: 'w-[40vw] md:w-[25vw] aspect-[4/5]',
            medium: 'w-[25vw] md:w-[15vw] aspect-square',
            small: 'w-[15vw] md:w-[10vw] aspect-[3/4]'
          }[item.size];

          return (
            <div
              key={item.id}
              className={cn(
                "archive-item absolute top-1/2 left-1/2 group cursor-pointer filter transition-all duration-[1.2s] ease-[cubic-bezier(0.19,1,0.22,1)]",
                sizeClass,
                hoveredId === null 
                  ? "opacity-80 grayscale-[0.5]" 
                  : hoveredId === item.id 
                    ? "opacity-100 grayscale-0 scale-105 z-50 shadow-2xl" 
                    : "opacity-40 grayscale blur-[2px] scale-95"
              )}
              style={{
                transform: `translate(-50%, -50%) translate(${item.x}vw, ${item.y}vh) rotate(${item.rotation}deg)`,
              }}
              data-depth={item.depth}
              onMouseEnter={() => setHoveredId(item.id)}
              onMouseLeave={() => setHoveredId(null)}
              data-cursor="VIEW"
            >
              {/* Image */}
              <div 
                className="w-full h-full bg-cover bg-center"
                style={{ backgroundImage: `url(${item.img})` }}
              />
              
              {/* Giant Index Number Overlay */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none bg-black/30 backdrop-blur-sm">
                <span className="font-display font-bold text-[clamp(2rem,6vw,6rem)] text-brand-purple tracking-tighter">
                  {item.id.replace('SET ', '')}
                </span>
              </div>

              {/* Tag */}
              <div className="absolute -bottom-6 right-0 font-mono text-[10px] tracking-widest text-brand-muted opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                {item.id}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
