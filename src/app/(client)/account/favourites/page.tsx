'use client';

import { useAuth } from '@/lib/auth/AuthContext';
import { getAllSets } from '@/data/sets';
import ArtistSets from '@/components/artists/ArtistSets';
import Link from 'next/link';

export default function FavouritesPage() {
  const { user } = useAuth();
  
  if (!user) return null;

  const allSets = getAllSets();
  const savedSets = allSets.filter(set => user.favouriteSetIds.includes(set.id));

  return (
    <div className="flex flex-col">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-2 h-2 bg-brand-purple" />
        <span className="font-mono text-[10px] tracking-widest text-brand-muted uppercase">
          SAVED SETS / {savedSets.length}
        </span>
      </div>

      <h1 className="font-display font-bold text-[clamp(2.5rem,6vw,6rem)] leading-[0.85] tracking-tighter uppercase mb-16">
        FAVOURITES.
      </h1>

      {savedSets.length > 0 ? (
        <div className="-mx-6 md:mx-0">
          <ArtistSets sets={savedSets} />
        </div>
      ) : (
        <div className="py-24 border-t border-white/10">
          <p className="font-mono text-sm tracking-widest text-brand-muted uppercase mb-8">
            NO SETS SAVED YET.
          </p>
          <Link href="/sets" className="font-mono text-xs tracking-widest uppercase border border-white/20 px-6 py-3 hover:bg-white hover:text-black transition-colors" data-cursor="VIEW">
            BROWSE ARCHIVE ↗
          </Link>
        </div>
      )}
    </div>
  );
}
