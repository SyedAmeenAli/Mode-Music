'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useBroadcast } from '../../context/BroadcastContext';
import { cn } from '../navigation/CustomCursor';
import LiveSignal from './LiveSignal';

export default function PersistentBroadcastBar() {
  const { broadcast, isMiniPlayerVisible, activeMedia } = useBroadcast();
  const pathname = usePathname();

  // Hide on the live page natively just in case, or if status isn't live, or if we are watching the archive
  if (pathname === '/live' || !isMiniPlayerVisible || broadcast?.status !== 'live' || activeMedia === 'archive') {
    return null;
  }

  return (
    <div className="fixed bottom-0 left-0 w-full h-12 md:h-16 bg-[#050505] border-t border-brand-border z-[90] flex items-center justify-between px-6 animate-in slide-in-from-bottom-full duration-500">
      
      {/* Left side info */}
      <div className="flex items-center gap-6 md:gap-12 w-1/3">
        <LiveSignal className="scale-75 md:scale-100" />
        <span className="font-mono text-[10px] md:text-xs tracking-[0.2em] uppercase truncate max-w-[150px] md:max-w-xs text-[#F4F3EF]">
          {broadcast.title}
        </span>
      </div>

      {/* Center - City/Artist */}
      <div className="hidden md:flex flex-1 justify-center items-center gap-4 font-mono text-[10px] tracking-widest text-brand-muted uppercase truncate px-4">
        <span className="text-[#F4F3EF]">{broadcast.artist?.name}</span>
        <span>/</span>
        <span>{broadcast.city}</span>
      </div>

      {/* Right side CTA */}
      <div className="w-auto md:w-1/3 flex justify-end">
        <Link 
          href="/live"
          className="group flex items-center gap-3 font-mono text-[10px] md:text-xs tracking-[0.2em] font-bold uppercase text-brand-purple hover:text-[#F4F3EF] transition-colors"
          data-cursor="ENTER"
        >
          <span className="hidden md:inline">RETURN TO LIVE</span>
          <span className="md:hidden">RETURN</span>
          <span className="group-hover:translate-x-1 transition-transform">↗</span>
        </Link>
      </div>

    </div>
  );
}
