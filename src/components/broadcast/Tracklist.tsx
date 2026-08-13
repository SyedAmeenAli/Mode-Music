'use client';

import { Track } from '../../types/broadcast';
import { useBroadcast } from '../../context/BroadcastContext';
import { usePlayback } from '../../context/PlaybackContext';

interface TracklistProps {
  tracks?: Track[];
}

export default function Tracklist({ tracks }: TracklistProps) {
  const { mode } = useBroadcast();
  const { seekTo } = usePlayback();

  if (!tracks || tracks.length === 0) {
    return (
      <div className="w-full py-12 border-t border-brand-border mt-12">
        <span className="font-mono text-xs tracking-widest text-brand-muted uppercase">
          TRACK IDS / COMING SOON
        </span>
      </div>
    );
  }

  const handleSeek = (timestamp?: string) => {
    if (!timestamp || mode !== 'archive') return;
    const parts = timestamp.split(':').map(Number);
    let seconds = 0;
    if (parts.length === 3) {
      seconds = parts[0] * 3600 + parts[1] * 60 + parts[2];
    } else if (parts.length === 2) {
      seconds = parts[0] * 60 + parts[1];
    }
    seekTo(seconds);
  };

  return (
    <div className="w-full mt-16 border-t border-brand-border pt-8">
      <h3 className="font-mono text-[10px] tracking-widest uppercase text-brand-muted mb-8">
        IDENTIFIED FREQUENCIES
      </h3>
      
      <div className="flex flex-col">
        {tracks.map((track, i) => (
          <div 
            key={track.id} 
            className="group flex flex-col md:flex-row md:items-center justify-between py-4 border-b border-white/5 hover:border-brand-purple/50 transition-colors cursor-pointer"
            data-cursor="PLAY"
            onClick={() => handleSeek(track.timestamp)}
          >
            <div className="flex items-start md:items-center gap-4 md:gap-8">
              <span className="font-mono text-[10px] text-brand-muted w-4">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div className="flex flex-col md:flex-row md:items-center md:gap-4">
                <span className="font-sans font-bold text-sm md:text-base uppercase tracking-tight group-hover:text-brand-purple transition-colors">
                  {track.artist}
                </span>
                <span className="hidden md:inline text-brand-muted">—</span>
                <span className="font-mono text-xs md:text-sm tracking-widest opacity-80">
                  {track.title}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-6 mt-2 md:mt-0 pl-8 md:pl-0">
              {track.label && (
                <span className="font-mono text-[10px] tracking-widest uppercase text-brand-muted border border-white/10 px-2 py-0.5 rounded-sm">
                  {track.label}
                </span>
              )}
              {track.timestamp && (
                <span className="font-mono text-[10px] text-brand-muted group-hover:text-brand-purple transition-colors flex items-center gap-2">
                  {track.timestamp}
                  {mode === 'archive' && <span className="opacity-0 group-hover:opacity-100 transition-opacity">→</span>}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
