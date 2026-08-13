'use client';

import EventPoster from '@/components/events/EventPoster';
import Link from 'next/link';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { cn } from '@/components/navigation/CustomCursor';
import Sticker from '@/components/brand/Sticker';
import { City } from '@/types/broadcast';
import { Event } from '@/types/events';

interface Props {
  events: Event[];
  cities: City[];
}

export default function EventsClient({ events, cities }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    
    gsap.fromTo('.event-card', 
      { y: 100, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, stagger: 0.1, ease: 'power3.out' }
    );
  }, []);

  return (
    <main className="min-h-screen bg-[#E5E4DF] text-[#050505] pt-32 pb-32 overflow-hidden" ref={containerRef}>
      
      <div className="px-6 md:px-12 flex flex-col mb-24 md:mb-32">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-2 h-2 bg-brand-purple" />
          <span className="font-mono text-[10px] tracking-widest text-[#050505]/60 uppercase">
            IRL / INDIA
          </span>
        </div>

        <h1 className="font-display font-bold text-[clamp(4rem,12vw,16rem)] leading-[0.8] tracking-tighter uppercase mix-blend-difference">
          OFF<br />THE<br />SCREEN.
        </h1>
        
        <p className="font-mono text-xs md:text-sm tracking-widest text-[#050505]/60 uppercase max-w-md mt-12">
          TRANSMISSIONS, PARTIES, ROOMS, PEOPLE.
        </p>
      </div>

      {/* Poster Wall Layout */}
      <div className="px-6 md:px-12 relative">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 relative z-10">
          
          {events.map((event, i) => {
            const city = event.cityId ? cities.find(c => c.id === event.cityId) : null;
            const date = new Date(event.startAt);
            const day = date.getDate().toString().padStart(2, '0');
            const month = date.toLocaleString('en-US', { month: 'short' }).toUpperCase();
            
            // Deterministic asymmetric layout classes
            const colSpan = i === 0 ? "md:col-span-8 md:row-span-2" : (i % 3 === 1 ? "md:col-span-4" : "md:col-span-6");
            const marginTop = i === 1 ? "md:mt-32" : (i === 2 ? "md:-mt-16" : "md:mt-0");

            return (
              <Link 
                key={event.id}
                href={`/events/${event.slug}`}
                className={cn("event-card group relative block w-full transition-transform duration-500 hover:z-20", colSpan, marginTop)}
                data-cursor="ENTER"
              >
                {/* Poster container with hover lift */}
                <div className="relative w-full h-full transform group-hover:scale-[1.02] group-hover:-translate-y-2 transition-all duration-500 ease-out shadow-lg group-hover:shadow-2xl">
                  
                  <EventPoster event={event} className="w-full h-full" />
                  
                  {/* Hover Purple Stamp */}
                  <div className="absolute top-8 right-8 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform group-hover:rotate-12">
                    <div className="border-4 border-brand-purple text-brand-purple font-display font-bold text-2xl uppercase p-2 tracking-tighter mix-blend-difference">
                      IRL
                    </div>
                  </div>

                  {event.status === 'cancelled' && (
                    <Sticker text="CANCELLED" variant="TORN" className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" rotation={-15} />
                  )}
                  {event.ticketStatus === 'sold-out' && (
                    <Sticker text="SOLD OUT" variant="STAMP" className="absolute bottom-8 right-8" rotation={10} />
                  )}

                </div>
              </Link>
            );
          })}

        </div>
      </div>

    </main>
  );
}
