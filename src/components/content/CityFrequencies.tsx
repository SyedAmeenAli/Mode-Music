'use client';

import { useState } from 'react';
import { cn } from '../navigation/CustomCursor';
import PortalO from '../brand/PortalO';

const cities = [
  { name: 'MUMBAI', coord: '19.0760° N / 72.8777° E', id: 'BOM', img: 'https://images.unsplash.com/photo-1518002054494-3a6f94352e9d?q=80&w=1974&auto=format&fit=crop' },
  { name: 'DELHI', coord: '28.7041° N / 77.1025° E', id: 'DEL', img: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?q=80&w=2070&auto=format&fit=crop' },
  { name: 'BENGALURU', coord: '12.9716° N / 77.5946° E', id: 'BLR', img: 'https://images.unsplash.com/photo-1596422846543-75c6fc197f0a?q=80&w=2036&auto=format&fit=crop' },
  { name: 'GOA', coord: '15.2993° N / 74.1240° E', id: 'GOI', img: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?q=80&w=1974&auto=format&fit=crop' },
  { name: 'KOLKATA', coord: '22.5726° N / 88.3639° E', id: 'CCU', img: 'https://images.unsplash.com/photo-1558431382-27e303142255?q=80&w=1974&auto=format&fit=crop' },
  { name: 'HYDERABAD', coord: '17.3850° N / 78.4867° E', id: 'HYD', img: 'https://images.unsplash.com/photo-1588667616643-4cc0100778c1?q=80&w=2000&auto=format&fit=crop' },
];

export default function CityFrequencies() {
  const [hoveredCity, setHoveredCity] = useState<string | null>(null);

  return (
    <section className="relative w-full min-h-screen bg-[#050505] text-[#F4F3EF] py-32 px-6 md:px-12 flex flex-col md:flex-row gap-12 overflow-hidden border-t border-white/10">
      
      {/* Left side typography (65%) */}
      <div className="w-full md:w-[65%] relative z-10 flex flex-col justify-center">
        <h2 className="font-display font-bold text-[clamp(2rem,6vw,8rem)] tracking-tighter uppercase leading-[0.8] mb-16 text-[#F4F3EF]">
          ACROSS<br />INDIA.
        </h2>

        <div className="flex flex-col">
          {cities.map((city) => (
            <div 
              key={city.name}
              className="group relative flex items-center py-2 md:py-4 cursor-pointer"
              onMouseEnter={() => setHoveredCity(city.name)}
              onMouseLeave={() => setHoveredCity(null)}
              data-cursor="EXPLORE"
            >
              <h3 className={cn(
                "font-display font-bold text-[clamp(3rem,8vw,10rem)] tracking-tighter uppercase leading-[0.85] transition-all duration-700 ease-[cubic-bezier(0.19,1,0.22,1)]",
                hoveredCity === city.name 
                  ? "text-brand-purple translate-x-4 md:translate-x-12" 
                  : (hoveredCity ? "text-[#F4F3EF]/10" : "text-[#F4F3EF]")
              )}>
                {city.name}
              </h3>
            </div>
          ))}
        </div>
      </div>

      {/* Right side media (35%) */}
      <div className="hidden md:flex w-[35%] h-full fixed right-0 top-0 items-center justify-center pointer-events-none z-0">
        <div className="relative w-full h-[60vh] mx-12 overflow-hidden bg-[#0a0a0a] border border-white/10">
          
          {/* Shutter Reveal Images */}
          {cities.map((city) => (
            <div 
              key={city.name}
              className={cn(
                "absolute inset-0 bg-cover bg-center filter grayscale transition-transform duration-[1.2s] ease-[cubic-bezier(0.19,1,0.22,1)]",
                hoveredCity === city.name ? "translate-y-0 opacity-40" : "translate-y-full opacity-0"
              )}
              style={{ backgroundImage: `url(${city.img})` }}
            />
          ))}

          {/* Persistent Scanline & O */}
          <div className="absolute inset-0 scanlines opacity-30 mix-blend-overlay pointer-events-none" />
          <div className="absolute inset-0 flex items-center justify-center transition-opacity duration-700 opacity-0 data-[active=true]:opacity-100" data-active={hoveredCity !== null}>
            <PortalO size="lg" className="text-brand-purple opacity-50" />
          </div>

          {/* Contextual Data */}
          <div className="absolute bottom-6 left-6 font-mono text-[10px] tracking-widest text-[#F4F3EF] flex flex-col gap-1">
            {cities.map(city => (
              <div 
                key={city.name}
                className={cn(
                  "absolute bottom-0 left-0 flex flex-col gap-1 transition-opacity duration-500",
                  hoveredCity === city.name ? "opacity-100" : "opacity-0 pointer-events-none"
                )}
              >
                <span>{city.coord}</span>
                <span className="text-brand-purple">{city.id}</span>
                <span className="opacity-50">TRANSMISSIONS / —</span>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
