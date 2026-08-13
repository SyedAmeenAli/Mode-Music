'use client';

import { useState, useMemo } from 'react';
import { useSearchParams } from 'next/navigation';
import ArchiveIntro from '@/components/archive/ArchiveIntro';
import ArchiveToolbar from '@/components/archive/ArchiveToolbar';
import ArchiveGrid from '@/components/archive/ArchiveGrid';
import ArchiveIndex from '@/components/archive/ArchiveIndex';
import { Suspense } from 'react';
import { BroadcastSet } from '@/types/broadcast';

interface Props {
  allSets: BroadcastSet[];
}

function SetsArchiveContent({ allSets }: Props) {
  const searchParams = useSearchParams();
  const [introFinished, setIntroFinished] = useState(false);
  const [viewMode, setViewMode] = useState<'visual' | 'index'>('visual');

  const query = searchParams.get('q');
  const activeGenre = searchParams.get('genre');
  const activeCity = searchParams.get('city');

  // Derive filtered sets based on URL state
  const filteredSets = useMemo(() => {
    let results = allSets;
    
    if (query) {
      const q = query.toLowerCase();
      results = results.filter(s => 
        s.title.toLowerCase().includes(q) || 
        s.description?.toLowerCase().includes(q)
      );
    }
    
    if (activeGenre || activeCity) {
      results = results.filter(s => {
        if (activeGenre && !s.genreIds.includes(activeGenre)) return false;
        if (activeCity && s.cityId !== activeCity) return false;
        return true;
      });
    }
    
    return results;
  }, [query, activeGenre, activeCity]);

  return (
    <div className="relative w-full min-h-screen bg-[#050505] text-foreground">
      
      {!introFinished && (
        <ArchiveIntro onComplete={() => setIntroFinished(true)} />
      )}

      {/* Main Archive Content - opacity transition for clean entry after intro */}
      <div 
        className="transition-opacity duration-1000 pt-20 md:pt-24"
        style={{ opacity: introFinished ? 1 : 0, pointerEvents: introFinished ? 'auto' : 'none' }}
      >
        <ArchiveToolbar 
          viewMode={viewMode} 
          setViewMode={setViewMode} 
          totalResults={filteredSets.length} 
          allSets={allSets}
        />
        
        {viewMode === 'visual' ? (
          <ArchiveGrid sets={filteredSets} />
        ) : (
          <ArchiveIndex sets={filteredSets} />
        )}
      </div>

    </div>
  );
}

export default function SetsClient({ allSets }: Props) {
  return (
    <Suspense fallback={<div className="w-full min-h-screen bg-[#050505]" />}>
      <SetsArchiveContent allSets={allSets} />
    </Suspense>
  );
}
