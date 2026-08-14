'use client';

import { useEffect, useRef, useState } from 'react';
import { useBroadcast } from '../../context/BroadcastContext';
import { usePlayback } from '../../context/PlaybackContext';
import { cn } from '../navigation/CustomCursor';
import PortalO from '../brand/PortalO';

interface BroadcastPlayerProps {
  videoId: string;
  poster?: string;
}

declare global {
  interface Window {
    YT: any;
    onYouTubeIframeAPIReady: () => void;
  }
}

export default function BroadcastPlayer({ videoId, poster }: BroadcastPlayerProps) {
  const { isMuted, isPlaying, setIsPlaying, mode } = useBroadcast();
  const { setProgress, setDuration, setSeekToFn } = usePlayback();
  const playerRef = useRef<any>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isReady, setIsReady] = useState(false);
  const [isBuffering, setIsBuffering] = useState(false);
  const [apiLoaded, setApiLoaded] = useState(false);
  const [playerError, setPlayerError] = useState(false);

  // Validation helper. YouTube video IDs are always exactly 11 characters of
  // [A-Za-z0-9_-]. A bare truthy-string check let through values that were
  // never real YouTube IDs (e.g. a Vimeo ID reused by mistake in fixture
  // data), which YouTube's own player then throws "Invalid video id" for —
  // uncaught, outside React's error boundary, blanking the whole page.
  const isValidVideoId = (id: string) => {
    return typeof id === 'string' && /^[A-Za-z0-9_-]{11}$/.test(id.trim());
  };

  const hasValidVideo = isValidVideoId(videoId) && !playerError;

  // 1. Load YouTube Iframe API
  useEffect(() => {
    if (!hasValidVideo) return; // Don't load API if no video

    if (!window.YT) {
      const tag = document.createElement('script');
      tag.src = 'https://www.youtube.com/iframe_api';
      const firstScriptTag = document.getElementsByTagName('script')[0];
      firstScriptTag.parentNode?.insertBefore(tag, firstScriptTag);
      
      window.onYouTubeIframeAPIReady = () => {
        setApiLoaded(true);
      };
    } else {
      setApiLoaded(true);
    }
  }, [hasValidVideo]);

  // 2. Initialize Player
  useEffect(() => {
    if (!apiLoaded || !containerRef.current || !hasValidVideo) return;

    const initPlayer = () => {
      playerRef.current = new window.YT.Player(containerRef.current, {
        videoId,
        playerVars: {
          autoplay: 1,
          controls: 0,
          disablekb: 1,
          fs: 0,
          modestbranding: 1,
          rel: 0,
          showinfo: 0,
          mute: isMuted ? 1 : 0,
          playsinline: 1,
        },
        events: {
          onReady: (event: any) => {
            setIsReady(true);
            if (isMuted) {
              event.target.mute();
            } else {
              event.target.unMute();
            }
            event.target.playVideo();
          },
          onStateChange: (event: any) => {
            if (event.data === window.YT.PlayerState.PLAYING) {
              setIsPlaying(true);
              setIsBuffering(false);
              if (mode === 'archive') {
                setDuration(event.target.getDuration());
              }
            } else if (event.data === window.YT.PlayerState.PAUSED) {
              setIsPlaying(false);
              setIsBuffering(false);
            } else if (event.data === window.YT.PlayerState.BUFFERING) {
              setIsBuffering(true);
            } else if (event.data === window.YT.PlayerState.ENDED) {
              setIsPlaying(false);
            }
          },
          onError: () => {
            // YouTube reports playback errors (bad/removed/private video)
            // async via this callback rather than a catchable throw. Without
            // a handler here the player silently stalls; show the same
            // fallback UI as a missing video instead.
            setPlayerError(true);
            setIsBuffering(false);
          }
        }
      });
      
      // Register seek function
      setSeekToFn((seconds: number) => {
        if (playerRef.current && playerRef.current.seekTo) {
          playerRef.current.seekTo(seconds, true);
        }
      });
    };

    if (playerRef.current) {
      playerRef.current.destroy();
    }
    
    initPlayer();

    return () => {
      if (playerRef.current) {
        playerRef.current.destroy();
      }
      setSeekToFn(null);
    };
  }, [apiLoaded, videoId, mode, setSeekToFn, setDuration, setIsPlaying, hasValidVideo]);

  // 3. Sync Mute State
  useEffect(() => {
    if (playerRef.current && isReady && hasValidVideo) {
      if (isMuted) {
        playerRef.current.mute();
      } else {
        playerRef.current.unMute();
        // Browser policy: might need play trigger after unmute
        if (!isPlaying) playerRef.current.playVideo();
      }
    }
  }, [isMuted, isReady, isPlaying, hasValidVideo]);

  // 4. Progress Polling for Archive Mode
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (mode === 'archive' && isPlaying && playerRef.current && hasValidVideo) {
      interval = setInterval(() => {
        if (playerRef.current.getCurrentTime) {
          setProgress(playerRef.current.getCurrentTime());
        }
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [mode, isPlaying, setProgress, hasValidVideo]);

  return (
    <div className="relative w-full h-full bg-[#050505] overflow-hidden">
      
      {/* Fallback Poster & Loading State */}
      <div 
        className={cn(
          "absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ease-out z-10 flex items-center justify-center",
          isReady && hasValidVideo ? "opacity-0 pointer-events-none" : "opacity-100"
        )}
        style={poster ? { backgroundImage: `url(${poster})` } : {}}
      >
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
        <div className="relative z-20 flex flex-col items-center gap-6">
          {!hasValidVideo ? (
            <>
              <div className="w-16 h-16 rounded-full border border-brand-muted/30 flex items-center justify-center text-brand-muted">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="2" y1="2" x2="22" y2="22"></line>
                  <path d="M10.41 10.41a2 2 0 1 1-2.83-2.83"></path>
                  <line x1="10.5" y1="13.5" x2="13.5" y2="10.5"></line>
                  <path d="M16 8.46a2 2 0 1 1 2.83 2.83"></path>
                </svg>
              </div>
              <span className="font-mono text-[10px] tracking-widest text-brand-muted uppercase">
                SIGNAL OFFLINE
              </span>
            </>
          ) : (
            <>
              <PortalO size="md" className="text-brand-purple animate-pulse border-[2px]" />
              <span className="font-mono text-[10px] tracking-widest text-brand-purple uppercase">
                LOCKING SIGNAL
              </span>
            </>
          )}
        </div>
      </div>

      {/* Buffering Indicator */}
      {isBuffering && isReady && (
        <div className="absolute top-6 left-1/2 -translate-x-1/2 z-30 font-mono text-[10px] tracking-widest text-brand-purple bg-black/50 px-3 py-1 border border-brand-purple/30 backdrop-blur-md flex items-center gap-2">
          <div className="w-1.5 h-1.5 bg-brand-purple rounded-full animate-ping" />
          BUFFERING SIGNAL
        </div>
      )}

      {/* The Player */}
      <div className="absolute inset-0 w-full h-full pointer-events-none z-0">
        <div 
          ref={containerRef} 
          className="w-[150vw] h-[150vh] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" 
        />
      </div>

      {/* Overlay to block youtube interactions and add grain */}
      <div className="absolute inset-0 z-20 opacity-30 bg-grain mix-blend-overlay pointer-events-none" />
      <div className="absolute inset-0 z-20 opacity-[0.05] scanlines pointer-events-none" />
    </div>
  );
}
