'use client';

import { useRouter, useSearchParams, usePathname } from 'next/navigation';
import { cn } from '../navigation/CustomCursor';
import { useMemo } from 'react';
import { BroadcastSet } from '../../types/broadcast';

interface ArchiveFilterPanelProps {
  activePanel: 'genre' | 'city' | null;
  onClose: () => void;
  allSets: BroadcastSet[];
}

export default function ArchiveFilterPanel({ activePanel, onClose, allSets }: ArchiveFilterPanelProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const genres = useMemo(() => Array.from(new Set(allSets.flatMap(s => s.genreIds))), [allSets]);
  const cities = useMemo(() => Array.from(new Set(allSets.map(s => s.cityId).filter(Boolean))), [allSets]);

  const handleSelect = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    const current = params.get(key);
    
    if (current === value) {
      params.delete(key);
    } else {
      params.set(key, value);
    }
    
    router.push(`${pathname}?${params.toString()}`);
    onClose();
  };

  if (!activePanel) return null;

  const items = activePanel === 'genre' ? genres : cities;
  const currentVal = searchParams.get(activePanel);

  return (
    <div className="absolute top-full left-0 w-full z-30 bg-[#050505] border-b border-brand-border px-6 md:px-12 py-12 md:py-24 shadow-2xl animate-in slide-in-from-top-4 fade-in duration-500">
      <div className="flex justify-between items-start mb-12">
        <h2 className="font-display font-bold text-[clamp(2rem,6vw,6rem)] tracking-tighter uppercase leading-[0.8]">
          {activePanel}
        </h2>
        <button 
          onClick={onClose}
          className="font-mono text-xl text-brand-muted hover:text-brand-purple transition-colors"
          data-cursor="VIEW"
        >
          ×
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6 md:gap-12">
        {items.map(item => {
          const isActive = currentVal === item;
          return (
            <button
              key={item}
              onClick={() => handleSelect(activePanel, item)}
              className={cn(
                "text-left font-sans font-bold text-lg md:text-2xl uppercase tracking-tighter transition-colors relative group",
                isActive ? "text-brand-purple" : "text-brand-muted hover:text-foreground"
              )}
              data-cursor="ENTER"
            >
              {item}
              {isActive && (
                <div className="absolute -left-4 top-1/2 -translate-y-1/2 w-2 h-2 bg-brand-purple rounded-full" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
