'use client';

import { useEffect } from 'react';
import { useBroadcast } from '@/context/BroadcastContext';
import { useIdleControls } from '@/hooks/useIdleControls';
import BroadcastPlayer from '@/components/broadcast/BroadcastPlayer';
import BroadcastOverlay from '@/components/broadcast/BroadcastOverlay';
import BroadcastControls from '@/components/broadcast/BroadcastControls';
import BroadcastStatusView from '@/components/broadcast/BroadcastStatusView';
import BroadcastInfoDrawer from '@/components/broadcast/BroadcastInfoDrawer';
import { cn } from '@/components/navigation/CustomCursor';
import { City, Genre } from '@/types/broadcast';
import SignalField from '@/components/motion/SignalField';

interface Props {
  cities: City[];
  genres: Genre[];
}

export default function LiveRoomClient({ cities, genres }: Props) {
  const { broadcast, isDrawerOpen, setIsMiniPlayerVisible } = useBroadcast();
  const isIdle = useIdleControls(3000); // 3 seconds timeout

  useEffect(() => {
    // Hide mini player when on the live route
    setIsMiniPlayerVisible(false);
    
    // Prevent normal scrolling while in the main live room view
    document.body.style.overflow = 'hidden';
    
    return () => {
      // Show mini player if navigating away while a broadcast is active
      setIsMiniPlayerVisible(true);
      document.body.style.overflow = '';
    };
  }, [setIsMiniPlayerVisible]);

  if (!broadcast) return null;

  // Darkest, most immersive route — signal exists mainly around LIVE state
  // and controls, not as a permanent wash. No fake audio-reactive visuals.
  const signalStrength = broadcast.status === 'live' ? 0.5 : 0.1;

  return (
    <SignalField as="div" strength={signalStrength} className="relative w-full h-[100dvh] bg-[#050505] text-foreground overflow-hidden">

      {/* 1. Main Player Background */}
      <div className={cn(
        "absolute inset-0 transition-transform duration-700 ease-[cubic-bezier(0.19,1,0.22,1)]",
        isDrawerOpen ? "md:-translate-x-[15vw]" : "translate-x-0"
      )}>
        {broadcast.status === 'live' && broadcast.youtubeVideoId ? (
          <BroadcastPlayer videoId={broadcast.youtubeVideoId} poster={broadcast.poster} />
        ) : (
          <BroadcastStatusView />
        )}
      </div>

      {/* 2. Auto-hiding UI Layer */}
      {broadcast.status === 'live' && (
        <div className={cn(
          "absolute inset-0 transition-opacity duration-700 ease-out z-40 pointer-events-none",
          isIdle && !isDrawerOpen ? "opacity-0" : "opacity-100"
        )}>
          {/* Subtle gradient to ensure text readability */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/70 mix-blend-multiply pointer-events-none" />
          
          <div className={cn(
            "absolute inset-0 transition-transform duration-700 ease-[cubic-bezier(0.19,1,0.22,1)]",
            isDrawerOpen ? "md:-translate-x-[15vw]" : "translate-x-0"
          )}>
            <BroadcastOverlay />
            <BroadcastControls />
          </div>
        </div>
      )}

      {/* 3. Interactive Drawers */}
      <BroadcastInfoDrawer cities={cities} genres={genres} />

    </SignalField>
  );
}
