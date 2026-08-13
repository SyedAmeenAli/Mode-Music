'use client';

import Link from 'next/link';
import { useBroadcast } from '../../context/BroadcastContext';
import BroadcastCountdown from './BroadcastCountdown';
import PortalO from '../brand/PortalO';

export default function BroadcastStatusView() {
  const { broadcast } = useBroadcast();

  if (!broadcast || broadcast.status === 'live') return null;

  return (
    <div className="absolute inset-0 z-30 bg-[#050505] flex items-center justify-center overflow-hidden">
      
      {/* Background Archival Media */}
      <div 
        className="absolute inset-0 bg-cover bg-center filter grayscale opacity-30 mix-blend-screen scale-110 animate-slow-pan"
        style={broadcast.poster ? { backgroundImage: `url(${broadcast.poster})` } : {}}
      />
      <div className="absolute inset-0 bg-black/60 mix-blend-multiply" />
      <div className="absolute inset-0 bg-grain opacity-40 mix-blend-overlay" />
      <div className="absolute inset-0 scanlines opacity-20 pointer-events-none" />

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center text-center p-6 mt-12">
        
        {broadcast.status === 'offline' && (
          <>
            <h1 className="font-display font-bold text-[clamp(4rem,15vw,15rem)] tracking-tighter uppercase leading-[0.8] mb-8 text-brand-muted/80 mix-blend-screen">
              OFF AIR.
            </h1>
            
            <div className="flex flex-col gap-2 font-mono text-[10px] md:text-xs tracking-widest uppercase mb-12">
              <span className="text-brand-purple">NEXT TRANSMISSION</span>
              <span>{broadcast.nextBroadcast?.title || 'TO BE ANNOUNCED'}</span>
              <span className="opacity-50">{broadcast.nextBroadcast?.startTime || '—'}</span>
            </div>

            <Link 
              href="/archive" 
              className="group flex items-center gap-4 font-mono text-[10px] md:text-xs tracking-[0.2em] font-bold border border-white/20 px-6 py-3 rounded-full hover:bg-foreground hover:text-background transition-colors"
              data-cursor="VIEW"
            >
              WATCH THE ARCHIVE ↗
            </Link>
          </>
        )}

        {broadcast.status === 'upcoming' && (
          <>
            <div className="mb-12">
              <PortalO size="lg" className="text-brand-purple border-4 animate-pulse opacity-70 scale-[2]" />
            </div>
            
            <h1 className="font-display font-bold text-[clamp(3rem,8vw,8rem)] tracking-tighter uppercase leading-[0.8] mb-8 text-brand-purple mix-blend-screen">
              SIGNAL<br />INCOMING
            </h1>

            <div className="mb-12">
              <BroadcastCountdown targetTimeStr={broadcast.startTime} />
            </div>

            <div className="flex flex-col gap-2 font-mono text-[10px] tracking-widest uppercase">
              <span>{broadcast.title}</span>
              <span className="opacity-50">{broadcast.city} / {broadcast.genres.join(', ')}</span>
            </div>
          </>
        )}

        {broadcast.status === 'ended' && (
          <>
            <h1 className="font-display font-bold text-[clamp(3rem,8vw,8rem)] tracking-tighter uppercase leading-[0.8] mb-8">
              TRANSMISSION<br />ENDED
            </h1>
            <Link 
              href="/archive" 
              className="font-mono text-[10px] tracking-widest uppercase text-brand-purple hover:opacity-75 transition-opacity"
              data-cursor="VIEW"
            >
              ENTER ARCHIVE ↗
            </Link>
          </>
        )}

      </div>
    </div>
  );
}
