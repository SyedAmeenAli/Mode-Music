import { Artist } from '../../types/broadcast';
import { cn } from '../../lib/utils';

interface ArtistPortraitProps {
  artist: Artist;
  className?: string;
  isHovered?: boolean;
}

export default function ArtistPortrait({ artist, className, isHovered = true }: ArtistPortraitProps) {
  // Deterministic fallback based on ID length or characters
  const fallbackIndex = artist.id.length % 5;
  const fallbackPatterns = [
    'bg-gradient-to-tr from-brand-purple to-black',
    'bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white/20 via-black to-black',
    'bg-brand-purple mix-blend-difference',
    'bg-white/10 backdrop-blur-md',
    'bg-[#111] border border-brand-purple/30'
  ];

  return (
    <div className={cn("relative overflow-hidden bg-[#050505] w-full h-full", className)}>
      {artist.portrait ? (
        <div
          className={cn(
            "absolute inset-0 bg-cover bg-center transition-all duration-700 ease-out",
            isHovered ? "scale-105 filter-none" : "scale-100 grayscale brightness-75"
          )}
          style={{ backgroundImage: `url(${artist.portrait})` }}
        >
          {/* Spectral edge — the portrait "enters the broadcast signal" on hover */}
          <div className={cn(
            "absolute inset-0 pointer-events-none transition-opacity duration-700 mix-blend-screen",
            "bg-gradient-to-t from-brand-purple/30 via-transparent to-white/10",
            isHovered ? "opacity-100" : "opacity-0"
          )} />
        </div>
      ) : (
        <div className={cn("absolute inset-0 transition-transform duration-700", fallbackPatterns[fallbackIndex], isHovered ? "scale-105" : "scale-100")}>
          {/* Halftone / noise pattern overlay */}
          <div className="absolute inset-0 opacity-30 bg-grain mix-blend-overlay" />
          
          <div className="absolute inset-0 flex items-center justify-center">
            <span className={cn(
              "font-display font-bold text-[clamp(4rem,10vw,12rem)] leading-none tracking-tighter opacity-10 transition-transform duration-700",
              isHovered ? "scale-110 text-white" : "scale-100 text-brand-purple"
            )}>
              {artist.name.substring(0, 2).toUpperCase()}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
