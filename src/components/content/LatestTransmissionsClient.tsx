'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import TransmissionCard from './TransmissionCard';
import MotionTrail from '../motion/MotionTrail';
import Sticker from '../brand/Sticker';

gsap.registerPlugin(ScrollTrigger);

import { BroadcastSet, Artist } from '../../types/broadcast';

interface Props {
  latestSets: BroadcastSet[];
  allArtists: Artist[];
}

export default function LatestTransmissionsClient({ latestSets, allArtists }: Props) {
  const containerRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!gridRef.current) return;
    const cards = gridRef.current.querySelectorAll('.t-card');

    let ctx = gsap.context(() => {
      cards.forEach((card, index) => {
        const yOffset = index % 2 === 0 ? 40 : -30;
        
        gsap.fromTo(card,
          { y: yOffset },
          {
            y: -yOffset,
            ease: 'none',
            scrollTrigger: {
              trigger: gridRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1.5 
            }
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative w-full bg-background px-6 md:px-12 py-32 md:py-48 text-foreground overflow-hidden">
      <MotionTrail 
        containerRef={containerRef} 
        images={latestSets.map(t => t.poster || '')} 
      />

      <div className="max-w-[1400px] mx-auto relative z-10 pointer-events-none">
        
        {/* Surprise Sticker */}
        <Sticker 
          text="LIVE FROM INDIA" 
          variant="THERMAL" 
          className="top-12 left-1/2 md:left-2/3 pointer-events-auto"
          rotation={-4}
        />

        <div className="flex flex-col items-start mb-24 md:mb-32">
          <h2 className="font-display font-bold text-[clamp(4rem,10vw,12rem)] tracking-tighter uppercase leading-[0.8] mb-4">
            LATEST<br />TRANSMISSIONS
          </h2>
          <p className="font-mono text-[10px] md:text-xs tracking-[0.2em] text-brand-muted uppercase md:ml-2">
            Lose track of time.
          </p>
        </div>

        {/* Asymmetrical Grid without gaps/borders forcing card look */}
        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16 pointer-events-auto">
          {latestSets.map((t, i) => {
            const variantMap = ['slice', 'bend', 'poster', 'slice', 'bend'] as const;
            const aspectMap = [
              'aspect-[16/10] md:col-span-2 md:row-span-2',
              'aspect-[4/5]',
              'aspect-square',
              'aspect-[21/9] md:col-span-3',
              'aspect-[4/5]'
            ];
            return (
              <a href={`/sets/${t.slug}`} key={t.id} className={`t-card relative ${aspectMap[i % aspectMap.length]} block`}>
                <TransmissionCard 
                  id={t.id.replace('set-', '')}
                  title={t.title}
                  artist={t.artistIds.map(id => allArtists.find(a => a.id === id)?.name || id).join(', ')}
                  date={t.date}
                  imageUrl={t.poster || ''}
                  variant={variantMap[i % variantMap.length]}
                  className="w-full h-full shadow-2xl" 
                  aspectRatio="" 
                />
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
