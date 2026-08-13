'use client';

import { useBroadcast } from '../../context/BroadcastContext';
import { usePlayback } from '../../context/PlaybackContext';
import { cn } from '../navigation/CustomCursor';
import { useState } from 'react';
import ShareBroadcast from './ShareBroadcast';

export default function BroadcastControls() {
  const { 
    isMuted, setIsMuted, 
    isPlaying, setIsPlaying,
    setIsFullscreen, 
    isDrawerOpen, setIsDrawerOpen,
    mode
  } = useBroadcast();
  const { progress, duration, seekTo } = usePlayback();
  const [isFullscreenActive, setIsFullscreenActive] = useState(false);

  const toggleMute = () => {
    setIsMuted(!isMuted);
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(err => {
        console.error(`Error attempting to enable fullscreen: ${err.message}`);
      });
      setIsFullscreenActive(true);
      setIsFullscreen(true);
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
        setIsFullscreenActive(false);
        setIsFullscreen(false);
      }
    }
  };

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = Math.floor(seconds % 60);
    if (h > 0) return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    if (mode !== 'archive' || duration === 0) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = Math.max(0, Math.min(1, x / rect.width));
    seekTo(percentage * duration);
  };

  return (
    <>
      <div className="absolute bottom-6 md:bottom-12 left-6 right-6 md:left-12 md:right-12 z-50 flex items-end justify-between pointer-events-none">
        
        {/* Left: Sound & Playback Controls */}
        <div className="pointer-events-auto flex items-center gap-8">
          {mode === 'archive' && (
            <button 
              onClick={togglePlay}
              className="group flex items-center gap-4 hover:opacity-75 transition-opacity"
              data-cursor="PLAY"
            >
              <span className="font-mono text-[10px] md:text-xs tracking-widest uppercase text-brand-purple">
                {isPlaying ? 'PAUSE' : 'PLAY'}
              </span>
            </button>
          )}

          <button 
          onClick={toggleMute}
          className="group flex items-center gap-4 hover:opacity-75 transition-opacity"
          data-cursor="PLAY"
        >
          <span className="font-mono text-[10px] md:text-xs tracking-widest uppercase">
            SOUND / {isMuted ? 'OFF' : 'ON'}
          </span>
          
          {/* Animated Signal Bars */}
          <div className="flex items-end gap-[2px] h-4 w-6">
            {[1, 2, 3, 4].map((i) => (
              <div 
                key={i}
                className={cn(
                  "w-1 bg-brand-purple transition-all duration-300",
                  !isMuted && isPlaying ? "animate-signal" : "h-[2px]"
                )}
                style={{
                  animationDelay: `${i * 0.1}s`,
                  height: !isMuted && isPlaying ? undefined : '2px'
                }}
              />
            ))}
          </div>
        </button>

        {mode === 'archive' && duration > 0 && (
          <div className="hidden md:block font-mono text-[10px] tracking-widest text-brand-muted uppercase">
            {formatTime(progress)} / {formatTime(duration)}
          </div>
        )}
      </div>

      {/* Right: Info / Share / Fullscreen */}
      <div className="pointer-events-auto flex items-center gap-6 md:gap-12 font-mono text-[10px] md:text-xs tracking-widest uppercase">
        <button 
          className="hover:text-brand-purple transition-colors"
          data-cursor="VIEW"
          onClick={() => setIsDrawerOpen(!isDrawerOpen)}
        >
          {isDrawerOpen ? 'CLOSE INFO' : 'INFO'}
        </button>
        
        <ShareBroadcast />
        
        <button 
          onClick={toggleFullscreen}
          className="hover:text-brand-purple transition-colors"
          data-cursor="VIEW"
        >
          {isFullscreenActive ? 'EXIT FULL' : 'FULLSCREEN'}
        </button>
      </div>
      
    </div>

    {/* Archive Progress Bar */}
    {mode === 'archive' && (
      <div className="absolute bottom-0 left-0 right-0 h-1 md:h-1.5 z-50 pointer-events-auto bg-white/10 cursor-pointer group" onClick={handleSeek}>
        <div 
          className="h-full bg-brand-purple transition-all duration-100 ease-linear relative"
          style={{ width: duration > 0 ? `${(progress / duration) * 100}%` : '0%' }}
        >
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 bg-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity translate-x-1/2" />
        </div>
      </div>
    )}
  </>
  );
}
