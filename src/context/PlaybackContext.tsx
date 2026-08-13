'use client';

import React, { createContext, useContext, useState } from 'react';

interface PlaybackContextType {
  progress: number;
  setProgress: (val: number) => void;
  duration: number;
  setDuration: (val: number) => void;
  seekTo: (seconds: number) => void;
  setSeekToFn: (fn: ((seconds: number) => void) | null) => void;
}

const PlaybackContext = createContext<PlaybackContextType | undefined>(undefined);

export function PlaybackProvider({ children }: { children: React.ReactNode }) {
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [seekToFn, setSeekToFn] = useState<((seconds: number) => void) | null>(null);

  const seekTo = (seconds: number) => {
    if (seekToFn) seekToFn(seconds);
  };

  return (
    <PlaybackContext.Provider value={{
      progress, setProgress,
      duration, setDuration,
      seekTo, setSeekToFn
    }}>
      {children}
    </PlaybackContext.Provider>
  );
}

export function usePlayback() {
  const context = useContext(PlaybackContext);
  if (context === undefined) {
    throw new Error('usePlayback must be used within a PlaybackProvider');
  }
  return context;
}
