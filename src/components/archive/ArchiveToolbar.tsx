'use client';

import { useRouter, useSearchParams, usePathname } from 'next/navigation';
import { cn } from '../navigation/CustomCursor';
import { useState, useEffect } from 'react';
import ArchiveSearch from './ArchiveSearch';
import ArchiveFilterPanel from './ArchiveFilterPanel';
import { BroadcastSet } from '../../types/broadcast';

interface ArchiveToolbarProps {
  viewMode: 'visual' | 'index';
  setViewMode: (mode: 'visual' | 'index') => void;
  totalResults: number;
  allSets: BroadcastSet[];
}

export default function ArchiveToolbar({ viewMode, setViewMode, totalResults, allSets }: ArchiveToolbarProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [activeFilterPanel, setActiveFilterPanel] = useState<'genre' | 'city' | null>(null);

  const activeGenre = searchParams.get('genre');
  const activeCity = searchParams.get('city');

  // Handle ESC key to close search or filter panel
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsSearchOpen(false);
        setActiveFilterPanel(null);
      } else if (e.key === '/' && !isSearchOpen && activeFilterPanel === null && document.activeElement?.tagName !== 'INPUT') {
        e.preventDefault();
        setIsSearchOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isSearchOpen, activeFilterPanel]);

  const toggleFilter = (panel: 'genre' | 'city') => {
    if (activeFilterPanel === panel) {
      setActiveFilterPanel(null);
    } else {
      setActiveFilterPanel(panel);
      setIsSearchOpen(false);
    }
  };

  const removeFilter = (key: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete(key);
    router.push(`${pathname}?${params.toString()}`);
  };

  return (
    <>
      <div className="sticky top-0 z-40 w-full bg-[#050505]/90 backdrop-blur-md border-b border-brand-border py-4 px-6 md:px-12 flex flex-col md:flex-row md:items-center justify-between gap-4 transition-all duration-300">
        
        {/* Left: View Modes & Result Count */}
        <div className="flex items-center gap-6 md:gap-12 font-mono text-[10px] md:text-xs tracking-widest uppercase">
          <span className="text-brand-muted hidden md:inline-block">
            SETS / {String(totalResults).padStart(2, '0')}
          </span>
          <div className="flex gap-4">
            <button 
              onClick={() => setViewMode('visual')}
              className={cn("transition-colors", viewMode === 'visual' ? "text-brand-purple" : "text-brand-muted hover:text-foreground")}
              data-cursor="VIEW"
            >
              VISUAL
            </button>
            <span className="text-brand-border">|</span>
            <button 
              onClick={() => setViewMode('index')}
              className={cn("transition-colors", viewMode === 'index' ? "text-brand-purple" : "text-brand-muted hover:text-foreground")}
              data-cursor="VIEW"
            >
              INDEX
            </button>
          </div>
        </div>

        {/* Center/Right: Filters & Search */}
        <div className="flex flex-wrap items-center gap-6 font-mono text-[10px] md:text-xs tracking-widest uppercase">
          
          <div className="flex items-center gap-4">
            <button 
              onClick={() => toggleFilter('genre')}
              className={cn("transition-colors relative", activeFilterPanel === 'genre' || activeGenre ? "text-brand-purple" : "text-brand-muted hover:text-foreground")}
              data-cursor="EXPLORE"
            >
              GENRE {activeGenre && `(${activeGenre})`}
              <div className={cn("absolute -bottom-1 left-0 h-[1px] bg-brand-purple transition-all", activeFilterPanel === 'genre' ? "w-full" : "w-0")} />
            </button>
            <button 
              onClick={() => toggleFilter('city')}
              className={cn("transition-colors relative", activeFilterPanel === 'city' || activeCity ? "text-brand-purple" : "text-brand-muted hover:text-foreground")}
              data-cursor="EXPLORE"
            >
              CITY {activeCity && `(${activeCity})`}
              <div className={cn("absolute -bottom-1 left-0 h-[1px] bg-brand-purple transition-all", activeFilterPanel === 'city' ? "w-full" : "w-0")} />
            </button>
          </div>

          <button 
            onClick={() => {
              setIsSearchOpen(true);
              setActiveFilterPanel(null);
            }}
            className="text-brand-muted hover:text-foreground transition-colors md:ml-6 border border-white/20 px-4 py-1 rounded-full"
            data-cursor="SEARCH"
          >
            SEARCH
          </button>
        </div>
      </div>

      {/* Active Filter Summary (Shown below toolbar if any are active) */}
      {(activeGenre || activeCity) && !activeFilterPanel && !isSearchOpen && (
        <div className="w-full bg-[#050505] px-6 md:px-12 py-3 border-b border-brand-border flex items-center gap-4 font-mono text-[10px] tracking-widest uppercase">
          <span className="text-brand-muted">ACTIVE:</span>
          {activeGenre && (
            <button onClick={() => removeFilter('genre')} className="text-foreground hover:text-brand-purple transition-colors flex items-center gap-2">
              {activeGenre} <span className="opacity-50">×</span>
            </button>
          )}
          {activeCity && (
            <button onClick={() => removeFilter('city')} className="text-foreground hover:text-brand-purple transition-colors flex items-center gap-2">
              {activeCity} <span className="opacity-50">×</span>
            </button>
          )}
        </div>
      )}

      {/* Overlays */}
      <ArchiveSearch isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
      <ArchiveFilterPanel activePanel={activeFilterPanel} onClose={() => setActiveFilterPanel(null)} allSets={allSets} />
    </>
  );
}
