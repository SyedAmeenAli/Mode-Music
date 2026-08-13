'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Broadcast } from '../types/broadcast';

interface BroadcastContextType {
  broadcast: Broadcast | null;
  isMuted: boolean;
  setIsMuted: (val: boolean) => void;
  isPlaying: boolean;
  setIsPlaying: (val: boolean) => void;
  isFullscreen: boolean;
  setIsFullscreen: (val: boolean) => void;
  isDrawerOpen: boolean;
  setIsDrawerOpen: (val: boolean) => void;
  isMiniPlayerVisible: boolean;
  setIsMiniPlayerVisible: (val: boolean) => void;
  activeMedia: 'live' | 'archive' | null;
  setActiveMedia: (val: 'live' | 'archive' | null) => void;
  mode: 'live' | 'archive';
  setMode: (val: 'live' | 'archive') => void;
}

const BroadcastContext = createContext<BroadcastContextType | undefined>(undefined);

export function BroadcastProvider({ children, initialBroadcast = null }: { children: React.ReactNode, initialBroadcast?: Broadcast | null }) {
  const [broadcast, setBroadcast] = useState<Broadcast | null>(initialBroadcast);
  const [isMuted, setIsMuted] = useState(true); // Default to muted for autoplay policies
  const [isPlaying, setIsPlaying] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isMiniPlayerVisible, setIsMiniPlayerVisible] = useState(false);
  const [activeMedia, setActiveMedia] = useState<'live' | 'archive' | null>(null);
  const [mode, setMode] = useState<'live' | 'archive'>('live');

  useEffect(() => {
    // In a real app, this would fetch from an API and set up WebSockets
    // setBroadcast(fetchCurrentBroadcast());
  }, []);

  return (
    <BroadcastContext.Provider value={{
      broadcast,
      isMuted, setIsMuted,
      isPlaying, setIsPlaying,
      isFullscreen, setIsFullscreen,
      isDrawerOpen, setIsDrawerOpen,
      isMiniPlayerVisible, setIsMiniPlayerVisible,
      activeMedia, setActiveMedia,
      mode, setMode
    }}>
      {children}
    </BroadcastContext.Provider>
  );
}

export function useBroadcast() {
  const context = useContext(BroadcastContext);
  if (context === undefined) {
    throw new Error('useBroadcast must be used within a BroadcastProvider');
  }
  return context;
}
