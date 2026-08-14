'use client';

import { BroadcastSet, Artist, City } from '../../types/broadcast';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { cn } from '../navigation/CustomCursor';
import SignalField from '../motion/SignalField';
import SaveSetButton from '../user/SaveSetButton';
import ShareBroadcast from '../broadcast/ShareBroadcast';

interface ArchiveIndexProps {
  sets: BroadcastSet[];
  artists: Artist[];
  cities: City[];
}

function formatShortDuration(seconds?: number) {
  if (!seconds) return '—';
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function formatLongDuration(seconds?: number) {
  if (!seconds) return '—';
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  if (h > 0) return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export default function ArchiveIndex({ sets, artists, cities }: ArchiveIndexProps) {
  const [hoveredSet, setHoveredSet] = useState<BroadcastSet | null>(null);

  const artistById = useMemo(() => new Map(artists.map(a => [a.id, a])), [artists]);
  const cityById = useMemo(() => new Map(cities.map(c => [c.id, c])), [cities]);

  const primaryArtistName = (set: BroadcastSet) => {
    const id = set.artistIds[0];
    return id ? artistById.get(id)?.name || id : null;
  };
  const cityName = (set: BroadcastSet) => cityById.get(set.cityId)?.name || set.cityId;

  if (sets.length === 0) {
    return (
      <div className="w-full min-h-[50vh] flex flex-col items-center justify-center py-32 px-6">
        <h2 className="font-display font-bold text-[clamp(2.5rem,6vw,6rem)] tracking-tighter uppercase text-brand-purple mb-6 text-center leading-none">
          NO SIGNAL<br />FOUND.
        </h2>
        <Link href="/sets" className="font-mono text-[10px] tracking-widest uppercase text-brand-muted hover:text-white transition-colors border-b border-white/20 hover:border-brand-purple">
          CLEAR FILTERS
        </Link>
      </div>
    );
  }

  // The right panel always shows something "active" — defaults to the first
  // transmission when nothing is hovered, rather than an empty placeholder.
  const activeSet = hoveredSet ?? sets[0];
  const activeArtist = primaryArtistName(activeSet);
  const activeCity = cityName(activeSet);

  return (
    <div className="relative w-full max-w-[1700px] mx-auto px-6 md:px-12 py-12 md:py-24 flex flex-col md:flex-row md:gap-12 lg:gap-16">

      {/* Left: Archive Index — 42-48% on desktop */}
      <div className="w-full md:w-[46%] flex flex-col">
        {/* Header Row */}
        <div className="hidden md:flex items-center py-4 border-b border-white/10 font-mono text-[10px] tracking-widest text-brand-muted uppercase mb-4">
          <div className="w-16">ID</div>
          <div className="flex-1">TITLE / SELECTOR</div>
          <div className="w-28">CITY</div>
          <div className="w-20 text-right">DUR</div>
        </div>

        {/* BroadcastSet Rows */}
        {sets.map((set, i) => {
          const isActive = activeSet.id === set.id;
          const artistName = primaryArtistName(set);

          return (
            <Link
              key={set.id}
              href={`/sets/${set.slug}`}
              className="frequency-line group relative flex items-center py-6 md:py-7 border-b border-white/5 hover:border-brand-purple/40 transition-colors overflow-hidden"
              onMouseEnter={() => setHoveredSet(set)}
              onMouseLeave={() => setHoveredSet(null)}
              data-cursor="VIEW"
            >
              {/* Purple bleed under the active/hovered row — extends into the page, very low opacity */}
              {isActive && (
                <div
                  className="absolute inset-y-0 -left-6 -right-6 md:-left-12 md:-right-12 pointer-events-none"
                  style={{ background: 'linear-gradient(90deg, transparent, rgba(122,53,255,0.08), transparent)' }}
                />
              )}

              {/* Giant ghost index number */}
              <span
                className={cn(
                  "absolute left-0 md:left-2 font-display font-bold leading-none select-none pointer-events-none transition-colors duration-300 text-[3.5rem] md:text-[4.5rem] lg:text-[5.5rem]",
                  isActive ? "text-brand-purple/25" : "text-white/[0.04] group-hover:text-white/[0.08]"
                )}
                aria-hidden
              >
                {String(i + 1).padStart(3, '0')}
              </span>

              <div className="relative z-10 flex items-center w-full pl-16 md:pl-24">
                <div className="flex-1 pr-4 min-w-0">
                  <h3 className={cn(
                    "font-sans font-bold text-lg md:text-2xl uppercase tracking-tighter leading-tight truncate transition-colors duration-200",
                    isActive ? "text-brand-purple" : "text-foreground/70 group-hover:text-foreground"
                  )}>
                    {set.title}
                  </h3>
                  {artistName && (
                    <span className={cn(
                      "font-mono text-[10px] tracking-widest uppercase mt-1 block truncate transition-colors duration-200",
                      isActive ? "text-white/70" : "text-brand-muted"
                    )}>
                      {artistName}
                    </span>
                  )}
                </div>

                <div className="hidden md:block w-28 font-mono text-[10px] tracking-widest uppercase text-brand-muted truncate">
                  {cityName(set)}
                </div>

                <div className="w-20 text-right font-mono text-[10px] tracking-widest text-brand-purple">
                  {formatShortDuration(set.duration)}
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Right: Active Transmission Panel — 52-58% on desktop */}
      <div className="hidden md:block md:w-[54%] sticky top-32 h-fit">
        <SignalField as="div" strength={0.4} className="relative w-full aspect-[4/3] lg:aspect-[16/11] overflow-hidden bg-[#050505] border border-brand-purple/20">

          {/* Media — key forces remount so the crossfade/exposure-flash transition replays per set change */}
          <div key={activeSet.id} className="absolute inset-0 animate-in fade-in duration-300">
            {activeSet.poster ? (
              <div
                className="absolute inset-0 bg-cover bg-center filter grayscale-[0.4] contrast-[1.1]"
                style={{ backgroundImage: `url(${activeSet.poster})` }}
              />
            ) : (
              <div className="absolute inset-0 bg-[#0a0a0a] flex items-center justify-center">
                <span className="font-mono text-[10px] tracking-widest text-brand-muted uppercase">NO SIGNAL IMAGE</span>
              </div>
            )}

            {/* Exposure flash on set change */}
            <div className="absolute inset-0 bg-brand-purple/30 mix-blend-screen animate-out fade-out duration-150 pointer-events-none" />

            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-black/50 pointer-events-none" />
            <div className="absolute inset-0 opacity-20 bg-grain mix-blend-overlay pointer-events-none" />
          </div>

          {/* Player Header */}
          <div className="absolute top-0 left-0 w-full flex items-center justify-between p-4 md:p-6 z-10 font-mono text-[10px] tracking-widest uppercase">
            <span className="flex items-center gap-2 text-brand-purple">
              <span className="w-1.5 h-1.5 bg-brand-purple rounded-full animate-pulse" />
              NOW PLAYING
            </span>
            <Link href={`/sets/${activeSet.slug}`} className="text-brand-muted hover:text-white transition-colors" data-cursor="ENTER">
              FULLSCREEN ⤢
            </Link>
          </div>

          {/* Center Play Control */}
          <Link
            href={`/sets/${activeSet.slug}`}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-16 h-16 md:w-20 md:h-20 rounded-full border border-brand-purple/60 bg-black/40 backdrop-blur-sm flex items-center justify-center group/play hover:border-brand-purple hover:scale-105 transition-all duration-300"
            data-cursor="PLAY"
            aria-label={`Play ${activeSet.title}`}
          >
            <span className="w-0 h-0 border-y-[9px] border-y-transparent border-l-[14px] border-l-brand-purple ml-1 group-hover/play:border-l-white transition-colors" />
          </Link>

          {/* Metadata + Actions */}
          <div className="absolute bottom-0 left-0 w-full p-4 md:p-6 z-10 flex flex-col gap-4">
            <div>
              <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl tracking-tighter uppercase leading-[0.9] text-foreground">
                {activeSet.title}
              </h2>
              <div className="font-mono text-[10px] md:text-xs tracking-widest uppercase text-brand-muted mt-2 flex flex-wrap items-center gap-x-3 gap-y-1">
                {activeArtist && <span className="text-white/80">{activeArtist}</span>}
                {activeArtist && <span className="opacity-30">/</span>}
                <span>{activeCity}, INDIA</span>
                <span className="opacity-30">/</span>
                <span>{activeSet.date}</span>
                {activeSet.duration && (
                  <>
                    <span className="opacity-30">/</span>
                    <span className="text-brand-purple">{formatLongDuration(activeSet.duration)}</span>
                  </>
                )}
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-white/10 pt-4">
              <div className="flex items-center gap-6">
                <SaveSetButton setId={activeSet.id} />
                <ShareBroadcast />
              </div>
              <Link
                href={`/sets/${activeSet.slug}`}
                className="group/cta relative overflow-hidden font-mono text-[10px] tracking-widest uppercase border border-brand-purple/60 px-4 py-2 text-brand-purple hover:text-black transition-colors"
                data-cursor="ENTER"
              >
                <span className="relative z-10">VIEW DETAILS →</span>
                <span className="absolute inset-0 bg-brand-purple -translate-x-full group-hover/cta:translate-x-0 transition-transform duration-300 ease-out" />
              </Link>
            </div>
          </div>
        </SignalField>
      </div>

    </div>
  );
}
