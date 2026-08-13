'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { cn } from '../navigation/CustomCursor';
import { useBroadcast } from '../../context/BroadcastContext';

gsap.registerPlugin(ScrollTrigger);
import { City } from '../../types/broadcast';

interface Props {
  cities: City[];
}

export default function NowNextRailClient({ cities }: Props) {
  const railRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const { broadcast } = useBroadcast();

  useEffect(() => {
    if (!railRef.current) return;
    
    const track = railRef.current.querySelector('.ticker-track');
    if (!track) return;

    let ctx = gsap.context(() => {
      const tl = gsap.to(track, {
        xPercent: -50,
        ease: 'none',
        duration: 30,
        repeat: -1,
        paused: true
      });

      ScrollTrigger.create({
        trigger: railRef.current,
        onEnter: () => tl.play(),
        onLeave: () => tl.pause(),
        onEnterBack: () => tl.play(),
        onLeaveBack: () => tl.pause()
      });
    }, railRef);

    return () => ctx.revert();
  }, []);

  const items = broadcast ? [
    { 
      type: broadcast.status === 'live' ? 'NOW' : broadcast.status === 'upcoming' ? 'SOON' : 'OFF AIR', 
      title: broadcast.title, 
      location: broadcast.city, 
      time: broadcast.startTime 
    },
    broadcast.nextBroadcast ? { 
      type: 'NEXT', 
      title: broadcast.nextBroadcast.title, 
      location: '—', 
      time: broadcast.nextBroadcast.startTime 
    } : null,
  ].filter(Boolean) : [
    { type: 'NOW', title: 'LOADING SIGNAL', location: '—', time: '—' }
  ];

  return (
    <div 
      className={cn(
        "w-full border-t border-b overflow-hidden select-none flex cursor-ew-resize transition-colors duration-500",
        isHovered ? "bg-foreground text-background border-foreground" : "bg-background text-foreground border-brand-border"
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      data-cursor="DRAG"
    >
      <div ref={railRef} className="w-full overflow-hidden whitespace-nowrap py-3">
        <div className="ticker-track inline-flex items-center px-6">
          {[...items, ...items, ...items, ...items, ...items, ...items].map((item, i) => (
            item && (
            <div key={i} className="flex items-center mr-12 group">
              <div className="flex items-center gap-8">
                {/* Micro meta */}
                <span className="font-mono text-[10px] tracking-widest opacity-40">
                  IST {new Date().getHours()}:{new Date().getMinutes()} / 128 KBPS
                </span>
                
                {/* Type Indicator */}
                <div className="flex items-center gap-2">
                  {item.type === 'NOW' && <div className={cn("w-1.5 h-1.5 rounded-full animate-pulse", isHovered ? "bg-background" : "bg-brand-purple")} />}
                  <span className={cn(
                    "font-mono text-xs tracking-widest", 
                    item.type === 'NOW' 
                      ? (isHovered ? 'text-background' : 'text-brand-purple')
                      : 'opacity-50'
                  )}>
                    {item.type}
                  </span>
                </div>

                {/* Title */}
                <span className="font-mono text-xs md:text-sm font-bold tracking-wider uppercase">
                  {item.title}
                </span>

                {/* Location */}
                <span className="font-mono text-xs tracking-widest opacity-50">
                  {cities.find(c => c.id === item.location)?.name || item.location}
                </span>

                {/* Time */}
                <span className="font-mono text-xs tracking-widest opacity-50">
                  {item.time}
                </span>
              </div>
            </div>
            )
          ))}
        </div>
      </div>
    </div>
  );
}
