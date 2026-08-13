'use client';

import Link from 'next/link';
import { useBroadcast } from '../../context/BroadcastContext';
import BroadcastClock from './BroadcastClock';
import LiveSignal from './LiveSignal';

export default function BroadcastOverlay() {
  const { broadcast } = useBroadcast();

  if (!broadcast) return null;

  return (
    <div className="absolute inset-0 z-40 pointer-events-none p-6 md:p-12 flex flex-col justify-between mix-blend-difference text-[#F4F3EF]">
      
      {/* Top Bar */}
      <div className="flex justify-between items-start w-full pointer-events-auto">
        <div className="flex items-center gap-6">
          <LiveSignal />
          <span className="font-mono text-[10px] md:text-xs tracking-widest hidden md:block">
            {broadcast.city} / INDIA
          </span>
        </div>

        <div className="absolute left-1/2 -translate-x-1/2 top-6 md:top-12">
          <span className="font-mono text-[10px] tracking-[0.3em] uppercase opacity-70">
            {broadcast.title}
          </span>
        </div>

        <div className="flex items-center gap-8">
          <BroadcastClock className="hidden lg:flex font-mono text-[10px] tracking-widest" />
          <Link 
            href="/"
            className="font-mono text-[10px] md:text-xs tracking-widest uppercase hover:text-brand-purple transition-colors"
            data-cursor="HOME"
          >
            ← EXPLORE
          </Link>
        </div>
      </div>

      {/* Center Left: Massive Title if needed, but per prompt, large bottom typography */}
      
      {/* Bottom Left: Title / Metadata */}
      <div className="mb-12 md:mb-16 pointer-events-auto max-w-2xl">
        <h1 className="font-display font-bold text-[clamp(3rem,8vw,8rem)] tracking-tighter uppercase leading-[0.8] mb-4">
          {broadcast.artist?.name || 'TRANSMISSION'}
        </h1>
        <div className="flex flex-wrap items-center gap-4 font-mono text-[10px] tracking-widest uppercase opacity-80">
          <span className="border border-white/20 px-2 py-1 bg-black/20 backdrop-blur-sm">{broadcast.city}</span>
          {broadcast.genres.map(g => (
            <span key={g} className="border border-white/20 px-2 py-1 bg-black/20 backdrop-blur-sm">{g}</span>
          ))}
          <span className="text-brand-purple">{broadcast.id.toUpperCase()}</span>
        </div>
      </div>
      
    </div>
  );
}
