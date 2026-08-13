'use client';

import { useRouter, useSearchParams, usePathname } from 'next/navigation';
import { useState, useEffect, useRef } from 'react';
import { cn } from '../navigation/CustomCursor';

interface ArchiveSearchProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ArchiveSearch({ isOpen, onClose }: ArchiveSearchProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  
  const initialQuery = searchParams.get('q') || '';
  const [query, setQuery] = useState(initialQuery);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    setQuery(searchParams.get('q') || '');
  }, [searchParams]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams(searchParams.toString());
    if (query.trim()) {
      params.set('q', query.trim());
    } else {
      params.delete('q');
    }
    router.push(`${pathname}?${params.toString()}`);
  };

  const handleClear = () => {
    setQuery('');
    const params = new URLSearchParams(searchParams.toString());
    params.delete('q');
    router.push(`${pathname}?${params.toString()}`);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="absolute top-0 left-0 w-full h-[300px] z-50 bg-[#050505] border-b border-brand-border px-6 md:px-12 py-12 flex flex-col justify-center animate-in slide-in-from-top-full duration-500 shadow-2xl">
      <div className="flex justify-between items-start mb-6">
        <h2 className="font-display font-bold text-[clamp(2rem,6vw,6rem)] tracking-tighter uppercase leading-[0.8] text-brand-purple">
          FIND A TRANSMISSION.
        </h2>
        <button 
          onClick={onClose}
          className="font-mono text-xl text-brand-muted hover:text-brand-purple transition-colors"
          data-cursor="VIEW"
        >
          ×
        </button>
      </div>

      <form onSubmit={handleSearch} className="relative w-full group">
        <input 
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="ARTIST, CITY, GENRE, SET..."
          className="w-full bg-transparent border-none outline-none font-sans font-bold text-3xl md:text-5xl tracking-tighter text-foreground pb-4 placeholder:text-brand-muted/30 focus:placeholder:opacity-0 transition-all uppercase"
        />
        <div className="absolute bottom-0 left-0 w-full h-[2px] bg-brand-border">
          <div className="h-full bg-brand-purple transition-all duration-300 w-full scale-x-0 group-focus-within:scale-x-100 origin-left" />
        </div>
      </form>

      <div className="mt-8 flex justify-between items-center font-mono text-[10px] md:text-xs tracking-widest uppercase">
        <span className="text-brand-muted hidden md:inline-block">PRESS ENTER TO SEARCH</span>
        <button 
          onClick={handleClear}
          className="text-brand-muted hover:text-foreground transition-colors"
          data-cursor="VIEW"
        >
          CLEAR SEARCH
        </button>
      </div>
    </div>
  );
}
